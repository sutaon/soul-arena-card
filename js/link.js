/* ==========================================================================
   斗魂牌局 · 本地联机连接客户端（ArenaLik）
   --------------------------------------------------------------------------
   经典脚本（非 ES Module），加载在 presence.js 之后、ui.js 之前。
   通过 server.py 的 /api/link/* 内存信箱在本地/局域网的两个浏览器间同步：
     * 组队邀请 → 接受/拒绝 → 房间同步
     * 匹配队列 → 对局接受 → 选人各自锁定
     * 联机战斗双方均向服务端提交操作，接收同一版本的结算快照。规则服务不可用时由房主接管。
   所有网络请求都带超时并容错，不影响单机流程。
   ========================================================================== */
(function (global) {
  'use strict';

  const API_BASE = (function () {
    try {
      const dir = String(global.location.pathname || '/').replace(/[^/]*$/, '').replace(/\/+$/, '');
      return `${dir}/api`;
    } catch (error) {
      return '/api';
    }
  })();

  const POLL_IDLE_MS = 100;
  const POLL_ACTIVE_MS = 0;
  const FETCH_TIMEOUT_MS = 2500;
  const POLL_TIMEOUT_MS = 6000;
  const SEND_TIMEOUT_MS = 2500;
  const SEND_RETRY_DELAY_MS = 180;
  const SEND_RETRIES = 2;
  const COVERING_TYPES = new Set(['battle_sync', 'result_sync', 'stage_sync', 'room_sync', 'prep_state']);
  const INVITE_MS = 30000;
  let inviteTimer = null;
  let lastPollFailed = false;

  function selfClientId() {
    try {
      return global.ArenaPresence && global.ArenaPresence.state
        ? String(global.ArenaPresence.state.selfClientId || '')
        : '';
    } catch (error) {
      return '';
    }
  }

  function randomId(prefix) {
    try {
      if (global.crypto && typeof global.crypto.randomUUID === 'function') {
        return `${prefix}-${global.crypto.randomUUID()}`;
      }
    } catch (error) { /* ignore */ }
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function isFileProtocol() {
    try { return Boolean(global.location && global.location.protocol === 'file:'); } catch (error) { return false; }
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  let msgCounter = 0;
  function newMsgId() {
    msgCounter += 1;
    const rand = Math.random().toString(36).slice(2, 8);
    return `${Date.now().toString(36)}-${msgCounter.toString(36)}-${rand}`;
  }

  async function post(url, body, timeoutMs) {
    if (isFileProtocol() || typeof global.fetch !== 'function') throw new Error('offline');
    let controller = null;
    try {
      if (typeof global.AbortController === 'function') controller = new global.AbortController();
    } catch (error) { controller = null; }
    const timer = setTimeout(() => {
      try { if (controller) controller.abort(); } catch (error) { /* ignore */ }
    }, timeoutMs || FETCH_TIMEOUT_MS);
    try {
      const response = await global.fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: typeof body === 'string' ? body : JSON.stringify(body || {}),
        cache: 'no-store',
        priority: 'high',
        signal: controller ? controller.signal : undefined,
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data || data.ok !== true) {
        throw new Error((data && (data.error || data.reason)) || `HTTP ${response.status}`);
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  const state = {
    ready: false,
    role: '',          // '' | 'host' | 'guest'
    linkId: '',
    peer: null,        // { clientId, name, avatar, avatarFrame, level }
    connected: false,
    pendingInvite: null,
    lastPeerSeen: 0,
    revision: 0,
    epoch: '',
    lastSeq: 0,
  };

  const listeners = new Map();

  function on(type, fn) {
    if (typeof fn !== 'function') return function noop() {};
    if (!listeners.has(type)) listeners.set(type, new Set());
    listeners.get(type).add(fn);
    return function off() {
      const set = listeners.get(type);
      if (set) set.delete(fn);
    };
  }

  function emit(type, payload) {
    const set = listeners.get(type);
    if (!set) return;
    for (const fn of Array.from(set)) {
      try { fn(payload); } catch (error) { console.error('联机消息处理失败', type, error); }
    }
  }

  function selfProfile() {
    const player = (global.Arena && global.Arena.state && global.Arena.state.player) || {};
    return {
      clientId: selfClientId(),
      name: String(player.name || '在线玩家').trim() || '在线玩家',
      avatar: typeof player.avatar === 'string' ? player.avatar : '',
      avatarFrame: global.Arena.avatarFrameOf(player.avatarFrame),
      level: Number(player.level) || 1,
    };
  }

  async function sendRaw(type, payload, opts = {}) {
    const self = selfProfile();
    if (!self.clientId) throw new Error('缺少客户端标识');
    const to = opts.to || (state.peer && state.peer.clientId) || '';
    if (!to) throw new Error('尚未连接队友');
    if (isFileProtocol()) throw new Error('offline');
    const covering = COVERING_TYPES.has(type);
    const retries = opts.retries != null ? opts.retries : (covering ? 1 : SEND_RETRIES);
    const timeoutMs = opts.timeout || (['battle_action', 'duel_action', 'duel_auto'].includes(type) ? 1200 : SEND_TIMEOUT_MS);
    // 同一条消息的所有重试共用同一个 msgId：服务端按 msgId 去重，超时重试不会重复投递。
    const envelope = {
      fromClientId: self.clientId,
      toClientId: to,
      type,
      payload: payload || {},
      linkId: opts.linkId != null ? opts.linkId : state.linkId,
      msgId: newMsgId(),
    };
    // 重试复用同一份内容，避免共享的手牌、状态在等待中变化。
    const body = JSON.stringify(envelope);
    let lastError = null;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
      if (attempt && type !== 'link_decline' && envelope.linkId !== state.linkId) return null;
      try {
        return await post(`${API_BASE}/link/send`, body, timeoutMs);
      } catch (error) {
        lastError = error;
        if (attempt < retries) await sleep(SEND_RETRY_DELAY_MS * (attempt + 1));
      }
    }
    throw lastError || new Error('发送失败');
  }

  function send(type, payload) {
    return sendRaw(type, payload).catch((error) => {
      emit('error', { type, message: String(error && error.message ? error.message : error) });
      return null;
    });
  }

  /** 房主向在线玩家发送组队邀请（不会直接修改房间；房间由 UI 同步添加显示）。 */
  async function invite(user) {
    if (!user || !user.clientId) throw new Error('该玩家已离线');
    const self = selfProfile();
    if (!self.clientId) throw new Error('在线服务不可用');
    if (user.clientId === self.clientId) throw new Error('不能邀请自己');
    if (state.role || state.pendingInvite) throw new Error('已有组队或邀请');
    const linkId = randomId('link');
    state.role = 'host';
    state.linkId = linkId;
    state.peer = {
      clientId: String(user.clientId),
      name: String(user.name || '在线玩家'),
      avatar: typeof user.avatar === 'string' ? user.avatar : '',
      avatarFrame: global.Arena.avatarFrameOf(user.avatarFrame),
      level: Number(user.level) || 1,
    };
    state.connected = false;
    inviteTimer = setTimeout(() => {
      if (state.linkId !== linkId || state.connected) return;
      emit('declined', { from: state.peer.clientId, reason: 'timeout' });
      void leave(true);
    }, INVITE_MS);
    try {
      await sendRaw('link_invite', { linkId, host: self }, { to: state.peer.clientId, linkId });
    } catch (error) {
      if (state.linkId === linkId && !state.connected) {
        void leave(true);
        throw error;
      }
    }
    emit('status', snapshot());
    return { ok: true, linkId };
  }

  async function accept(inviteData) {
    if (!inviteData || !inviteData.linkId || !inviteData.host) throw new Error('邀请已失效');
    const self = selfProfile();
    if (state.role || state.pendingInvite?.linkId !== inviteData.linkId) throw new Error('邀请已失效');
    clearTimeout(inviteTimer);
    state.lastPeerSeen = Date.now();
    state.role = 'guest';
    state.linkId = String(inviteData.linkId);
    state.peer = {
      clientId: String(inviteData.host.clientId || ''),
      name: String(inviteData.host.name || '队长'),
      avatar: typeof inviteData.host.avatar === 'string' ? inviteData.host.avatar : '',
      avatarFrame: global.Arena.avatarFrameOf(inviteData.host.avatarFrame),
      level: Number(inviteData.host.level) || 1,
    };
    state.connected = true;
    state.pendingInvite = null;
    const id = state.linkId;
    try {
      await sendRaw('link_accept', { linkId: id, guest: self });
      if (state.linkId !== id) throw new Error('队伍已解散');
    } catch (error) {
      if (state.linkId === id) void leave(true);
      throw error;
    }
    emit('accepted', snapshot());
    emit('status', snapshot());
    return { ok: true };
  }

  async function decline(inviteData) {
    const inv = inviteData || state.pendingInvite;
    if (!inv || !inv.linkId || !inv.host || !inv.host.clientId) {
      state.pendingInvite = null;
      emit('status', snapshot());
      return;
    }
    if (state.pendingInvite?.linkId === inv.linkId) {
      clearTimeout(inviteTimer);
      state.pendingInvite = null;
      emit('invite_closed');
    }
    await sendRaw('link_decline', { linkId: inv.linkId }, {
      to: String(inv.host.clientId), linkId: inv.linkId, retries: 1, timeout: 4000,
    }).catch(() => null);
    if (state.pendingInvite && state.pendingInvite.linkId === inv.linkId) state.pendingInvite = null;
    emit('status', snapshot());
  }

  function reset() {
    clearTimeout(inviteTimer);
    state.revision = 0;
    state.lastPeerSeen = 0;
    state.role = '';
    state.linkId = '';
    state.peer = null;
    state.connected = false;
    state.pendingInvite = null;
    emit('status', snapshot());
  }

  async function leave(silent) {
    const wasLinked = Boolean(state.role && state.linkId);
    const self = selfProfile();
    const linkId = state.linkId;
    reset();
    if (wasLinked && self.clientId && !isFileProtocol()) {
      const data = { clientId: self.clientId, linkId };
      await post(`${API_BASE}/link/leave`, data).catch(() => post(`${API_BASE}/link/leave`, data).catch(() => null));
    }
    if (wasLinked && !silent) emit('closed', {});
  }

  function snapshot() {
    return {
      role: state.role,
      linkId: state.linkId,
      peer: state.peer ? { ...state.peer } : null,
      connected: state.connected,
      pendingInvite: state.pendingInvite,
    };
  }

  function isHost() { return state.role === 'host'; }
  function isGuest() { return state.role === 'guest'; }
  function isConnected() { return Boolean(state.role && state.connected && state.peer); }
  function isConnectedPeer(clientId) {
    return Boolean(isConnected() && state.peer && String(state.peer.clientId) === String(clientId));
  }

  let pollTimer = null;
  let polling = false;
  let started = false;

  async function pollOnce() {
    if (polling || isFileProtocol() || typeof global.fetch !== 'function') return;
    const selfId = selfClientId();
    if (!selfId || (!state.role && !['room', 'home'].includes(global.Arena?.state.screen))) return;
    polling = true;
    try {
      // 携带 since（已处理的最大消息序号）：服务端只下发更新的消息并保留未确认的消息，
      // 响应超时/丢失时下一次轮询会按原 since 重新取回，不会丢消息。
      const data = await post(`${API_BASE}/link/poll`, {
        clientId: selfId,
        since: state.lastSeq, wait: true,
        epoch: state.epoch || '',
      }, POLL_TIMEOUT_MS);
      const epoch = typeof data.epoch === 'string' ? data.epoch : '';
      if (epoch && state.epoch && state.epoch !== epoch) {
        // 服务端重启后消息序号从头累计，重置游标避免忽略新消息。
        state.lastSeq = 0;
      }
      if (epoch) state.epoch = epoch;
      lastPollFailed = false;
      const messages = Array.isArray(data.messages) ? data.messages : [];
      for (const msg of messages) {
        if (!msg || typeof msg !== 'object') continue;
        const seq = Number(msg.seq) || 0;
        if (seq && seq <= state.lastSeq) continue;
        try {
          if (msg.type === 'duel_frame' && msg.payload?.remaining && data.now && msg.ts) {
            msg.payload.remaining = Math.max(0, msg.payload.remaining - Math.max(0, data.now - msg.ts));
          }
          handleMessage(msg);
        } catch (error) { /* 单条消息处理异常不影响后续消息与已确认游标 */ }
        if (seq > state.lastSeq) state.lastSeq = seq;
      }
    } catch (error) {
      lastPollFailed = true;
    } finally {
      polling = false;
    }
  }

  function schedulePoll() {
    if (!started) return;
    if (pollTimer !== null) clearTimeout(pollTimer);
    const delay = lastPollFailed ? 500 : state.role ? POLL_ACTIVE_MS : POLL_IDLE_MS;
    // 长轮询在服务端等待。活跃对局直接续订，后台标签页也无需等待浏览器定时器。
    if (!delay && !polling && selfClientId() && !isFileProtocol()) {
      pollTimer = null;
      void pollOnce().finally(schedulePoll);
      return;
    }
    pollTimer = setTimeout(async () => {
      await pollOnce();
      schedulePoll();
    }, delay || POLL_IDLE_MS);
  }

  function handleMessage(msg) {
    const type = String(msg.type || '');
    const payload = msg.payload && typeof msg.payload === 'object' ? msg.payload : {};
    const from = String(msg.fromClientId || '');
    if (type === 'link_invite') {
      if (!from || !msg.linkId || payload.linkId !== msg.linkId || payload.host?.clientId !== from) return;
      if (state.pendingInvite?.linkId === msg.linkId) return;
      if (state.role || state.pendingInvite) {
        // 同一邀请被重复投递（极少见）：已经与之建立了同一条连接，直接忽略。
        if (String(payload.linkId || '') && String(payload.linkId || '') === state.linkId) return;
        // 已在组队/对局中，自动礼貌拒绝
        const self = selfProfile();
        const host = payload.host || {};
        if (host.clientId) {
          post(`${API_BASE}/link/send`, {
            fromClientId: self.clientId,
            toClientId: String(host.clientId),
            type: 'link_decline',
            payload: { reason: 'busy', linkId: payload.linkId },
            linkId: payload.linkId,
            msgId: newMsgId(),
          }).catch(() => null);
        }
        return;
      }
      const inviteData = {
        linkId: String(payload.linkId || msg.linkId || ''),
        host: {
          clientId: String((payload.host && payload.host.clientId) || from),
          name: String((payload.host && payload.host.name) || '队长'),
          avatar: (payload.host && payload.host.avatar) || '',
          avatarFrame: global.Arena.avatarFrameOf(payload.host?.avatarFrame),
          level: Number(payload.host && payload.host.level) || 1,
        },
      };
      if (!inviteData.linkId) return;
      state.pendingInvite = inviteData;
      inviteTimer = setTimeout(() => {
        if (state.pendingInvite === inviteData) void decline(inviteData);
      }, INVITE_MS);
      emit('invite', inviteData);
      emit('status', snapshot());
      return;
    }
    if (type === 'peer_left' && state.pendingInvite?.linkId === msg.linkId && state.pendingInvite.host.clientId === from) {
      clearTimeout(inviteTimer);
      state.pendingInvite = null;
      emit('invite_closed');
      return;
    }
    if (!state.linkId || msg.linkId !== state.linkId || !state.peer || state.peer.clientId !== from) return;
    if (type === 'link_accept') {
      if (state.connected || payload.guest?.clientId !== from) return;
      clearTimeout(inviteTimer);
      if (state.role !== 'host' || !state.peer) return;
      const guest = payload.guest || {};
      state.peer = {
        clientId: String(guest.clientId || state.peer.clientId),
        name: String(guest.name || state.peer.name || '队友'),
        avatar: typeof guest.avatar === 'string' ? guest.avatar : state.peer.avatar,
        avatarFrame: global.Arena.avatarFrameOf(guest.avatarFrame),
        level: Number(guest.level) || state.peer.level || 1,
      };
      state.connected = true;
      state.lastPeerSeen = Date.now();
      emit('peer_joined', { peer: { ...state.peer } });
      emit('status', snapshot());
      return;
    }
    if (type === 'link_decline' && !state.connected) {
      if (state.role === 'host' && from === (state.peer && state.peer.clientId)) {
        emit('declined', Object.assign({}, payload || {}, { from }));
        reset();
      }
      return;
    }
    if (type === 'peer_left') {
      if (state.peer && from === state.peer.clientId) {
        state.connected = false;
        emit('peer_left', { from });
        if (state.linkId === msg.linkId) reset();
      }
      return;
    }
    if (!state.connected) return;
    state.lastPeerSeen = Date.now();
    if (type === 'battle_sync') {
      const rev = Number(payload.revision) || 0;
      if (rev && rev < state.revision) return;
      state.revision = rev;
    }
    emit('message', { type, payload, from });
  }

  function start() {
    if (started) return;
    started = true;
    state.ready = true;
    bindUnload();
    schedulePoll();
  }

  function stop() {
    started = false;
    if (pollTimer !== null) {
      clearTimeout(pollTimer);
      pollTimer = null;
    }
  }

  function bindUnload() {
    try {
      global.addEventListener('pagehide', () => {
        if (!state.role || !state.linkId) return;
        const self = selfProfile();
        if (!self.clientId) return;
        const body = JSON.stringify({ clientId: self.clientId, linkId: state.linkId });
        try {
          if (global.navigator && typeof global.navigator.sendBeacon === 'function' && typeof global.Blob === 'function') {
            global.navigator.sendBeacon(`${API_BASE}/link/leave`, new global.Blob([body], { type: 'application/json' }));
          }
        } catch (error) { /* ignore */ }
      });
    } catch (error) { /* ignore */ }
  }

  function sendAction(action) {
    if (!isGuest()) return Promise.resolve(null);
    return send('battle_action', action || {});
  }

  global.ArenaLik = {
    state,
    on,
    start,
    stop,
    invite,
    accept,
    decline,
    leave,
    reset,
    send,
    sendAction,
    pollOnce,
    isHost,
    isGuest,
    isConnected,
    isConnectedPeer,
    snapshot,
    selfClientId,
  };
})(window);
