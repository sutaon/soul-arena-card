/* ==========================================================================
   斗魂牌局 · 在线状态客户端（ArenaPresence）
   --------------------------------------------------------------------------
   经典脚本（非 ES Module），由 index.html 在 core.js 之后、ui.js 之前加载。
   提供：在线心跳 / 在线玩家列表 / 名称重名校验 / 改名占用 / 本地账号名册同步。
   后端为根目录 server.py 提供的 /api/* 接口。

   设计原则：
   * 所有 fetch 均带 1500ms AbortController 超时并 catch，任何失败都不会产生未捕获异常；
   * /api 不可用（python -m http.server、file:// 等）时自动降级为 available:false、online:[]；
   * 不修改 Arena.state，只读取 player 与 screen 来构造心跳；
   * 暴露 window.ArenaPresence = { state, start, stop, refresh, onChange, leave,
     checkName, claimName, syncNames }。
   ========================================================================== */
(function (global) {
  'use strict';

  // 按页面所在目录推导 API 前缀：根目录部署为 /api，子路径部署（如 /game/）为 /game/api。
  const API_BASE = (function () {
    try {
      const dir = String(global.location.pathname || '/').replace(/[^/]*$/, '').replace(/\/+$/, '');
      return `${dir}/api`;
    } catch (error) {
      return '/api';
    }
  })();
  const HEARTBEAT_MS = 2500;
  // 网络拥塞（例如选人界面一次加载大量头像）时心跳偶尔会超过 1.5 秒才返回；
  // 适当放宽超时，配合 8 秒的服务端 TTL，避免在线列表短暂掉线。
  const FETCH_TIMEOUT_MS = 5000;
  const CLIENT_ID_KEY = 'soulArena.clientId.v1';
  const ACCOUNTS_KEY = 'soulArena.accounts.v1';

  const SCREEN_PRESENCE_STATUS = {
    home: 'lobby',
    room: 'party',
    queue: 'queue',
    draft: 'queue',
    loading: 'queue',
    prep: 'ingame',
    battle: 'ingame',
    result: 'ingame',
  };

  const MESSAGE_OFFLINE_FILE = '当前通过 file:// 打开页面，在线服务不可用；请使用 启动游戏.bat 启动游戏。';
  const MESSAGE_OFFLINE = '无法连接在线服务，请检查网络后刷新页面重试。';
  const MESSAGE_UNSUPPORTED = '当前浏览器不支持在线服务请求。';
  const MESSAGE_BAD_RESPONSE = '在线服务响应格式异常。';
  const MESSAGE_NAME_TAKEN = '该召唤师名称已被占用，请换一个名字。';
  const DEFAULT_AVATAR = 'assets/profiles/5212.png';

  /* ----------------------------------------------------------------------
     公开状态
     ---------------------------------------------------------------------- */
  const state = {
    available: false,
    checked: false,
    online: [],
    selfClientId: '',
    error: null,
  };

  /* ----------------------------------------------------------------------
     基础工具
     ---------------------------------------------------------------------- */

  function isFileProtocol() {
    try {
      return Boolean(global.location && global.location.protocol === 'file:');
    } catch (error) {
      return false;
    }
  }

  function hasFetch() {
    return typeof global.fetch === 'function';
  }

  function isOkResponse(response) {
    if (!response) return false;
    if (response.ok === true) return true;
    if (response.ok === undefined) {
      const status = Number(response.status);
      return Number.isFinite(status) && status >= 200 && status < 300;
    }
    return false;
  }

  async function readJson(response) {
    if (!response || typeof response.json !== 'function') return null;
    try {
      const data = await response.json();
      return data && typeof data === 'object' ? data : null;
    } catch (error) {
      return null;
    }
  }

  /**
   * 超时覆盖响应头和完整 JSON 正文，避免改名请求收到响应头后一直等不到正文。
   */
  function fetchWithTimeout(url, options, timeoutMs = FETCH_TIMEOUT_MS) {
    return new Promise((resolve, reject) => {
      if (!hasFetch()) {
        reject(new Error('fetch unavailable'));
        return;
      }
      let controller = null;
      try {
        if (typeof global.AbortController === 'function') controller = new global.AbortController();
      } catch (error) {
        controller = null;
      }
      const opts = Object.assign({}, options || {});
      if (controller) opts.signal = controller.signal;

      let settled = false;
      let timer = null;
      const finish = (callback, value) => {
        if (settled) return;
        settled = true;
        if (timer !== null) {
          try { global.clearTimeout(timer); } catch (error) { /* ignore */ }
          timer = null;
        }
        callback(value);
      };

      timer = global.setTimeout(() => {
        try { if (controller) controller.abort(); } catch (error) { /* ignore */ }
        finish(reject, new Error('timeout'));
      }, timeoutMs);

      let pending;
      try {
        pending = global.fetch(url, opts);
      } catch (error) {
        finish(reject, error);
        return;
      }
      Promise.resolve(pending).then(async (response) => ({
        ok: isOkResponse(response), status: response?.status, data: await readJson(response),
      })).then(
        (result) => finish(resolve, result),
        (error) => finish(reject, error),
      );
    });
  }

  function clampText(value, maxLength) {
    if (typeof value !== 'string') return '';
    return value.length > maxLength ? value.slice(0, maxLength) : value;
  }

  /* ----------------------------------------------------------------------
     客户端标识（每个标签页一个，sessionStorage 不可用时退化为内存随机值）
     ---------------------------------------------------------------------- */

  function randomClientId() {
    try {
      if (global.crypto && typeof global.crypto.randomUUID === 'function') {
        return String(global.crypto.randomUUID());
      }
    } catch (error) { /* fall through */ }
    try {
      if (global.crypto && typeof global.crypto.getRandomValues === 'function') {
        const bytes = new Uint8Array(16);
        global.crypto.getRandomValues(bytes);
        return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
      }
    } catch (error) { /* fall through */ }
    return `client-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  }

  function loadClientId() {
    let stored = '';
    try {
      stored = String(global.sessionStorage.getItem(CLIENT_ID_KEY) || '').trim();
    } catch (error) {
      stored = '';
    }
    if (stored && stored.length <= 64) return stored;
    const generated = randomClientId().slice(0, 64);
    try {
      global.sessionStorage.setItem(CLIENT_ID_KEY, generated);
    } catch (error) {
      /* sessionStorage 不可用：使用本页内存中的随机值即可。 */
    }
    return generated;
  }

  state.selfClientId = loadClientId();

  /* ----------------------------------------------------------------------
     监听器与状态通知
     ---------------------------------------------------------------------- */

  const listeners = new Set();
  let lastSnapshot = '';

  function snapshot() {
    return JSON.stringify([state.available, state.checked, state.online, state.error]);
  }

  function publish() {
    const next = snapshot();
    if (next === lastSnapshot) return;
    lastSnapshot = next;
    Array.from(listeners).forEach((listener) => {
      try {
        listener(state);
      } catch (error) {
        /* 监听器自身的异常不能影响在线心跳。 */
      }
    });
  }

  function onChange(fn) {
    if (typeof fn !== 'function') return function noop() {};
    listeners.add(fn);
    let active = true;
    return function unsubscribe() {
      if (!active) return;
      active = false;
      listeners.delete(fn);
    };
  }

  /* ----------------------------------------------------------------------
     在线列表规范化
     ---------------------------------------------------------------------- */

  function normalizeOnline(raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    for (const item of raw) {
      if (!item || typeof item !== 'object' || typeof item.clientId !== 'string' || !item.clientId) continue;
      const level = Number(item.level);
      out.push({
        clientId: item.clientId,
        name: typeof item.name === 'string' ? item.name : '',
        avatar: typeof item.avatar === 'string' ? item.avatar : '',
        avatarFrame: global.Arena.avatarFrameOf(item.avatarFrame),
        level: Number.isFinite(level) ? level : 1,
        status: typeof item.status === 'string' ? item.status : 'lobby',
        accountId: item.accountId == null ? null : String(item.accountId),
      });
    }
    return out;
  }

  function setOnline(raw) {
    const next = normalizeOnline(raw);
    if (JSON.stringify(state.online) !== JSON.stringify(next)) state.online = next;
  }

  function applyOfflineState(message) {
    state.checked = true;
    state.available = false;
    state.error = message;
    setOnline([]);
  }

  /* ----------------------------------------------------------------------
     心跳
     ---------------------------------------------------------------------- */

  let intervalId = null;
  let started = false;
  let requestSeq = 0;
  let sentActive = false;
  let unloadBound = false;

  function statusForScreen(screen) {
    switch (screen) {
      case 'home': return 'lobby';
      case 'room': return 'party';
      case 'queue':
      case 'draft':
      case 'loading': return 'queue';
      case 'prep':
      case 'battle':
      case 'result': return 'ingame';
      default: return '';
    }
  }

  /** 从 Arena.state 读取并构造心跳请求体；不应发送时返回 null。 */
  function buildHeartbeatPayload() {
    const arena = global.Arena;
    const arenaState = arena && arena.state;
    if (!arenaState || !arenaState.player) return null;

    const status = statusForScreen(arenaState.screen);
    if (!status) return null;

    const player = arenaState.player;
    const name = (typeof player.name === 'string' ? player.name.trim() : '').slice(0, 32);
    if (!name) return null;

    let avatar = typeof player.avatar === 'string' ? player.avatar : '';
    // 服务端限制 avatar 最长 200 字符；超长（例如 data URL）时交给 UI 的默认头像兜底。
    if (avatar.length > 200) avatar = '';

    const numericLevel = Number(player.level);
    const level = Number.isFinite(numericLevel) ? numericLevel : 1;

    let accountId = null;
    if (player.accountId != null) {
      const text = String(player.accountId).trim();
      if (text) accountId = text.slice(0, 128);
    }

    return {
      clientId: state.selfClientId,
      name,
      avatar,
      avatarFrame: player.avatarFrame || '',
      level,
      status,
      accountId,
    };
  }

  function refreshInactive(seq) {
    const shouldLeave = sentActive;
    sentActive = false;
    setOnline([]);
    publish();
    if (shouldLeave) void leaveInternal();

    // 不发送在线心跳，只用轻量的健康检查感知服务是否可用（state.online 保持为空）。
    return fetchWithTimeout(`${API_BASE}/health`, { method: 'GET', cache: 'no-store', priority: 'low' })
      .then(async (response) => {
        let data = null;
        if (isOkResponse(response)) data = response.data;
        if (seq !== requestSeq) return state;
        if (isOkResponse(response) && data && data.ok === true) {
          state.checked = true;
          state.available = true;
          state.error = null;
        } else {
          state.checked = true;
          state.available = false;
          state.error = isOkResponse(response)
            ? MESSAGE_BAD_RESPONSE
            : `在线服务暂不可用（HTTP ${response && response.status ? response.status : '?'}）。`;
        }
        setOnline([]);
        publish();
        return state;
      })
      .catch(() => {
        if (seq !== requestSeq) return state;
        state.checked = true;
        state.available = false;
        state.error = MESSAGE_OFFLINE;
        setOnline([]);
        publish();
        return state;
      });
  }

  function sendHeartbeat(seq, payload) {
    sentActive = true;
    return fetchWithTimeout(`${API_BASE}/presence`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
      priority: 'low',
    })
      .then(async (response) => {
        let data = null;
        if (isOkResponse(response)) data = response.data;
        if (seq !== requestSeq) return state;
        if (isOkResponse(response) && data && data.ok === true && Array.isArray(data.online)) {
          state.checked = true;
          state.available = true;
          state.error = null;
          setOnline(data.online);
        } else {
          state.checked = true;
          state.available = false;
          state.error = isOkResponse(response)
            ? MESSAGE_BAD_RESPONSE
            : `在线服务暂不可用（HTTP ${response && response.status ? response.status : '?'}）。`;
          setOnline([]);
        }
        publish();
        return state;
      })
      .catch(() => {
        if (seq !== requestSeq) return state;
        state.checked = true;
        state.available = false;
        state.error = MESSAGE_OFFLINE;
        setOnline([]);
        publish();
        return state;
      });
  }

  /**
   * 立即发送一次心跳并返回 Promise（可 await）。
   * screen 为 login/未知或玩家名为空时不会 POST /api/presence，只做健康探测并保持 online 为空。
   */
  function refresh() {
    const seq = ++requestSeq;
    if (isFileProtocol() || !hasFetch()) {
      sentActive = false;
      applyOfflineState(isFileProtocol() ? MESSAGE_OFFLINE_FILE : MESSAGE_UNSUPPORTED);
      publish();
      return Promise.resolve(state);
    }
    const payload = buildHeartbeatPayload();
    if (!payload) return refreshInactive(seq);
    return sendHeartbeat(seq, payload);
  }

  /* ----------------------------------------------------------------------
     leave / 页面关闭
     ---------------------------------------------------------------------- */

  function leavePayload() {
    return JSON.stringify({ clientId: state.selfClientId });
  }

  function beaconLeave() {
    try {
      if (!global.navigator || typeof global.navigator.sendBeacon !== 'function' || typeof global.Blob !== 'function') {
        return false;
      }
      const blob = new global.Blob([leavePayload()], { type: 'application/json' });
      return global.navigator.sendBeacon(`${API_BASE}/presence/leave`, blob) === true;
    } catch (error) {
      return false;
    }
  }

  function postLeave() {
    if (isFileProtocol() || !hasFetch()) return Promise.resolve(false);
    return fetchWithTimeout(`${API_BASE}/presence/leave`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: leavePayload(),
      cache: 'no-store',
    })
      .then(async (response) => {
        if (!isOkResponse(response)) return false;
        const data = response.data;
        return Boolean(data && data.ok === true);
      })
      .catch(() => false);
  }

  function leaveInternal() {
    if (isFileProtocol()) return Promise.resolve(false);
    if (beaconLeave()) return Promise.resolve(true);
    return postLeave();
  }

  /**
   * 立即离开在线列表：优先 navigator.sendBeacon，退回 POST /api/presence/leave。
   * 同时把本地在线列表清空（下一次心跳若仍在发送状态会重新填充）。
   */
  function leave() {
    sentActive = false;
    if (state.online.length) {
      state.online = [];
      publish();
    }
    if (isFileProtocol()) return Promise.resolve(false);
    return leaveInternal();
  }

  function onPageHide() {
    if (isFileProtocol()) return;
    const body = leavePayload();
    try {
      if (global.navigator && typeof global.navigator.sendBeacon === 'function' && typeof global.Blob === 'function') {
        const blob = new global.Blob([body], { type: 'application/json' });
        const queued = global.navigator.sendBeacon(`${API_BASE}/presence/leave`, blob);
        if (queued) return;
      }
    } catch (error) { /* fall through */ }
    try {
      if (typeof global.fetch === 'function') {
        const pending = global.fetch(`${API_BASE}/presence/leave`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body,
          cache: 'no-store',
          keepalive: true,
        });
        if (pending && typeof pending.catch === 'function') pending.catch(() => {});
      }
    } catch (error) { /* 页面关闭阶段忽略所有异常 */ }
  }

  function bindUnload() {
    if (unloadBound) return;
    unloadBound = true;
    try {
      if (typeof global.addEventListener === 'function') global.addEventListener('pagehide', onPageHide);
    } catch (error) { /* ignore */ }
  }

  /* ----------------------------------------------------------------------
     start / stop
     ---------------------------------------------------------------------- */

  /**
   * 开始在线状态：立即心跳一次，之后每 2500ms 一次；同时尝试同步本地账号名册。
   * 可重复调用（幂等）：不会叠加多个定时器，但会立刻刷新一次状态。
   */
  function start() {
    bindUnload();
    if (!started) {
      started = true;
      if (intervalId === null) {
        intervalId = global.setInterval(() => { void refresh(); }, HEARTBEAT_MS);
      }
    }
    const heartbeat = refresh();
    void syncLocalNames();
    return heartbeat;
  }

  /** 停止心跳定时器（不自动 leave；退出登录时 UI 会另外调用 leave）。 */
  function stop() {
    if (intervalId !== null) {
      try { global.clearInterval(intervalId); } catch (error) { /* ignore */ }
      intervalId = null;
    }
    started = false;
  }

  /* ----------------------------------------------------------------------
     本地账号名册同步
     ---------------------------------------------------------------------- */

  function entryFromAccount(value, fallbackId) {
    if (typeof value === 'string') {
      const accountId = fallbackId == null ? '' : String(fallbackId).trim();
      const name = value.trim();
      return accountId && name ? { accountId, name } : null;
    }
    if (!value || typeof value !== 'object') return null;
    const rawId = value.accountId != null ? value.accountId : (value.id != null ? value.id : fallbackId);
    const accountId = rawId == null ? '' : String(rawId).trim();
    const rawName = value.name != null && value.name !== ''
      ? value.name
      : (value.displayName != null && value.displayName !== '' ? value.displayName : value.username);
    const name = typeof rawName === 'string' ? rawName.trim() : '';
    return accountId && name ? { accountId, name } : null;
  }

  function normalizeAuthAccountList(raw) {
    const out = [];
    if (Array.isArray(raw)) {
      for (const item of raw) {
        const entry = entryFromAccount(item, '');
        if (entry) out.push(entry);
      }
      return out;
    }
    if (raw && typeof raw === 'object') {
      if (Array.isArray(raw.accounts)) return normalizeAuthAccountList(raw.accounts);
      for (const key of Object.keys(raw)) {
        const entry = entryFromAccount(raw[key], key);
        if (entry) out.push(entry);
      }
    }
    return out;
  }

  function readStoredAccounts() {
    const out = [];
    try {
      const raw = global.localStorage.getItem(ACCOUNTS_KEY);
      if (!raw) return out;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return out;
      const values = Array.isArray(parsed) ? parsed : Object.keys(parsed).map((key) => parsed[key]);
      for (const account of values) {
        if (!account || typeof account !== 'object') continue;
        const rawId = account.id != null ? account.id : account.accountId;
        const accountId = rawId == null ? '' : String(rawId).trim();
        const rawName = account.displayName != null && account.displayName !== ''
          ? account.displayName
          : account.username;
        const name = typeof rawName === 'string' ? rawName.trim() : '';
        if (accountId && name) out.push({ accountId, name });
      }
    } catch (error) {
      /* localStorage 不可用或内容损坏：忽略，不影响在线心跳。 */
    }
    return out;
  }

  /** 合并 localStorage 名册与 ArenaAuth.listNames()（后者存在时覆盖同 accountId 的项）。 */
  function loadLocalAccounts() {
    const merged = new Map();
    for (const item of readStoredAccounts()) merged.set(item.accountId, { accountId: item.accountId, name: item.name });

    let authListPromise = null;
    try {
      const auth = global.ArenaAuth;
      if (auth && typeof auth.listNames === 'function') {
        authListPromise = Promise.resolve(auth.listNames()).then(normalizeAuthAccountList, () => []);
      }
    } catch (error) {
      authListPromise = null;
    }
    if (!authListPromise) return Promise.resolve(Array.from(merged.values()));
    return authListPromise.then((items) => {
      for (const item of items) merged.set(item.accountId, { accountId: item.accountId, name: item.name });
      return Array.from(merged.values());
    }).catch(() => Array.from(merged.values()));
  }

  function syncLocalNames() {
    return loadLocalAccounts()
      .then((accounts) => {
        if (!accounts.length) return { ok: true, reachable: state.available, claimed: 0, conflicts: [] };
        return syncNames(accounts).catch(() => ({ ok: false, reachable: false }));
      })
      .catch(() => ({ ok: false, reachable: false }));
  }

  /* ----------------------------------------------------------------------
     名称接口
     ---------------------------------------------------------------------- */

  function networkFailure() {
    return { reachable: false, available: false, reason: MESSAGE_OFFLINE };
  }

  /**
   * GET /api/names/check?name=...&accountId=...
   * 返回 { reachable, available, reason? }；网络失败 reachable:false，不抛异常。
   */
  function checkName(name, accountId) {
    if (isFileProtocol() || !hasFetch()) {
      return Promise.resolve({ reachable: false, available: false, reason: isFileProtocol() ? MESSAGE_OFFLINE_FILE : MESSAGE_UNSUPPORTED });
    }
    let url = `${API_BASE}/names/check?name=${encodeURIComponent(name == null ? '' : String(name))}`;
    if (accountId !== undefined && accountId !== null && String(accountId) !== '') {
      url += `&accountId=${encodeURIComponent(String(accountId))}`;
    }
    return fetchWithTimeout(url, { method: 'GET', cache: 'no-store', priority: 'high' }, 2200)
      .then(async (response) => {
        const data = response.data;
        if (data && data.ok === true && typeof data.available === 'boolean') {
          if (data.available === true) return { reachable: true, available: true };
          const reason = typeof data.reason === 'string' && data.reason
            ? data.reason
            : '该召唤师名称不可用。';
          return { reachable: true, available: false, reason };
        }
        if (data) {
          const reason = typeof data.reason === 'string' && data.reason
            ? data.reason
            : (typeof data.error === 'string' && data.error
              ? data.error
              : `名称校验失败（HTTP ${response && response.status ? response.status : '?'}）。`);
          return { reachable: true, available: false, reason };
        }
        return { reachable: false, available: false, reason: MESSAGE_OFFLINE };
      })
      .catch(() => networkFailure());
  }

  /** 成功后把本地在线列表里自己的名称同步成新名字，避免等下一次心跳才刷新好友栏。 */
  function applyClaimedName(accountId, name) {
    if (!state.online.length) return;
    let changed = false;
    const next = state.online.map((item) => {
      if (!item) return item;
      const mine = item.clientId === state.selfClientId
        || (accountId != null && item.accountId != null && String(item.accountId) === String(accountId));
      if (!mine || item.name === name) return item;
      changed = true;
      return Object.assign({}, item, { name });
    });
    if (changed) {
      state.online = next;
      publish();
    }
  }

  /**
   * POST /api/names/claim { accountId, name }
   * 返回 { ok, reachable, reason? }；409 重名时 reason 为服务端给出的中文原因。
   */
  function claimName(accountId, name) {
    if (isFileProtocol() || !hasFetch()) {
      return Promise.resolve({ ok: false, reachable: false, reason: isFileProtocol() ? MESSAGE_OFFLINE_FILE : MESSAGE_UNSUPPORTED });
    }
    const payload = {
      accountId: accountId == null ? '' : String(accountId),
      name: name == null ? '' : String(name),
    };
    return fetchWithTimeout(`${API_BASE}/names/claim`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
      priority: 'high',
    }, 2200)
      .then(async (response) => {
        const data = response.data;
        if (isOkResponse(response) && data && data.ok === true) {
          const claimedName = typeof data.name === 'string' && data.name ? data.name : payload.name;
          applyClaimedName(payload.accountId, claimedName);
          return { ok: true, reachable: true, name: claimedName };
        }
        if (data) {
          const reason = typeof data.reason === 'string' && data.reason
            ? data.reason
            : (typeof data.error === 'string' && data.error ? data.error : '改名失败，请稍后重试。');
          const result = { ok: false, reachable: true, reason };
          if (data.conflict === true) result.conflict = true;
          return result;
        }
        return { ok: false, reachable: false, reason: MESSAGE_OFFLINE };
      })
      .catch(() => ({ ok: false, reachable: false, reason: MESSAGE_OFFLINE }));
  }

  /**
   * POST /api/names/sync { accounts: [{ accountId, name }, ...] }
   * 返回 { ok, reachable }（成功时附带 claimed / conflicts）。
   */
  function syncNames(accounts) {
    if (isFileProtocol() || !hasFetch()) {
      return Promise.resolve({ ok: false, reachable: false });
    }
    if (!Array.isArray(accounts)) return Promise.resolve({ ok: false, reachable: false });
    const list = [];
    for (const item of accounts) {
      if (!item || typeof item !== 'object') continue;
      const rawId = item.accountId != null ? item.accountId : item.id;
      const accountId = rawId == null ? '' : String(rawId).trim();
      const name = typeof item.name === 'string' ? item.name : '';
      if (accountId && name) list.push({ accountId, name });
    }
    return fetchWithTimeout(`${API_BASE}/names/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accounts: list }),
      cache: 'no-store',
    })
      .then(async (response) => {
        const data = response.data;
        if (isOkResponse(response) && data && data.ok === true) {
          return {
            ok: true,
            reachable: true,
            claimed: Number.isFinite(Number(data.claimed)) ? Number(data.claimed) : 0,
            conflicts: Array.isArray(data.conflicts) ? data.conflicts : [],
          };
        }
        if (data) {
          return {
            ok: false,
            reachable: true,
            reason: typeof data.error === 'string' && data.error ? data.error : '同步名称失败。',
          };
        }
        return { ok: false, reachable: false };
      })
      .catch(() => ({ ok: false, reachable: false }));
  }

  /* ----------------------------------------------------------------------
     初始化与导出
     ---------------------------------------------------------------------- */

  lastSnapshot = snapshot();

  global.ArenaPresence = {
    state,
    start,
    stop,
    refresh,
    onChange,
    leave,
    checkName,
    claimName,
    syncNames,
  };
})(window);
