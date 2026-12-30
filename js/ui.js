/* ==========================================================================
   斗魂牌局 · SOUL ARENA v2 — 界面层
   登录 → 大厅 → 准备房间 → 匹配 → 选人 → 载入 → 战备（主宾/海克斯/铁砧/补给/对战）→ 3v3 → 结算
   ========================================================================== */
(function (global) {
  'use strict';

  const Arena = global.Arena;
  const D = global.ArenaData;
  const E = global.ArenaEngine;
  const C = global.ArenaCombat;
  const AI = global.ArenaAI;
  const U = Arena.util;
  const esc = U.escape;
  const avatarSrc = (value) => {
    const raw = typeof value === 'string' ? value : '';
    const match = raw.match(/^assets\/(profiles|champions)\/([\w-]+)\.png$/i);
    return match ? `assets/thumbs/${match[1]}/${match[2]}.webp` : esc(raw || 'assets/thumbs/profiles/5212.webp');
  };
  const Duel = global.ArenaDuel;
  const { turnKey, applyBattleMove, CHOICE_MS } = Duel;

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  const dom = {};
  const ui = {
    screen: 'screen-login',
    authMode: 'login',
    siteGate: false,
    timers: new Map(),
    audio: null,
    speed: 1,
    draft: { step: 'ban', banned: [], banPreview: null, preview: null, filter: 'all', search: '', locked: false, allyPicks: null, myTeam: null, rivals: [], allies: [], opponents: [] },
    friends: {
      home: { filter: 'online', search: '' },
      room: { filter: 'online', search: '' },
    },
    lobbyTeamName: '随机分配',
    queue: null,      // { members, others, found }
    accept: null,     // { players, remain, done }
    prepStep: null,   // 当前战备步骤：主宾 / 制作 / 海克斯 / 铁砧 / 对战
    prepAuto: null,   // 当前个人选择的剩余时间和提示
    shop: { hero: null, item: null, tab: 'items', detail: null, random: null, role: 'all', lastGain: null, sellSlot: null, lastSale: null }, // 补给商店：选中装备 / 分类 / 随机三选一 / 出售选中装备 / 最近一次出售撤回记录
    statsDetail: false,                 // 英雄属性：简洁 / 详细
    battleRunning: false,
    auto: false,
    lastRenderedLogId: null,
    selectedBattleHeroUid: null,
    hoverTipOn: false,
    guestPromptKey: '',
    spectatorMatchId: null,
    timeoutAutoToastUid: null,
  };

  const battleFxCleanupTimers = new WeakMap();
  let battleStageShakeTimer = null;
  let lastBattleImpactAudioAt = 0;
  let battleImpactSfxFallbackTimer = null;
  let pendingBattleImpactSfx = null;

  /* ----------------------------------------------------------------------
     helpers
     ---------------------------------------------------------------------- */
  function later(key, fn, ms) {
    clearTimer(key);
    const id = setTimeout(() => { ui.timers.delete(key); fn(); }, ms);
    ui.timers.set(key, id);
  }
  function every(key, fn, ms) {
    clearTimer(key);
    const id = setInterval(fn, ms);
    ui.timers.set(key, id);
  }
  function clearTimer(key) {
    if (ui.timers.has(key)) {
      clearTimeout(ui.timers.get(key));
      clearInterval(ui.timers.get(key));
      ui.timers.delete(key);
    }
  }
  function clearAllTimers() {
    ui.timers.forEach((id) => { clearTimeout(id); clearInterval(id); });
    ui.timers.clear();
  }
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms / (ui.speed || 1)));

  function ensureAudio() {
    if (ui.audio || !Arena.state.settings.sound) return;
    try {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) ui.audio = new Ctx();
    } catch (error) { ui.audio = null; }
  }
  function sfx(kind = 'click') {
    if (!Arena.state.settings.sound) return;
    ensureAudio();
    if (!ui.audio) return;
    const map = {
      click: [520, 0.04], card: [660, 0.06], hit: [180, 0.09],
      crit: [980, 0.14], win: [820, 0.16], lose: [140, 0.2], gold: [900, 0.07],
      countdown: [1040, 0.06], queue: [440, 0.08], matchFound: [880, 0.16],
    };
    const [freq, dur] = map[kind] || map.click;
    const startedAt = ui.audio.currentTime;
    const osc = ui.audio.createOscillator();
    const gain = ui.audio.createGain();
    osc.type = kind === 'hit' || kind === 'crit' ? 'triangle' : 'sine';
    osc.frequency.value = freq;
    if (kind === 'hit' || kind === 'crit') {
      osc.frequency.setValueAtTime(freq, startedAt);
      osc.frequency.exponentialRampToValueAtTime(kind === 'crit' ? 92 : 68, startedAt + dur);
      gain.gain.setValueAtTime(0.0001, startedAt);
      gain.gain.exponentialRampToValueAtTime(kind === 'crit' ? 0.048 : 0.031, startedAt + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, startedAt + dur + 0.025);
    } else {
      gain.gain.setValueAtTime(0.04, startedAt);
      gain.gain.exponentialRampToValueAtTime(0.0001, startedAt + dur);
    }
    osc.connect(gain).connect(ui.audio.destination);
    osc.start();
    osc.stop(startedAt + dur + 0.03);
    if (kind === 'crit') {
      const shimmer = ui.audio.createOscillator();
      const shimmerGain = ui.audio.createGain();
      shimmer.type = 'sine';
      shimmer.frequency.setValueAtTime(1540, startedAt);
      shimmer.frequency.exponentialRampToValueAtTime(420, startedAt + 0.07);
      shimmerGain.gain.setValueAtTime(0.0001, startedAt);
      shimmerGain.gain.exponentialRampToValueAtTime(0.018, startedAt + 0.004);
      shimmerGain.gain.exponentialRampToValueAtTime(0.0001, startedAt + 0.08);
      shimmer.connect(shimmerGain).connect(ui.audio.destination);
      shimmer.start(startedAt);
      shimmer.stop(startedAt + 0.09);
    }
  }

  function toast(text, duration = 2400) {
    const el = dom.toast;
    if (!el) return;
    el.textContent = text;
    el.classList.add('is-active');
    later('toast', () => el.classList.remove('is-active'), duration);
  }

  function closeModal() {
    if (dom.modalRoot) {
      dom.modalRoot.hidden = true;
      dom.modalRoot.innerHTML = '';
      renderPrepAuto();
    }
  }
  function openModal(html, options = {}) {
    if (!dom.modalRoot) return;
    dom.modalRoot.hidden = false;
    renderPrepAuto();
    dom.modalRoot.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-controls">${options.controls || ''}${options.dismissible === false ? '' : '<button class="ui-return" type="button" data-modal-close>关闭</button>'}</div>
      ${html}</div>`;
    const finish = () => {
      if (options.dismissible === false) return;
      if (typeof options.onClose === 'function') options.onClose();
      closeModal();
    };
    dom.modalRoot.querySelector('[data-modal-close]')?.addEventListener('click', finish);
    dom.modalRoot.onclick = (event) => {
      if (event.target === dom.modalRoot) finish();
    };
  }

  function showScreen(id) {
    if (id !== 'screen-prep' && ui.screen === 'screen-prep') clearPrepTimers();
    if (id !== 'screen-prep' && dom.shopApp && !dom.shopApp.hidden) {
      dom.shopApp.hidden = true;
      $('#screen-prep').inert = false;
    }
    ui.screen = id;
    $$('.screen').forEach((section) => section.classList.toggle('is-active', section.id === id));
    hideHoverTip();
    if (id !== 'screen-battle') {
      clearTimer('battleChoice');
      clearTimer('actionAck');
      pendingBattleAction = null;
      ui.battleRunning = false;
    }
    const map = {
      'screen-login': 'login', 'screen-home': 'home', 'screen-room': 'room', 'screen-queue': 'queue',
      'screen-draft': 'draft', 'screen-loading': 'loading', 'screen-prep': 'prep',
      'screen-store': 'home', 'screen-history': 'home', 'screen-battle': 'battle', 'screen-result': 'result',
    };
    Arena.state.screen = map[id] || id;
    renderPrepAuto();
  }

  /* ----------------------------------------------------------------------
     champion helpers
     ---------------------------------------------------------------------- */
  function champOf(id) { return D.CHAMPIONS[id]; }
  function itemOf(id) { return (D.ITEM_BY_ID || {})[id]; }
  function augOf(id, level) { return D.ARENA.augmentAtLevel(id, level); }
  function augLabel(aug) { return `${aug.level} / ${aug.maxLevel} 级`; }
  function augStarsHtml(level, maxLevel) {
    const max = Math.max(1, Number(maxLevel) || 1);
    const cur = Math.max(1, Math.min(max, Number(level) || 1));
    return `<span class="aug-stars" aria-label="${cur} 级 / 最高 ${max} 级">${Array.from({ length: max }, (_, i) => `<i class="${i < cur ? 'is-lit' : 'is-dim'}">${i < cur ? '★' : '☆'}</i>`).join('')}</span>`;
  }
  function augStarsText(level) {
    return '★'.repeat(Math.max(1, Number(level) || 1));
  }
  function augTipAttrs(aug, context = '') {
    return `data-hover-tip="augment" data-aug-id="${esc(aug.id)}" data-aug-rank="${aug.level}"${context ? ` data-aug-ctx="${esc(context)}"` : ''}`;
  }
  function cityOf(id) { return (ARENA().GUEST_BY_ID || {})[id] || (D.CITY_STATE_BY_ID || {})[id]; }
  function tierClass(tier) { return `tier-${tier}`; }

  /* ----------------------------------------------------------------------
     悬停详情：海克斯与装备等，鼠标停靠时显示完整属性说明
     ---------------------------------------------------------------------- */
  let hoverTipRect = null;
  let hoverTipRaf = 0;
  let pendingTipEvent = null;

  function applyHoverTipPosition(event) {
    const tip = dom.hoverTip;
    if (!tip || tip.hidden) return;
    const pad = 16;
    const rect = hoverTipRect || (hoverTipRect = tip.getBoundingClientRect());
    let x = event && Number.isFinite(event.clientX) ? event.clientX + pad : window.innerWidth / 2;
    let y = event && Number.isFinite(event.clientY) ? event.clientY + pad : window.innerHeight / 2;
    if (x + rect.width > window.innerWidth - 8) x = window.innerWidth - rect.width - 8;
    if (y + rect.height > window.innerHeight - 8) y = event && Number.isFinite(event.clientY) ? event.clientY - rect.height - pad : window.innerHeight - rect.height - 8;
    if (x < 8) x = 8;
    if (y < 8) y = 8;
    tip.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  }

  function positionHoverTip(event, immediate = false) {
    if (immediate) {
      pendingTipEvent = null;
      if (hoverTipRaf) { cancelAnimationFrame(hoverTipRaf); hoverTipRaf = 0; }
      applyHoverTipPosition(event);
      return;
    }
    pendingTipEvent = event;
    if (hoverTipRaf) return;
    hoverTipRaf = requestAnimationFrame(() => {
      hoverTipRaf = 0;
      if (pendingTipEvent) {
        applyHoverTipPosition(pendingTipEvent);
        pendingTipEvent = null;
      }
    });
  }

  function showHoverTip(html, event) {
    if (!dom.hoverTip || !html) return;
    const changed = dom.hoverTip.innerHTML !== html;
    if (changed) dom.hoverTip.innerHTML = html;
    if (dom.hoverTip.hidden || changed) {
      dom.hoverTip.hidden = false;
      hoverTipRect = dom.hoverTip.getBoundingClientRect();
    }
    ui.pointerX = event.clientX;
    ui.pointerY = event.clientY;
    ui.hoverTipOn = true;
    ui.hoverTarget = event.target.closest('[data-hover-tip]');
    document.body.classList.add('has-hover-tip');
    positionHoverTip(event, true);
  }

  function hideHoverTip() {
    ui.hoverTipOn = false;
    ui.hoverTarget = null;
    hoverTipRect = null;
    pendingTipEvent = null;
    if (hoverTipRaf) { cancelAnimationFrame(hoverTipRaf); hoverTipRaf = 0; }
    document.body.classList.remove('has-hover-tip');
    if (dom.hoverTip) {
      dom.hoverTip.hidden = true;
      dom.hoverTip.innerHTML = '';
    }
  }

  function augmentTierMeta(tier) {
    return (ARENA().TIERS || {})[tier] || ARENA().TIERS.gold || { name: tier, color: '#e6c15a', color2: '#8a6a24', en: String(tier || '').toUpperCase(), gem: '◆' };
  }

  function augmentHoverHtml(aug, context = '') {
    if (!aug) return '';
    const tier = augmentTierMeta(aug.tier);
    const inPrep = context === 'prep' || ui.screen === 'screen-prep';
    const attributes = Object.entries(aug.mods || {})
      .filter(([key, value]) => STAT_LABEL[key] && value)
      .map(([key, value]) => statText(key, value));
    const triggers = (aug.triggers || []).map((trigger) => trigger.text).filter(Boolean);
    const quest = aug.sacrifice
      ? [`献祭目标：${aug.sacrifice.rounds} 个战斗回合后获得 1 个额外的${augmentTierMeta(aug.sacrifice.tier).name}阶强化符文`]
      : [];
    const extra = aug.requiresGuest ? ['仅在指定主宾规则生效的对局中出现'] : [];
    if (/寄生突变/.test(context)) extra.push('该海克斯由【寄生突变】在本场战斗中临时突变而来，战斗结束后恢复为寄生突变。');
    const levelRows = inPrep && aug.maxLevel > 1
      ? `<div class="hover-tip-levels">${Array.from({ length: aug.maxLevel }, (_, idx) => {
          const lv = idx + 1;
          const isCur = lv === aug.level;
          if (isCur) {
            return `<div class="hover-tip-level-row is-current">
              <span class="hover-tip-level-tag">★${lv}</span>
              <span class="hover-tip-level-copy"><b>当前属性</b>：${esc(augmentCurrentAttrsText(aug))}</span>
              <em class="hover-tip-level-cur">当前</em>
            </div>`;
          }
          const delta = lv === 1 ? '基础效果' : augmentLevelDeltaText(aug.id, lv);
          return `<div class="hover-tip-level-row">
            <span class="hover-tip-level-tag">★${lv}</span>
            <span class="hover-tip-level-copy">${lv > aug.level ? '升至' : '达到'} ${lv} 级：${esc(delta)}</span>
          </div>`;
        }).join('')}</div>`
      : '';
    return `
      <div class="hover-tip-head" style="--tip-color:${tier.color}">
        ${aug.icon ? `<img src="${aug.icon}" alt="">` : `<i>${tier.gem}</i>`}
        <div>
          <small>${esc(tier.en)} · ${esc(tier.name)} · ${inPrep ? augStarsHtml(aug.level, aug.maxLevel) : augLabel(aug)}</small>
          <b>${esc(aug.name)}</b>
        </div>
      </div>
      <p class="hover-tip-desc">${aug.desc || ''}</p>
      ${levelRows}
      ${attributes.length ? `<ul class="hover-tip-stats">${attributes.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>` : ''}
      ${triggers.length ? `<p class="hover-tip-note">战斗触发：${esc(triggers.join(' · '))}</p>` : ''}
      ${quest.map((line) => `<p class="hover-tip-note">${esc(line)}</p>`).join('')}
      ${extra.map((line) => `<p class="hover-tip-note">${esc(line)}</p>`).join('')}`;
  }

  function augmentListHoverHtml(ids) {
    const levels = E.playerTeam(Arena.state.tournament).heroes[0].augmentLevels;
    const list = (ids || []).map(id => augOf(id, levels?.[id])).filter(Boolean);
    if (!list.length) return '<p class="hover-tip-empty">还没有海克斯强化</p>';
    return `<header class="hover-tip-title"><b>我的海克斯</b><small>${list.length} 枚 · 悬停查看单枚详情</small></header>
      ${list.map((aug) => {
        const tier = augmentTierMeta(aug.tier);
        return `<div class="hover-tip-row" style="--tip-color:${tier.color}">
          <span class="hover-tip-tier">${esc(tier.name)}</span>
          <b class="hover-tip-row-title">${aug.icon ? `<img class="hover-tip-aug-icon" src="${aug.icon}" alt="">` : ''}${esc(aug.name)} ${augStarsHtml(aug.level, aug.maxLevel)}</b>
          <p>${stripHtml(aug.desc)}</p>
        </div>`;
      }).join('')}`;
  }

  function itemTipAttrs(item) {
    return `data-hover-tip="item" data-item-id="${esc(item.id)}"`;
  }

  function itemStatLines(item) {
    return Object.entries(item.mods || item.stats || {})
      .filter(([key, value]) => STAT_LABEL[key] && value)
      .map(([key, value]) => statText(key, value));
  }

  function itemHoverHtml(item) {
    if (!item) return '';
    const stats = itemStatLines(item);
    const desc = stats.length ? (item.desc || '').replace(/^装备后获得[^。]*。/, '') : item.desc;
    return `<div class="hover-tip-head" style="--tip-color:${item.tier === 'prismatic' ? '#d59bff' : '#c8aa6e'}"><img src="${item.icon}" alt=""><div><small>${ITEM_TIER_LABEL[item.tier] || '装备'}</small><b>${esc(item.name)}</b></div></div>
      ${stats.length ? `<ul class="hover-tip-stats">${stats.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>` : ''}
      ${desc ? `<p class="hover-tip-desc">${desc}</p>` : ''}`;
  }

  function forgePayload(slot, name) {
    return {
      name: name || '',
      count: Number(slot && slot.forgeCount) || 0,
      ampAt: Number(slot && slot.forgeAmpAt) || 0,
      mods: (slot && slot.forgeMods) || {},
      amps: (slot && slot.forgeAmps) || [],
    };
  }

  function forgeDataAttrs(slot, name) {
    const payload = forgePayload(slot, name);
    return `data-hover-tip="forge" data-forge-name="${esc(payload.name)}" data-forge-count="${payload.count}" data-forge-amp-at="${payload.ampAt}" data-forge-mods="${esc(JSON.stringify(payload.mods))}" data-forge-amps="${esc(JSON.stringify(payload.amps))}"`;
  }

  function forgeHoverHtml(el) {
    const blade = ARENA().FORGE_BLADE || { name: '碎片之刃', icon: 'assets/forge-blade.svg', desc: '' };
    let mods = {};
    let amps = [];
    try { mods = JSON.parse(el.dataset.forgeMods || '{}') || {}; } catch (error) { mods = {}; }
    try { amps = JSON.parse(el.dataset.forgeAmps || '[]') || []; } catch (error) { amps = []; }
    const count = Number(el.dataset.forgeCount) || 0;
    const ampAt = Number(el.dataset.forgeAmpAt) || 0;
    const name = el.dataset.forgeName || '';
    const modLines = Object.keys(mods).filter((key) => STAT_LABEL[key] && mods[key]).map((key) => statText(key, mods[key]));
    const ampLines = amps.map((amp) => `${statLabel(amp.stat)} +${Math.round((amp.pct || 0) * 100)}%`);
    return `
      <div class="hover-tip-head" style="--tip-color:#d59bff">
        <img src="${blade.icon}" alt="">
        <div><small>锻体遗物 · 不占装备栏</small><b>${esc(blade.name)}${name ? ` · ${esc(name)}` : ''}</b></div>
      </div>
      <p class="hover-tip-desc">${blade.desc || '锻体增幅触发后出现的专属遗物。'}</p>
      <ul class="hover-tip-stats">
        <li>锻体次数 ${count}${ampAt ? ` / 第 ${ampAt} 次触发增幅` : ''}</li>
        ${modLines.length ? `<li>锻体属性：${esc(modLines.join(' · '))}</li>` : '<li>尚未积累锻体属性</li>'}
        ${ampLines.length ? `<li>锻体增幅：${esc(ampLines.join(' · '))}</li>` : ''}
      </ul>
      <p class="hover-tip-note">碎片之刃已生效，无法购买装备。</p>`;
  }

  /* ======================================================================
     LOGIN
     ====================================================================== */
  const LOGIN_REGIONS = [
    { name: '艾欧尼亚', ping: 23 },
    { name: '祖安', ping: 28 },
    { name: '诺克萨斯', ping: 26 },
    { name: '德玛西亚', ping: 25 },
    { name: '皮尔特沃夫', ping: 21 },
  ];
  const LOGIN_SPLASHES = ['ahri', 'yasuo', 'jinx', 'sett', 'lux', 'akali'];
  let loginRegionIndex = 0;

  function isDesktopClient() {
    return Boolean(global.ArenaDesktop && global.ArenaDesktop.isClient === true);
  }

  function showLogin() {
    if (global.ArenaPresence && typeof global.ArenaPresence.stop === 'function') global.ArenaPresence.stop();
    if (global.ArenaPresence && typeof global.ArenaPresence.leave === 'function') global.ArenaPresence.leave();
    showScreen('screen-login');
    if (dom.loginForm) dom.loginForm.hidden = false;
    if (dom.loginGate) dom.loginGate.hidden = true;
    ui.siteGate = false;
    if (dom.screenLogin) dom.screenLogin.classList.toggle('is-desktop-client', isDesktopClient());
    if (dom.loginClientNote) dom.loginClientNote.hidden = !isDesktopClient();
    if (dom.loginLegal && isDesktopClient()) {
      dom.loginLegal.textContent = '客户端与网页端共用同一账号。客户端账号可直接登录网站，游戏对战存档保存在此客户端中。';
    }
    if (dom.loginVersion && isDesktopClient()) {
      const version = global.ArenaDesktop.version || '1.0.1';
      dom.loginVersion.textContent = `Windows 客户端 · 版本 ${version}`;
    }
    const name = global.ArenaAuth && global.ArenaAuth.lastLoginName();
    if (dom.loginName) dom.loginName.value = name || Arena.state.player.name || '';
    if (dom.loginPassword) dom.loginPassword.value = '';
    if (dom.registerConfirm) dom.registerConfirm.value = '';
    setAuthMode('login');
  }

  /* ----------------------------------------------------------------------
     站点账号入口（可选，开源版默认关闭，使用本地账号流程）
     线上：已登录站点 → 直接以站点账号进入大厅；未登录 → 用站点登录/注册入口替换本地表单
     本地：取不到站点接口时，保持原来的本地账号流程
     ---------------------------------------------------------------------- */
  let siteAuthSnapshot = null;
  let authFlowSeq = 0;

  function siteProfileUrl() {
    const links = siteAuthSnapshot && siteAuthSnapshot.links;
    if (links && links.profile) return links.profile;
    if (global.ArenaSiteAuth && typeof global.ArenaSiteAuth.links === 'function') {
      const fallback = global.ArenaSiteAuth.links();
      if (fallback && fallback.profile) return fallback.profile;
    }
    return './';
  }

  function applySiteGate(snapshot) {
    const gateOn = !isDesktopClient() && Boolean(snapshot && snapshot.available && !snapshot.loggedIn);
    ui.siteGate = gateOn;
    if (dom.loginForm) dom.loginForm.hidden = gateOn;
    if (dom.loginGate) dom.loginGate.hidden = !gateOn;
    if (!gateOn) return;
    const links = (snapshot && snapshot.links) || {};
    if (dom.loginGateLogin && links.login) dom.loginGateLogin.href = links.login;
    if (dom.loginGateRegister && links.register) dom.loginGateRegister.href = links.register;
    if (dom.loginGateProfile && links.profile) dom.loginGateProfile.href = links.profile;
    if (dom.loginGateHome && links.home) dom.loginGateHome.href = links.home;
  }

  async function startAuthFlow() {
    const site = global.ArenaSiteAuth;
    const finishChecking = () => {
      if (dom.screenLogin) dom.screenLogin.classList.remove('is-auth-checking');
    };
    if (isDesktopClient()) {
      finishChecking();
      siteAuthSnapshot = { checked: true, available: false, loggedIn: false, client: true, links: {}, logout: '' };
      applySiteGate(siteAuthSnapshot);
      if (Arena.state.player.accountId) showHome();
      else showLogin();
      return;
    }
    if (!site || typeof site.check !== 'function') {
      finishChecking();
      if (Arena.state.player.accountId) showHome();
      else showLogin();
      return;
    }
    const seq = ++authFlowSeq;
    let snapshot = null;
    try { snapshot = await site.check(); } catch (error) { snapshot = null; }
    if (seq !== authFlowSeq) return;
    finishChecking();
    siteAuthSnapshot = snapshot;
    if (snapshot && snapshot.available) {
      if (snapshot.loggedIn && snapshot.user) {
        const bound = await global.ArenaAuth.loginWithSiteAccount(snapshot.user);
        if (seq !== authFlowSeq) return;
        if (bound && bound.ok) {
          Arena.applyAccount(bound.user);
          Arena.saveProfile();
          applySiteGate(snapshot);
          showHome();
          toast(`已使用站点账号「${bound.user.displayName}」进入斗魂牌局。`, 2600);
          return;
        }
        toast((bound && bound.reason) || '站点账号同步失败，请刷新页面重试。', 3600);
      }
      showLogin();
      applySiteGate(snapshot);
      return;
    }
    if (Arena.state.player.accountId) showHome();
    else showLogin();
  }

  function setAuthMode(mode) {
    ui.authMode = mode === 'register' ? 'register' : 'login';
    $$('[data-auth-tab]').forEach((button) => {
      const active = button.dataset.authTab === ui.authMode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    if (dom.registerConfirmField) dom.registerConfirmField.hidden = ui.authMode !== 'register';
    if (dom.registerConfirm) {
      dom.registerConfirm.disabled = ui.authMode !== 'register';
      dom.registerConfirm.required = ui.authMode === 'register';
      dom.registerConfirm.value = '';
    }
    if (dom.loginPassword) {
      dom.loginPassword.autocomplete = ui.authMode === 'register' ? 'new-password' : 'current-password';
      dom.loginPassword.placeholder = ui.authMode === 'register' ? '至少 8 个字符' : (isDesktopClient() ? '输入客户端账号密码' : '输入本地账号密码');
    }
    if (dom.loginTitle) {
      dom.loginTitle.textContent = isDesktopClient()
        ? (ui.authMode === 'register' ? '创建客户端账号' : '登录客户端账号')
        : (ui.authMode === 'register' ? '创建本地账号' : '登录斗魂服务器');
    }
    if (dom.loginPanelSub) {
      dom.loginPanelSub.textContent = isDesktopClient()
        ? 'Windows 客户端与网页端共用账号 · 对战进度保存在此客户端'
        : '创建本地账号 · 进度保存在此浏览器';
    }
    if (dom.loginSubmitLabel) dom.loginSubmitLabel.textContent = ui.authMode === 'register' ? '注册并进入' : '登录';
  }

  async function submitLogin(event) {
    event.preventDefault();
    const username = dom.loginName ? dom.loginName.value : '';
    const password = dom.loginPassword ? dom.loginPassword.value : '';
    const remember = !dom.loginRemember || dom.loginRemember.checked;
    let result;
    if (ui.authMode === 'register') {
      if (password !== (dom.registerConfirm ? dom.registerConfirm.value : '')) {
        toast('两次输入的密码不一致。');
        return;
      }
      result = await global.ArenaAuth.register({ username, password, remember });
    } else {
      result = await global.ArenaAuth.login({ username, password, remember });
    }
    if (!result.ok) {
      toast(result.reason || (ui.authMode === 'register' ? '注册失败。' : '登录失败。'), 3200);
      return;
    }
    Arena.applyAccount(result.user);
    if (dom.loginPassword) dom.loginPassword.value = '';
    if (dom.registerConfirm) dom.registerConfirm.value = '';
    Arena.saveProfile();
    sfx('click');
    showHome();
    toast(isDesktopClient()
      ? (ui.authMode === 'register' ? '账号创建完成，可用同一账号登录网站。' : '客户端登录成功。')
      : (ui.authMode === 'register' ? '本地账号创建完成。' : '登录成功。'));
  }

  function loginAsGuest() {
    global.ArenaAuth.logout();
    Arena.clearAccount();
    const typed = dom.loginName ? dom.loginName.value : '';
    let name = '访客';
    if (typed && typed.trim()) {
      const check = global.ArenaAuth.validateName(typed);
      if (check.ok) name = check.name;
      else toast(`${check.reason} 已使用默认访客名称。`, 3200);
    }
    Arena.state.player.name = name;
    Arena.saveProfile();
    showHome();
  }

  // 头像库：7 个原有头像 + 36 个 Data Dragon 官方召唤师图标（16.23.1）
  const AVATAR_LIBRARY = [
    ['29', '默认图标'], ['588', '圣诞鹿角'], ['4568', '极地白熊'], ['4569', '魄罗之群'],
    ['4581', '企鹅先生'], ['5212', '魔女之帽'], ['907', '披甲守卫'],
    ['6260', '头号粉丝魄罗'], ['6261', '瞌睡魄罗'], ['6262', '迟到魄罗'], ['6263', '跳舞魄罗'],
    ['6266', '兴奋魄罗'], ['6305', '金铲铲魄罗'], ['6542', '福运魄罗'], ['6624', '龙舟魄罗'],
    ['6830', '福气魄罗'], ['7142', '魄罗发射器'], ['7249', '奖杯魄罗'], ['7091', '魄罗出击'],
    ['6269', '斗魂角斗士·白银'], ['6270', '斗魂角斗士·黄金'], ['6271', '斗魂角斗士'],
    ['6730', '冠军团子蜂'], ['6618', '冠军鸭嘴兽'], ['6304', '冠军刀锋犬'],
    ['6631', '企鹅规划师'], ['7092', '盖伦企鹅'], ['10002', 'Q版佐伊'],
    ['10001', '青花瓷Q版伊泽瑞尔'], ['10005', '超级巨星'], ['6686', '赛博猫猫悠米'],
    ['6683', '战斗兔女郎厄运小姐'], ['6689', '战斗兔女郎奥罗拉'], ['6943', '星月小猫'],
    ['7353', '咖啡甜心妮蔻'], ['7354', '咖啡甜心佐伊'], ['7159', '小鸭子'],
    ['6352', '胖胖龙奶茶'], ['5903', '灵魂战士神眼'], ['5930', '灵魂果汁'],
    ['7135', '斗魂竞技场精英'], ['6815', 'GG!'], ['6727', '星云'],
  ].map(([id, name]) => ({ file: `assets/profiles/${id}.png`, name }));

  // 商城限定头像（Data Dragon 16.24.1 官方召唤师图标）：800 蓝色精粹永久解锁，可随时切换。
  const PAID_AVATAR_PRICE = 800;
  const PAID_AVATAR_LIBRARY = [
    { id: '7314', file: 'assets/profiles/7314.png', name: '星界龙神' },
    { id: '7320', file: 'assets/profiles/7320.png', name: '永夜剑魔' },
    { id: '7331', file: 'assets/profiles/7331.png', name: '斗魂暗影徽记' },
    { id: '7332', file: 'assets/profiles/7332.png', name: '斗魂角斗王冠' },
    { id: '7340', file: 'assets/profiles/7340.png', name: '熊猫宗师' },
    { id: '7341', file: 'assets/profiles/7341.png', name: '未来电音' },
    { id: '7364', file: 'assets/profiles/7364.png', name: '翡翠星核' },
    { id: '7370', file: 'assets/profiles/7370.png', name: '冰渊星晶' },
  ];
  const ownedPaidAvatarIds = (player) => new Set((Array.isArray(player && player.ownedAvatars) ? player.ownedAvatars : []).map(String));

  const RENAME_CARD_PRICE = 4900;
  const STORE_GOODS = {
    'rename-card': {
      id: 'rename-card', name: '改名卡', price: RENAME_CARD_PRICE,
      art: 'assets/store/rename-card.svg',
      desc: '购买后请前往个人资料页，点击名字旁的「改名卡×n」图标修改召唤师名称；确认改名成功消耗 1 张。',
    },
  };

  // 个人资料只展示已解锁的召唤师图标：免费图标 + 斗魂商城已购买珍藏图标，未购买的不显示。
  function profileAvatarGridHtml() {
    const owned = ownedPaidAvatarIds(Arena.state.player);
    const free = AVATAR_LIBRARY.map((entry) => `
      <button class="profile-avatar-option" type="button" data-profile-avatar="${esc(entry.file)}" title="${esc(entry.name)}" aria-label="选择头像：${esc(entry.name)}">
        <img src="${avatarSrc(entry.file)}" loading="lazy" decoding="async" alt="">
      </button>`).join('');
    const paid = PAID_AVATAR_LIBRARY.filter((entry) => owned.has(entry.id)).map((entry) => `
      <button class="profile-avatar-option is-paid is-owned" type="button" data-profile-avatar="${esc(entry.file)}" data-paid-avatar="${esc(entry.id)}" title="${esc(entry.name)}" aria-label="选择头像：${esc(entry.name)}">
        <img src="${avatarSrc(entry.file)}" loading="lazy" decoding="async" alt="">
        <span class="profile-avatar-badge">珍藏</span>
      </button>`).join('');
    return free + paid;
  }

  function kdaText(stats) {
    return stats ? [stats.kills, stats.deaths, stats.assists].map(n => Number(n) || 0).join('/') : '—';
  }

  function historyLoadout(hero) {
    const items = (hero?.items || []).slice();
    const prism = hero?.prismatic?.id || hero?.prismatic;
    if (prism && !items.some(id => String(id) === String(prism))) items.unshift(prism);
    const gear = items.map(id => {
      const item = itemOf(id);
      return item ? `<span class="history-icon tier-${esc(item.tier)}" ${itemTipAttrs(item)}><img src="${esc(item.icon)}" alt="${esc(item.name)}"></span>` : '';
    });
    const blade = ARENA().FORGE_BLADE;
    if (hero?.forgeBlade && blade) gear.push(`<span class="history-icon tier-prismatic" title="${esc(blade.name)}"><img src="${esc(blade.icon)}" alt="${esc(blade.name)}"></span>`);
    const augments = (hero?.augments || []).map(id => {
      const aug = augOf(id, hero.augmentLevels?.[id]);
      return aug ? `<span class="history-icon is-aug tier-${esc(aug.tier)}" ${augTipAttrs(aug)}><img src="${esc(aug.icon)}" alt="${esc(aug.name)}">${aug.level > 1 ? `<small>${Number(aug.level)}</small>` : ''}</span>` : '';
    });
    const group = (label, icons, count) => `<span class="history-icons" aria-label="${label}">${icons.join('')}${'<span class="history-icon is-empty" aria-hidden="true"></span>'.repeat(Math.max(0, count - icons.length))}</span>`;
    return group('装备', gear, 6) + group('海克斯', augments, 4);
  }

  function historyFace(hero) {
    const champ = champOf(hero?.champId);
    const name = champ?.name || hero?.name || '—';
    return `<span class="history-face">${champ?.portrait ? `<img src="${esc(champ.portrait)}" alt="${esc(name)}">` : ''}<b>${esc(name)}</b></span>`;
  }

  function historyTeamsHtml(entry) {
    const fields = ['damage', 'taken', 'healing', 'shielding'];
    const complete = entry.teams?.length === 6 && entry.teams.every(team => team.heroes?.some(h => h.matchStats));
    const teams = complete ? entry.teams : [
      { rank: entry.place, name: '我方', isPlayer: true, heroes: [entry.self, ...(entry.teammates || [])].filter(Boolean) },
      { name: entry.opponentName || '对手', heroes: entry.enemies || [] },
    ].filter(team => team.heroes.length);
    const blocks = teams.map(team => {
      const hp = Math.max(0, Number(team.hp) || 0);
      const rows = team.heroes.map(hero => {
        const mine = hero.isSelf || hero === entry.self;
        const stats = hero.matchStats || {};
        return `<div class="history-stats-row${mine ? ' is-self' : ''}">
          ${historyFace(hero)}<strong>${kdaText(hero.matchStats || (mine && entry.kda) || hero)}</strong>${historyLoadout(hero)}
          ${fields.map(f => `<span>${stats[f] == null ? '—' : U.num(stats[f])}</span>`).join('')}
        </div>`;
      }).join('');
      return `<section class="history-team ${team.isPlayer ? 'is-mine' : ''}" data-rank="${Number(team.rank) || 0}">
        <div class="history-team-info">
          <strong>${team.rank ? `第 ${Number(team.rank)} 名` : '—'}</strong>
          <b>${esc(team.name)}${team.isPlayer ? '<small>我方</small>' : ''}</b>
          ${team.hp != null ? `<span><i style="--hp:${Math.min(100,hp)}%"></i>${team.surrendered ? '投降' : `${hp} HP`}</span>` : ''}
        </div>
        <div class="history-lineup">${rows}</div>
      </section>`;
    }).join('');
    return `${complete ? '' : '<p class="history-legacy">旧版仅保存了我方和最后一支对手的数据</p>'}
      <div class="history-table">
        <div class="history-columns"><span>最终排名</span><div class="history-stats-row"><span>英雄</span><span>KDA</span><span>装备</span><span>海克斯</span><span>伤害</span><span>承伤</span><span>治疗</span><span>护盾</span></div></div>
        ${blocks}
      </div>`;
  }

  function showHistory() {
    const root = $('#screen-history');
    const origin = ui.screen;
    closeModal();
    const { games, wins, history } = Arena.normalizeRecord(Arena.state.record);
    const rate = games ? Math.min(100, wins * 100 / games) : 0;
    const cards = history.map((entry, index) => {
      const won = entry.place === 1;
      const time = entry.at ? new Date(entry.at).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }) : '';
      return `<button type="button" class="history-pick ${won ? 'is-win' : 'is-loss'}" aria-pressed="${index === 0}" data-match="${index}">
        ${historyFace(entry.self)}
        <span class="history-verdict">${entry.outcome === 'surrender' ? '投降' : won ? '胜利' : '失败'} · 第 ${Number(entry.place) || '—'} 名</span>
        <time>${esc(time)}</time><strong>KDA　${kdaText(entry.kda || entry.self)}</strong>
      </button>`;
    }).join('');
    root.innerHTML = `<header class="history-header">
      <span class="history-avatar"><img src="${esc(Arena.state.player.avatar || Arena.PLAYER_AVATAR)}" alt=""></span>
      <h1 id="history-title">对战记录</h1>
      <div class="history-rate"><i style="--win:${rate}%"></i><span>历史胜率</span><strong>${games ? rate.toFixed(1).replace(/\.0$/, '') + '%' : '—'}</strong></div>
      <span class="history-summary">${U.num(games)} 局　<b>${U.num(wins)} 次夺冠</b></span>
      <button class="ui-return" type="button" data-history-back>${origin === 'screen-room' ? '返回房间' : origin === 'screen-result' ? '返回结算' : '返回大厅'}</button>
    </header>
    ${history.length ? `<main class="history-layout">
      <aside><h2>最近 5 局</h2><div class="history-list">${cards}</div></aside>
      <div class="history-board" aria-label="最终战绩">${historyTeamsHtml(history[0])}</div>
    </main>` : '<div class="history-empty"><b>暂无对战记录</b><span>完成一局后可以在这里查看六队战绩</span></div>'}`;
    showScreen(root.id);
    $('[data-history-back]', root).onclick = () => {
      if (origin === 'screen-room' || origin === 'screen-result') showScreen(origin);
      else showHome();
    };
    $$('.history-pick', root).forEach(button => button.onclick = () => {
      $$('.history-pick', root).forEach(el => el.setAttribute('aria-pressed', String(el === button)));
      const board = $('.history-board', root);
      board.innerHTML = historyTeamsHtml(history[button.dataset.match]);
      board.scrollTop = 0;
      board.scrollLeft = 0;
      hideHoverTip();
    });
  }

  const profileTabs = [
    ['avatar', '选择召唤师图标'],
    ['avatarFrame', '头像框'],
    ['clickEffect', '点击特效'],
  ];

  function profileCosmeticsHtml(type, player) {
    const frame = type === 'avatarFrame';
    const owned = id => player.ownedCosmetics.includes(id);
    const items = COSMETICS.filter(item => item.type === type)
      .sort((a,b) => Number(owned(b.id)) - Number(owned(a.id)));
    const empty = { id: '', name: frame ? '无头像框' : '无点击特效' };
    return [empty, ...items].map(item => {
      const locked = item.id && !owned(item.id);
      const art = frame
        ? `<img class="${item.id ? 'cosmetic-portrait' : 'plain-portrait'}" src="${esc(player.avatar || Arena.PLAYER_AVATAR)}" alt="">`
        : `<span class="profile-effect-icon" aria-hidden="true">${item.glyph || '∅'}</span>`;
      const state = locked ? '未解锁' : player[type] === item.id ? '使用中' : item.id ? '已拥有' : '默认';
      return `<button type="button" class="profile-look skin-${item.id || 'plain'}"
          data-look="${item.id}" ${locked ? 'disabled' : ''}>
        <span class="profile-look-art">${art}</span>
        <span class="profile-look-copy">
          <b>${item.name}</b>
          <small>${item.tier ? `<em>${item.tier}</em>` : ''}${state}</small>
        </span>
      </button>`;
    }).join('');
  }

  function openProfileModal(initialTab = 'avatar') {
    const account = global.ArenaAuth.currentUser();
    const player = Arena.state.player;
    const renameCards = Math.max(0, Number(player.renameCards) || 0);
    const canRename = renameCards > 0;
    const siteBound = Boolean(account && account.siteUserId);
    const accountNote = siteBound
      ? `站点账号 · 昵称与密码在 <a href="${esc(siteProfileUrl())}" target="_blank" rel="noopener">个人资料设置</a> 中管理`
      : (account ? '本地账号 · 进度保存在此浏览器' : '访客资料 · 保存在此浏览器');
    openModal(`
      <section class="profile-modal">
        <p class="eyebrow">SUMMONER PROFILE</p>
        <h2>个人资料<button type="button" class="profile-history-jump">对战记录 →</button></h2>
        <p class="profile-account-note"><span>${accountNote}</span></p>
        <form id="profile-form">
          <div class="profile-edit-head">
            <img id="profile-avatar-preview" src="${esc(player.avatar || Arena.PLAYER_AVATAR)}" alt="头像预览">
            <div class="profile-identity">
              <span class="profile-identity-label">召唤师名称</span>
              <div class="profile-name-row" id="profile-name-row">
                <p class="profile-name-value" id="profile-display-name-text">${esc(player.name)}</p>
                <button class="profile-rename-card ${canRename ? '' : 'is-empty'}" id="btn-profile-rename" type="button" title="${canRename ? `点击改名卡修改名称（剩余 ${renameCards} 张）` : '没有改名卡：可在斗魂商城用蓝色精粹购买'}" aria-label="改名卡×${renameCards}，点击改名">
                  <img src="assets/store/rename-card.svg" alt="">
                  <span>改名卡×${renameCards}</span>
                </button>
              </div>
              <div class="profile-name-edit" id="profile-name-edit" hidden>
                <input id="profile-display-name" type="text" minlength="2" maxlength="16" value="${esc(player.name)}" placeholder="2–16 位中文、英文或数字" autocomplete="off" spellcheck="false" aria-label="新召唤师名称">
                <div class="profile-name-edit-actions">
                  <button class="btn btn-gold btn-small" id="btn-profile-rename-confirm" type="button">确定改名</button>
                  <button class="btn btn-ghost btn-small" id="btn-profile-rename-cancel" type="button">取消</button>
                </div>
              </div>
              <small class="profile-name-hint">名字只能使用中文、英文字母和数字（2–16 位），不能包含空格或特殊字符；改名成功消耗 1 张改名卡。</small>
              <p class="profile-name-error" id="profile-name-error" hidden></p>
            </div>
          </div>
          <div class="profile-avatar-picker">
            <div class="profile-avatar-picker-head">
              <div class="profile-tabs" role="tablist" aria-label="个性装扮">
                ${profileTabs.map(([type, label]) => `<button type="button" role="tab" id="profile-tab-${type}" data-profile-tab="${type}" aria-controls="profile-panel-${type}">${label}</button>`).join('')}
              </div>
              <span class="profile-avatar-count"></span>
            </div>
            ${profileTabs.map(([type]) => `<div id="profile-panel-${type}" role="tabpanel" aria-labelledby="profile-tab-${type}" hidden>
              ${type === 'avatar'
                ? `<div class="profile-avatar-grid" id="profile-avatar-grid">${profileAvatarGridHtml()}</div>`
                : `<div class="profile-looks" data-looks="${type}">${profileCosmeticsHtml(type,player)}</div>`}
            </div>`).join('')}
          </div>
          <div class="profile-actions">
            <button class="btn btn-gold" type="submit">保存装扮</button>
          </div>
        </form>
      </section>`, { controls: '<button class="account-logout" type="button" data-profile-logout>退出登录</button>' });

    const root = dom.modalRoot;
    $('.profile-history-jump', root).addEventListener('click', showHistory);
    let renaming = false;
    const preview = $('#profile-avatar-preview', root);
    const draft = { avatar: player.avatar || Arena.PLAYER_AVATAR, avatarFrame: player.avatarFrame || '', clickEffect: player.clickEffect || '' };
    const tabs = $$('[data-profile-tab]', root);
    const picker = $('.profile-avatar-picker', root);
    const activate = type => {
      for (const tab of tabs) {
        const active = tab.dataset.profileTab === type;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        $('#' + tab.getAttribute('aria-controls'), root).hidden = !active;
      }
      const owned = COSMETICS.filter(c => c.type === type && player.ownedCosmetics.includes(c.id));
      const hint = type === 'clickEffect' ? '点击预览' : '点击试戴';
      $('.profile-avatar-count', root).textContent = type === 'avatar'
        ? `${AVATAR_LIBRARY.length} 个免费图标 · 已拥有 ${ownedPaidAvatarIds(player).size} 个商城珍藏`
        : `已拥有 ${owned.length} 款 · ${owned.length ? hint : '可在商城解锁'}`;
    };
    tabs.forEach((tab, i) => {
      tab.onclick = () => activate(tab.dataset.profileTab);
      tab.onkeydown = event => {
        const next = { ArrowLeft: (i + tabs.length - 1) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        tabs[next].focus();
        activate(tabs[next].dataset.profileTab);
      };
    });
    const updatePreview = () => {
      for (const img of [preview, ...$$('.profile-look-art img', picker)]) {
        if (img.getAttribute('src') !== draft.avatar) img.src = draft.avatar;
      }
      if (draft.avatarFrame) preview.dataset.playerFrame = draft.avatarFrame;
      else delete preview.dataset.playerFrame;
      for (const btn of $$('[data-profile-avatar], [data-look]', picker)) {
        const group = btn.closest('[data-looks]');
        const selected = group ? draft[group.dataset.looks] === btn.dataset.look : draft.avatar === btn.dataset.profileAvatar;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      }
    };
    picker.addEventListener('click', event => {
      const btn = event.target.closest('[data-profile-avatar], [data-look]');
      if (!btn || btn.disabled) return;
      if (btn.dataset.profileAvatar) draft.avatar = btn.dataset.profileAvatar;
      else {
        const type = btn.closest('[data-looks]').dataset.looks;
        const id = btn.dataset.look;
        const item = COSMETICS.find(c => c.type === type && c.id === id);
        if (id && (!item || !player.ownedCosmetics.includes(id))) return;
        draft[type] = id;
        if (item && type === 'clickEffect') {
          const box = $('.profile-look-art',btn).getBoundingClientRect();
          burst(item, box.left + box.width / 2, box.top + box.height / 2);
        }
      }
      updatePreview();
    });
    activate(initialTab);
    updatePreview();

    const nameRow = $('#profile-name-row', root);
    const nameEdit = $('#profile-name-edit', root);
    const nameInput = $('#profile-display-name', root);
    const nameText = $('#profile-display-name-text', root);
    const renameCard = $('#btn-profile-rename', root);
    const nameError = $('#profile-name-error', root);
    const confirmBtn = $('#btn-profile-rename-confirm', root);
    const cancelBtn = $('#btn-profile-rename-cancel', root);
    const setRenameError = (message) => {
      if (!nameError) return;
      nameError.hidden = !message;
      nameError.textContent = message || '';
    };
    const syncRenameBadge = () => {
      const count = Math.max(0, Number(player.renameCards) || 0);
      if (renameCard) {
        const label = renameCard.querySelector('span');
        if (label) label.textContent = `改名卡×${count}`;
        renameCard.classList.toggle('is-empty', count <= 0);
        renameCard.title = count > 0 ? `点击改名卡修改名称（剩余 ${count} 张）` : '没有改名卡：可在斗魂商城用蓝色精粹购买';
        renameCard.setAttribute('aria-label', `改名卡×${count}，点击改名`);
      }
    };
    const enterRename = () => {
      if ((Number(player.renameCards) || 0) <= 0) {
        toast('没有改名卡：请先在「斗魂商城」用蓝色精粹购买。', 3200);
        return;
      }
      renaming = true;
      if (nameRow) nameRow.hidden = true;
      if (nameEdit) nameEdit.hidden = false;
      if (nameInput) { nameInput.value = player.name; nameInput.focus(); nameInput.select(); }
      setRenameError('');
    };
    const exitRename = () => {
      renaming = false;
      if (nameEdit) nameEdit.hidden = true;
      if (nameRow) nameRow.hidden = false;
      setRenameError('');
    };
    renameCard?.addEventListener('click', enterRename);
    cancelBtn?.addEventListener('click', exitRename);
    nameInput?.addEventListener('input', () => setRenameError(''));

    const confirmRename = async () => {
      if (!renaming || confirmBtn?.disabled) return;
      const owned = Math.max(0, Number(player.renameCards) || 0);
      if (owned <= 0) { setRenameError('改名卡不足，请先在斗魂商城购买。'); return; }
      const raw = nameInput ? nameInput.value : '';
      const valid = global.ArenaAuth.validateName(raw);
      if (!valid.ok) { setRenameError(valid.reason); nameInput?.focus(); return; }
      if (valid.name === player.name) { setRenameError('新名称与当前名称相同，无需改名。'); nameInput?.focus(); return; }
      if (confirmBtn) { confirmBtn.disabled = true; confirmBtn.textContent = '正在改名…'; }
      if (cancelBtn) cancelBtn.disabled = true;
      if (nameInput) nameInput.readOnly = true;
      try {
        if (account) {
          // 本地账号：重新索引账号（旧名释放）、校验本地 + 服务器重名，再改名。
          const saved = await global.ArenaAuth.renameAccount(valid.name);
          if (!saved.ok) { setRenameError(saved.reason || '改名失败，请稍后重试。'); return; }
        } else {
          const checked = await global.ArenaAuth.checkName(valid.name, null);
          if (checked.source === 'local' && /^https?:$/.test(location.protocol) && checked.available) {
            setRenameError('名称服务暂时无法连接，请重试。改名卡未扣除。');
            return;
          }
          if (!checked.ok || !checked.available) { setRenameError(checked.reason || '这个名称不可用，请换一个。'); return; }
        }
        player.renameCards = Math.max(0, owned - 1);
        player.name = valid.name;
        Arena.saveProfile();
        if (nameText) nameText.textContent = valid.name;
        syncRenameBadge();
        exitRename();
        void global.ArenaPresence?.refresh();
        if (linkIsHost()) broadcastLinkRoom();
        if (linkIsGuest()) void linkSend('room_action', { action: 'rename', name: valid.name });
        if (dom.homePlayerName) dom.homePlayerName.textContent = valid.name;
        renderPartyBar();
        const roomName = $('#room-player-name');
        if (roomName) roomName.textContent = valid.name;
        toast(`改名成功，已消耗 1 张改名卡（剩余 ${player.renameCards} 张）。`, 3000);
      } finally {
        if (confirmBtn) { confirmBtn.disabled = false; confirmBtn.textContent = '确定改名'; }
        if (cancelBtn) cancelBtn.disabled = false;
        if (nameInput) nameInput.readOnly = false;
      }
    };
    confirmBtn?.addEventListener('click', confirmRename);

    $('#profile-form', root)?.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (renaming) { await confirmRename(); return; }
      const previous = { avatar: player.avatar, avatarFrame: player.avatarFrame, clickEffect: player.clickEffect };
      const changeAvatar = account && draft.avatar !== previous.avatar;
      if (changeAvatar) {
        const saved = global.ArenaAuth.updateProfile({ avatar: draft.avatar });
        if (!saved.ok) { toast(saved.reason || '头像保存失败。'); return; }
      }
      Object.assign(player, draft);
      if (!Arena.saveProfile()) {
        Object.assign(player, previous);
        if (changeAvatar) global.ArenaAuth.updateProfile({ avatar: previous.avatar });
        toast('装扮保存失败，请检查浏览器存储空间。');
        return;
      }
      applyFrame();
      if (ui.screen === 'screen-room') {
        $('#room-player-avatar').src = player.avatar;
        renderRoom();
        renderFriendList('room');
      }
      renderHome();
      if (linkIsHost()) broadcastLinkRoom();
      void global.ArenaPresence?.refresh();
      closeModal();
      toast('装扮已保存。');
    });
    $('[data-profile-logout]', root)?.addEventListener('click', () => {
      const current = global.ArenaAuth.currentUser();
      const siteLogout = !isDesktopClient() && current && current.siteUserId && global.ArenaSiteAuth && typeof global.ArenaSiteAuth.logoutUrl === 'function'
        ? global.ArenaSiteAuth.logoutUrl()
        : '';
      global.ArenaAuth.logout();
      Arena.clearAccount();
      closeModal();
      if (siteLogout) {
        // 站点账号：一并退出 WordPress 站点登录，再回到游戏登录页。
        global.location.assign(siteLogout);
        return;
      }
      showLogin();
      if (!isDesktopClient() && siteAuthSnapshot && siteAuthSnapshot.available) applySiteGate(siteAuthSnapshot);
      toast('已退出登录。');
    });
  }

  /* ----------------------------------------------------------------------
     商城：蓝色精粹购买改名卡
     ---------------------------------------------------------------------- */
  function buyRenameCard() {
    const player = Arena.state.player;
    if ((Number(player.blue) || 0) < RENAME_CARD_PRICE) {
      toast(`蓝色精粹不足：还差 ${U.num(RENAME_CARD_PRICE - (Number(player.blue) || 0))}。`, 2600);
      return false;
    }
    player.blue = (Number(player.blue) || 0) - RENAME_CARD_PRICE;
    player.renameCards = Math.max(0, Number(player.renameCards) || 0) + 1;
    Arena.saveProfile();
    sfx('gold');
    toast('已购买 1 张改名卡', 1800);
    return true;
  }

  function buyStoreAvatar(avatarId) {
    const entry = PAID_AVATAR_LIBRARY.find((item) => item.id === String(avatarId));
    if (!entry) return false;
    const player = Arena.state.player;
    const owned = ownedPaidAvatarIds(player);
    if (owned.has(entry.id)) {
      toast(`【${entry.name}】已售罄，请前往个人资料页更换头像。`, 2000);
      return false;
    }
    const blue = Number(player.blue) || 0;
    if (blue < PAID_AVATAR_PRICE) {
      toast(`蓝色精粹不足：还差 ${U.num(PAID_AVATAR_PRICE - blue)}。`, 2600);
      return false;
    }
    player.blue = blue - PAID_AVATAR_PRICE;
    player.ownedAvatars = [...owned, entry.id];
    // 商店购买只解锁头像，不直接切换当前头像；需前往个人资料页更换。
    Arena.saveProfile();
    sfx('gold');
    toast(`已购买【${entry.name}】，请前往个人资料页更换头像`, 2600);
    return true;
  }

  function storeHotItems(player) {
    const owned = ownedPaidAvatarIds(player);
    return [
      {
        kind: 'service', key: 'rename-card', label: '账号服务', name: '改名卡', price: RENAME_CARD_PRICE,
        img: STORE_GOODS['rename-card'].art, soldOut: false,
      },
      ...PAID_AVATAR_LIBRARY.map((entry) => ({
        kind: 'avatar', key: entry.id, avatarId: entry.id, label: '珍藏头像', name: entry.name,
        price: PAID_AVATAR_PRICE, img: entry.file, soldOut: owned.has(entry.id),
      })),
    ];
  }

  const COSMETICS = [
    { id: 'aurora', type: 'avatarFrame', name: '极光星环', price: 1200 },
    { id: 'ember', type: 'avatarFrame', name: '熔金日冕', price: 1500 },
    { id: 'orchid', type: 'avatarFrame', name: '幻紫月冕', price: 1500 },
    { id: 'nova', type: 'clickEffect', name: '星芒绽放', price: 600, glyph: '✦' },
    { id: 'petals', type: 'clickEffect', name: '落樱纷飞', price: 800, glyph: '❀' },
    { id: 'frost', type: 'clickEffect', name: '冰晶迸裂', price: 800, glyph: '❄' },
    { id: 'solaris', type: 'avatarFrame', name: '曜金圣轮', price: 300, tier: '传说', emblem: '☀' },
    { id: 'abyss', type: 'avatarFrame', name: '深海星潮', price: 360, tier: '传说', emblem: '✧' },
    { id: 'seraph', type: 'avatarFrame', name: '炽羽天穹', price: 450, tier: '神话', emblem: '♛' },
    { id: 'meteor', type: 'clickEffect', name: '陨星焰雨', price: 180, tier: '传说', glyph: '✴' },
    { id: 'lotus', type: 'clickEffect', name: '月下莲华', price: 240, tier: '传说', glyph: '❀' },
    { id: 'eclipse', type: 'clickEffect', name: '日月同辉', price: 300, tier: '神话', glyph: '☾' },
  ];

  function frameAttr(player) {
    const id = Arena.avatarFrameOf(player?.avatarFrame);
    return id ? `data-player-frame="${id}"` : '';
  }

  function applyFrame() {
    document.body.dataset.avatarFrame = Arena.avatarFrameOf(Arena.state.player.avatarFrame);
  }

  // 队友可在大厅更换或卸下装扮，房间与队伍栏按客户端 ID 更新。
  function refreshPartyProfiles() {
    const online = presenceSnapshot().online;
    let changed = false;
    for (const slot of Arena.room.slots) {
      if (slot?.kind !== 'online') continue;
      const peer = online.find(user => user.clientId === slot.clientId);
      if (!peer) continue;
      const avatar = peer.avatar || slot.avatar;
      if (slot.avatarFrame === peer.avatarFrame && slot.avatar === avatar) continue;
      slot.avatar = avatar;
      slot.avatarFrame = peer.avatarFrame;
      changed = true;
    }
    if (changed) {
      renderPartyBar();
      renderRoom();
    }
  }

  function burst(item, x, y) {
    if (document.querySelectorAll('.cosmetic-burst').length >= 5) return;
    const el = document.createElement('div');
    el.className = 'cosmetic-burst skin-' + item.id;
    el.setAttribute('aria-hidden', 'true');
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    const littleMotion = Arena.state.settings.reducedMotion || global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const premium = Boolean(item.tier) && !littleMotion;
    if (premium) el.classList.add('is-legend');
    const count = littleMotion ? 1 : premium ? 24 : 9;
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('i');
      const angle = i * Math.PI * 2 / count;
      const radius = littleMotion ? 0 : 21 + (i % 3) * 9;
      if (premium) {
        const outer = i % 2 === 0;
        const distance = outer ? 64 + 8 * (i % 3) : 34;
        spark.style.setProperty('--distance', distance + 'px');
        spark.style.setProperty('--angle', angle + 'rad');
        spark.style.setProperty('--delay', outer ? '0ms' : '105ms');
        spark.textContent = outer ? (item.id === 'lotus' ? '❧' : '✦') : item.glyph;
      } else spark.textContent = item.glyph;
      spark.style.setProperty('--x', Math.cos(angle) * radius + 'px');
      spark.style.setProperty('--y', Math.sin(angle) * radius + 'px');
      spark.style.setProperty('--spin', littleMotion ? '0deg' : (i % 2 ? '90deg' : '-65deg'));
      el.appendChild(spark);
    }
    document.body.appendChild(el);
    setTimeout(() => el.remove(), premium ? 1050 : 700);
  }

  function storeSections(orange) {
    return `<nav class="essence-tabs" aria-label="精粹商城">
      <button type="button" data-shop="blue" aria-pressed="${!orange}">◆　蓝色精粹</button>
      <button type="button" data-shop="orange" aria-pressed="${orange}">✦　橙色精粹</button>
      <span>${orange ? '传说与神话装扮' : '整局奖励 · 第 1 至 6 名　' + Arena.BLUE_REWARDS.join(' / ')}</span>
    </nav>`;
  }

  function cosmeticsHtml(orange) {
    const player = Arena.state.player;
    const cards = COSMETICS.filter(item => Boolean(item.tier) === orange).map(item => {
      const owned = player.ownedCosmetics.includes(item.id);
      const active = player[item.type] === item.id;
      const shortage = item.price - player[orange ? 'orange' : 'blue'];
      const frame = item.type === 'avatarFrame';
      const label = owned ? '个人资料 →' : shortage > 0 ? `还差 ${U.num(shortage)}` : `购买 ◆ ${U.num(item.price)}`;
      const preview = frame
        ? `${item.emblem ? `<span class="celestial-crest" aria-hidden="true"><b>${item.emblem}</b></span>` : ''}<img class="cosmetic-portrait" src="${esc(player.avatar || Arena.PLAYER_AVATAR)}" alt="头像框预览">`
        : `<button class="cosmetic-try" data-try="${item.id}" type="button" aria-label="试用${item.name}"><b>${item.glyph}</b><small>点击试用</small></button>`;
      return `<article class="cosmetic-card skin-${item.id} ${active ? 'is-equipped' : ''}">
        <div class="cosmetic-art">${preview}</div>
        <div>${orange ? `<em class="cosmetic-tier">${item.tier}</em>` : ''}<small>${frame ? '头像框' : '点击特效'}${active ? ' · 使用中' : owned ? ' · 已拥有' : ''}</small>
          <h3>${item.name}</h3>
          ${orange && !owned ? `<div class="orange-price">◆ ${U.num(item.price)} 橙色精粹</div>` : ''}
          <button class="btn btn-small ${owned ? 'btn-ghost' : 'btn-gold'}" type="button" data-cosmetic="${item.id}" ${!owned && shortage > 0 ? 'disabled' : ''}>${orange && !owned && shortage <= 0 ? '购买' : label}</button>
        </div>
      </article>`;
    }).join('');
    return `<h2>${orange ? '星穹秘藏' : '个性装扮'}</h2><div class="cosmetic-grid">${cards}</div>`;
  }

  function bindCosmetics(root) {
    const panel = $('.cosmetic-shop', root);
    panel.onclick = event => {
      const btn = event.target.closest('[data-cosmetic], [data-try]');
      if (!btn || btn.disabled) return;
      const item = COSMETICS.find(c => c.id === (btn.dataset.cosmetic || btn.dataset.try));
      if (!item) return;
      if (btn.dataset.try) {
        const box = btn.getBoundingClientRect();
        burst(item, box.left + box.width / 2, box.top + box.height / 2);
        return;
      }
      const player = Arena.state.player;
      if (player.ownedCosmetics.includes(item.id)) {
        showHome();
        openProfileModal(item.type);
        return;
      }
      const currency = item.tier ? 'orange' : 'blue';
      if (player[currency] < item.price) return;
      player[currency] -= item.price;
      player.ownedCosmetics.push(item.id);
      if (!Arena.saveProfile()) {
        player[currency] += item.price;
        player.ownedCosmetics.pop();
        toast('装扮未保存，请检查浏览器存储空间');
        return;
      }
      sfx('gold');
      toast(`已解锁「${item.name}」，可在个人资料中更换`);
      showStore();
    };
  }

  function showStore() {
    const root = $('#screen-store');
    const player = Arena.state.player;
    const goods = STORE_GOODS['rename-card'];
    const blue = Number(player.blue) || 0;
    const cards = Math.max(0, Number(player.renameCards) || 0);
    const owned = ownedPaidAvatarIds(player);
    const affordable = blue >= goods.price;
    const hotItems = storeHotItems(player);
    const hotTrack = [...hotItems, ...hotItems].map((item, index) => {
      const duplicate = index >= hotItems.length;
      const attrs = [
        item.kind === 'avatar' ? `data-store-hot-avatar="${esc(item.avatarId)}"` : '',
        duplicate ? 'aria-hidden="true" tabindex="-1"' : '',
      ].filter(Boolean).join(' ');
      return `<button class="store-hot-tile ${item.soldOut ? 'is-sold-out' : ''}" type="button" data-store-hot-kind="${item.kind}" ${attrs}>
        <span class="store-hot-thumb ${item.kind === 'service' ? 'is-service' : ''}"><img src="${esc(item.img)}" alt=""></span>
        <span class="store-hot-copy"><small>${esc(item.label)}</small><b>${esc(item.name)}</b></span>
        <span class="store-hot-side"><em>◆ ${U.num(item.price)}</em><i>${item.soldOut ? '售罄' : '热卖'}</i></span>
      </button>`;
    }).join('');
    if (ui.screen !== root.id) ui.storeTab = 'blue';
    const orange = ui.storeTab === 'orange';
    root.dataset.shop = ui.storeTab;
    const scroll = ui.screen === root.id ? root.scrollTop : 0;
    if (ui.screen !== root.id) showScreen(root.id);
    root.innerHTML = `
      <header class="store-header">
        <div class="brand small"><span class="brand-mark">✦</span><span class="brand-copy"><b id="store-title">斗魂商城</b><small>SOUL ARENA</small></span></div>
        <div class="store-wallet">
          <div class="store-balance"><i class="cur-icon blue">◆</i> 蓝色精粹 <b id="store-blue">${U.num(blue)}</b></div>
          <div class="store-balance is-orange"><i class="cur-icon orange">◆</i> 橙色精粹 <b id="store-orange">${U.num(player.orange)}</b></div>
        </div>
        <button class="ui-return" type="button" data-store-close>返回大厅</button>
      </header>
      <main class="store-showcase">
        <div class="store-page">
          ${storeSections(orange)}
          ${orange ? `<p class="orange-notice">橙色精粹仅可通过充值获得，充值暂未开放。</p>` : `<section class="store-hotbar" aria-label="热卖商品滚动展示">
            <div class="store-hotbar-label"><small>HOT ITEMS</small><b>热卖商品</b></div>
            <div class="store-hotbar-viewport"><div class="store-hotbar-track">${hotTrack}</div></div>
          </section>`}
          <section class="cosmetic-shop">${cosmeticsHtml(orange)}</section>
          ${orange ? '' : `<div class="store-service">
            <div class="service-art"><img src="${goods.art}" alt="${esc(goods.name)}"></div>
            <article>
              <p class="eyebrow">召唤师服务 · ACCOUNT</p>
              <h1>${esc(goods.name)}</h1>
              <p>为「${esc(player.name)}」更改召唤师名称。购买后请前往个人资料页，点击名字旁的「改名卡×n」图标修改名称；成功改名消耗 1 张。</p>
              <div class="service-stock">已拥有 <b id="store-cards">${cards}</b> 张</div>
              <button class="btn btn-gold" type="button" data-store-buy="rename-card" ${affordable ? '' : 'disabled'}>购买改名卡　◆ ${U.num(goods.price)}</button>
              ${!affordable ? `<small>还需 ${U.num(goods.price - blue)} 蓝色精粹</small>` : ''}
              ${cards > 0 ? '<button class="btn btn-ghost" type="button" data-store-use>前往个人资料改名 →</button>' : ''}
            </article>
          </div>
          <section class="store-avatars" aria-label="商城头像">
            <header class="store-avatars-head">
              <div>
                <p class="eyebrow">SUMMONER ICONS · 珍藏头像</p>
                <h2>炫酷召唤师头像</h2>
                <p>每款 <b>${U.num(PAID_AVATAR_PRICE)}</b> 蓝色精粹，购买后永久解锁并在个人资料页中更换；商店内不直接切换头像。</p>
              </div>
              <div class="store-avatars-side">
                <span class="store-avatars-owned">已拥有 <b>${owned.size}</b> / ${PAID_AVATAR_LIBRARY.length}</span>
                <button class="btn btn-ghost btn-small" type="button" data-store-profile>前往个人资料页更换头像 →</button>
              </div>
            </header>
            <div class="store-avatar-grid">
              ${PAID_AVATAR_LIBRARY.map((entry) => {
                const soldOut = owned.has(entry.id);
                const canBuy = !soldOut && blue >= PAID_AVATAR_PRICE;
                return `<article class="store-avatar-card ${soldOut ? 'is-sold-out' : ''}" data-store-avatar-card="${esc(entry.id)}">
                  <div class="store-avatar-frame"><img src="${esc(entry.file)}" width="300" height="300" loading="lazy" decoding="async" alt="${esc(entry.name)}"><span>${soldOut ? '售罄' : '珍藏'}</span></div>
                  <b>${esc(entry.name)}</b>
                  <small>${soldOut ? '已购买 · 请到个人资料页更换头像' : `官方图标 · ◆ ${U.num(PAID_AVATAR_PRICE)}`}</small>
                  <button class="btn ${soldOut ? 'btn-ghost' : 'btn-gold'} btn-small" type="button" data-store-avatar="${esc(entry.id)}" ${soldOut || !canBuy ? 'disabled' : ''}>${soldOut ? '售罄' : canBuy ? `购买 ◆ ${U.num(PAID_AVATAR_PRICE)}` : `还差 ${U.num(PAID_AVATAR_PRICE - blue)}`}</button>
                </article>`;
              }).join('')}
            </div>
          </section>`}
        </div>
      </main>`;
    root.scrollTop = scroll;
    $$('button[data-shop]',root).forEach(btn => btn.onclick = () => {
      if (btn.dataset.shop === ui.storeTab) return;
      ui.storeTab = btn.dataset.shop;
      root.scrollTop = 0;
      showStore();
    });
    bindCosmetics(root);
    $('[data-store-buy]', root)?.addEventListener('click', () => { if (buyRenameCard()) showStore(); });
    const openProfile = () => { showHome(); openProfileModal(); };
    $('[data-store-use]', root)?.addEventListener('click', openProfile);
    $('[data-store-profile]', root)?.addEventListener('click', openProfile);
    $$('[data-store-avatar]', root).forEach((btn) => btn.addEventListener('click', () => {
      if (buyStoreAvatar(btn.dataset.storeAvatar)) showStore();
    }));
    $('.store-hotbar', root)?.addEventListener('click', (event) => {
      const tile = event.target.closest('[data-store-hot-kind]');
      if (!tile) return;
      if (tile.dataset.storeHotKind === 'avatar') {
        const card = root.querySelector(`[data-store-avatar-card="${tile.dataset.storeHotAvatar}"]`);
        if (!card) return;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('is-hot-flash');
        void card.offsetWidth;
        card.classList.add('is-hot-flash');
      } else {
        $('.store-service', root)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    $('[data-store-close]', root).addEventListener('click', showHome);
  }

  /* ======================================================================
     HOME — 模拟 LOL 客户端：模式选择 / 右侧好友列表 / 底部房间栏
     ====================================================================== */
  const FRIEND_SCOPE = {
    home: { list: 'friendList', search: 'friendSearch', tabs: 'friendTabs', chip: 'friendOnlineChip' },
    room: { list: 'roomFriendList', search: 'roomFriendSearch', tabs: 'roomFriendTabs', chip: 'roomFriendOnline' },
  };
  const FRIEND_ORDER = { party: 0, online: 1, lobby: 1, away: 2, ingame: 3, offline: 4 };
  const OTHER_NAME_A = ['夜色', '疾风', '碎星', '孤影', '长歌', '余烬', '寒鸦', '流沙', '断浪', '听雨', '折戟', '白露', '惊鸿', '千帐', '霜华', '沉舟'];
  const OTHER_NAME_B = ['剑客', '旅人', '行者', '少年', '医师', '歌者', '骑士', '浪人', '术士', '守夜人'];

  function preventLeavingActiveTournament(event) {
    const tournament = Arena.state.tournament;
    if (!tournament || tournament.phase === 'over') return;
    event.preventDefault();
    event.returnValue = '';
  }

  function showHome() {
    const tournament = Arena.state.tournament;
    if (tournament && tournament.phase !== 'over') {
      toast('本局斗魂结束后才能返回大厅。');
      return;
    }
    clearPrepTimers();
    clearTimer('battleResume');
    clearTimer('battleEnd');
    clearTimer('intro');
    applyFrame();
    showScreen('screen-home');
    const mode = Arena.modeOf(Arena.state.modeId) || D.MODES[0];
    const homeArt = $('.home-art');
    if (homeArt) homeArt.style.backgroundImage = `url('${mode.art}')`;
    renderHome();
    startSocialTicker();
    if (global.ArenaPresence && typeof global.ArenaPresence.start === 'function') global.ArenaPresence.start();
  }

  function renderHome() {
    const record = Arena.state.record || {};
    if (dom.homeBest) dom.homeBest.textContent = record.bestPlacement ? `第 ${record.bestPlacement} 名` : '—';
    if (dom.homeWins) dom.homeWins.textContent = String(record.wins || 0);
    if (dom.homeGames) dom.homeGames.textContent = String(record.games || 0);
    if (dom.homePlayerName) dom.homePlayerName.textContent = Arena.state.player.name;
    if (dom.homePlayerLevel) dom.homePlayerLevel.textContent = `等级 ${Arena.state.player.level}`;
    if (dom.homePlayerAvatar) dom.homePlayerAvatar.src = Arena.state.player.avatar || Arena.PLAYER_AVATAR;
    if (dom.homeBlue) dom.homeBlue.textContent = U.num(Arena.state.player.blue);
    if (dom.homeOrange) dom.homeOrange.textContent = U.num(Arena.state.player.orange);
    if (dom.homeRosterCount) dom.homeRosterCount.textContent = `${(D.CHAMPION_ORDER || []).length} / ${(D.CHAMPION_ORDER || []).length}`;
    if (dom.homeRosterFaces) {
      const picks = U.shuffle(D.CHAMPION_ORDER || []).slice(0, 8);
      dom.homeRosterFaces.innerHTML = picks.map((id) => {
        const champ = champOf(id);
        return `<button class="roster-face-btn" type="button" data-codex-open="champions" data-codex-id="${esc(champ.id)}" title="查看 ${esc(champ.name)} · ${esc(champ.title)} 技能卡组"><img src="${avatarSrc(champ.portrait)}" alt="${esc(champ.name)}"></button>`;
      }).join('');
    }
    renderModes();
    renderModeHero();
    renderFriendList('home');
    renderPartyBar();
  }

  /* ---- 模式选择 ----------------------------------------------------------- */
  function renderModes() {
    if (!dom.modeGrid) return;
    const openCount = D.MODES.filter((mode) => mode.open).length;
    if (dom.modeOpenChip) dom.modeOpenChip.textContent = `已开放 ${openCount} / ${D.MODES.length}`;
    dom.modeGrid.innerHTML = D.MODES.map((mode) => {
      const selected = mode.id === Arena.state.modeId;
      return `
      <button class="mode-card ${selected ? 'is-selected' : ''} ${mode.open ? '' : 'is-locked'}" data-mode="${mode.id}" type="button">
        <span class="mode-card-art" style="background-image:url('${mode.art}');background-position:${mode.artPos}"></span>
        <span class="mode-card-shade"></span>
        <span class="mode-badge ${mode.open ? 'is-open' : 'is-locked'}">${mode.open ? (selected ? '已选择' : '已开放') : '未开放'}</span>
        <span class="mode-card-body">
          <small>${esc(mode.tag)} · ${esc(mode.format)} · ${esc(mode.duration)}</small>
          <b>${esc(mode.name)}</b>
          <em>${esc(mode.en)}</em>
        </span>
      </button>`;
    }).join('');
    $$('[data-mode]', dom.modeGrid).forEach((btn) => btn.addEventListener('click', () => {
      const mode = D.MODES.find((entry) => entry.id === btn.dataset.mode);
      if (!mode.open) {
        sfx('hit');
        toast(`「${mode.name}」尚未开放，目前只开放斗魂竞技场`);
        return;
      }
      Arena.setMode(mode.id);
    }));
  }

  function renderModeHero() {
    const mode = Arena.modeOf(Arena.state.modeId) || D.MODES[0];
    if (dom.modeHeroArt) {
      dom.modeHeroArt.style.backgroundImage = `url('${mode.art}')`;
      dom.modeHeroArt.style.backgroundPosition = mode.artPos || '68% 16%';
    }
    if (dom.modeHeroKicker) dom.modeHeroKicker.textContent = `${mode.tag} · ${mode.format} · ${mode.players}`;
    if (dom.homeTitle) dom.homeTitle.textContent = mode.name;
    if (dom.modeHeroEn) dom.modeHeroEn.textContent = mode.en;
    if (dom.modeHeroDesc) dom.modeHeroDesc.textContent = mode.desc;
    if (dom.modeHeroTags) dom.modeHeroTags.innerHTML = (mode.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join('');
    if (dom.modeHeroNote) dom.modeHeroNote.textContent = `点击后进入准备房间：可邀请好友组队，空位由 AI 队友补齐 · ${mode.duration}`;
  }

  /* ---- 好友与服务器在线玩家 ---------------------------------------------- */
  const PRESENCE_STATUS_LABEL = {
    lobby: '在线 · 大厅', party: '在线 · 组队中', queue: '在线 · 匹配中', ingame: '游戏中 · 斗魂竞技场',
  };

  function presenceSnapshot() {
    const source = global.ArenaPresence && global.ArenaPresence.state ? global.ArenaPresence.state : null;
    const online = source && Array.isArray(source.online) ? source.online.slice() : [];
    return { online, available: Boolean(source && source.available), checked: Boolean(source && source.checked) };
  }

  function isSelfPresence(user) {
    const source = global.ArenaPresence && global.ArenaPresence.state ? global.ArenaPresence.state : null;
    if (source && source.selfClientId && user && user.clientId === source.selfClientId) return true;
    const accountId = Arena.state.player && Arena.state.player.accountId;
    return Boolean(accountId && user && user.accountId && String(user.accountId) === String(accountId));
  }

  // 真人（服务器在线玩家）行：显示名字，不带 #CN 编号。
  function onlinePlayerRowHtml(user) {
    const self = isSelfPresence(user);
    const name = String(user.name || '在线玩家');
    const inRoom = Arena.roomSlotOfOnline(user.clientId) >= 0;
    const pending = typeof Arena.roomOnlineInvitePending === 'function'
      && Arena.roomOnlineInvitePending(user.clientId);
    let action = '';
    if (self) action = '<span class="friend-state is-self">当前在线</span>';
    else if (inRoom) action = '<span class="friend-state is-party">房间中</span>';
    else if (pending) action = '<span class="friend-state is-pending"><i></i>等待接受</span>';
    else if (linkIsGuest() || linkIsHost() || Object.keys(Arena.room.pendingOnline).length) action = '<span class="friend-state">已组队或邀请中</span>';
    else if ((Arena.roomFreeSlots && Arena.roomFreeSlots() < 1) || !Arena.room.slots.includes(null)) action = '<span class="friend-state" title="房间已满，先移出一位队友再邀请">房间已满</span>';
    else action = `<button class="friend-invite" data-invite-online="${esc(user.clientId)}" type="button">＋ 邀请</button>`;
    return `
      <div class="friend-row is-online is-real ${self ? 'is-self' : ''}" data-online-row="${esc(user.clientId)}">
        <img ${frameAttr(self ? Arena.state.player : user)} src="${avatarSrc((self ? Arena.state.player.avatar : user.avatar) || Arena.PLAYER_AVATAR)}" alt="">
        <div class="friend-copy">
          <b>${esc(name)}${self ? '<small class="friend-self-tag">（你）</small>' : ''}</b>
          <span class="friend-status" title="来自在线服务的实时在线玩家">${esc(PRESENCE_STATUS_LABEL[user.status] || '在线')}</span>
        </div>
        <div class="friend-side"><small>Lv.${Number(user.level) || 1}</small>${action}</div>
      </div>`;
  }

  function visibleFriends(scope) {
    const view = ui.friends[scope];
    const query = (view.search || '').trim().toLowerCase();
    return D.FRIENDS.filter((friend) => {
      const rt = Arena.friendRuntime(friend.id);
      if (view.filter === 'online' && rt.status === 'offline' && !query) return false;
      if (!query) return true;
      return friend.name.toLowerCase().includes(query);
    }).sort((a, b) => {
      const order = FRIEND_ORDER[Arena.friendRuntime(a.id).status] - FRIEND_ORDER[Arena.friendRuntime(b.id).status];
      return order || a.name.localeCompare(b.name, 'zh-CN');
    });
  }

  // 人机好友行：名字后显示「（人机）」，不再显示 #CN17 之类的编号。
  function friendRowHtml(friend) {
    const rt = Arena.friendRuntime(friend.id);
    let action = '';
    if (rt.status === 'party') action = '<span class="friend-state is-party">房间中</span>';
    else if (rt.invite === 'pending') action = '<span class="friend-state is-pending"><i></i>已邀请</span>';
    else if (rt.status === 'ingame') action = '<span class="friend-state" title="正在对局中，无法邀请">游戏中</span>';
    else if (rt.status === 'offline') action = '';
    else if ((Arena.roomFreeSlots && Arena.roomFreeSlots() < 1) || !Arena.room.slots.includes(null)) action = '<span class="friend-state" title="房间已满，先移出一位队友再邀请">房间已满</span>';
    else action = `<button class="friend-invite" data-invite="${friend.id}" type="button">＋ 邀请</button>`;
    return `
      <div class="friend-row is-${rt.status}" data-friend-row="${friend.id}">
        <img src="${avatarSrc(friend.avatar)}" alt="">
        <div class="friend-copy">
          <b>${esc(friend.name)}<small class="friend-bot-tag">（人机）</small></b>
          <span class="friend-status" title="${esc(friend.rank)} · Lv.${friend.level}">${esc(D.FRIEND_STATUS[rt.status] || '在线')}</span>
        </div>
        <div class="friend-side"><small>Lv.${friend.level}</small>${action}</div>
      </div>`;
  }

  function renderFriendList(scope) {
    const ids = FRIEND_SCOPE[scope];
    const listEl = dom[ids.list];
    if (!listEl) return;
    const view = ui.friends[scope];
    const query = (view.search || '').trim().toLowerCase();
    const presence = presenceSnapshot();
    const realUsers = presence.online
      .filter((user) => user && user.clientId)
      .filter((user) => !query || String(user.name || '').toLowerCase().includes(query))
      .sort((a, b) => {
        const selfDelta = (isSelfPresence(a) ? 1 : 0) - (isSelfPresence(b) ? 1 : 0);
        return selfDelta || String(a.name || '').localeCompare(String(b.name || ''), 'zh-CN');
      });
    const friends = visibleFriends(scope);
    const onlineBots = friends.filter((friend) => Arena.friendRuntime(friend.id).status !== 'offline');
    const offlineBots = friends.filter((friend) => Arena.friendRuntime(friend.id).status === 'offline');
    const onlineCount = presence.online.length + onlineBots.length;
    if (dom[ids.chip]) dom[ids.chip].textContent = `在线 ${onlineCount}`;
    const search = dom[ids.search];
    if (search && search.value !== (view.search || '')) search.value = view.search || '';
    const tabs = dom[ids.tabs];
    if (tabs) $$('[data-friend-filter]', tabs).forEach((btn) => btn.classList.toggle('is-active', btn.dataset.friendFilter === view.filter));

    const parts = [];
    // 1) 服务器在线玩家（真人）：从本机在线服务实时拉取，不带假好友编号。
    if (realUsers.length || !query) {
      parts.push(`<p class="friend-group is-server"><span>服务器在线玩家</span><em>${realUsers.length} 人在线</em></p>`);
      if (realUsers.length) {
        parts.push(realUsers.map(onlinePlayerRowHtml).join(''));
      } else if (!presence.available) {
        const hint = presence.checked ? '在线服务未连接，请稍后刷新页面重试' : '正在连接在线服务…';
        parts.push(`<p class="friend-empty is-offline-hint">${hint}</p>`);
      } else if (!query) {
        parts.push('<p class="friend-empty">暂时没有其他在线玩家</p>');
      }
    }

    // 2) 本地模拟好友：全部是人机，名字后加（人机）。
    const botList = view.filter === 'online' ? onlineBots : friends;
    if (botList.length) {
      if (view.filter === 'all' && !query) {
        parts.push(`<p class="friend-group is-bot"><span>人机好友</span><em>${onlineBots.length} 在线 / ${D.FRIENDS.length}</em></p>`);
        parts.push(onlineBots.map(friendRowHtml).join(''));
        if (offlineBots.length) {
          parts.push(`<p class="friend-group is-offline"><span>离线人机好友</span><em>${offlineBots.length}</em></p>`);
          parts.push(offlineBots.map(friendRowHtml).join(''));
        }
      } else {
        parts.push(`<p class="friend-group is-bot"><span>人机好友</span><em>${onlineBots.length} 在线 / ${D.FRIENDS.length}</em></p>`);
        parts.push(botList.map(friendRowHtml).join(''));
      }
    }
    listEl.innerHTML = parts.length
      ? parts.join('')
      : `<p class="friend-empty">${query ? '没有匹配的好友或在线玩家' : '暂无在线玩家'}</p>`;
  }

  /* ======================================================================
     联机（ArenaLik）—— 房间和战备由队长协调，战斗双方直接与服务器同步
     ====================================================================== */
  function linkApi() { return global.ArenaLik || null; }
  function linkIsHost() {
    const L = linkApi();
    return Boolean(L && typeof L.isHost === 'function' && L.isHost() && L.isConnected && L.isConnected());
  }
  function linkIsGuest() {
    const L = linkApi();
    return Boolean(L && typeof L.isGuest === 'function' && L.isGuest());
  }
  function linkSelfId() {
    const L = linkApi();
    return L && typeof L.selfClientId === 'function' ? L.selfClientId() : '';
  }
  // 用同一序列标记阶段，迟到的载入、战备或战斗消息不能把客机拉回上一屏。
  const stageMessages = new Set(['queue_start', 'queue_found', 'draft_start', 'draft_bans', 'prep_state', 'link_wait', 'battle_sync', 'result_sync']);
  let stageSeq = 0;
  let roomRevision = 0;
  function linkSend(type, payload) {
    const L = linkApi();
    if (!L || typeof L.send !== 'function') return Promise.resolve(null);
    if (type === 'prep_shared') {
      const t = Arena.state.tournament;
      payload = { ...payload, tournamentId: t?.id, round: t?.round };
    }
    if (linkIsHost() && stageMessages.has(type)) payload = { ...payload, stageSeq: ++stageSeq };
    return L.send(type, payload);
  }
  function linkIsRemoteHuman(hero) {
    const L = linkApi();
    return Boolean(hero && hero.onlineHuman && hero.clientId && L && typeof L.isConnectedPeer === 'function' && L.isConnectedPeer(hero.clientId));
  }

  function linkRoomSlotSummary(slot) {
    if (!slot) return null;
    if (slot.kind === 'player') {
      const p = Arena.state.player || {};
      return {
        kind: 'player', clientId: linkSelfId(), name: p.name || '你', avatar: p.avatar || '', avatarFrame: p.avatarFrame, level: Number(p.level) || 1,
      };
    }
    if (slot.kind === 'online') {
      return {
        kind: 'online', clientId: slot.clientId, name: slot.name || '在线玩家',
        avatar: slot.avatar || '', avatarFrame: slot.avatarFrame, level: Number(slot.level) || 1, ready: Boolean(slot.ready),
      };
    }
    if (slot.kind === 'ai') {
      const bot = (D.BOT_PROFILES || []).find((b) => b.id === slot.id) || null;
      return { kind: 'ai', id: slot.id, name: bot ? bot.name : 'AI 队友', avatar: bot ? bot.avatar : '' };
    }
    if (slot.kind === 'friend') {
      const friend = Arena.friendById(slot.id);
      return { kind: 'friend', id: slot.id, name: friend ? friend.name : '好友', avatar: friend ? friend.avatar : '' };
    }
    return null;
  }

  function broadcastLinkRoom() {
    if (!linkIsHost()) return;
    const L = linkApi();
    if (!L || !L.isConnected()) return;
    void linkSend('room_sync', {
      revision: ++roomRevision,
      teamId: Arena.roomTeamId(),
      slots: Arena.room.slots.map(linkRoomSlotSummary),
    });
  }

  function applyGuestRoomSnapshot(snapshot) {
    if (!linkIsGuest() || !snapshot || !Array.isArray(snapshot.slots)) return;
    const L = linkApi();
    if (snapshot.revision && snapshot.revision <= (ui.roomRevision || 0)) return;
    ui.roomRevision = snapshot.revision;
    const selfId = linkSelfId();
    const peer = (L && L.state && L.state.peer) || {};
    let selfReady = false;
    const slots = snapshot.slots.map((slot) => {
      if (!slot) return null;
      // 客机视角：自己的槽位（房主记录里是 online + 自己的 clientId）显示为「你」；
      // 房主的 player 槽位在客机房间中应显示为联机队友「队长」，不能映射成第二个自己。
      if (slot.kind === 'online' && slot.clientId === selfId) { selfReady = Boolean(slot.ready); return { kind: 'player' }; }
      if (slot.kind === 'player') {
        return {
          kind: 'online', clientId: peer.clientId || slot.clientId || '', name: slot.name || peer.name || '队长',
          avatar: slot.avatar || peer.avatar || '', avatarFrame: Arena.avatarFrameOf(slot.avatarFrame ?? peer.avatarFrame), level: Number(slot.level) || Number(peer.level) || 1, ready: true,
        };
      }
      if (slot.kind === 'online' && slot.clientId === peer.clientId) {
        return {
          kind: 'online', clientId: peer.clientId, name: slot.name || peer.name || '队长',
          avatar: slot.avatar || peer.avatar || '', avatarFrame: Arena.avatarFrameOf(slot.avatarFrame ?? peer.avatarFrame), level: Number(slot.level) || Number(peer.level) || 1, ready: true,
        };
      }
      if (slot.kind === 'online') {
        return { kind: 'online', clientId: slot.clientId, name: slot.name || '在线玩家', avatar: slot.avatar || '', avatarFrame: slot.avatarFrame, level: Number(slot.level) || 1, ready: Boolean(slot.ready) };
      }
      if (slot.kind === 'ai') return { kind: 'ai', id: slot.id, ready: true };
      if (slot.kind === 'friend') return { kind: 'friend', id: slot.id, ready: true };
      return null;
    });
    Arena.room.guestReady = selfReady;
    Arena.room.teamId = snapshot.teamId || Arena.room.teamId;
    Arena.room.slots = slots;
    Arena.room.otherSlots = {};
    ui.roomTeamId = Arena.room.teamId;
    if (Arena.bus && typeof Arena.bus.emit === 'function') Arena.bus.emit('room:changed');
    if (ui.screen === 'screen-room') renderRoom();
    else renderPartyBar();
  }

  function showLinkInviteModal(invite) {
    if (!invite || !invite.host) return;
    if (ui.screen !== 'screen-home' && ui.screen !== 'screen-room') {
      const L = linkApi();
      if (L && typeof L.decline === 'function') void L.decline(invite);
      toast('你当前正在对局中，已自动拒绝组队邀请', 2600);
      return;
    }
    ui.linkInvite = invite;
    openModal(`
      <div class="link-invite-modal">
        <p class="eyebrow">LOCAL LINK · 组队邀请</p>
        <h2><img class="invite-avatar" ${frameAttr(invite.host)} src="${avatarSrc(invite.host.avatar)}" alt="">${esc(invite.host.name || '队长')} 邀请你一起匹配</h2>
        <p>接受后将进入同一准备房间；双方各自选人，进入战斗后等待彼此出牌。</p>
        <div class="link-invite-actions">
          <button class="btn btn-gold" type="button" data-link-accept>接受邀请</button>
          <button class="btn btn-ghost" type="button" data-link-decline>婉拒</button>
        </div>
      </div>`, { onClose: () => { ui.linkInvite = null; void linkApi().decline(invite); } });
    const acceptBtn = dom.modalRoot && dom.modalRoot.querySelector('[data-link-accept]');
    const declineBtn = dom.modalRoot && dom.modalRoot.querySelector('[data-link-decline]');
    if (acceptBtn) acceptBtn.addEventListener('click', () => {
      closeModal();
      const L = linkApi();
      if (!L) { toast('联机服务不可用'); return; }
      if (L.state.pendingInvite !== invite) { toast('邀请已过期'); return; }
      Arena.leaveRoom();
      L.accept(invite).then(() => {
        sfx('gold');
        ui.linkInvite = null;
        showRoom();
        toast('已接受组队邀请，正在同步房间…', 2600);
      }).catch((error) => {
        toast(`接受邀请失败：${error && error.message ? error.message : '在线服务不可用'}`, 3000);
      });
    });
    if (declineBtn) declineBtn.addEventListener('click', () => {
      closeModal();
      ui.linkInvite = null;
      const L = linkApi();
      if (L && typeof L.decline === 'function') void L.decline(invite);
    });
  }

  function showLinkWaitScreen(title, sub) {
    clearTimer('loading');
    clearTimer('queue');
    showScreen('screen-loading');
    const titleEl = document.getElementById('loading-title');
    const subEl = document.getElementById('loading-sub');
    if (titleEl) titleEl.textContent = title || '等待队长开始对局';
    if (subEl) subEl.textContent = sub || '联机同步中，请稍候…';
    if (dom.loadingProgress) dom.loadingProgress.style.width = '100%';
    const modeEl = document.querySelector('.loading-mode');
    if (modeEl) modeEl.textContent = '本地联机 · 等待同步';
    if (dom.loadingTeams) dom.loadingTeams.innerHTML = '';
  }

  function handleLinkInviteDeclined(payload) {
    const pending = ui.pendingOnlineInvite || null;
    const peerId = (payload && payload.from) || (pending && pending.clientId) || '';
    const L = linkApi();
    if (L?.isHost() && peerId) Arena.roomRemoveOnline(peerId);
    ui.pendingOnlineInvite = null;
    ui.lastLinkedPeerId = '';
    toast(payload?.reason === 'timeout' ? '邀请已过期' : '对方拒绝了组队邀请', 2600);
  }

  function handleLinkPeerJoined(peer) {
    ui.pendingOnlineInvite = null;
    if (!['screen-home', 'screen-room'].includes(ui.screen) || !Arena.roomAcceptOnline(peer)) {
      void linkApi().leave();
      Arena.roomRemoveOnline(peer?.clientId);
      toast('邀请已失效或房间已满');
      return;
    }
    ui.lastLinkedPeerId = peer.clientId;
    if (ui.screen === 'screen-home') showRoom();
    broadcastLinkRoom();
    toast(`${peer.name || '队友'} 已加入队伍，等待对方准备后即可开始匹配`, 3200);
  }

  function giveSeatToAi(t, index) {
    const hero = E.playerTeam(t).heroes[index];
    hero.owner = { ...hero.owner, kind: 'ai', clientId: '', name: 'AI 队友' };
    t.humanSeats = E.humanSeatsOf(t).filter(seat => seat !== index);
    delete t.humanFinished[index];
    delete t.departedSeat;
  }

  function handleLinkPeerLeft(data) {
    if (linkIsGuest()) {
      toast('队长已离开联机队伍', 2800);
      const L = linkApi();
      if (L && typeof L.reset === 'function') L.reset();
      Arena.leaveRoom();
      closeModal();
      stopAcceptTimers();
      ['queue', 'draft', 'draftAuto', 'draftEnter', 'loading'].forEach(clearTimer);
      if (ui.screen !== 'screen-home') {
        Arena.resetRun();
        showHome();
      }
      return;
    }
    const from = (data && data.from) || ui.lastLinkedPeerId || '';
    const t = Arena.state.tournament;
    const seat = t && from ? prepSeatIndexOfClient(t, from) : -1;
    if (seat > 0) {
      // 当轮战备可能仍有待领装备或选票。先为离开的席位完成选择，开战时再转成 AI。
      if (ui.screen === 'screen-prep' && !t.battle) t.departedSeat = seat;
      else giveSeatToAi(t, seat);
    }
    let removed = false;
    if (from && typeof Arena.roomRemoveOnline === 'function') removed = Arena.roomRemoveOnline(from);
    ui.lastLinkedPeerId = '';
    ui.pendingOnlineInvite = null;
    if (ui.screen === 'screen-queue' || ui.screen === 'screen-draft') {
      stopAcceptTimers();
      ['queue', 'draft', 'draftAuto', 'draftEnter'].forEach(clearTimer);
      showRoom();
    } else if (ui.screen === 'screen-prep') {
      refreshPrep();
    } else if (ui.screen === 'screen-battle' && !ui.battleRunning && !Arena.state.battle?.spectator) {
      if (Arena.state.battle?.serverStage) resumeLocally(Arena.state.battle);
      else resumeBattle();
    }
    toast('联机队友已离开队伍', 2800);
    if (removed) broadcastLinkRoom();
    if (ui.screen === 'screen-room') renderRoom();
    else renderPartyBar();
    Object.keys(FRIEND_SCOPE).forEach((scope) => { try { renderFriendList(scope); } catch (error) { /* ignore */ } });
  }

  function setAcceptPlayerReady(predicate) {
    const accept = ui.accept;
    if (!accept) return;
    accept.players.forEach((player) => { if (predicate(player)) player.ready = true; });
    renderAcceptRoster();
  }

  function maybeStartLinkedDraftFromAccept() {
    if (!linkIsHost() || !ui.accept || ui.accept.done) return;
    if (!ui.accept.meAccepted || !ui.accept.guestAccepted) return;
    stopAcceptTimers();
    sfx('gold');
    startDraft();
  }

  function hostHandleRoomAction(payload, fromClientId) {
    if (!linkIsHost() || !payload || ui.screen !== 'screen-room') return;
    const action = payload.action;
    if (action === 'add_ai') Arena.roomAddAi();
    else if (action === 'cycle_ai') Arena.roomCycleAi(Number(payload.slot));
    else if (action === 'remove' && ['friend','ai'].includes(Arena.room.slots[payload.slot]?.kind)) Arena.roomRemove(Number(payload.slot));
    else if (action === 'guest_move') {
      const slots = Arena.room.slots;
      const from = slots.findIndex((slot) => slot && slot.kind === 'online' && slot.clientId === fromClientId);
      const to = Number(payload.slot);
      if (from >= 0 && Number.isInteger(to) && to >= 0 && to < slots.length && to !== from) {
        if (slots[to]) { broadcastLinkRoom(); return; }
        slots[to] = slots[from];
        slots[from] = null;
        if (Arena.bus && typeof Arena.bus.emit === 'function') Arena.bus.emit('room:changed');
      }
    } else if (action === 'rename') {
      const slot = Arena.room.slots.find(entry => entry?.kind === 'online' && entry.clientId === fromClientId);
      const check = global.ArenaAuth.validateName(payload.name);
      if (slot && check.ok) slot.name = check.name;
    } else if (action === 'ready') {
      if (typeof Arena.roomSetOnlineReady === 'function') Arena.roomSetOnlineReady(fromClientId, Boolean(payload.ready));
    }
    if (ui.screen === 'screen-room') renderRoom();
    broadcastLinkRoom();
  }

  function hostHandlePeerMessage(type, payload, from) {
    if (type === 'sync_request') {
      if (Arena.state.tournament?.surrenderVote && ui.screen === 'screen-battle') broadcastSurrenderSync();
      if (ui.screen === 'screen-battle' && Arena.state.battle?.spectator) sendSpectatorWait();
      else if (ui.screen === 'screen-battle') {
        const b = Arena.state.battle;
        if (b?.serverStage) void duelCommand('duel_sync', b);
        else scheduleLinkBattleSync(true);
      }
      if (ui.screen === 'screen-prep') broadcastHostPrepStateNow('resync');
      if (ui.screen === 'screen-result' && payload.screen !== 'screen-result') sendLinkResultSync(Arena.state.lastResult);
      if (ui.screen === 'screen-room') broadcastLinkRoom();
      return;
    }
    if (type === 'room_action') { hostHandleRoomAction(payload, from); return; }
    if (type === 'queue_request') {
      const slot = Arena.room.slots.find((item) => item && item.kind === 'online' && item.clientId === from);
      if (slot && !slot.ready) {
        toast('队友还未准备，准备后才能开始匹配', 2400);
        broadcastLinkRoom();
        return;
      }
      if (ui.screen === 'screen-room') startQueueFromRoom();
      return;
    }
    if (type === 'queue_accept') {
      if (!ui.accept || ui.screen !== 'screen-queue') return;
      ui.accept.guestAccepted = true;
      setAcceptPlayerReady((player) => String(player.clientId || '') === String(from));
      maybeStartLinkedDraftFromAccept();
      return;
    }
    if (type === 'queue_cancel') {
      if (ui.screen === 'screen-queue') {
        declineQueue();
      }
      return;
    }
    if (type === 'guest_ban') {
      if (!linkIsHost() || !ui.draft || ui.screen !== 'screen-draft') return;
      if (ui.draft.step !== 'ban') return;
      ui.draft.peerBanId = payload && payload.champId ? payload.champId : null;
      ui.draft.guestBanSet = true;
      if (ui.draft.banWaiting) finalizeHostBans();
      else {
        renderDraftTeams();
        if (dom.draftBanHint) {
          const gName = ui.draft.peerBanId ? (champOf(ui.draft.peerBanId)?.name || ui.draft.peerBanId) : '未禁用';
          dom.draftBanHint.textContent = `队友已禁用：${gName}。请选择你要禁用的英雄并确认。`;
        }
      }
      return;
    }
    if (type === 'guest_pick') {
      if (!linkIsHost() || !ui.draft || ui.screen !== 'screen-draft' || ui.draft.step !== 'pick') return;
      if (ui.draft.peerLocked) return;
      ui.draft.peerPick = payload && payload.champId ? payload.champId : null;
      renderDraftTeams();
      return;
    }
    if (type === 'guest_locked') {
      if (!linkIsHost() || !ui.draft || ui.screen !== 'screen-draft') return;
      if (ui.draft.step !== 'pick') return;
      const champId = payload && payload.champId ? payload.champId : null;
      if (ui.draft.peerLocked || !champId) return;
      if (ui.draft.locked && ui.draft.preview === champId) {
        // 双方同时锁定了同一个英雄：房主优先，要求客机重选。
        ui.draft.peerPick = champId;
        ui.draft.peerLocked = false;
        ui.draft.guestChampId = null;
        void linkSend('guest_reject', { hostChampId: ui.draft.preview, reason: 'conflict' });
        if (dom.draftHint) dom.draftHint.textContent = '队友也选择了你已锁定的英雄，等待队友重新选择…';
        renderDraftTeams();
        return;
      }
      if (!filteredDraftPool(true).some(champ => champ.id === champId)) return;
      if (ui.draft.preview === champId) {
        ui.draft.preview = null;
        if (dom.btnLock) dom.btnLock.disabled = true;
      }
      ui.draft.peerLocked = true;
      ui.draft.peerPick = champId;
      ui.draft.guestChampId = champId;
      toast(`队友已锁定英雄：${champOf(champId)?.name || champId}`, 2400);
      renderDraft();
      maybeHostEnterAfterDraft();
      return;
    }
    if (type === 'prep_seat_sync') { hostApplyGuestPrepSeat(payload || {}, from); return; }
    if (type === 'prep_shared') { hostApplyGuestPrepShared(payload || {}, from); return; }
    if (type === 'surrender_request') {
      const t = Arena.state.tournament;
      if (t && t.id === payload.tournamentId && t.round === payload.round) hostStartGuestSurrender(from);
      return;
    }
    if (type === 'battle_auto') {
      const battle = Arena.state.battle;
      const hero = battle && battle.allies.find((unit) => unit.clientId === from && unit.onlineHuman);
      if (hero && !battle.serverStage && payload.id === battle.id && Number(payload?.seq || 0) > Number(hero.autoSeq || 0)) {
        hero.autoSeq = Number(payload.seq);
        hero.autoControlled = Boolean(payload.on);
        renderBattle();
        if (hero.autoControlled && battle.activeUid === hero.uid) resumeBattle();
      }
      return;
    }
    if (type === 'surrender_vote') { hostApplyGuestSurrenderVote(payload || {}, from); return; }
    if (type === 'battle_action') {
      hostApplyGuestBattleAction(payload || {}, from);
      return;
    }
    if (type === 'result_continue') {
      if (ui.screen === 'screen-result') resultPrimaryAction();
      return;
    }
  }

  function guestHandleHostMessage(type, payload) {
    if (stageMessages.has(type) && payload.stageSeq) {
      if (payload.stageSeq <= (ui.lastStageSeq || 0)) return;
      ui.lastStageSeq = payload.stageSeq;
    }
    if (type === 'room_sync') { if (['screen-room', 'screen-home'].includes(ui.screen)) applyGuestRoomSnapshot(payload); return; }
    if (type === 'queue_start') { applyRemoteQueue(payload || {}); return; }
    if (type === 'queue_found') { applyRemoteQueueFound(payload || {}); return; }
    if (type === 'queue_cancel_ack') { if (ui.screen === 'screen-queue') { stopAcceptTimers(); clearTimer('queue'); showRoom(); } return; }
    if (type === 'queue_accept') {
      if (!ui.accept || ui.accept.done) return;
      setAcceptPlayerReady((player) => !player.you && Boolean(player.clientId) && String(player.clientId) !== linkSelfId());
      return;
    }
    if (type === 'draft_start') { applyRemoteDraftStart(payload || {}); return; }
    if (type === 'draft_bans') { applyRemoteDraftBans(payload || {}); return; }
    if (type === 'draft_host_ban') { applyRemoteDraftHostBan(payload || {}); return; }
    if (type === 'draft_host_pick') { applyRemoteDraftHostPick(payload || {}); return; }
    if (type === 'guest_reject') { applyGuestDraftReject(payload || {}); return; }
    if (type === 'prep_state') { applyGuestPrepState(payload || {}); return; }
    if (type === 'prep_notice') { if (payload && payload.reason) toast(payload.reason, 2800); return; }
    if (type === 'surrender_sync') { applyGuestSurrenderSync(payload || {}); return; }
    if (type === 'link_wait') {
      warmHeroes(payload.champs);
      closeModal(); showLinkWaitScreen(payload.title, payload.sub); return; }
    if (type === 'battle_sync') { applyGuestBattleSync(payload || {}); return; }
    if (type === 'result_sync') { applyGuestResultSync(payload || {}); return; }
    if (type === 'link_end') {
      const L = linkApi();
      if (L && typeof L.reset === 'function') L.reset();
      Arena.leaveRoom();
      Arena.resetRun();
      showHome();
      return;
    }
  }

  function handleLinkMessage(type, payload, from) {
    if (type === 'duel_frame') { receiveDuel(payload); return; }
    if (linkIsHost()) hostHandlePeerMessage(type, payload, from);
    else if (linkIsGuest()) guestHandleHostMessage(type, payload);
  }

  function applyRemoteQueue(payload) {
    clearTimer('queue');
    showScreen('screen-queue');
    sfx('queue');
    queueStart = Number(payload.startedAt) || Date.now();
    const members = Array.isArray(payload.members) ? payload.members : Arena.roomMembers().filter(Boolean);
    const others = Array.isArray(payload.others) ? payload.others : makeOtherPlayers(Math.max(0, D.RULES.teams * D.RULES.heroesPerTeam - members.length));
    ui.queue = { members, others, found: 0 };
    ui.accept = null;
    if (dom.queueFound) dom.queueFound.hidden = true;
    if (dom.queuePartySize) dom.queuePartySize.textContent = `${members.length} / ${D.RULES.heroesPerTeam}`;
    if (dom.queueCopy) dom.queueCopy.textContent = `联机匹配中（${members.map((member) => member.name).join('、')}）……`;
    renderQueueRoster(0);
    every('queue', () => {
      const elapsed = (Date.now() - queueStart) / 1000;
      if (dom.queueElapsed) dom.queueElapsed.textContent = `00:${String(Math.floor(elapsed)).padStart(2, '0')}`;
      const found = Math.floor(ui.queue.others.length * Math.min(1, elapsed / 6));
      if (found !== ui.queue.found) renderQueueRoster(found);
    }, 250);
  }

  function applyRemoteQueueFound(payload) {
    if (!dom.queueFound) return;
    clearTimer('queue');
    showScreen('screen-queue');
    const players = Array.isArray(payload.players) ? payload.players : [];
    const selfId = linkSelfId();
    const roster = players.map((p) => ({
      name: p.name || '玩家', avatar: p.avatar || '', avatarFrame: p.avatarFrame, clientId: p.clientId || '',
      you: Boolean(p.clientId && p.clientId === selfId), ready: false,
    }));
    if (!roster.some((p) => p.you)) {
      const self = (ui.queue && ui.queue.members || []).find((m) => m.kind === 'player');
      if (self) {
        const found = roster.find((p) => p.name === self.name);
        if (found) found.you = true;
      }
    }
    ui.accept = { players: roster, remain: 12, done: false, meAccepted: false, guestAccepted: false };
    dom.queueFound.hidden = false;
    if (dom.btnAccept) dom.btnAccept.disabled = false;
    if (dom.acceptCount) {
      dom.acceptCount.textContent = '12';
      dom.acceptCount.style.setProperty('--accept-pct', '100%');
    }
    renderAcceptRoster();
    every('accept', () => {
      if (!ui.accept || ui.accept.done) return;
      ui.accept.remain -= 1;
      const remain = Math.max(0, ui.accept.remain);
      if (dom.acceptCount) {
        dom.acceptCount.textContent = String(remain);
        dom.acceptCount.style.setProperty('--accept-pct', `${Math.round((remain / 12) * 100)}%`);
      }
      if (ui.accept.remain > 0) sfx('countdown');
      if (ui.accept.remain <= 0) {
        toast('未在规定时间内接受对局');
        declineQueue();
      }
    }, 1000);
    sfx('matchFound');
  }

  function applyRemoteDraftStart(payload) {
    clearTimer('queue');
    clearTimer('accept');
    clearTimer('draft');
    clearTimer('draftAuto');
    clearTimer('draftEnter');
    showScreen('screen-draft');
    ui.draft = {
      step: 'ban', banned: [], bannedBy: {}, banPreview: null, preview: null, filter: 'all', search: '',
      locked: false, allyPicks: null, rosters: payload.rosters || buildDraftRosters(),
      hostMember: payload.hostMember || { kind: 'online', name: '队长' },
      allyMembers: Array.isArray(payload.allyMembers) ? payload.allyMembers : [],
      myBan: null, banWaiting: false, peerBanId: null, guestBanSet: false, hostBanId: null,
      peerPick: null, peerLocked: false, hostPickId: null, hostLocked: false,
    };
    Arena.state.draft = { timer: 20 };
    if (dom.btnLock) { dom.btnLock.disabled = true; dom.btnLock.hidden = false; dom.btnLock.querySelector('span').textContent = '锁定英雄'; }
    if (dom.btnBanLock) { dom.btnBanLock.disabled = true; dom.btnBanLock.hidden = false; }
    if (dom.btnBanSkip) { dom.btnBanSkip.disabled = false; dom.btnBanSkip.hidden = false; }
    renderDraft();
    renderDraftTimer();
  }

  function applyRemoteDraftBans(payload) {
    if (!linkIsGuest() || !ui.draft || ui.screen !== 'screen-draft') return;
    if (Array.isArray(payload.rosters)) ui.draft.rosters = payload.rosters;
    if (Array.isArray(payload.banned)) ui.draft.banned = payload.banned.slice();
    if (payload.bannedBy && typeof payload.bannedBy === 'object') ui.draft.bannedBy = payload.bannedBy;
    if (Array.isArray(payload.allyMembers)) ui.draft.allyMembers = payload.allyMembers;
    if (ui.draft.step === 'ban') {
      rerollBannedConflicts();
      if (ui.draft.preview && ui.draft.banned.includes(ui.draft.preview)) ui.draft.preview = null;
      ui.draft.step = 'pick';
      ui.draft.locked = false;
      ui.draft.allyPicks = null;
      ui.draft.banWaiting = false;
      ui.draft.hostPickId = null;
      ui.draft.hostLocked = false;
      if (dom.btnBanLock) dom.btnBanLock.hidden = true;
      if (dom.btnBanSkip) dom.btnBanSkip.hidden = true;
      if (dom.btnLock) { dom.btnLock.disabled = true; dom.btnLock.hidden = false; dom.btnLock.querySelector('span').textContent = '锁定英雄'; }
      if (dom.draftHint) {
        const myName = ui.draft.myBan ? (champOf(ui.draft.myBan)?.name || ui.draft.myBan) : null;
        dom.draftHint.textContent = `${myName ? `你禁用了${myName}` : '你未禁用英雄'}；双方禁用已完成，现在选择并锁定自己的英雄。`;
      }
      clearTimer('draft');
      renderDraft();
      renderDraftTimer();
    } else {
      renderDraftGrid();
      renderDraftTeams();
    }
  }

  function applyRemoteDraftHostBan(payload) {
    if (!linkIsGuest() || !ui.draft || ui.screen !== 'screen-draft') return;
    ui.draft.hostBanId = payload && payload.champId ? payload.champId : null;
    if (ui.draft.step !== 'ban') return;
    if (!ui.draft.banWaiting && dom.draftBanHint) {
      const hName = ui.draft.hostBanId ? (champOf(ui.draft.hostBanId)?.name || ui.draft.hostBanId) : '未禁用';
      dom.draftBanHint.textContent = `队长已禁用：${hName}。请选择你要禁用的英雄并确认。`;
    }
    renderDraftTeams();
  }

  function applyRemoteDraftHostPick(payload) {
    if (!linkIsGuest() || !ui.draft || ui.screen !== 'screen-draft' || ui.draft.step !== 'pick') return;
    const prevLocked = Boolean(ui.draft.hostLocked);
    if (prevLocked && !payload.locked) return;
    ui.draft.hostPickId = payload && payload.champId ? payload.champId : null;
    ui.draft.hostLocked = Boolean(payload && payload.locked);
    if (!prevLocked && ui.draft.hostLocked && ui.draft.hostPickId) {
      if (!ui.draft.locked && ui.draft.preview === ui.draft.hostPickId) {
        ui.draft.preview = null;
        if (dom.btnLock) dom.btnLock.disabled = true;
        toast('队长已锁定该英雄，请重新选择', 2400);
      }
      if (dom.draftHint && !ui.draft.locked) {
        dom.draftHint.textContent = `队长已锁定 ${champOf(ui.draft.hostPickId)?.name || ui.draft.hostPickId}，请选择并锁定你的英雄。`;
      }
      renderDraftGrid();
    }
    renderDraftPreview();
    renderDraftTeams();
  }

  function applyGuestDraftReject(payload) {
    if (!linkIsGuest() || !ui.draft || ui.screen !== 'screen-draft') return;
    ui.draft.locked = false;
    ui.draft.preview = null;
    ui.draft.hostLocked = Boolean(ui.draft.hostPickId);
    Arena.state.draft = { bannedIds: ui.draft.banned.slice(), locked: false };
    if (dom.btnLock) { dom.btnLock.disabled = true; dom.btnLock.hidden = false; dom.btnLock.querySelector('span').textContent = '锁定英雄'; }
    if (dom.draftHint) {
      const hostName = payload && payload.hostChampId ? (champOf(payload.hostChampId)?.name || payload.hostChampId) : '该英雄';
      dom.draftHint.textContent = `队长已先锁定 ${hostName}，请重新选择并锁定其他英雄。`;
    }
    toast('队长已先锁定该英雄，请重新选择', 2800);
    clearTimer('draft');
    renderDraft();
    renderDraftTimer();
  }

  function linkBattleSnapshot(battle) {
    const snapshot = Duel.pack(battle);
    const t = Arena.state.tournament;
    if (t) snapshot.linkTeams = E.buildStandings(t).filter(row => row.alive || row.id === battle.playerTeamId || row.id === battle.opponentTeamId);
    return snapshot;
  }

  const remoteBattle = b => Boolean(b?.serverStage || linkIsGuest());
  function duelCommand(type, b, data = {}) {
    return linkSend(type, { ...data, battleId: b.id, stage: b.serverStage });
  }

  // 对局刚开始和规则服务中断时保留最后一个可恢复状态。恢复后忽略旧进程的迟到帧。
  function resumeLocally(b) {
    if (!b || !b.serverStage || Arena.state.battle !== b || linkIsGuest() || b.result || ui.screen !== 'screen-battle') return;
    if (linkIsHost()) void duelCommand('duel_close', b);
    delete b.serverStage;
    pendingBattleAction = null;
    clearTimer('actionAck');
    setAuto(b.playerHero?.autoControlled);
    b.choiceUntil = 0;
    b.busy = true;
    renderBattle();
    resumeBattle();
  }

  function openDuel(battle) {
    Duel.captureFx(battle);
    battle.serverStage = ++stageSeq;
    ui.lastDuelAt = Date.now();
    ui.duelRev = 0;
    const payload = { stageSeq, battle: Duel.pack(battle, true) };
    void linkSend('duel_open', payload).then(reply => {
      if (reply?.accepted === false) resumeLocally(battle);
    });
    later('duelOpen', () => resumeLocally(battle), 4000);
  }

  function receiveDuel(payload) {
    const b = payload?.battle;
    const t = Arena.state.tournament;
    const old = Arena.state.battle;
    const guest = linkIsGuest();
    if (!t || !b || b.serverStage !== payload.stageSeq || t.phase === 'over' ||
        !['screen-battle','screen-loading','screen-prep'].includes(ui.screen)) return;
    if (!guest && (!linkIsHost() || old?.id !== b.id || old.serverStage !== b.serverStage)) return;
    if (guest && b.serverStage < (ui.lastStageSeq || 0)) return;
    if (old?.id === b.id && payload.revision <= ui.duelRev) return;
    if (guest) ui.lastStageSeq = b.serverStage;
    ui.duelRev = payload.revision;
    ui.lastDuelAt = Date.now();
    clearTimer('duelOpen');
    if (!guest) t.battle = b;
    applyGuestBattleSync(payload);
    if (!guest && b.result && !ui.timers.has('battleEnd')) later('battleEnd', showBattleResult, 650);
  }

  let linkBattleSyncTimer = null;
  let linkBattleSyncPending = false;
  let linkBattleRevision = 0;
  let sendingBattle = null;
  let pendingBattleAction = null;
  function scheduleLinkBattleSync(urgent = false) {
    const battle = Arena.state.battle;
    if (!linkIsHost() || !battle || battle.serverStage || battle.spectator || ui.screen !== 'screen-battle') return;
    linkBattleSyncPending = true;
    if (!urgent && (linkBattleSyncTimer || sendingBattle === battle)) return;
    clearTimeout(linkBattleSyncTimer);
    linkBattleSyncTimer = setTimeout(async () => {
      linkBattleSyncTimer = null;
      if (!linkIsHost() || Arena.state.battle !== battle || ui.screen !== 'screen-battle') return;
      linkBattleSyncPending = false;
      sendingBattle = battle;
      const revision = ++linkBattleRevision;
      try {
        const remaining = Math.max(0, (battle.choiceUntil || 0) - Date.now());
        const sent = await linkSend('battle_sync', { revision, battle: linkBattleSnapshot(battle), remaining });
        if (!sent && revision === linkBattleRevision) linkBattleSyncPending = true;
      } finally {
        if (revision === linkBattleRevision) {
          sendingBattle = null;
          if (linkBattleSyncPending && Arena.state.battle === battle) scheduleLinkBattleSync();
        }
      }
    }, urgent || !battle.busy ? 0 : 45);
  }

  function sendBattleAction(action) {
    const battle = Arena.state.battle;
    if (pendingBattleAction || !battle || battle.result) return;
    const request = { ...action, actionId: U.uid('action'), battleId: battle.id, turn: turnKey(battle) };
    pendingBattleAction = request;
    if (request.kind !== 'potion') {
      battle.busy = true;
      renderBattle();
    }
    const recover = () => {
      if (pendingBattleAction !== request || !remoteBattle(Arena.state.battle)) return;
      pendingBattleAction = null;
      const live = Arena.state.battle;
      if (live && turnKey(live) === request.turn && live.activeUid === live.playerHero?.uid && !live.result && request.kind !== 'potion') {
        live.busy = false;
        renderBattle();
      }
      toast('未收到操作确认，正在重新同步');
      if (live?.serverStage) void duelCommand('duel_sync', live);
      else void linkSend('sync_request', {});
    };
    later('actionAck', recover, 4500);
    const promise = battle.serverStage ? duelCommand('duel_action', battle, request) : linkSend('battle_action', request);
    void promise.then(sent => { if (!sent || sent.accepted === false) recover(); });
  }

  function enterGuestBattle(battle) {
    const selfId = linkSelfId();
    battle.playerHero = battle.allies.find((hero) => hero.clientId === selfId || (hero.owner && hero.owner.clientId === selfId))
      || battle.allies.find((hero) => hero.isPlayer) || battle.allies[0] || null;
    Arena.state.battle = battle;
    ui.linkGuestBattle = true;
    ui.linkGuestWaitingBattle = false;
    ui.selectedBattleHeroUid = battle.playerHero ? battle.playerHero.uid : null;
    enterBattle(battle);
  }

  function guestBattleUnitSignature(battle) {
    if (!battle) return '';
    const all = (battle.allies || []).concat(battle.enemies || [], battle.companions || [], battle.clones || []);
    return all.map((unit) => `${unit.uid}:${unit.side || ''}:${unit.isPet ? 'p' : ''}:${unit.isClone ? 'c' : ''}`).join('|');
  }

  function applyGuestBattleSync(payload) {
    if (!payload?.battle) return;
    const battle = payload.battle;
    const revision = Number(payload.revision) || 0;
    if (!battle.serverStage) {
      if (!linkIsGuest() || (revision && revision <= (ui.guestBattleRevision || 0))) return;
      if (revision) ui.guestBattleRevision = revision;
    }
    Duel.restore(battle);
    const previous = Arena.state.battle;
    const played = previous?.id === battle.id ? previous.fxSeq || 0 : 0;
    battle.floats = (battle.fxBatches || []).filter(group => group.seq > played).flatMap(group => group.items);
    battle.choiceUntil = payload.remaining ? Date.now() + payload.remaining : 0;
    const mine = battle.allies.find(hero => hero.clientId === linkSelfId()) || battle.allies[0];
    if (battle.serverStage || linkIsGuest()) {
      if (!ui.autoPending || ui.autoPending.id !== battle.id || mine.autoSeq >= ui.autoPending.seq) {
        ui.autoPending = null;
        setAuto(mine.autoControlled);
      }
      if (mine.autoControlled && mine.autoReason === 'timeout' && ui.timeoutAutoToastUid !== mine.uid) {
        ui.timeoutAutoToastUid = mine.uid;
        toast(`${mine.name || '该玩家'}连续 3 次超时，已自动开启托管。`, 3200);
      }
    }
    if (battle.serverStage && ui.autoPending?.on && battle.activeUid === mine.uid) battle.busy = true;
    const pending = pendingBattleAction;
    if (pending) {
      const ack = battle.serverStage ? mine.ack : battle.actionAck;
      if (ack?.id === pending.actionId || pending.turn !== turnKey(battle) || battle.result) {
        pendingBattleAction = null;
        clearTimer('actionAck');
        if (ack?.id === pending.actionId && ack.reason) toast(ack.reason);
      } else if (pending.kind !== 'potion') {
        battle.busy = true;
      }
    }
    const selfId = linkSelfId();
    const old = Arena.state.battle && ui.screen === 'screen-battle' ? Arena.state.battle : null;
    const oldFocus = old && old.focusUid;
    battle.playerHero = battle.allies.find((hero) => hero.clientId === selfId || (hero.owner && hero.owner.clientId === selfId))
      || battle.allies.find((hero) => hero.isPlayer) || battle.allies[0] || null;
    battle.allies.forEach(unit => { unit.isPlayer = unit === battle.playerHero; });
    if (old && turnKey(old) !== turnKey(battle) && dom.modalRoot?.querySelector('.card-choice-modal')) closeModal();
    if (oldFocus && C.enemiesOf(battle, battle.playerHero).some(hero => hero.uid === oldFocus && hero.alive)) battle.focusUid = oldFocus;
    else if (!battle.focusUid) {
      const first = battle.enemies.find((hero) => hero.alive) || battle.enemies[0];
      battle.focusUid = first ? first.uid : null;
    }
    if (!old || old.id !== battle.id) {
      closeModal();
      enterGuestBattle(battle);
      return;
    }
    const oldSig = guestBattleUnitSignature(old);
    const newSig = guestBattleUnitSignature(battle);
    // 保留客机当前选中的己方英雄与目标，避免战斗推进时焦点跳回。
    if (!ui.selectedBattleHeroUid || !battle.allies.concat(battle.enemies).some((hero) => hero.uid === ui.selectedBattleHeroUid)) {
      ui.selectedBattleHeroUid = battle.playerHero ? battle.playerHero.uid : null;
    }
    const prevPlayerUid = old.playerHero ? old.playerHero.uid : null;
    const nextPlayerUid = battle.playerHero ? battle.playerHero.uid : null;
    Arena.state.battle = battle;
    const needRebuild = oldSig !== newSig || prevPlayerUid !== nextPlayerUid;
    renderBattle(needRebuild);
  }

  function sendLinkResultSync(result) {
    if (!linkIsHost() || !result) return;
    const t = Arena.state.tournament;
    let clone = null;
    try {
      const seen = new WeakSet();
      clone = JSON.parse(JSON.stringify(result, (key, value) => {
        if (value && typeof value === 'object') {
          if (seen.has(value)) return undefined;
          seen.add(value);
        }
        return value;
      }));
    } catch (error) {
      clone = { round: result.round || 1, won: Boolean(result.won), over: Boolean(result.over), player: result.player || { hp: 0, gold: 0 }, opponent: result.opponent ? { name: result.opponent.name } : null };
    }
    if (t) {
      try {
        const team = E.playerTeam(t);
        const seat = prepGuestSeatIndexInHost(t);
        if (seat > 0) {
          clone.player = { ...result.player, gold: team.heroes[seat].gold };
          clone.goldFromKills = Math.round(t.battle?.goldEarnedByHero?.[team.id]?.[seat] || 0);
          for (const h of clone.battle?.heroes || []) h.isPlayer = h.side === 'ally' && h.slot === seat;
        }
        clone.linkHeroes = team.heroes.map((slot, index) => {
          const champ = champOf(slot.champId);
          return { champId: slot.champId, name: champ ? champ.name : slot.champId, isPlayer: index === seat };
        });
        if (!clone.standings?.length) clone.standings = E.buildStandings(t);
      } catch (error) { /* ignore */ }
    }
    void linkSend('result_sync', { tournamentId: t?.id, result: clone });
  }

  function applyGuestResultSync(payload) {
    if (!linkIsGuest() || !payload || !payload.result) return;
    const result = payload.result;
    const t = Arena.state.tournament;
    if (!t || (payload.tournamentId && payload.tournamentId !== t.id) || result.round < t.round) return;
    if (t.lastResolvedRound === result.round && ui.screen === 'screen-result') return;
    t.lastResolvedRound = result.round;
    if (result.prestige) {
      const rank = (result.standings || result.linkStandings || []).find(row => row.isPlayer)?.rank;
      if (rank) result.prestige = Arena.awardRoundPrestige(t.id, result.round, rank);
    }
    pendingBattleAction = null;
    clearTimer('actionAck');
    closeModal();
    Arena.state.lastResult = result;
    Arena.state.linkFreeResult = result;
    showResultScreen(result);
  }

  function hostApplyGuestBattleAction(action, fromClientId) {
    const battle = Arena.state.battle;
    if (!linkIsHost() || !battle || battle.serverStage || battle.spectator || ui.screen !== 'screen-battle' || battle.result || Arena.state.tournament?.phase === 'over') return;
    const guest = battle.allies.find(hero => hero.clientId === fromClientId && hero.onlineHuman);
    if (!guest || !action.actionId || action.battleId !== battle.id || battle.actionAck?.id === action.actionId) {
      scheduleLinkBattleSync(true);
      return;
    }
    const potion = action.kind === 'potion';
    const ack = battle.actionAck = { id: action.actionId };
    try {
      if (!potion && (action.turn !== turnKey(battle) || battle.activeUid !== guest.uid || battle.busy || battle.choiceUntil <= Date.now())) {
        ack.reason = '回合已更新，请重新选择';
        return;
      }
      const result = applyBattleMove(battle, guest, action);
      if (!result?.ok) { ack.reason = result?.reason || '当前无法执行该操作'; return; }
      guest.timeoutStreak = 0;
      guest.autoReason = '';
      if (!potion) {
        battle.actionVersion = (battle.actionVersion || 0) + 1;
        if (action.kind !== 'keep') battle.choiceUntil = 0;
      }
      if (battle.result) {
        renderBattle();
        later('battleEnd', showBattleResult, 500);
      } else if (!potion && (action.kind === 'endTurn' || !C.hasAvailableAction(battle, guest))) {
        battle.busy = true;
        C.advanceTurn(battle, { manual: action.kind === 'endTurn' && Boolean(action.manual) });
        if (battle.result) showBattleResult();
        else resumeBattle();
      } else renderBattle();
    } finally {
      scheduleLinkBattleSync(true);
    }
  }

  function setupLinkIntegration() {
    const L = linkApi();
    if (!L) return;
    L.on('invite', showLinkInviteModal);
    L.on('invite_closed', () => {
      if (dom.modalRoot?.querySelector('[data-link-accept]')) closeModal();
      ui.linkInvite = null;
    });
    L.on('status', info => {
      if (info.role) return;
      ui.lastStageSeq = ui.roomRevision = 0;
      pendingBattleAction = null;
      prepGuestAckMap = {};
      prepGuestLastStateSeq = prepGuestSeq = ui.guestBattleRevision = ui.duelRev = 0;
      ui.autoPending = ui.castSurrender = null;
      ui.requestingSurrender = false;
      clearTimeout(prepGuestSyncTimer);
      clearTimeout(prepHostBroadcastTimer);
      prepGuestSyncTimer = prepHostBroadcastTimer = null;
      ui.linkGuestWaitingBattle = false;
      ui.pendingOnlineInvite = null;
      ui.lastLinkedPeerId = '';
      if (ui.screen === 'screen-room' || ui.screen === 'screen-home') {
        renderFriendList('home');
        renderFriendList('room');
      }
    });
    L.on('peer_joined', ({ peer } = {}) => handleLinkPeerJoined(peer));
    L.on('declined', handleLinkInviteDeclined);
    L.on('peer_left', handleLinkPeerLeft);
    L.on('message', ({ type, payload, from } = {}) => handleLinkMessage(type, payload, from));
    if (Arena.bus && typeof Arena.bus.on === 'function') {
      Arena.bus.on('room:changed', () => {
        if (linkIsHost() && ui.screen === 'screen-room') broadcastLinkRoom();
      });
    }
    if (typeof L.start === 'function') L.start();
    let lastRequest = 0;
    every('linkRecovery', () => {
      const live = Arena.state.battle;
      if (ui.screen === 'screen-battle' && live?.serverStage && !live.result) {
        const now = Date.now();
        if (now - Math.max(lastRequest, ui.lastDuelAt) > (pendingBattleAction || ui.autoPending ? 1250 : 3200)) {
          lastRequest = now;
          void duelCommand('duel_sync', live).then(reply => {
            if (reply?.accepted === false || Date.now() - ui.lastDuelAt > 8000) {
              if (linkIsHost()) resumeLocally(live);
              else if (linkIsGuest()) void linkSend('sync_request', { screen: ui.screen });
            }
          });
        }
        return;
      }
      if (!linkIsGuest() || !L.isConnected() || !['screen-battle', 'screen-loading', 'screen-prep', 'screen-room', 'screen-draft', 'screen-result'].includes(ui.screen)) return;
      const now = Date.now();
      const interval = pendingBattleAction ? 1400 : ['screen-room', 'screen-result'].includes(ui.screen) ? 12000 : 5000;
      if (now - Math.max(lastRequest, L.state.lastPeerSeen) < interval) return;
      lastRequest = now;
      void linkSend('sync_request', { screen: ui.screen });
    }, 500);
  }

  function bindFriendScope(scope) {
    const ids = FRIEND_SCOPE[scope];
    const list = dom[ids.list];
    if (!list) return;
    list.addEventListener('click', (event) => {
      const onlineBtn = event.target.closest('[data-invite-online]');
      if (linkIsGuest()) { toast('请由队长邀请队友'); return; }
      if (onlineBtn) {
        const clientId = onlineBtn.dataset.inviteOnline;
        const user = presenceSnapshot().online.find((entry) => entry.clientId === clientId);
        if (!user) { toast('该玩家已离线'); renderFriendList(scope); return; }
        const result = Arena.inviteOnlinePlayer(user);
        if (!result.ok) { toast(result.reason); return; }
        const invitation = result.member;
        ui.pendingOnlineInvite = invitation;
        const L = linkApi();
        if (L && typeof L.invite === 'function') {
          L.invite(user).then(() => {
            if (ui.pendingOnlineInvite !== invitation) return;
            sfx('gold');
            toast(`已向「${user.name}」发送联机邀请，等待对方接受…`, 3200);
          }).catch((error) => {
            if (Arena.room.pendingOnline[user.clientId] !== invitation) return;
            Arena.roomRemoveOnline(user.clientId);
            ui.pendingOnlineInvite = null;
            toast(`联机邀请失败：${error && error.message ? error.message : '在线服务不可用'}`, 3200);
          });
        } else {
          Arena.roomRemoveOnline(user.clientId);
          ui.pendingOnlineInvite = null;
          toast('联机服务不可用');
        }
        return;
      }
      const btn = event.target.closest('[data-invite]');
      if (!btn) return;
      const result = Arena.inviteFriend(btn.dataset.invite);
      if (!result.ok) { toast(result.reason); return; }
      toast(`已向 ${Arena.friendById(btn.dataset.invite).name}（人机）发出邀请，等待回应…`);
    });
    const tabs = dom[ids.tabs];
    if (tabs) tabs.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-friend-filter]');
      if (!btn) return;
      ui.friends[scope].filter = btn.dataset.friendFilter;
      renderFriendList(scope);
    });
    const input = dom[ids.search];
    if (input) input.addEventListener('input', () => {
      ui.friends[scope].search = input.value;
      renderFriendList(scope);
    });
  }

  function startSocialTicker() {
    every('social', () => {
      const event = Arena.socialTick();
      if (!event) return;
      if (ui.screen !== 'screen-home' && ui.screen !== 'screen-room') return;
      const text = {
        online: `${event.friend.name} 上线了`,
        back: `${event.friend.name} 回到了大厅`,
        ingame: `${event.friend.name} 开始了一局斗魂竞技场`,
        offline: `${event.friend.name} 下线了`,
        away: `${event.friend.name} 暂时离开了`,
      }[event.type];
      if (text) toast(text, 2200);
    }, 9000);
  }

  /* ---- 底部房间栏 --------------------------------------------------------- */
  function memberTag(member) {
    return member.kind === 'player' ? '你' : member.kind === 'online' ? '' : member.kind === 'friend' ? '人机' : 'AI';
  }

  function renderPartyBar() {
    const members = Arena.roomMembers();
    const size = members.filter(Boolean).length;
    if (dom.partyStatusTitle) dom.partyStatusTitle.textContent = `队伍 ${size} / ${members.length}`;
    if (dom.partyStatusSub) {
      dom.partyStatusSub.textContent = size === members.length
        ? '全员就位 · 点击「开始匹配」进入准备房间'
        : '进入准备房间后可邀请好友，空位由 AI 队友补齐';
    }
    if (!dom.partyMembers) return;
    dom.partyMembers.innerHTML = members.map((member, index) => {
      if (!member) {
        return `<button class="party-member is-empty" type="button" data-party-empty="${index}"><span>＋</span><span><b>空位</b><small>邀请好友 / AI 补位</small></span></button>`;
      }
      const sub = member.kind === 'player' ? `你 · ${member.rank}`
        : member.kind === 'online' ? `在线玩家 · 已就位`
          : member.kind === 'friend' ? `人机好友 · 已就位`
            : `${member.title} · AI 队友`;
      const tag = memberTag(member);
      return `
        <div class="party-member is-${member.kind}">
          <img ${frameAttr(member)} src="${avatarSrc(member.avatar)}" fetchpriority="high" decoding="async" alt="">
          <span><b>${esc(member.name)}${tag ? `<i class="party-tag">${tag}</i>` : ''}</b><small>${esc(sub)}</small></span>
        </div>`;
    }).join('');
    $$('[data-party-empty]', dom.partyMembers).forEach((btn) => btn.addEventListener('click', showRoom));
  }

  /* ======================================================================
     ROOM — 准备房间：邀请好友 / AI 补位 / 开始匹配
     ====================================================================== */
  function showRoom() {
    applyFrame();
    showScreen('screen-room');
    const mode = Arena.modeOf(Arena.state.modeId) || D.MODES[0];
    if (dom.roomArt) dom.roomArt.style.backgroundImage = `url('${mode.art}')`;
    if (dom.roomModeGlyph) dom.roomModeGlyph.textContent = mode.glyph;
    if (dom.roomModeName) dom.roomModeName.textContent = mode.name;
    if (dom.roomModeMeta) dom.roomModeMeta.textContent = `${mode.format} · ${mode.players} · ${mode.duration}`;
    const allTeams = (D.TEAM_TEMPLATES || []).slice(0, 6);
    // 进入准备房间默认回到左上角第一支小队的 1 号位（保留原有队友，不把队友带走）。
    // 联机房间中如果已有在线队友，保留当前已经换好的位置，不强制重置。
    const keepLinkedPositions = linkIsGuest() || linkIsHost() || Arena.roomPendingInviteCount();
    if (!keepLinkedPositions && typeof Arena.roomResetDefault === 'function') Arena.roomResetDefault();
    ui.roomTeamId = typeof Arena.roomTeamId === 'function'
      ? Arena.roomTeamId()
      : ((allTeams[0] && allTeams[0].id) || 'neon');
    if (!allTeams.some((team) => team.id === ui.roomTeamId)) {
      ui.roomTeamId = (allTeams[0] || { id: 'neon' }).id;
    }
    const roomAvatar = $('#room-player-avatar');
    const roomName = $('#room-player-name');
    const roomLevel = $('#room-player-level');
    if (roomAvatar) roomAvatar.src = Arena.state.player.avatar || Arena.PLAYER_AVATAR;
    if (roomName) roomName.textContent = Arena.state.player.name || '访客';
    if (roomLevel) roomLevel.textContent = `等级 ${Arena.state.player.level || 1}`;
    renderRoom();
    renderFriendList('room');
    startSocialTicker();
    if (global.ArenaPresence && typeof global.ArenaPresence.start === 'function') global.ArenaPresence.start();
  }

  function roomMemberSlotHtml(member, index, team, mine) {
    const joinAttrs = `data-room-join-team="${esc(team.id)}" data-room-join-slot="${index}"`;
    const posLabel = `<span class="room-team-slot-index">${index + 1}号位</span>`;
    if (!member) {
      return `
        <article class="room-team-slot is-empty ${mine ? 'is-mine-empty' : 'is-switchable'}" ${joinAttrs} style="--team-color:${team.color || '#5ea7d8'}" title="点击切换到${esc(team.name)}的 ${index + 1} 号位" role="button" tabindex="0">
          ${posLabel}
          <span class="room-team-plus-btn" aria-hidden="true"><span class="room-team-plus">＋</span></span>
          <b>${mine ? '点击切换到这里' : '点击切换加入'}</b>
          <small>${mine ? `${index + 1} 号位空位` : `${esc(team.name)} · ${index + 1} 号位`}</small>
          ${mine ? `<div class="room-team-slot-actions">
            <button class="btn btn-ghost btn-small" type="button" data-slot-ai="${index}">AI 补位</button>
            <button class="btn btn-gold btn-small" type="button" data-slot-invite="${index}">邀请</button>
          </div>` : ''}
        </article>`;
    }
    const tag = member.kind === 'player' ? (linkIsGuest() ? (Arena.room.guestReady ? '已准备' : '未准备') : '队长')
      : member.kind === 'online' ? (member.ready ? '已准备' : '未准备')
        : member.kind === 'friend' ? '人机' : 'AI 队友';
    const meta = member.kind === 'ai' ? esc(member.title) : member.kind === 'player' ? '你的英雄在选人阶段决定' : `Lv.${member.level}`;
    let actions = '';
    if (mine && member.kind !== 'player') {
      if (linkIsGuest()) {
        actions = '';
      } else if (member.kind === 'ai') {
        actions = `<div class="room-team-slot-actions"><button class="btn btn-ghost btn-small" type="button" data-slot-cycle="${index}">更换</button><button class="btn btn-ghost btn-small" type="button" data-slot-remove="${index}">移出</button></div>`;
      } else if (member.kind === 'online' || member.kind === 'friend') {
        actions = `<div class="room-team-slot-actions"><button class="btn btn-ghost btn-small" type="button" data-slot-remove="${index}">移出</button></div>`;
      }
    }
    // 已占用的位置不能交换，只允许点击明确的空位。
    const joinTitle = member.kind === 'player' ? '你的当前位置' : '这个位置已经有人，不能换位';
    return `
      <article ${frameAttr(member)} class="room-team-slot is-${member.kind} ${member.kind === 'player' ? 'is-player' : ''}" title="${joinTitle}">
        <img class="room-team-face" src="${avatarSrc(member.avatar)}" fetchpriority="high" decoding="async" alt="">
        ${posLabel}
        <div class="room-team-slot-body">
          <b>${esc(member.name)}</b>
          <small>${esc(meta)}</small>
        </div>
        ${tag ? `<span class="room-team-slot-tag">${tag}</span>` : ''}
        ${actions}
      </article>`;
  }

  function roomTeamPanelHtml(team, options = {}) {
    const mine = Boolean(options.mine);
    const slots = options.members || [null, null, null];
    const count = slots.filter(Boolean).length;
    const hasAnyMember = count > 0;
    return `
      <article class="room-team-panel ${mine ? 'is-you' : 'is-ai is-open'}" style="--team-color:${team.color || '#5ea7d8'}" data-room-team="${esc(team.id)}">
        <header class="room-team-head">
          <span class="room-team-glyph">${team.glyph || '✦'}</span>
          <div><b class="room-team-name">${esc(team.name)}</b><small>${mine ? `你的小队 · ${count} / 3 · 点击空位即可换位` : (hasAnyMember ? `留在该小队的队友 · ${count} / 3 · 点击切换加入` : '点击任意区域即可切换到此队')}</small></div>
          <em class="room-team-tag">${mine ? '队长' : '点击切换'}</em>
        </header>
        <div class="room-team-slots">
          ${[0, 1, 2].map((index) => roomMemberSlotHtml(slots[index] || null, index, team, mine)).join('')}
        </div>
      </article>`;
  }

  function renderRoom() {
    if (ui.screen !== 'screen-room') return;
    const box = dom.roomTeams;
    if (!box) return;
    const allTeams = (D.TEAM_TEMPLATES || []).slice(0, 6);
    if (typeof Arena.roomTeamId === 'function') ui.roomTeamId = Arena.roomTeamId();
    if (!ui.roomTeamId || !allTeams.some((team) => team.id === ui.roomTeamId)) {
      ui.roomTeamId = (allTeams[0] || { id: 'neon', name: '迅捷蟹', glyph: '✦', color: '#5ea7d8' }).id;
    }
    const members = Arena.roomMembers();
    const mineTemplate = allTeams.find((team) => team.id === ui.roomTeamId) || allTeams[0];
    const teamSlotsOf = (teamId) => {
      if (typeof Arena.roomTeamSlots === 'function') return Arena.roomTeamSlots(teamId);
      return teamId === mineTemplate.id ? members : [null, null, null];
    };
    const totalPublic = allTeams.reduce((sum, team) => sum + teamSlotsOf(team.id).filter(Boolean).length, 0);
    const record = Arena.state.record || {};
    const prestige = Number.isFinite(Number(record.prestige)) ? Math.max(0, Number(record.prestige)) : 49734;
    const level = Number(record.level) || (typeof Arena.prestigeLevelOf === 'function' ? Arena.prestigeLevelOf(prestige) : 1 + Math.floor(prestige / 4500));
    const games = record.games || 0;
    if (dom.roomTeamsMeta) {
      dom.roomTeamsMeta.innerHTML = `
        <div class="room-journey">
          <span class="room-journey-icon">✦</span>
          <div><b>斗魂竞技场赛季旅程</b><small>${level} 级 · ${U.num(prestige)} 名望 · 已完成 ${games} 局</small></div>
          <em>✓ 完成</em>
        </div>
        <div class="room-teams-info">
          <span>公开的小队</span><b>${totalPublic} / 18</b><small>每回合按名次获得名望 · 第一名 +100</small>
        </div>`;
    }
    box.innerHTML = allTeams.map((team) => roomTeamPanelHtml(team, {
      mine: team.id === mineTemplate.id,
      members: teamSlotsOf(team.id),
    })).join('');
    const switchSelfTo = (teamId, requestedSlot) => {
      const targetSlot = Number.isInteger(requestedSlot) ? requestedSlot : 0;
      const currentSlots = typeof Arena.roomTeamSlots === 'function' ? Arena.roomTeamSlots(teamId) : Arena.room.slots;
      if (currentSlots[targetSlot]) {
        toast('这个位置已经有人，不能换位');
        return;
      }
      if (linkIsGuest()) {
        if (teamId !== Arena.roomTeamId()) { toast('联机时由队长选择小队，你可以点击当前小队位置换位'); return; }
        void linkSend('room_action', { action: 'guest_move', slot: targetSlot });
        sfx('click');
        return;
      }
      if (typeof Arena.roomSwitchTeam === 'function') {
        const result = Arena.roomSwitchTeam(teamId, targetSlot);
        if (!result || !result.ok) {
          if (result && result.reason) toast(result.reason);
          return;
        }
        ui.roomTeamId = result.teamId || teamId;
        sfx('click');
        renderRoom();
        return;
      }
      ui.roomTeamId = teamId;
      renderRoom();
    };
    box.onclick = (event) => {
      const actionBtn = event.target.closest('[data-slot-ai],[data-slot-cycle],[data-slot-remove],[data-slot-invite]');
      if (actionBtn) {
        if (linkIsGuest()) {
          if (actionBtn.dataset.slotAi != null) { void linkSend('room_action', { action: 'add_ai' }); sfx('gold'); }
          else if (actionBtn.dataset.slotCycle != null) { void linkSend('room_action', { action: 'cycle_ai', slot: Number(actionBtn.dataset.slotCycle) }); }
          else if (actionBtn.dataset.slotRemove != null) { void linkSend('room_action', { action: 'remove', slot: Number(actionBtn.dataset.slotRemove) }); sfx('hit'); }
          else toast('联机时由队长邀请在线玩家或 AI 队友');
          return;
        }
        if (actionBtn.dataset.slotAi != null) {
          const result = Arena.roomAddAi();
          if (!result.ok) { toast(result.reason); return; }
          sfx('gold');
        } else if (actionBtn.dataset.slotCycle != null) {
          Arena.roomCycleAi(Number(actionBtn.dataset.slotCycle));
        } else if (actionBtn.dataset.slotRemove != null) {
          const slot = Number(actionBtn.dataset.slotRemove);
          if (Arena.room.slots[slot]?.kind === 'online') void linkApi().leave();
          Arena.roomRemove(slot);
          sfx('hit');
        } else if (actionBtn.dataset.slotInvite != null) {
          ui.friends.room.filter = 'online';
          renderFriendList('room');
          const card = dom.roomFriendList && dom.roomFriendList.closest('.friend-card');
          if (card) {
            card.classList.remove('is-flash');
            void card.offsetWidth;
            card.classList.add('is-flash');
            card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          }
          toast('在右侧好友列表点击「邀请」');
        }
        return;
      }
      const slotEl = event.target.closest('.room-team-slot[data-room-join-team]');
      const panelEl = event.target.closest('.room-team-panel[data-room-team]');
      if (slotEl) {
        switchSelfTo(slotEl.dataset.roomJoinTeam, Number(slotEl.dataset.roomJoinSlot));
        return;
      }
      if (event.target.closest('.room-team-slot')) return;
      if (panelEl) {
        const teamId = panelEl.dataset.roomTeam;
        if (teamId === ui.roomTeamId) return;
        const slots = teamSlotsOf(teamId);
        const empty = slots.findIndex((member) => !member);
        if (empty < 0) { toast('该小队已满，先换一个有空位的小队'); return; }
        switchSelfTo(teamId, empty);
      }
    };
    box.onkeydown = (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const slotEl = event.target.closest('.room-team-slot[role="button"]');
      if (!slotEl) return;
      event.preventDefault();
      switchSelfTo(slotEl.dataset.roomJoinTeam, Number(slotEl.dataset.roomJoinSlot));
    };
    // 邀请回应只在好友列表内体现，不再在房间顶部显示“等待回应：xxx”。
    if (dom.roomPending) {
      dom.roomPending.hidden = true;
      dom.roomPending.innerHTML = '';
    }
    const size = members.filter(Boolean).length;
    const onlineSlots = Arena.room.slots.filter((slot) => slot && slot.kind === 'online');
    const waitingReady = onlineSlots.filter((slot) => !slot.ready);
    const isGuest = linkIsGuest();
    const pending = Arena.roomPendingInviteCount();
    if (dom.roomReady) {
      if (isGuest) {
        const ready = Boolean(Arena.room.guestReady);
        dom.roomReady.innerHTML = `<button class="btn ${ready ? 'btn-ghost' : 'btn-gold'}" id="btn-room-ready" data-room-ready type="button">${ready ? '✓ 已准备（点击取消）' : '准备'}</button>
          <span>${ready ? '你已准备，等待队长开始匹配' : '被邀请的真人玩家需要先点击「准备」'}</span>`;
      } else if (pending) {
        dom.roomReady.textContent = '等待邀请回复，接受后才会加入房间';
      } else if (waitingReady.length) {
        dom.roomReady.innerHTML = `<b>等待 ${waitingReady.map((slot) => esc(slot.name || '队友')).join('、')} 准备</b> · 所有被邀请的真人准备后才能开始匹配`;
      } else if (onlineSlots.length) {
        dom.roomReady.innerHTML = '<b>全员已准备</b> · 可以开始匹配';
      } else {
        dom.roomReady.innerHTML = size === members.length
          ? '<b>全员就位</b> · 可以开始匹配'
          : `<b>${size} / ${members.length}</b> 已就位 · 空位将由 AI 队友补齐`;
      }
    }
    if (dom.btnRoomStart) {
      const label = dom.btnRoomStart.querySelector('span');
      if (isGuest) {
        dom.btnRoomStart.hidden = false;
        dom.btnRoomStart.disabled = !Arena.room.guestReady;
        if (label) label.textContent = Arena.room.guestReady ? '提醒队长开始匹配' : '等待准备';
      } else {
        dom.btnRoomStart.hidden = false;
        dom.btnRoomStart.disabled = pending > 0 || waitingReady.length > 0;
        if (label) label.textContent = '开始匹配';
        dom.btnRoomStart.title = waitingReady.length ? `等待 ${waitingReady.map((slot) => slot.name || '队友').join('、')} 准备` : '';
      }
    }
  }

  function startQueueFromRoom() {
    if (linkIsGuest()) {
      if (!Arena.room.guestReady) { toast('请先点击「准备」，再提醒队长开始匹配'); return; }
      void linkSend('queue_request', {});
      toast('已发送开始匹配请求，等待队长开启匹配…', 2400);
      return;
    }
    const waiting = Arena.room.slots.filter((slot) => slot && slot.kind === 'online' && !slot.ready);
    if (waiting.length) {
      toast(`等待 ${waiting.map((slot) => slot.name || '队友').join('、')} 准备后才能开始匹配`, 2800);
      renderRoom();
      return;
    }
    if (Arena.roomPendingInviteCount()) { toast('请等待邀请回复，或离开房间取消邀请'); return; }
    const added = Arena.roomFillAi();
    if (added.length) toast(`空位已由 ${added.map((bot) => bot.name).join('、')} 补齐`);
    startQueue();
  }

  /* ======================================================================
     QUEUE — 寻找对局 → 对局已找到（接受倒计时）
     ====================================================================== */
  let queueStart = 0;

  function makeOtherPlayers(count) {
    const used = new Set();
    const usedChamps = new Set();
    const players = [];
    while (players.length < count) {
      const name = `${U.pick(OTHER_NAME_A)}${U.pick(OTHER_NAME_B)}`;
      if (used.has(name)) continue;
      const champId = U.pick(D.CHAMPION_ORDER);
      if (usedChamps.has(champId)) continue;
      used.add(name);
      usedChamps.add(champId);
      players.push({ name, portrait: champOf(champId).portrait });
    }
    return players;
  }

  function startQueue() {
    showScreen('screen-queue');
    sfx('queue');
    queueStart = Date.now();
    const members = Arena.roomMembers().filter(Boolean);
    const total = D.RULES.teams * D.RULES.heroesPerTeam;
    ui.queue = { members, others: makeOtherPlayers(total - members.length), found: 0 };
    ui.accept = null;
    if (dom.queueFound) dom.queueFound.hidden = true;
    if (dom.queuePartySize) dom.queuePartySize.textContent = `${members.length} / ${D.RULES.heroesPerTeam}`;
    if (dom.queueCopy) dom.queueCopy.textContent = `正在为你的三人队（${members.map((member) => member.name).join('、')}）寻找另外五支队伍……`;
    renderQueueRoster(0);
    if (linkIsHost()) {
      const rosterMembers = members.map((member) => Object.assign({}, member, {
        clientId: member.kind === 'player' ? linkSelfId() : (member.clientId || ''),
      }));
      void linkSend('queue_start', { startedAt: queueStart, members: rosterMembers, others: ui.queue.others });
    }
    every('queue', () => {
      const elapsed = (Date.now() - queueStart) / 1000;
      if (dom.queueElapsed) dom.queueElapsed.textContent = `00:${String(Math.floor(elapsed)).padStart(2, '0')}`;
      const found = Math.floor(ui.queue.others.length * Math.min(1, elapsed / 6));
      if (found !== ui.queue.found) renderQueueRoster(found);
      if (elapsed >= 6) {
        clearTimer('queue');
        showQueueFound();
      }
    }, 250);
  }

  function renderQueueRoster(foundCount) {
    if (!dom.queueRoster || !ui.queue) return;
    ui.queue.found = foundCount;
    const slots = ui.queue.members.map((member) => `<span class="queue-slot is-you" title="${esc(member.name)}"><img ${frameAttr(member)} src="${avatarSrc(member.avatar)}" fetchpriority="high" decoding="async" alt=""><span>${esc(member.name)}</span></span>`);
    ui.queue.others.forEach((other, index) => {
      if (index < foundCount) {
        slots.push(`<span class="queue-slot is-found" title="${esc(other.name)}"><img src="${avatarSrc(other.portrait)}" alt=""><b class="queue-slot-fallback">${esc((other.name || '?').slice(0, 1))}</b><span>${esc(other.name)}</span></span>`);
      } else {
        slots.push('<span class="queue-slot is-ghost"><span>?</span></span>');
      }
    });
    dom.queueRoster.innerHTML = slots.join('');
    if (dom.queueProgress) {
      const total = ui.queue.members.length + Math.min(foundCount, ui.queue.others.length);
      dom.queueProgress.innerHTML = `已找到 <b>${total}</b> / ${ui.queue.members.length + ui.queue.others.length} 名玩家`;
    }
  }

  function showQueueFound() {
    if (!dom.queueFound || !ui.queue) return;
    dom.queueFound.hidden = false;
    const linkedHost = linkIsHost();
    const selfClientId = linkSelfId();
    const players = ui.queue.members.map((member) => {
      const memberClientId = member.kind === 'player' ? selfClientId : (member.clientId || '');
      return {
        name: member.name, avatar: member.avatar, avatarFrame: member.avatarFrame, clientId: memberClientId,
        you: member.kind === 'player',
        ready: linkedHost ? false : member.kind === 'player',
      };
    }).concat(ui.queue.others.map((other) => ({ name: other.name, avatar: other.portrait, you: false, ready: false, clientId: '' })));
    ui.accept = { players, remain: 12, done: false, meAccepted: false, guestAccepted: false };
    if (dom.btnAccept) dom.btnAccept.disabled = false;
    if (linkedHost) {
      void linkSend('queue_found', {
        players: players.map((p) => ({ name: p.name, avatar: p.avatar, avatarFrame: p.avatarFrame, clientId: p.clientId || '' })), remain: 12,
      });
    }
    if (dom.acceptCount) {
      dom.acceptCount.textContent = '12';
      dom.acceptCount.style.setProperty('--accept-pct', '100%');
    }
    renderAcceptRoster();
    // 其他玩家陆续接受（真人玩家保留给本人点击接受）
    players.forEach((player, index) => {
      if (player.you) return;
      if (linkedHost && player.clientId) return;
      later(`accept-${index}`, () => {
        if (!ui.accept || ui.accept.done) return;
        player.ready = true;
        renderAcceptRoster();
      }, 500 + Math.random() * 5200);
    });
    every('accept', () => {
      if (!ui.accept) return;
      ui.accept.remain -= 1;
      const remain = Math.max(0, ui.accept.remain);
      if (dom.acceptCount) {
        dom.acceptCount.textContent = String(remain);
        dom.acceptCount.style.setProperty('--accept-pct', `${Math.round((remain / 12) * 100)}%`);
      }
      if (ui.accept.remain > 0) sfx('countdown');
      if (ui.accept.remain <= 0) {
        toast('未在规定时间内接受对局');
        declineQueue();
      }
    }, 1000);
    sfx('matchFound');
  }

  function renderAcceptRoster() {
    const accept = ui.accept;
    if (!accept || !dom.acceptRoster) return;
    dom.acceptRoster.innerHTML = accept.players.map((player) => `
      <span class="accept-player ${player.you ? 'is-you' : ''} ${player.ready ? 'is-ready' : ''}" title="${esc(player.name)}${player.ready ? ' · 已接受' : ''}">
        <img ${frameAttr(player)} src="${avatarSrc(player.avatar)}" alt=""><span>${esc(player.name)}</span>${player.ready ? '<b>✓</b>' : ''}
      </span>`).join('');
    if (dom.acceptReady) dom.acceptReady.textContent = String(accept.players.filter((player) => player.ready).length);
  }

  function stopAcceptTimers() {
    clearTimer('queue');
    clearTimer('accept');
    if (ui.accept && ui.accept.players) {
      ui.accept.players.forEach((player, index) => clearTimer(`accept-${index}`));
    }
    if (ui.accept) ui.accept.done = true;
  }

  function acceptQueue() {
    if (!ui.accept || ui.accept.done) return;
    if (linkIsGuest()) {
      if (ui.accept.meAccepted) return;
      ui.accept.meAccepted = true;
      const selfId = linkSelfId();
      setAcceptPlayerReady((player) => player.you || String(player.clientId || '') === selfId);
      if (dom.btnAccept) dom.btnAccept.disabled = true;
      clearTimer('accept');
      clearTimer('queue');
      void linkSend('queue_accept', {});
      toast('已接受对局，等待队长进入选人…', 2400);
      return;
    }
    if (linkIsHost()) {
      if (ui.accept.meAccepted) return;
      ui.accept.meAccepted = true;
      const selfId = linkSelfId();
      setAcceptPlayerReady((player) => player.you || String(player.clientId || '') === selfId);
      void linkSend('queue_accept', { host: true });
      maybeStartLinkedDraftFromAccept();
      if (!ui.accept.done) toast('已接受对局，等待队友接受…', 2200);
      return;
    }
    stopAcceptTimers();
    sfx('gold');
    startDraft();
  }

  function declineQueue() {
    if (linkIsGuest()) {
      clearTimer('accept');
      clearTimer('queue');
      void linkSend('queue_cancel', {});
    } else if (linkIsHost()) {
      void linkSend('queue_cancel_ack', {});
    }
    stopAcceptTimers();
    // 拒绝 / 超时：带着现有队伍回到准备房间
    showRoom();
  }

  /* ======================================================================
     DRAFT — 173 champions
     ====================================================================== */
  const DRAFT_ROLE_PREFS = [
    ['fighter', 'tank', 'mage'],
    ['assassin', 'marksman', 'fighter'],
    ['support', 'mage', 'tank'],
  ];

  function randomDraftChamp(used, roles) {
    const pool = (D.CHAMPION_ORDER || []).map(champOf).filter((champ) => champ && !used.has(champ.id));
    if (!pool.length) return null;
    const preferred = roles && roles.length
      ? pool.filter((champ) => (champ.roles || []).some((role) => roles.includes(role)))
      : [];
    const pick = U.pick(preferred.length ? preferred : pool);
    if (pick) used.add(pick.id);
    return pick ? pick.id : null;
  }

  // 禁用阶段也要看到各队英雄头像：选人开始时就预先抽好双方阵容，禁用的英雄若冲突则自动补位。
  function buildDraftRosters() {
    const templates = (D.TEAM_TEMPLATES || []).slice(0, 6);
    const myTeam = templates.find((team) => team.id === ui.roomTeamId) || U.pick(templates) || templates[0] || { id: 'neon', name: '迅捷蟹', glyph: '✦', color: '#5ea7d8' };
    const rivals = templates.filter((team) => team.id !== myTeam.id).slice(0, 5);
    const used = new Set();
    const members = Arena.roomMembers();
    const playerSlot = Math.max(0, members.findIndex((member) => member && member.kind === 'player'));
    const allyMembers = members.filter((member, index) => index !== playerSlot && member);
    const allies = [0, 1].map((allyIndex) => {
      const member = allyMembers[allyIndex];
      const roles = (member && member.preferRoles) || DRAFT_ROLE_PREFS[allyIndex + 1] || DRAFT_ROLE_PREFS[0];
      return randomDraftChamp(used, roles);
    });
    const opponents = rivals.map(() => [0, 1, 2].map(() => randomDraftChamp(used, null)));
    return { myTeam, rivals, allies, opponents };
  }

  function rerollBannedConflicts() {
    const rosters = ui.draft.rosters || (ui.draft.rosters = buildDraftRosters());
    const banned = new Set(ui.draft.banned || []);
    if (!banned.size) return;
    const used = new Set(banned);
    rosters.allies.forEach((id) => { if (id) used.add(id); });
    rosters.opponents.forEach((list) => list.forEach((id) => { if (id) used.add(id); }));
    const fixSlot = (id, roles) => {
      if (!id || !banned.has(id)) return id;
      return randomDraftChamp(used, roles) || id;
    };
    rosters.allies = rosters.allies.map((id, index) => fixSlot(id, DRAFT_ROLE_PREFS[index + 1] || DRAFT_ROLE_PREFS[0]));
    rosters.opponents = rosters.opponents.map((list) => list.map((id) => fixSlot(id, null)));
  }

  function startDraft() {
    showScreen('screen-draft');
    const orderedMembers = (() => {
      const list = Arena.roomMembers();
      const playerIndex = list.findIndex((member) => member && member.kind === 'player');
      return playerIndex > 0 ? [list[playerIndex], ...list.filter((_, index) => index !== playerIndex)] : list;
    })();
    const hostMember = orderedMembers[0] || { kind: 'player', name: Arena.state.player.name || '队长' };
    const allyMembers = orderedMembers.slice(1).map((member) => (member ? {
      kind: member.kind, clientId: member.clientId || '', name: member.name || '队友',
      avatar: member.avatar || '', level: Number(member.level) || 1,
    } : null));
    ui.draft = {
      step: 'ban', banned: [], bannedBy: {}, banPreview: null, preview: null, filter: 'all', search: '',
      locked: false, allyPicks: null, rosters: buildDraftRosters(),
      hostMember: { kind: 'online', name: hostMember.name || '队长', clientId: hostMember.clientId || '' },
      allyMembers,
      myBan: null, banWaiting: false, peerBanId: null, guestBanSet: false, hostBanId: null,
      peerPick: null, peerLocked: false, hostPickId: null, hostLocked: false,
    };
    Arena.state.draft = { timer: 20 };
    if (dom.btnLock) { dom.btnLock.disabled = true; dom.btnLock.hidden = false; dom.btnLock.querySelector('span').textContent = '锁定英雄'; }
    if (dom.btnBanLock) { dom.btnBanLock.disabled = true; dom.btnBanLock.hidden = false; }
    if (dom.btnBanSkip) { dom.btnBanSkip.disabled = false; dom.btnBanSkip.hidden = false; }
    renderDraft();
    renderDraftTimer();
    if (linkIsHost()) {
      ui.draft.guestChampId = null;
      ui.draft.linkedEntered = false;
      ui.draft.linkedWaitTimer = false;
      ui.pendingOnlineInvite = null;
      void linkSend('draft_start', {
        rosters: ui.draft.rosters, teamId: Arena.roomTeamId(),
        allyMembers: ui.draft.allyMembers, hostMember: ui.draft.hostMember,
      });
    }
  }

  function draftHasOnlineGuest() {
    return Boolean(ui.draft && (ui.draft.allyMembers || []).some((member) => member && member.kind === 'online'));
  }

  function draftAllyGuestIndex() {
    if (!linkIsGuest() || !ui.draft) return -1;
    const selfId = linkSelfId();
    const list = ui.draft.allyMembers || [];
    const index = list.findIndex((member) => member && member.kind === 'online' && member.clientId === selfId);
    return index >= 0 ? index : 0;
  }

  function draftSeats(rosters) {
    const r = rosters || ui.draft.rosters || {};
    const step = ui.draft.step;
    const selfName = Arena.state.player.name || '你';
    const selfTag = step === 'ban' ? '禁用阶段' : ui.draft.locked ? '已锁定' : ui.draft.preview ? '预选' : '选择中';
    const seats = [{
      key: 'you', you: true, kind: 'player', name: selfName,
      heroId: step === 'pick' ? (ui.draft.preview || null) : null,
      locked: Boolean(ui.draft.locked), tag: selfTag,
    }];
    if (!linkIsGuest()) {
      (ui.draft.allyMembers || []).forEach((member, index) => {
        const online = Boolean(member && member.kind === 'online');
        let heroId = null;
        let locked = false;
        let tag = '';
        if (online) {
          if (ui.draft.peerLocked && ui.draft.guestChampId) { heroId = ui.draft.guestChampId; locked = true; tag = '已锁定'; }
          else if (ui.draft.peerPick) { heroId = ui.draft.peerPick; tag = '预选'; }
          else tag = step === 'pick' ? '选择中' : '';
        } else {
          heroId = (r.allies || [])[index] || null;
          tag = member && member.kind === 'friend' ? '人机' : 'AI 队友';
        }
        seats.push({
          key: `ally-${index}`, kind: online ? 'online' : ((member && member.kind) || 'ai'),
          name: (member && member.name) || `队友 ${index + 2}`, heroId, locked, tag, rosterIndex: index,
        });
      });
      return seats;
    }
    const host = ui.draft.hostMember || { kind: 'online', name: '队长' };
    const hostTag = step === 'ban' ? '' : ui.draft.hostLocked ? '已锁定' : ui.draft.hostPickId ? '预选' : '选择中';
    seats.push({
      key: 'host', isHost: true, kind: 'online', name: host.name || '队长',
      heroId: step === 'pick' ? (ui.draft.hostPickId || null) : null,
      locked: Boolean(ui.draft.hostLocked), tag: hostTag,
    });
    const selfAllyIndex = draftAllyGuestIndex();
    (ui.draft.allyMembers || []).forEach((member, index) => {
      if (index === selfAllyIndex) return;
      if (member && member.kind === 'online') return;
      seats.push({
        key: `ally-${index}`, kind: (member && member.kind) || 'ai',
        name: (member && member.name) || 'AI 队友',
        heroId: (r.allies || [])[index] || null, locked: false,
        tag: member && member.kind === 'friend' ? '人机' : 'AI 队友', rosterIndex: index,
      });
    });
    return seats;
  }

  function draftSeatBanId(seat, rosters) {
    const r = rosters || ui.draft.rosters || {};
    const picks = (ui.draft.bannedBy || {})[r.myTeam && r.myTeam.id];
    if (ui.draft.step !== 'ban' && Array.isArray(picks)) {
      if (seat.you) return linkIsGuest() ? (picks[1 + draftAllyGuestIndex()] ?? null) : picks[0];
      if (seat.isHost) return picks[0];
      if (seat.key && seat.key.startsWith('ally-')) return picks[1 + Number(seat.key.slice(5))] ?? null;
      return null;
    }
    if (seat.you) return ui.draft.myBan || ui.draft.banPreview || null;
    if (seat.isHost) return ui.draft.hostBanId || null;
    if (seat.key && seat.key.startsWith('ally-') && !linkIsGuest() && seat.kind === 'online') {
      return ui.draft.peerBanId || null;
    }
    return null;
  }

  function draftOtherHumanHero() {
    if (linkIsHost()) return ui.draft.peerLocked && ui.draft.guestChampId ? ui.draft.guestChampId : null;
    if (linkIsGuest()) return ui.draft.hostLocked && ui.draft.hostPickId ? ui.draft.hostPickId : null;
    return null;
  }

  function renderDraftTimer() {
    const draft = ui.draft;
    const step = draft.step;
    if (draft.timerStep !== step) { draft.timerStep = step; draft.until = Date.now() + CHOICE_MS; }
    const until = draft.until;
    if (dom.draftTimer) dom.draftTimer.textContent = '20';
    every('draft', () => {
      if (draft !== ui.draft || ui.screen !== 'screen-draft' || step !== draft.step) { clearTimer('draft'); return; }
      const current = Math.max(0, Math.ceil((until - Date.now()) / 1000));
      if (dom.draftTimer && dom.draftTimer.textContent !== String(current)) {
        dom.draftTimer.textContent = String(current);
        dom.draftTimer.classList.toggle('is-countdown-warning', current > 0 && current <= 5);
        if (current > 0) sfx('countdown');
      }
      if (current) return;
      clearTimer('draft');
      const linked = linkIsHost() && draftHasOnlineGuest();
      if (step === 'ban') {
        if (linked && !draft.guestBanSet) {
          draft.peerBanId = U.pick(D.CHAMPION_ORDER.filter(id => id !== draft.myBan));
          draft.guestBanSet = true;
        }
        if (!draft.banWaiting) {
          draft.banPreview = U.pick(D.CHAMPION_ORDER.filter(id => id !== draft.peerBanId));
          lockBan(false);
        } else if (linked) finalizeHostBans();
      } else {
        if (!draft.locked) {
          const pick = U.pick(filteredDraftPool(true));
          if (pick) selectDraftChampion(pick.id, true);
        }
        if (linked && !draft.peerLocked) {
          const pick = U.pick(filteredDraftPool(true).filter(champ => champ.id !== draft.preview));
          if (!pick) return;
          draft.peerLocked = true;
          draft.peerPick = draft.guestChampId = pick.id;
          maybeHostEnterAfterDraft();
        }
      }
    }, 200);
  }

  function filteredDraftPool(ignoreFilters = false) {
    const query = ignoreFilters ? '' : ui.draft.search.trim().toLowerCase();
    const rosters = ui.draft.rosters || {};
    // 选择阶段：禁用的英雄和已经被队友 / 对手拿走的英雄都不可选；禁用阶段则显示全部。
    const taken = new Set();
    if (ui.draft.step === 'pick') {
      // 只有 AI / 人机队友占用的英雄才预先占用；真人队友的槽位由各自实际选择的英雄决定，
      // 不能再把 rosters.allies 中预留给真人的随机英雄当成不可选，否则双方无法正常选人。
      const allyMembers = ui.draft.allyMembers || [];
      (rosters.allies || []).forEach((id, index) => {
        const member = allyMembers[index];
        if (member && member.kind === 'online') return;
        if (id) taken.add(id);
      });
      (rosters.opponents || []).forEach((list) => (list || []).forEach((id) => { if (id) taken.add(id); }));
      const peerHero = draftOtherHumanHero();
      if (peerHero) taken.add(peerHero);
    }
    return (D.CHAMPION_ORDER || []).map(champOf).filter((champ) => {
      if (!champ) return false;
      if (ui.draft.step === 'pick' && ui.draft.banned.includes(champ.id)) return false;
      if (ui.draft.step === 'pick' && taken.has(champ.id)) return false;
      if (!ignoreFilters && ui.draft.filter !== 'all' && !(champ.roles || []).includes(ui.draft.filter)) return false;
      if (!query) return true;
      return (`${champ.name}${champ.title}${champ.region}${champ.roleName}`).toLowerCase().includes(query);
    });
  }

  function draftAvatarHtml(champId, options = {}) {
    const champ = champId ? champOf(champId) : null;
    const cls = `draft-team-avatar ${options.you ? 'is-you' : ''} ${champ ? '' : 'is-empty'}`;
    const inner = champ ? `<img src="${avatarSrc(champ.portrait)}" alt="">` : '<span>?</span>';
    return `<div class="${cls}" title="${champ ? esc(champ.name) : (options.you ? '你 · 待选择' : '待选择')}">${inner}</div>`;
  }

  function renderDraftTeams() {
    const rosters = ui.draft.rosters || (ui.draft.rosters = buildDraftRosters());
    const screenDraft = $('#screen-draft');
    const previewChamp = ui.draft.step === 'ban'
      ? (ui.draft.banPreview ? champOf(ui.draft.banPreview) : null)
      : (ui.draft.preview ? champOf(ui.draft.preview) : null);
    if (screenDraft) {
      screenDraft.dataset.draftStep = ui.draft.step;
      // CSS 自定义属性里的相对 url() 会相对样式表（/css/lol-client.css）解析，
      // 从而把 /assets/splash/x.jpg 请求成 /css/assets/splash/x.jpg（404）。
      // 这里先转成基于文档地址的绝对 URL，彻底避免选人悬停时的 404。
      const draftBg = previewChamp
        ? new URL(previewChamp.splash, document.baseURI).href
        : '';
      screenDraft.style.setProperty('--draft-bg', draftBg ? `url("${draftBg}")` : 'none');
    }
    const phaseLabel = $('#draft-phase-label');
    if (phaseLabel) {
      phaseLabel.textContent = ui.draft.step === 'ban' ? '禁用英雄' : ui.draft.locked ? '阵容已锁定' : '选择英雄';
    }
    const seats = draftSeats(rosters);
    const myHeroId = ui.draft.step === 'pick' ? ui.draft.preview : null;
    const mySlots = seats.map((seat) => ({
      id: seat.heroId, label: seat.name, tag: seat.tag, you: seat.you,
    }));
    if (dom.draftOwnTeam) {
      const bannedBy = ui.draft.bannedBy || {};
      const banLocked = ui.draft.step !== 'ban';
      const allTeams = [rosters.myTeam, ...(rosters.rivals || [])].filter(Boolean);
      const slotsPerTeam = D.RULES.heroesPerTeam || 3;
      const totalPlayers = allTeams.length * slotsPerTeam;
      const bannedTotal = banLocked
        ? ui.draft.banned.length
        : seats.filter((seat) => Boolean(draftSeatBanId(seat, rosters))).length;
      const banBoardHtml = `<div class="draft-banned-strip">
        <span>本局禁用英雄（每人可禁 1 名 · 已禁 ${bannedTotal} / ${totalPlayers} 人）</span>
        <div class="draft-banned-board">
          ${allTeams.map((team) => {
            const isMy = rosters.myTeam && team.id === rosters.myTeam.id;
            const stored = bannedBy[team.id];
            const picks = Array.isArray(stored)
              ? stored
              : (stored ? [stored, ...new Array(Math.max(0, slotsPerTeam - 1)).fill(null)] : new Array(slotsPerTeam).fill(null));
            const mySeats = isMy && !banLocked ? seats : null;
            const rowCount = mySeats ? mySeats.length : slotsPerTeam;
            return `<div class="draft-banned-row is-players ${isMy ? 'is-you' : ''}">
              <small>${esc(team.name)}</small>
              <span class="draft-banned-slots">
                ${Array.from({ length: rowCount }, (_, slotIndex) => {
                  const seat = mySeats ? mySeats[slotIndex] : null;
                  const banId = mySeats ? draftSeatBanId(seat, rosters) : picks[slotIndex];
                  const c = banId ? champOf(banId) : null;
                  const isYou = Boolean(seat && seat.you);
                  const who = mySeats ? (seat.you ? '你' : seat.name) : `玩家${slotIndex + 1}`;
                  if (c) {
                    return `<span class="draft-banned-face is-banned ${isYou ? 'is-you' : ''}" title="${esc(team.name)} · ${esc(who)} 禁用：${esc(c.name)}"><img src="${avatarSrc(c.portrait)}" alt="${esc(c.name)}"></span>`;
                  }
                  const pending = !banLocked && !(mySeats && !seat.you && seat.kind !== 'online');
                  return `<span class="draft-banned-face is-empty ${pending ? 'is-pending' : ''} ${isYou ? 'is-you' : ''}" title="${esc(team.name)} · ${esc(who)}：${pending ? '待定' : '未禁用'}">${pending ? '?' : '—'}</span>`;
                }).join('')}
              </span>
            </div>`;
          }).join('')}
        </div>
      </div>`;
      dom.draftOwnTeam.innerHTML = `
        <header class="draft-side-title"><small>YOUR TEAM</small><b>你的队伍</b><em>${esc(rosters.myTeam.name)}</em></header>
        ${banBoardHtml}
        <div class="draft-team-row">
          ${seats.map((seat) => draftAvatarHtml(seat.you ? myHeroId : seat.heroId, { you: seat.you })).join('')}
        </div>
        <div class="draft-own-roster">
          ${mySlots.map((slot) => {
            const c = slot.id ? champOf(slot.id) : null;
            return `<div class="draft-own-slot ${slot.you ? 'is-you' : ''} ${c ? 'is-picked' : ''}">
              <span class="draft-own-face">${c ? `<img src="${avatarSrc(c.portrait)}" alt="">` : '<i>?</i>'}</span>
              <span class="draft-own-meta"><b>${esc(c ? c.name : '待选择')}</b><small>${esc(slot.label)} · ${esc(slot.tag)}</small></span>
            </div>`;
          }).join('')}
        </div>
        <p class="draft-side-note">${ui.draft.step === 'ban' ? '左键选择或取消禁用 · 双击快速禁用 · 也可选择「不禁用」' : '双击英雄可直接锁定 · 锁定后进入擂台'}</p>`;
    }
    if (dom.draftOtherTeams) {
      dom.draftOtherTeams.innerHTML = `
        <header class="draft-side-title"><small>OPPONENTS</small><b>其他五支队伍</b><em>仅英雄头像</em></header>
        <div class="draft-other-teams">
          ${rosters.rivals.map((team, index) => `
            <div class="draft-other-team" style="--team-color:${team.color || '#5ea7d8'}">
              <span class="draft-other-team-name">${esc(team.name)}</span>
              <div class="draft-team-row">${(rosters.opponents[index] || []).map((id) => draftAvatarHtml(id)).join('')}</div>
            </div>`).join('')}
        </div>`;
    }
    if (dom.draftMiniTeams) dom.draftMiniTeams.innerHTML = `<span>6 队 · 18 英雄 · 你的队伍：${esc(rosters.myTeam.name)}</span>`;
  }

  function renderDraft() {
    renderDraftRoles();
    if (dom.banCenter) dom.banCenter.hidden = ui.draft.step !== 'ban';
    if (dom.pickCenter) dom.pickCenter.hidden = ui.draft.step !== 'pick';
    if (dom.btnBanLock) dom.btnBanLock.hidden = ui.draft.step !== 'ban';
    if (dom.btnBanSkip) dom.btnBanSkip.hidden = ui.draft.step !== 'ban';
    if (dom.btnLock) dom.btnLock.hidden = ui.draft.step === 'ban';
    renderDraftTeams();
    if (ui.draft.step === 'ban') {
      renderBanGrid();
      return;
    }
    renderDraftGrid();
    renderDraftPreview();
  }

  // 选人/禁用网格有 170+ 张英雄头像：如果一次性全部发起请求，浏览器会占满连接/HTTP2 流，
  // 把同一时刻的联机轮询（/api/link/poll）排在头像请求后面，导致禁用/选人同步延迟数秒。
  // 这里只对进入视口附近的头像排队加载，并且全网格最多 3 张并发，给联机请求留出通道。
  const DRAFT_PORTRAIT_CONCURRENCY = 3;
  const draftPortraitLoaded = new Set();
  const draftPortraitStates = new WeakMap();
  function draftPortraitAttrs(url) {
    const safe = esc(url);
    return draftPortraitLoaded.has(url) ? `src="${safe}"` : `data-portrait="${safe}"`;
  }
  function draftPortraitPump(st) {
    if (!st || !st.alive) return;
    while (st.active < DRAFT_PORTRAIT_CONCURRENCY && st.queue.size) {
      const img = st.queue.values().next().value;
      st.queue.delete(img);
      if (!img || !img.isConnected || img.getAttribute('src')) continue;
      const url = img.dataset.portrait;
      if (!url) continue;
      if (draftPortraitLoaded.has(url)) { img.src = url; continue; }
      st.active += 1;
      let doneOnce = false;
      const done = () => {
        if (doneOnce) return;
        doneOnce = true;
        st.active = Math.max(0, st.active - 1);
        if (img.naturalWidth > 0) draftPortraitLoaded.add(url);
        if (st.alive) draftPortraitPump(st);
      };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
      img.src = url;
    }
  }
  function setupDraftPortraits(grid) {
    if (!grid) return;
    const prev = draftPortraitStates.get(grid);
    if (prev) {
      prev.alive = false;
      if (prev.observer) { try { prev.observer.disconnect(); } catch (error) { /* ignore */ } }
      prev.queue.clear();
    }
    const imgs = Array.from(grid.querySelectorAll('img[data-portrait]'));
    if (!imgs.length) return;
    const st = { alive: true, active: 0, queue: new Set(), observer: null };
    draftPortraitStates.set(grid, st);
    if (typeof IntersectionObserver === 'function') {
      st.observer = new IntersectionObserver((entries) => {
        if (!st.alive) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const img = entry.target;
          if (st.observer) st.observer.unobserve(img);
          if (img.isConnected && !img.getAttribute('src')) st.queue.add(img);
        }
        draftPortraitPump(st);
      }, { root: null, rootMargin: '240px 0px', threshold: 0.01 });
      imgs.forEach((img) => st.observer.observe(img));
    } else {
      imgs.slice(0, 16).forEach((img) => st.queue.add(img));
      draftPortraitPump(st);
    }
  }

  function renderBanGrid() {
    if (!dom.banGrid) return;
    const pool = filteredDraftPool();
    if (dom.banCount) dom.banCount.textContent = `${pool.length} 位可禁用`;
    dom.banGrid.innerHTML = pool.map((champ) => `
      <button class="draft-cell ${ui.draft.banPreview === champ.id ? 'is-preview' : ''}" data-ban-champ="${champ.id}" type="button" ${ui.draft.banWaiting ? 'disabled' : ''} title="${esc(champ.title)} · ${esc(champ.roleName)}">
        <img ${draftPortraitAttrs(avatarSrc(champ.portrait))} alt="${esc(champ.name)}" decoding="async" fetchpriority="low">
        <span class="draft-cell-name">${esc(champ.name)}</span>
        <span class="draft-cell-role">${esc(champ.roleName.split(' · ')[0])}</span>
      </button>`).join('');
    setupDraftPortraits(dom.banGrid);
    $$('[data-ban-champ]', dom.banGrid).forEach((button) => {
      button.addEventListener('click', () => {
        if (ui.draft.banWaiting) return;
        const id = button.dataset.banChamp;
        // 再次点击已选英雄可取消选择（等同不禁用）。
        ui.draft.banPreview = ui.draft.banPreview === id ? null : id;
        if (dom.btnBanLock) dom.btnBanLock.disabled = !ui.draft.banPreview;
        if (dom.draftBanHint) {
          dom.draftBanHint.textContent = ui.draft.banPreview
            ? `${champOf(ui.draft.banPreview).name} 已选为禁用英雄。`
            : '未选择禁用英雄，可点击「不禁用」跳过禁用。';
        }
        renderBanGrid();
        renderDraftTeams();
      });
      button.addEventListener('dblclick', () => {
        if (ui.draft.banWaiting) return;
        ui.draft.banPreview = button.dataset.banChamp;
        lockBan(false);
      });
    });
  }

  function renderDraftRoles() {
    if (!dom.draftRoles) return;
    const roles = [
      { id: 'all', label: '全部' }, { id: 'fighter', label: '战士' }, { id: 'mage', label: '法师' },
      { id: 'assassin', label: '刺客' }, { id: 'marksman', label: '射手' },
      { id: 'tank', label: '坦克' }, { id: 'support', label: '辅助' },
    ];
    dom.draftRoles.innerHTML = roles.map((role) => `
      <button class="role-chip ${ui.draft.filter === role.id ? 'is-active' : ''}" data-role="${role.id}" type="button">${role.label}</button>
    `).join('');
    $$('[data-role]', dom.draftRoles).forEach((btn) => btn.addEventListener('click', () => {
      ui.draft.filter = btn.dataset.role;
      renderDraft();
    }));
  }

  function renderDraftGrid() {
    if (!dom.draftGrid) return;
    const pool = filteredDraftPool();
    if (dom.draftCount) dom.draftCount.textContent = `${pool.length} 位可用`;
    dom.draftGrid.innerHTML = pool.map((champ) => `
      <button class="draft-cell ${ui.draft.preview === champ.id ? 'is-preview' : ''}" data-champ="${champ.id}" type="button" title="${esc(champ.title)} · ${esc(champ.roleName)}" ${ui.draft.locked ? 'disabled' : ''}>
        <img ${draftPortraitAttrs(avatarSrc(champ.portrait))} alt="${esc(champ.name)}" decoding="async" fetchpriority="low">
        <span class="draft-cell-name">${esc(champ.name)}</span>
        <span class="draft-cell-role">${esc(champ.roleName.split(' · ')[0])}</span>
      </button>
    `).join('');
    setupDraftPortraits(dom.draftGrid);
    $$('[data-champ]', dom.draftGrid).forEach((btn) => {
      btn.addEventListener('click', () => selectDraftChampion(btn.dataset.champ));
      btn.addEventListener('dblclick', () => {
        if (ui.draft.locked) return;
        selectDraftChampion(btn.dataset.champ, true);
      });
    });
  }

  function lockBan(skip) {
    if (ui.draft.step !== 'ban' || ui.draft.banWaiting) return;
    const skipBan = skip === true || !ui.draft.banPreview;
    if (!skipBan && !ui.draft.banPreview) { toast('先选择要禁用的英雄，或点击「不禁用」'); return; }
    const myPick = skipBan ? null : ui.draft.banPreview;
    ui.draft.myBan = myPick;
    if (linkIsGuest()) {
      ui.draft.banWaiting = true;
      clearTimer('draft');
      void linkSend('guest_ban', { champId: myPick || null });
      if (dom.btnBanLock) dom.btnBanLock.disabled = true;
      if (dom.btnBanSkip) dom.btnBanSkip.disabled = true;
      if (dom.draftBanHint) dom.draftBanHint.textContent = `${myPick ? `你禁用了${champOf(myPick)?.name || myPick}` : '你未禁用英雄'}；等待队长汇总禁用结果…`;
      renderDraftTeams();
      return;
    }
    if (linkIsHost() && draftHasOnlineGuest()) {
      ui.draft.banWaiting = true;
      void linkSend('draft_host_ban', { champId: myPick || null });
      if (ui.draft.guestBanSet) { finalizeHostBans(); return; }
      if (dom.btnBanLock) dom.btnBanLock.disabled = true;
      if (dom.btnBanSkip) dom.btnBanSkip.disabled = true;
      if (dom.draftBanHint) dom.draftBanHint.textContent = `${myPick ? `你禁用了${champOf(myPick)?.name || myPick}` : '你未禁用英雄'}；等待队友禁用…`;
      renderDraftTeams();
      return;
    }
    finalizeHostBans();
  }

  function finalizeHostBans() {
    if (!ui.draft || ui.draft.step !== 'ban') return;
    const rosters = ui.draft.rosters || (ui.draft.rosters = buildDraftRosters());
    const myPick = ui.draft.myBan || null;
    const allyMembers = ui.draft.allyMembers || [];
    const slotsPerTeam = D.RULES.heroesPerTeam || 3;
    const bannedBy = {};
    const bannedIds = [];
    const used = new Set();
    (rosters.allies || []).forEach((id) => { if (id) used.add(id); });
    (rosters.opponents || []).forEach((list) => (list || []).forEach((id) => { if (id) used.add(id); }));
    if (myPick) { bannedIds.push(myPick); used.add(myPick); }
    const pickBanForPlayer = () => {
      const pool = (D.CHAMPION_ORDER || []).filter((id) => !used.has(id));
      const pick = U.pick(pool) || null;
      if (pick) { used.add(pick); bannedIds.push(pick); }
      return pick;
    };
    const myTeamPicks = [myPick || null];
    for (let i = 0; i < slotsPerTeam - 1; i += 1) {
      const member = allyMembers[i];
      if (member && member.kind === 'online') {
        const guestBan = ui.draft.peerBanId || null;
        myTeamPicks.push(guestBan);
        if (guestBan && guestBan !== myPick) { bannedIds.push(guestBan); used.add(guestBan); }
      } else {
        myTeamPicks.push(pickBanForPlayer());
      }
    }
    bannedBy[rosters.myTeam.id] = myTeamPicks;
    (rosters.rivals || []).forEach((team) => {
      const picks = [];
      for (let i = 0; i < slotsPerTeam; i += 1) picks.push(pickBanForPlayer());
      bannedBy[team.id] = picks;
    });
    ui.draft.banned = bannedIds;
    ui.draft.bannedBy = bannedBy;
    ui.draft.banWaiting = false;
    rerollBannedConflicts();
    ui.draft.step = 'pick';
    ui.draft.preview = null;
    ui.draft.locked = false;
    ui.draft.allyPicks = null;
    ui.draft.peerPick = null;
    ui.draft.peerLocked = false;
    ui.draft.hostPickId = null;
    ui.draft.hostLocked = false;
    Arena.state.draft = { bannedIds: ui.draft.banned.slice(), locked: false };
    if (dom.btnBanLock) dom.btnBanLock.hidden = true;
    if (dom.btnBanSkip) dom.btnBanSkip.hidden = true;
    if (dom.btnLock) { dom.btnLock.disabled = true; dom.btnLock.hidden = false; dom.btnLock.querySelector('span').textContent = '锁定英雄'; }
    if (dom.draftHint) dom.draftHint.textContent = `${myPick ? `你禁用了${champOf(myPick)?.name || myPick}` : '你未禁用英雄'}；本局共禁用 ${bannedIds.length} 名。现在选择并锁定自己的英雄，队友也会同时选择。`;
    renderDraft();
    renderDraftTimer();
    if (linkIsHost()) {
      void linkSend('draft_bans', {
        rosters: ui.draft.rosters, banned: ui.draft.banned.slice(), bannedBy: ui.draft.bannedBy, allyMembers,
      });
    }
  }

  function queueDraftHostPick(locked) {
    if (!linkIsHost() || !draftHasOnlineGuest()) return;
    if (!ui.draft || ui.draft.step !== 'pick') return;
    if (locked) {
      void linkSend('draft_host_pick', { champId: ui.draft.preview || null, locked: true });
      return;
    }
    clearTimer('draftPeerPick');
    later('draftPeerPick', () => {
      if (!ui.draft || ui.draft.step !== 'pick' || ui.draft.locked) return;
      void linkSend('draft_host_pick', { champId: ui.draft.preview || null, locked: false });
    }, 90);
  }

  function selectDraftChampion(id, auto) {
    if (ui.draft.step !== 'pick' || ui.draft.locked) return;
    if (ui.draft.banWaiting || ui.draft.banned.includes(id)) return;
    const pool = filteredDraftPool(auto);
    if (!pool.some((champ) => champ && champ.id === id)) return;
    ui.draft.preview = id;
    renderDraftGrid();
    renderDraftPreview();
    renderDraftTeams();
    if (dom.btnLock) dom.btnLock.disabled = false;
    if (dom.draftHint) dom.draftHint.textContent = linkIsGuest() ? '再次点击「锁定英雄」确认选择，双方都锁定后进入战备。' : '再次点击「锁定英雄」确认选择，双方都锁定后进入战备。';
    if (linkIsGuest()) void linkSend('guest_pick', { champId: id });
    else queueDraftHostPick(false);
    if (auto) lockChampion();
  }

  function renderDraftPreview() {
    if (!dom.draftPreview) return;
    const champ = ui.draft.preview ? champOf(ui.draft.preview) : null;
    if (!champ) {
      dom.draftPreview.innerHTML = `
        <div class="preview-empty">
          <span>✦</span>
          <h2>选择你的灵魂</h2>
          <p>173 位英雄，每人 4 张技能牌与 1 个被动。<br>面板、技能伤害与冷却全部来自原版 16.23 数据。</p>
          <div class="preview-facts"><b>4</b><span>技能牌</span><b>1</b><span>专属被动</span><b>6</b><span>装备栏</span></div>
        </div>`;
      return;
    }
    const previewHero = C.makeHero(champ.id, { level: D.RULES.startLevel });
    dom.draftPreview.innerHTML = `
      <div class="preview-art" style="background-image:url('${champ.splash}');background-position:${champ.splashPos || '50% 20%'}">
        <div class="preview-art-shade"></div>
        <div class="preview-head">
          <p class="eyebrow">${esc(champ.region)} · ${esc(champ.roleName)}</p>
          <h1>${esc(champ.name)}</h1>
          <p class="preview-title">${esc(champ.title)}</p>
          <div class="preview-tags">${(champ.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
          <button class="preview-codex-btn" type="button" data-codex-open="champions" data-codex-id="${esc(champ.id)}">查看等级成长与技能详情 <i>→</i></button>
        </div>
      </div>
      <div class="preview-body">
        <div class="preview-passive">
          <img src="${champ.passive.icon}" alt="">
          <div><b>${esc(champ.passive.name)}</b><p>${champ.passive.desc}</p></div>
        </div>
        <div class="preview-cards">
          ${['Q', 'W', 'E', 'R'].map((key) => {
            const card = champ.cards[key];
            return `
            <article class="preview-card is-${card.type}">
              <header><img src="${card.icon}" alt=""><span><b>${esc(card.name)}</b><small>${esc({ Q: 'Q', W: 'W', E: 'E', R: '终极' }[key])} · ${esc(C.skillCost(previewHero, card).label)}${key === 'R' ? ' · 6 级解锁' : ''}</small></span></header>
              <p>${C.cardDescription(previewHero, card)}</p>
            </article>`;
          }).join('')}
        </div>
      </div>`;
  }

  /* 战队英雄位归属：你 / 好友 / 指定 AI 搭档的名字 */
  function slotOwnerText(team, index) {
    if (index === 0 && team.isPlayer) return '你';
    const slot = team.heroes[index];
    return slot && slot.owner && slot.owner.name ? slot.owner.name : 'AI 队友';
  }

  function maybeHostEnterAfterDraft() {
    if (!linkIsHost() || !ui.draft || !ui.draft.locked) return;
    if (!draftHasOnlineGuest()) { enterArenaFromDraft(); return; }
    const guestChamp = ui.draft.guestChampId;
    if (!guestChamp) {
      if (dom.draftHint) dom.draftHint.textContent = '已锁定英雄，等待队友锁定英雄…';
      return;
    }
    if (guestChamp === ui.draft.preview) return;
    if (ui.draft.linkedEntered) return;
    clearTimer('draftEnter');
    later('draftEnter', () => {
      if (ui.screen !== 'screen-draft' || !ui.draft || !ui.draft.locked) return;
      if (ui.draft.guestChampId && ui.draft.guestChampId !== ui.draft.preview) enterArenaFromDraft();
    }, 300);
  }

  function lockChampion() {
    if (ui.draft.locked) return;
    if (!ui.draft.preview) {
      toast('先选择一名英雄');
      return;
    }
    if (ui.draft.step !== 'pick') return;
    if (linkIsGuest()) {
      ui.draft.locked = true;
      clearTimer('draft');
      clearTimer('draftPeerPick');
      Arena.state.draft = { champId: ui.draft.preview, locked: true };
      if (dom.btnLock) dom.btnLock.disabled = true;
      if (dom.draftHint) dom.draftHint.textContent = '已锁定英雄，等待队长锁定英雄后一起进入战备…';
      renderDraftGrid();
      renderDraftTeams();
      sfx('win');
      void linkSend('guest_locked', { champId: ui.draft.preview });
      return;
    }
    ui.draft.locked = true;
    if (!linkIsHost() || !draftHasOnlineGuest()) clearTimer('draft');
    clearTimer('draftPeerPick');
    Arena.state.draft = { champId: ui.draft.preview, locked: true };
    if (dom.btnLock) dom.btnLock.disabled = true;
    renderDraftGrid();
    renderDraftTeams();
    sfx('win');
    if (linkIsHost() && draftHasOnlineGuest()) {
      void linkSend('draft_host_pick', { champId: ui.draft.preview, locked: true });
      if (dom.draftHint) dom.draftHint.textContent = ui.draft.guestChampId ? '双方已锁定英雄，正在同步进入战备…' : '已锁定英雄，等待队友锁定英雄…';
      if (ui.draft.guestChampId) maybeHostEnterAfterDraft();
      return;
    }
    if (dom.draftHint) dom.draftHint.textContent = '队伍已成型';
    startDraftAutoEnter();
  }

  function startDraftAutoEnter() {
    clearTimer('draftAuto');
    let remain = 3;
    const tick = () => {
      if (dom.draftTimer) {
        dom.draftTimer.textContent = String(remain);
        dom.draftTimer.classList.toggle('is-countdown-warning', remain > 0 && remain <= 3);
      }
    };
    tick();
    every('draftAuto', () => {
      remain -= 1;
      if (remain > 0) {
        sfx('countdown');
        tick();
        return;
      }
      clearTimer('draftAuto');
      if (dom.draftTimer) dom.draftTimer.classList.remove('is-countdown-warning');
      if (ui.screen === 'screen-draft' && ui.draft.locked) {
        if (linkIsHost() && draftHasOnlineGuest()) {
          if (ui.draft.guestChampId) enterArenaFromDraft();
          else if (dom.draftHint) dom.draftHint.textContent = '已锁定英雄，等待队友锁定英雄…';
          return;
        }
        enterArenaFromDraft();
      }
    }, 1000);
  }

  function enterArenaFromDraft() {
    if (!ui.draft || !ui.draft.locked) return;
    if (linkIsGuest()) return;
    if (linkIsHost() && ui.draft.linkedEntered) return;
    clearTimer('draftAuto');
    clearTimer('draftEnter');
    clearTimer('draft');
    if (dom.draftTimer) dom.draftTimer.classList.remove('is-countdown-warning');
    const rosters = ui.draft.rosters || buildDraftRosters();
    const orderedMembers = (() => {
      const list = Arena.roomMembers();
      const playerIndex = list.findIndex((member) => member && member.kind === 'player');
      return playerIndex > 0 ? [list[playerIndex], ...list.filter((_, index) => index !== playerIndex)] : list;
    })();
    const allyMembers = ui.draft.allyMembers || [];
    const slotsPerTeam = D.RULES.heroesPerTeam || 3;
    const allyChampIds = [];
    for (let i = 0; i < slotsPerTeam - 1; i += 1) {
      const member = allyMembers[i];
      if (member && member.kind === 'online') allyChampIds.push(ui.draft.guestChampId || null);
      else allyChampIds.push((rosters.allies || [])[i] || null);
    }
    // 去掉可能因极端情况重复的英雄：确保房主英雄、队友英雄、AI 英雄互不重复。
    const used = new Set([ui.draft.preview]);
    for (let i = 0; i < allyChampIds.length; i += 1) {
      if (allyChampIds[i] && !used.has(allyChampIds[i])) used.add(allyChampIds[i]);
    }
    const pool = (D.CHAMPION_ORDER || []).filter((id) => !used.has(id) && !(ui.draft.banned || []).includes(id));
    for (let i = 0; i < allyChampIds.length; i += 1) {
      if (!allyChampIds[i]) {
        const pick = U.pick(pool) || null;
        allyChampIds[i] = pick;
        if (pick) used.add(pick);
      }
    }
    if (linkIsHost()) ui.draft.linkedEntered = true;
    const tournament = E.createTournament({
      champId: ui.draft.preview,
      // 队名在进入对局时由系统随机分配（选人开始时已随机抽定本局使用哪个野怪战队名）
      teamName: rosters.myTeam ? rosters.myTeam.name : undefined,
      bannedIds: ui.draft.banned,
      partnerId: Arena.state.partnerId,
      members: orderedMembers,
      allyChampIds,
      opponentChampIds: rosters.opponents,
    });
    Arena.state.tournament = tournament;
    showPrep();
  }

  /* ======================================================================
     LOADING
     ====================================================================== */
  function warmHeroes(ids) {
    if (!Array.isArray(ids)) return;
    for (const id of ids.slice(0, 6)) {
      const champ = champOf(id);
      if (!champ) continue;
      for (const url of [avatarSrc(champ.portrait), champ.splash]) {
        const img = new Image();
        img.decoding = 'async';
        img.fetchPriority = 'high';
        img.src = url;
      }
    }
  }

  function startLoading(battle = null) {
    const champs = battle?.allies.concat(battle.enemies).map(h => h.champId);
    warmHeroes(champs);
    showScreen('screen-loading');
    if (linkIsHost()) {
      void linkSend('link_wait', {
        title: battle ? '正在载入擂台' : '正在进入斗魂竞技场',
        champs, sub: '正在加载英雄和装备…',
      });
    }
    const t = Arena.state.tournament;
    $('#loading-title').textContent = battle ? '正在载入擂台' : '正在进入斗魂竞技场';
    const teams = battle
      ? t.teams.filter((team) => team.isPlayer || team.id === battle.opponentTeamId)
      : t.teams.filter((team) => team.alive !== false);
    const sizes = teams.map((team) => team.heroes.length);
    const mode = sizes.length > 1 ? sizes.join('V') : '轮空';
    $('.loading-mode').textContent = `${mode} · ${teams.length} 队 · ${sizes.reduce((sum, size) => sum + size, 0)} 名英雄`;
    $('#loading-sub').textContent = battle ? battle.playerTeamName + ' VS ' + battle.opponentName
      : `${teams.length} 支队伍正在进入斗魂竞技场……`;
    if (dom.loadingProgress) dom.loadingProgress.style.width = '0%';
    const player = E.playerTeam(t);
    const lead = champOf(player.heroes[0].champId);
    const arena = E.arenaOf(t);
    if (dom.loadingArt) dom.loadingArt.style.backgroundImage = `url('${arena ? arena.art : lead.splash}')`;
    if (dom.loadingTeams) {
      dom.loadingTeams.classList.toggle('is-duel', teams.length === 2);
      dom.loadingTeams.innerHTML = teams.map((team) => {
        const champs = team.heroes.map((hero, index) => {
          const champ = champOf(hero.champId);
          return `<span class="loading-champ${team.isPlayer && index === 0 ? ' is-you' : ''}">
            <img src="${avatarSrc(champ.portrait)}" alt="">
            <span><b>${esc(champ.name)}</b><small>${esc(slotOwnerText(team, index))}</small></span>
          </span>`;
        }).join('');
        return `
          <div class="loading-team ${team.isPlayer ? 'is-you' : ''}" style="--team-color:${team.color}">
            <span class="loading-team-tag">${team.glyph}</span>
            <div class="loading-team-body">
              <div class="loading-team-head"><b>${esc(team.name)}</b><small>${team.isPlayer ? 'YOUR TEAM' : 'OPPONENT'}</small></div>
              <div class="loading-team-champs">${champs}</div>
            </div>
          </div>`;
      }).join('');
    }
    let progress = 0;
    every('loading', () => {
      progress = Math.min(100, progress + U.rand(8, 18));
      if (dom.loadingProgress) dom.loadingProgress.style.width = `${progress}%`;
      if (progress >= 100) {
        clearTimer('loading');
        later('loading', () => {
          if (ui.screen !== 'screen-loading' || Arena.state.tournament !== t) return;
          if (battle) enterBattle(battle);
          else showPrep();
        }, 320);
      }
    }, 130);
    if (dom.loadingTip) dom.loadingTip.textContent = U.pick(D.TIPS);
  }

  /* ======================================================================
     PREP — 战备阶段：主宾投票 / 海克斯 / 铁砧 / 装备补给 / 对战 / 休整
     赛程、扣血与商店数值取自 ArenaData.ARENA；流程状态保存在 tournament 对象上。
     ====================================================================== */
  const ARENA = () => D.ARENA;
  const stripHtml = (html) => String(html || '').replace(/<[^>]+>/g, '');
  const ROLE_COLOR = {
    fighter: '#e8a552', mage: '#9d8cf5', assassin: '#e0719a', marksman: '#74c7a8',
    tank: '#7fb2e5', support: '#86d9d0',
  };
  const TRACK_GLYPH = { level: '↑', vote: '♛', craft: '⚒', augment: '⬢', prismatic: '◈', gold: '◆', shop: '🛒', battle: '⚔' };
  const ITEM_TIER_LABEL = { basic: '初始装备', starter: '初始装备', boots: '鞋子', epic: '史诗', legendary: '传奇装备', prismatic: '棱彩装备', mythic: '神话' };

  function roleColor(champ) { return ROLE_COLOR[(champ.roles || [])[0]] || '#8fa3b8'; }
  function roleGlyph(champ) { return D.ROLE_ICON[(champ.roles || [])[0]] || '·'; }
  function hpPct(hp) { return U.pct(hp, ARENA().HP_START); }
  function clearPrepTimers() {
    clearTimer('prepWatch');
    prepClocks.clear();
    clearTimer('vote');
    clearTimer('prepNext');
    ui.prepAuto = null;
    renderPrepAuto();
  }

  /* ---------- 战备倒计时 ---------- */
  function renderPrepAuto() {
    const el = dom.prepAutoCount;
    if (!el) return;
    const auto = ui.prepAuto;
    if (!auto || ui.screen !== 'screen-prep') {
      const overlay = document.getElementById('choice-countdown');
      if (overlay) overlay.hidden = true;
      el.hidden = true;
      el.innerHTML = '';
      return;
    }
    el.hidden = false;
    const label = `${auto.remain} 秒后${auto.label}`;
    const overlay = document.getElementById('choice-countdown');
    if (overlay) {
      overlay.hidden = dom.modalRoot.hidden && dom.shopApp.hidden;
      overlay.textContent = label;
    }
    const pct = Math.max(0, Math.min(100, Math.round((auto.remain / auto.total) * 100)));
    el.innerHTML = `<i class="prep-auto-bar" style="width:${pct}%"></i><span>${esc(label)}</span>`;
    el.classList.toggle('is-countdown-flashing', auto.remain > 0 && auto.remain <= 5);
  }

  function clearPrepAuto() {
    ui.prepAuto = null;
    renderPrepAuto();
  }

  // 每个席位、每一步选择都有独立的截止时间。重绘、搜索和开关商店不重置计时。
  const prepClocks = new Map();
  const choiceLabels = {
    city: '随机投票', guest: '随机选择路线', augment: '随机选择海克斯', bonus: '随机选择额外强化',
    prismatic: '随机选择棱彩装备', craft: '随机选择制作方案', forge: '随机选择属性',
    random: '随机选择装备', finish: '自动进入战斗',
  };

  function prepTask(t, index = 0) {
    if (t.humanFinished?.[index]) return null;
    const hero = E.playerTeam(t).heroes[index];
    const shop = index ? hero.shopState : t.shop;
    const forge = shop?.forge;
    if (forge?.pending) return ['forge', forge.augmentQueue?.length || 0, forge.pending.source || ''];
    if (shop?.randomOffers?.pending) return ['random'];
    if (t.cityVote && !t.cityVote.done) {
      return t.cityVote.mineByHero?.[index] == null ? ['city'] : null;
    }
    const route = E.pendingGuestChoices(t)[0];
    if (route?.key === 'yonePath' && E.playerTeam(t).guestState?.yoneVotes?.[index]) return null;
    if (route) return ['guest', route.key];
    for (const step of t.plan.steps) {
      if (step === 'craft') {
        const craft = index ? hero.craftState : t.craft;
        if (craft && !craft.picked) return ['craft', craft.selected || 'plan', craft.removeId || ''];
      }
      if (step === 'augment') {
        const aug = index ? t.augmentOffers[`player:${index}`] : t.augment;
        const bonus = index ? hero.bonusAugment : t.bonusAugment;
        if (aug && !aug.picked) return ['augment', aug.mode, aug.evelynnPicks || 0];
        if (bonus && !bonus.picked) return ['bonus', bonus.mode, bonus.evelynnPicks || 0];
      }
      if (step === 'prismatic') {
        const offer = index ? hero.prismaticState : t.prismatic;
        if (offer && !offer.done) return ['prismatic'];
      }
    }
    return ['finish'];
  }

  function randomPrepChoice(t, task) {
    const hero = E.playerTeam(t).heroes[0];
    const attempt = (ids, choose) => U.shuffle(ids || []).some(id => choose(id)?.ok);
    switch (task[0]) {
      case 'city': return E.castCityVote(t, U.pick(t.cityVote.choices), 0).ok;
      case 'forge': return attempt(t.shop.forge.pending.offers, id => E.chooseForgeShard(t, id, 0));
      case 'random':
        if (attempt(t.shop.randomOffers.offers, id => E.chooseRandomShopOffer(t, id))) return true;
        E.cancelRandomShopOffers(t);
        return true;
      case 'prismatic':
        if (attempt(t.prismatic.offers, id => E.choosePrismaticItem(t, id))) return true;
        // 没有合法装备位时保留原装备，避免强制出售或永久等待。
        if (hero.items.length >= E.heroItemCapacity(hero)) {
          t.prismatic.done = true;
          t.prismatic.skipped = true;
          return true;
        }
        return false;
      case 'craft': {
        const c = t.craft;
        if (c.selected === 'prismatic-stat') return attempt(c.offers, id => E.chooseCraftShard(t, id, 0));
        if (c.selected === 'augment-levels') {
          if (c.removeId && E.chooseCraftPlan(t, c.selected, c.removeId).ok) return true;
          return attempt(hero.augments, id => E.chooseCraftPlan(t, c.selected, id));
        }
        return attempt(c.options, option => E.chooseCraftPlan(t, option));
      }
      case 'bonus': return attempt(t.bonusAugment.offers, id => E.pickBonusAugment(t, id));
      case 'augment': {
        const aug = t.augment;
        if (aug.mode === 'anvil') return attempt(aug.anvil?.offers, id => E.pickAugmentAnvil(t, id, 0));
        if (aug.mode === 'full') {
          const actions = [
            ...(aug.levelOffers || []).map(id => () => E.pickAugmentLevel(t, id, 'main')),
            ...(aug.replaceable || []).map(id => () => E.beginAugmentReplacement(t, id)),
          ];
          return attempt(actions, apply => apply());
        }
        return attempt(aug.offers, id => E.pickAugment(t, id));
      }
      default: return false;
    }
  }

  function prepClock(t, index) {
    const task = prepTask(t, index);
    if (!task) { prepClocks.delete(index); return null; }
    const key = [t.id, t.round, ...task].join('/');
    const clock = prepClocks.get(index);
    if (clock?.key === key) return clock;
    // 城邦揭晓动画期间尚不能点击下一步，保留完整选择时间。
    const reveal = ui.prepStep === 'city' && t.cityVote?.done && task[0] !== 'guest' ? 1800 : 0;
    const next = { key, task, until: Date.now() + CHOICE_MS + reveal };
    prepClocks.set(index, next);
    return next;
  }

  function resolvePrepTimeout(t, index, task) {
    const kind = task[0];
    // 超时由持有队伍原始座次的一端逐席位结算，不能把路线票写进席位副本。
    if (kind === 'guest') {
      const def = E.pendingGuestChoices(t)[0];
      if (!def || (index && def.key !== 'yonePath')) return;
      const res = E.chooseGuestChoice(t, def.key, U.pick(def.options).value, index);
      if (res.ok) {
        if (!index) toast('超时，已随机选择主宾路线');
        if (!res.pending && dom.modalRoot?.querySelector('[data-guest-pick]')) closeModal();
        refreshPrep();
        broadcastHostPrepStateNow('guest-timeout');
      }
      return;
    }
    if (kind === 'finish') {
      if (index) {
        t.humanFinished[index] = true;
        t.guestAutoVersion = (t.guestAutoVersion || 0) + 1;
        broadcastHostPrepStateNow('timeout');
        maybeHostStartBattleAfterAllFinished();
      } else {
        closeModal();
        if (!dom.shopApp.hidden) closeShopApp();
        prepNext();
      }
      return;
    }
    const view = index ? buildGuestSeatView(t, index) : t;
    if (!randomPrepChoice(view, task)) {
      console.warn('没有可用的自动选择', kind);
      return;
    }
    if (index) {
      mergeGuestPrepSeat(t, index, prepOwnSeatSnapshot(view));
      t.guestAutoVersion = (t.guestAutoVersion || 0) + 1;
    } else {
      closeModal();
      if (!dom.shopApp.hidden) {
        dom.shopApp.hidden = true;
        $('#screen-prep').inert = false;
      }
      toast(view.prismatic?.skipped && kind === 'prismatic' ? '装备栏已满，保留原装备' : `超时，已${choiceLabels[kind]}`);
    }
    if (t.cityVote && !t.cityVote.done && E.cityVoteAllVoted(t)) E.confirmCityVote(t);
    refreshPrep();
    if (!index && t.shop?.forge?.pending) openShopChoiceModal(t, 'forge');
  }

  function tickPrepClock() {
    const t = Arena.state.tournament;
    if (ui.screen !== 'screen-prep' || !t || t.phase !== 'prep' || t.battle) { clearPrepTimers(); return; }
    const now = Date.now();
    const guest = linkIsGuest();
    for (const index of guest ? [0] : E.humanSeatsOf(t)) {
      const clock = prepClock(t, index);
      if (!index) {
        const remain = clock && U.clamp(Math.ceil((clock.until - now) / 1000), 0, CHOICE_MS / 1000);
        if (clock && (ui.prepAuto?.key !== clock.key || ui.prepAuto.remain !== remain)) {
          ui.prepAuto = { key: clock.key, remain, total: CHOICE_MS / 1000, label: choiceLabels[clock.task[0]] };
          renderPrepAuto();
        } else if (!clock && ui.prepAuto) clearPrepAuto();
      }
      if (guest || !clock || (now < clock.until && index !== t.departedSeat)) continue;
      prepClocks.delete(index);
      resolvePrepTimeout(t, index, clock.task);
      if (ui.screen !== 'screen-prep' || t.battle) break;
    }
  }

  function schedulePrep(t) {
    if (ui.screen !== 'screen-prep' || !t || t.phase !== 'prep' || t.battle) return;
    if (!ui.timers.has('prepWatch')) every('prepWatch', tickPrepClock, 200);
    const step = ui.prepStep;
    if (prepStepDone(t, step) && !ui.timers.has('prepNext')) queueAdvance(step, step === 'city' ? 1800 : 500);
    // 先登记截止时间，由定时器统一触发，避免重绘时递归结算。
    for (const index of linkIsGuest() ? [0] : E.humanSeatsOf(t)) prepClock(t, index);
  }

  function prepPlan(t) { return (t && t.plan) || E.roundPlan(t ? t.round : 1); }
  function prepStepKey(step, t) {
    const plan = prepPlan(t);
    let key = step && plan.steps.includes(step) ? step : plan.steps[0];
    // 补给已改造为独立商店面板，不再是战备流程步骤；旧存档里残留的 shop 步骤自动跳过。
    if (key === 'shop') {
      const index = plan.steps.indexOf('shop');
      key = plan.steps[index + 1] || plan.steps[plan.steps.length - 1];
    }
    return key;
  }
  function emptyStage(text) {
    return `<div class="stage-empty"><span>✦</span><p>${esc(text)}</p></div>`;
  }
  function refreshPrep() {
    renderPrepChrome();
    renderPrepStep();
    schedulePrep(Arena.state.tournament);
    if (Arena.state.tournament && ui.screen === 'screen-prep' && !(dom.shopApp && !dom.shopApp.hidden)) {
      maybeOpenGuestChoiceModal(Arena.state.tournament);
    }
    notifyPrepChanged('refresh');
  }

  function showPrep(step) {
    const t = Arena.state.tournament;
    if (!t) { showHome(); return; }
    clearPrepTimers();
    showScreen('screen-prep');
    setAuto(false);
    ui.prepStep = prepStepKey(step, t);
    refreshPrep();
  }

  function prepGoStep(step) {
    const t = Arena.state.tournament;
    if (!t) return;
    ui.prepStep = prepStepKey(step, t);
    refreshPrep();
  }

  /* ---------- 联机并行战备：席位镜像 / 双向同步 ---------------------------
     - 房主持有真实 tournament；为客机构造「座位镜像视角」：把房主 0 号位与客机座位互换，
       客机本地沿用全部以 heroes[0] 为「我」的战备 / 商店 / 海克斯 UI 与引擎函数。
     - 客机本地操作后增量回传自己座位；房主合并、校验共享操作并向客机广播最新视角。
     - 主宾投票、奥恩商店、主宾抉择、塔姆交易等共享操作由客机发起请求、房主权威执行。
     ---------------------------------------------------------------------- */
  let prepApplyingRemote = false;
  let prepGuestSeq = 0;
  let prepGuestAckMap = {};
  let prepGuestSyncTimer = null;
  let prepHostBroadcastTimer = null;
  let prepStateSeq = 0;
  let prepGuestLastStateSeq = 0;

  function prepClone(value) {
    if (value === undefined) return undefined;
    return JSON.parse(JSON.stringify(value));
  }

  function prepGuestSeatIndexInHost(hostT) {
    const team = hostT && E.playerTeam(hostT);
    if (!team || !Array.isArray(team.heroes)) return -1;
    return team.heroes.findIndex((hero) => hero && hero.owner && hero.owner.kind === 'online' && hero.owner.clientId);
  }

  function prepSeatIndexOfClient(hostT, clientId) {
    const team = hostT && E.playerTeam(hostT);
    if (!team || !Array.isArray(team.heroes)) return -1;
    if (clientId) {
      const byClient = team.heroes.findIndex((hero, index) => index > 0 && hero && hero.owner && hero.owner.kind === 'online' && String(hero.owner.clientId) === String(clientId));
      if (byClient >= 0) return byClient;
    }
    return -1;
  }

  function remapSurrenderVoteForSeat(vote, guestSeat) {
    if (!vote || !Array.isArray(vote.votes)) return vote;
    const g = Number(guestSeat) || 1;
    const team = Arena.state.tournament ? E.playerTeam(Arena.state.tournament) : null;
    const mapped = vote.votes.map((member) => {
      const index = Number(member.index);
      if (index === g) return Object.assign({}, member, { index: 0, kind: 'player', name: '你' });
      if (index === 0) {
        const hostOwner = team && team.heroes && team.heroes[0] && team.heroes[0].owner;
        return Object.assign({}, member, { index: g, kind: 'online', name: (hostOwner && hostOwner.name) || '队长' });
      }
      if (member.kind === 'online' || member.kind === 'human') return Object.assign({}, member, { kind: 'online' });
      return Object.assign({}, member);
    });
    return Object.assign({}, vote, { votes: mapped, initiator: vote.initiator === g ? 0 : vote.initiator === 0 ? g : vote.initiator });
  }

  function buildGuestSeatView(hostT, seatIndex) {
    const view = prepClone(hostT);
    const g = Number(seatIndex);
    const team = E.playerTeam(view);
    if (!team || !team.heroes || !team.heroes[g] || g <= 0) return view;
    const h0 = team.heroes[0];
    const hg = team.heroes[g];
    team.heroes[0] = hg;
    team.heroes[g] = h0;
    hg.slot = 0;
    h0.slot = g;
    const seats = Array.isArray(view.humanSeats) ? view.humanSeats.slice() : [0, g];
    view.humanSeats = Array.from(new Set(seats.map((idx) => (idx === 0 ? g : idx === g ? 0 : idx)))).sort((a, b) => a - b);
    view.humanFinished = view.humanFinished || {};
    const hf0 = Boolean(view.humanFinished[0]);
    const hfg = Boolean(view.humanFinished[g]);
    view.humanFinished[0] = hfg;
    view.humanFinished[g] = hf0;
    if (view.augmentOffers && typeof view.augmentOffers === 'object') {
      const a0 = view.augmentOffers['player:0'];
      const ag = view.augmentOffers[`player:${g}`];
      if (ag !== undefined) view.augmentOffers['player:0'] = ag;
      else delete view.augmentOffers['player:0'];
      if (a0 !== undefined) view.augmentOffers[`player:${g}`] = a0;
      else delete view.augmentOffers[`player:${g}`];
    }
    const vh0 = team.heroes[0];
    view.augment = (view.augmentOffers && view.augmentOffers['player:0']) || null;
    view.bonusAugment = vh0.bonusAugment || null;
    view.craft = vh0.craftState || null;
    view.prismatic = vh0.prismaticState || null;
    if (vh0.shopState) {
      view.shop = prepClone(vh0.shopState);
      if (view.shop && !view.shop.ornn && hostT.shop && hostT.shop.ornn) view.shop.ornn = prepClone(hostT.shop.ornn);
    } else if (view.shop) {
      view.shop = null;
    }
    const votes = team.guestState?.yoneVotes;
    if (votes) [votes[0], votes[g]] = [votes[g] ?? null, votes[0] ?? null];
    if (view.cityVote) {
      const cv = view.cityVote;
      const mbh = cv.mineByHero || {};
      const next = Object.assign({}, mbh);
      next[0] = Object.prototype.hasOwnProperty.call(mbh, g) ? mbh[g] : null;
      next[g] = Object.prototype.hasOwnProperty.call(mbh, 0) ? mbh[0] : null;
      cv.mineByHero = next;
      cv.mine = next[0];
      if (cv.done) {
        const mine = team.id + ':0', peer = team.id + ':' + g;
        const a = cv.votes[mine], b = cv.votes[peer];
        delete cv.votes[mine];
        delete cv.votes[peer];
        if (a) cv.votes[peer] = a;
        if (b) cv.votes[mine] = b;
      }
      if (Array.isArray(cv.humanSeats)) {
        cv.humanSeats = Array.from(new Set(cv.humanSeats.map((idx) => (idx === 0 ? g : idx === g ? 0 : idx)))).sort((a, b) => a - b);
      }
    }
    if (view.surrenderVote) view.surrenderVote = remapSurrenderVoteForSeat(view.surrenderVote, g);
    view.isGuestSeatView = true;
    view.guestSeatIndex = g;
    return view;
  }

  function prepOwnSeatSnapshot(t) {
    const team = t && E.playerTeam(t);
    const hero = team && team.heroes && team.heroes[0];
    if (!hero) return null;
    const bonusRaw = (t.bonusAugment && t.bonusAugment.picked) ? t.bonusAugment : (t.bonusAugment || hero.bonusAugment || null);
    const cityMine = t.cityVote
      ? ((t.cityVote.mineByHero && Object.prototype.hasOwnProperty.call(t.cityVote.mineByHero, 0)) ? t.cityVote.mineByHero[0] : (t.cityVote.mine == null ? null : t.cityVote.mine))
      : null;
    return {
      hero: prepClone(hero),
      augment: t.augment ? prepClone(t.augment) : null,
      bonusAugment: bonusRaw ? prepClone(bonusRaw) : null,
      prismatic: (t.prismatic || hero.prismaticState) ? prepClone(t.prismatic || hero.prismaticState) : null,
      craft: (t.craft || hero.craftState) ? prepClone(t.craft || hero.craftState) : null,
      shop: (t.shop || hero.shopState) ? prepClone(t.shop || hero.shopState) : null,
      cityMine: cityMine === undefined ? null : cityMine,
      finished: Boolean(t.humanFinished && t.humanFinished[0]),
    };
  }

  function prepRestoreOwnSeat(t, seat) {
    if (!t || !seat) return;
    const team = E.playerTeam(t);
    if (!team || !Array.isArray(team.heroes) || !team.heroes[0]) return;
    if (seat.hero && typeof seat.hero === 'object') {
      const hero = prepClone(seat.hero);
      hero.slot = 0;
      team.heroes[0] = hero;
    }
    const hero = team.heroes[0];
    t.augment = seat.augment ? prepClone(seat.augment) : null;
    t.augmentOffers = t.augmentOffers || {};
    t.augmentOffers['player:0'] = t.augment;
    if (seat.bonusAugment) {
      const bonus = prepClone(seat.bonusAugment);
      t.bonusAugment = bonus;
      hero.bonusAugment = bonus.picked ? null : prepClone(bonus);
    } else {
      t.bonusAugment = null;
      hero.bonusAugment = null;
    }
    hero.prismaticState = seat.prismatic ? prepClone(seat.prismatic) : null;
    t.prismatic = hero.prismaticState;
    hero.craftState = seat.craft ? prepClone(seat.craft) : null;
    t.craft = hero.craftState;
    hero.shopState = seat.shop ? prepClone(seat.shop) : null;
    t.shop = hero.shopState;
    if (t.cityVote && !t.cityVote.done) {
      t.cityVote.mineByHero = t.cityVote.mineByHero || {};
      t.cityVote.mineByHero[0] = seat.cityMine === undefined ? null : seat.cityMine;
      t.cityVote.mine = seat.cityMine === undefined ? null : seat.cityMine;
    }
    t.humanFinished = t.humanFinished || {};
    t.humanFinished[0] = Boolean(seat.finished);
    team.gold = team.heroes.reduce((sum, item) => sum + (Number(item.gold) || 0), 0);
  }

  function notifyPrepChanged(reason) {
    if (prepApplyingRemote) return;
    const t = Arena.state.tournament;
    if (!t || ui.screen !== 'screen-prep') return;
    if (linkIsHost()) {
      if (prepGuestSeatIndexInHost(t) >= 0) scheduleHostPrepBroadcast(reason || 'refresh');
    } else if (linkIsGuest()) {
      scheduleGuestSeatSync();
    }
  }

  function scheduleHostPrepBroadcast(reason, immediate) {
    if (!linkIsHost()) return;
    const T = Arena.state.tournament;
    if (!T || prepGuestSeatIndexInHost(T) < 0) return;
    if (immediate) {
      clearTimeout(prepHostBroadcastTimer);
      prepHostBroadcastTimer = null;
      broadcastHostPrepStateNow(reason || 'update');
      return;
    }
    clearTimeout(prepHostBroadcastTimer);
    prepHostBroadcastTimer = setTimeout(() => {
      prepHostBroadcastTimer = null;
      broadcastHostPrepStateNow(reason || 'update');
    }, 28);
  }

  function broadcastHostPrepStateNow(reason) {
    if (!linkIsHost() || typeof linkSend !== 'function') return;
    clearTimeout(prepHostBroadcastTimer);
    prepHostBroadcastTimer = null;
    const L = linkApi();
    if (!L || (typeof L.isConnected === 'function' && !L.isConnected())) return;
    const T = Arena.state.tournament;
    if (!T || T.phase !== 'prep' || T.battle || ui.screen !== 'screen-prep') return;
    const g = prepGuestSeatIndexInHost(T);
    if (g < 0) return;
    const team = E.playerTeam(T);
    const owner = team.heroes[g] && team.heroes[g].owner ? team.heroes[g].owner : {};
    let view;
    try { view = buildGuestSeatView(T, g); } catch (error) { console.error('战备同步失败', error); return; }
    prepStateSeq += 1;
    const hostFinished = Boolean(T.humanFinished && T.humanFinished[0]);
    const hostName = (Arena.state.player && Arena.state.player.name) || '队长';
    void linkSend('prep_state', {
      view, round: T.round, seq: prepStateSeq,
      remaining: Math.max(0, (prepClock(T, g)?.until || 0) - Date.now()),
      guestAckSeq: Number(prepGuestAckMap[owner.clientId]) || 0,
      hostFinished, hostName, reason: reason || 'update',
    });
  }

  function scheduleGuestSeatSync(immediate) {
    if (!linkIsGuest() || prepApplyingRemote) return;
    if (immediate) {
      clearTimeout(prepGuestSyncTimer);
      prepGuestSyncTimer = null;
      flushGuestSeatSync();
      return;
    }
    clearTimeout(prepGuestSyncTimer);
    prepGuestSyncTimer = setTimeout(() => {
      prepGuestSyncTimer = null;
      flushGuestSeatSync();
    }, 24);
  }

  function flushGuestSeatSync() {
    if (!linkIsGuest()) return;
    const t = Arena.state.tournament;
    if (!t || t.phase !== 'prep' || t.battle || ui.screen !== 'screen-prep') return;
    clearTimeout(prepGuestSyncTimer);
    prepGuestSyncTimer = null;
    const seat = prepOwnSeatSnapshot(t);
    if (!seat) return;
    const seq = ++prepGuestSeq;
    const message = { seq, round: t.round, tournamentId: t.id, version: t.guestAutoVersion || 0, seat };
    void linkSend('prep_seat_sync', message).then(sent => {
      if (sent || !linkIsGuest() || seq !== prepGuestSeq || t !== Arena.state.tournament) return;
      if (ui.screen === 'screen-loading' && ui.linkGuestWaitingBattle) {
        ui.linkGuestWaitingBattle = false;
        t.humanFinished[0] = false;
        showPrep('match');
      }
      toast('战备同步中断，正在重试');
      scheduleGuestSeatSync();
    });
  }

  function mergeGuestPrepSeat(T, g, seat) {
    const team = E.playerTeam(T);
    const oldHero = team.heroes[g];
    if (seat.hero && typeof seat.hero === 'object') {
      const hero = prepClone(seat.hero);
      hero.slot = g;
      hero.owner = oldHero.owner;
      hero.champId = oldHero.champId;
      hero.matchStats = oldHero.matchStats;
      hero.statsRound = oldHero.statsRound;
      team.heroes[g] = hero;
    }
    const hero = team.heroes[g];
    if (!T.augmentOffers || typeof T.augmentOffers !== 'object') T.augmentOffers = {};
    T.augmentOffers[`player:${g}`] = seat.augment ? prepClone(seat.augment) : null;
    if (seat.bonusAugment) {
      const bonus = prepClone(seat.bonusAugment);
      hero.bonusAugment = bonus.picked ? null : bonus;
      if (bonus.picked) hero.bonusAugmentRound = null;
    } else {
      hero.bonusAugment = null;
    }
    hero.prismaticState = seat.prismatic ? prepClone(seat.prismatic) : null;
    hero.craftState = seat.craft ? prepClone(seat.craft) : null;
    hero.shopState = seat.shop ? prepClone(seat.shop) : null;
    if (T.shop && T.shop.ornn && hero.shopState) hero.shopState.ornn = prepClone(T.shop.ornn);
    if (T.cityVote && !T.cityVote.done && T.cityVote.mineByHero?.[g] == null && seat.cityMine != null) {
      E.castCityVote(T, seat.cityMine, g);
    }
    T.humanFinished = T.humanFinished || {};
    if (seat.finished === true && prepTask(T, g)?.[0] === 'finish') T.humanFinished[g] = true;
    team.gold = team.heroes.reduce((sum, item) => sum + (Number(item.gold) || 0), 0);
  }

  function hostApplyGuestPrepSeat(payload, from) {
    const T = Arena.state.tournament;
    if (!linkIsHost() || ui.screen !== 'screen-prep' || !T || T.battle || !payload.seat || T.phase !== 'prep') return;
    if (payload.round !== T.round || payload.tournamentId !== T.id) return;
    const g = prepSeatIndexOfClient(T, from);
    if (g < 0 || !Number.isSafeInteger(payload.seq) || payload.seq <= (prepGuestAckMap[from] || 0)) return;
    prepGuestAckMap[from] = payload.seq;
    if (payload.version !== (T.guestAutoVersion || 0) || T.humanFinished?.[g]) {
      broadcastHostPrepStateNow('resync');
      return;
    }
    mergeGuestPrepSeat(T, g, payload.seat);
    if (T.cityVote && !T.cityVote.done && typeof E.cityVoteAllVoted === 'function' && E.cityVoteAllVoted(T)) {
      E.confirmCityVote(T);
    }
    if (ui.screen === 'screen-prep') {
      prepApplyingRemote = true;
      try { refreshPrep(); } finally { prepApplyingRemote = false; }
    }
    broadcastHostPrepStateNow('seat');
    maybeHostStartBattleAfterAllFinished();
  }

  function hostApplyGuestPrepShared(payload, from) {
    if (!linkIsHost()) return;
    const T = Arena.state.tournament;
    if (!T || !payload || T.phase !== 'prep' || T.battle || ui.screen !== 'screen-prep' || payload.round !== T.round || payload.tournamentId !== T.id) return;
    const g = prepSeatIndexOfClient(T, from);
    if (g < 0) return;
    let result = { ok: false, reason: '未知的联机操作' };
    if (payload.action === 'guest_choice') {
      result = E.chooseGuestChoice(T, payload.key, payload.value, g);
    } else if (payload.action === 'tahm_deal') {
      result = E.tahmDeal(T, payload.choice);
    } else if (payload.action === 'ornn_buy') {
      result = E.buyOrnnPrismatic(T, payload.itemId, g);
    }
    if (!result || !result.ok) {
      if (!result || !result.ok) void linkSend('prep_notice', { ok: false, reason: (result && result.reason) || '操作未能完成' });
      broadcastHostPrepStateNow('shared-reject');
      return;
    }
    if (ui.screen === 'screen-prep') {
      if (payload.action === 'guest_choice' && !result.pending && dom.modalRoot?.querySelector('[data-guest-pick]')) closeModal();
      prepApplyingRemote = true;
      try { refreshPrep(); } finally { prepApplyingRemote = false; }
    }
    broadcastHostPrepStateNow('shared');
  }

  function maybeHostStartBattleAfterAllFinished() {
    if (linkIsGuest()) return;
    const T = Arena.state.tournament;
    if (!T || T.phase !== 'prep' || ui.screen !== 'screen-prep') return;
    const seats = (typeof E.humanSeatsOf === 'function' ? E.humanSeatsOf(T) : [0]) || [0];
    if (seats.length <= 1) return;
    if (!seats.every((index) => Boolean(T.humanFinished && T.humanFinished[index]))) return;
    startBattleFromPrep();
  }

  function applyGuestPrepState(payload) {
    if (!linkIsGuest() || !payload || !payload.view) return;
    const seq = Number(payload.seq) || 0;
    if (seq && seq < prepGuestLastStateSeq) return;
    if (seq) prepGuestLastStateSeq = seq;
    const view = payload.view;
    const round = Number(view.round) || 1;
    const cur = Arena.state.tournament;
    const curRound = cur ? Number(cur.round) || 1 : 0;
    const sameRound = Boolean(cur && cur.id === view.id && curRound === round);
    if (['screen-battle','screen-result'].includes(ui.screen) && cur?.id === view.id && curRound >= round) return;
    const ack = Number(payload.guestAckSeq) || 0;
    const forced = sameRound && view.guestAutoVersion !== cur.guestAutoVersion;
    const pendingOwn = sameRound && !forced && (prepGuestSeq > ack || prepGuestSyncTimer) ? prepOwnSeatSnapshot(cur) : null;
    if (forced || !sameRound) {
      clearTimeout(prepGuestSyncTimer);
      prepGuestSyncTimer = null;
      closeModal();
    }
    if (sameRound && ui.screen === 'screen-loading' && ui.linkGuestWaitingBattle && ack < prepGuestSeq && !forced) return;
    if (!pendingOwn && dom.modalRoot?.querySelector('[data-guest-pick]') && !E.pendingGuestChoices(view).length) closeModal();
    ui.prepLinkInfo = {
      hostFinished: Boolean(payload.hostFinished),
      hostName: payload.hostName || (cur && ui.prepLinkInfo && ui.prepLinkInfo.hostName) || '队长',
      ackSeq: ack,
    };
    prepApplyingRemote = true;
    try {
      if (sameRound && cur) {
        const t = cur;
        const cloned = prepClone(view);
        const previous = t.surrenderVote;
        Object.keys(t).forEach((key) => { delete t[key]; });
        Object.assign(t, cloned);
        // 表决和战备走两条消息流。较早发出的战备快照不能撤销已经收到的表决。
        if (previous && (!t.surrenderVote || previous.startedAt > t.surrenderVote.startedAt ||
            (previous.id === t.surrenderVote.id && previous.resolved))) t.surrenderVote = previous;
        preserveSurrenderChoice(t);
        if (pendingOwn) prepRestoreOwnSeat(t, pendingOwn);
        t.humanFinished = t.humanFinished || {};
        if (ui.screen === 'screen-loading' && !t.humanFinished[0]) {
          ui.linkGuestWaitingBattle = false;
          showPrep(prepRequiredMissing(t) || 'match');
        } else if (ui.screen === 'screen-result') {
          ui.linkGuestWaitingBattle = false;
          showPrep();
        } else if (ui.screen === 'screen-prep') {
          const shopOpen = dom.shopApp && !dom.shopApp.hidden;
          refreshPrep();
          if (shopOpen) {
            renderShopApp();
            const pendingRandom = t.shop && t.shop.randomOffers && t.shop.randomOffers.pending;
            const pendingForge = t.shop && t.shop.forge && t.shop.forge.pending;
            if (pendingForge) openShopChoiceModal(t, 'forge');
            else if (pendingRandom) openShopChoiceModal(t, 'random');
          }
        }
      } else {
        const t = prepClone(view);
        Arena.state.tournament = t;
        if (Arena.state.record.activeMatchId !== t.id) Arena.startMatchRecord(t.id);
        ui.prepLinkInfo = ui.prepLinkInfo || {};
        ui.linkGuestWaitingBattle = false;
        if (ui.screen !== 'screen-prep') showPrep();
        else { clearPrepTimers(); showScreen('screen-prep'); setAuto(false); ui.prepStep = prepStepKey(undefined, t); refreshPrep(); }
      }
    } finally {
      prepApplyingRemote = false;
    }
    if (!pendingOwn && ui.screen === 'screen-prep') {
      const t = Arena.state.tournament;
      const clock = prepClock(t, 0);
      if (clock && payload.remaining > 0) clock.until = Date.now() + payload.remaining;
      if (t.humanFinished?.[0]) {
        closeModal();
        ui.linkGuestWaitingBattle = true;
        showLinkWaitScreen('已准备，等待队友完成战备…', '所有真人完成战备后将自动进入战斗');
      } else if (forced && t.shop?.forge?.pending) openShopChoiceModal(t, 'forge');
    }
  }

  function prepLinkStatusHtml(t) {
    if (!t || ui.screen !== 'screen-prep') return '';
    const seats = (typeof E.humanSeatsOf === 'function' ? E.humanSeatsOf(t) : [0]) || [0];
    if (seats.length <= 1) return '';
    const team = E.playerTeam(t);
    if (!team) return '';
    const vote = t.cityVote && !t.cityVote.done ? t.cityVote : null;
    const rows = seats.map((index) => {
      const hero = team.heroes[index];
      const owner = hero && hero.owner ? hero.owner : {};
      const isYou = index === 0;
      const name = isYou ? '你' : (owner.name || '队友');
      const finished = Boolean(t.humanFinished && t.humanFinished[index]);
      let detail = finished ? '已准备' : '战备中';
      if (vote) {
        const val = vote.mineByHero && Object.prototype.hasOwnProperty.call(vote.mineByHero, index)
          ? vote.mineByHero[index] : (index === 0 ? vote.mine : null);
        detail += (val !== null && val !== undefined) ? ' · 已投票' : ' · 未投票';
      }
      return `<span class="prep-link-pill ${isYou ? 'is-you' : ''} ${finished ? 'is-ready' : ''}"><b>${esc(name)}</b>${esc(detail)}</span>`;
    }).join('');
    const allFinished = seats.every((index) => Boolean(t.humanFinished && t.humanFinished[index]));
    let note = '';
    if (allFinished) note = '所有真人已完成战备，即将进入战斗…';
    else if (t.humanFinished && t.humanFinished[0]) note = '你已完成战备，等待其他真人完成…';
    return `<div class="prep-link-status"><span class="prep-link-label">联机战备 · 各位真人可同时操作</span>${rows}${note ? `<em>${esc(note)}</em>` : ''}</div>`;
  }

  /* ---------- 战备外壳：顶栏 / 左栏 / 赛程条 / 页签 / 底栏 ------------------ */
  function renderSurrenderButton(t) {
    if (!t) return;
    const blocked = typeof E.surrenderBlocked === 'function' && E.surrenderBlocked(t);
    const voting = Boolean(ui.requestingSurrender || (t.surrenderVote && !t.surrenderVote.resolved));
    const hide = t.round <= 4 || t.phase === 'over';
    const disabled = hide || blocked || voting;
    const label = voting ? '表决中…' : blocked ? '投降冷却（下回合）' : '申请投降';
    const battleLabel = voting ? '表决中…' : blocked ? '冷却' : '投降';
    for (const btn of [dom.btnSurrender, dom.btnSurrenderBattle]) {
      if (!btn) continue;
      if (btn.hidden !== hide) btn.hidden = hide;
      if (btn.disabled !== disabled) btn.disabled = disabled;
      if (btn.classList.contains('is-cooldown') !== blocked) btn.classList.toggle('is-cooldown', blocked);
      if (btn.classList.contains('is-voting') !== voting) btn.classList.toggle('is-voting', voting);
      const text = btn === dom.btnSurrenderBattle ? battleLabel : label;
      if (btn.textContent !== text) btn.textContent = text;
    }
  }

  function renderPrepChrome() {
    const t = Arena.state.tournament;
    if (!t || ui.screen !== 'screen-prep') return;
    const plan = prepPlan(t);
    const me = E.playerTeam(t);
    const step = ui.prepStep;
    const meta = ARENA().STEP_META[step] || ARENA().STEP_META.next;
    const finish = $('#btn-finish-prep');
    if (finish) finish.hidden = step !== 'match' || prepTask(t)?.[0] !== 'finish';
    Arena.state.prepStep = step;
    if (step === 'shop') ui.prepStep = 'match';

    if (dom.prepRound) dom.prepRound.textContent = String(t.round).padStart(2, '0');
    if (dom.prepRoundTag) dom.prepRoundTag.textContent = plan.battle ? '战备阶段' : '整备回合';
    if (dom.prepKicker) {
      const schedule = [`LV.${plan.level}`];
      dom.prepKicker.textContent = `ROUND ${String(t.round).padStart(2, '0')} · ${schedule.join(' · ')} · ${meta.kicker}`;
    }
    if (dom.prepTitle) dom.prepTitle.textContent = meta.title;
    if (dom.prepSub) dom.prepSub.textContent = meta.sub;
    if (dom.shopLauncherGold) dom.shopLauncherGold.textContent = `◆ ${U.num(me.heroes[0].gold)}`;
    if (dom.shopLauncher) {
      dom.shopLauncher.hidden = !t.shop;
      dom.shopLauncher.classList.toggle('is-disabled', !t.shop);
      dom.shopLauncher.classList.toggle('has-budget', Boolean(t.shop) && me.heroes[0].gold >= 750);
    }
    renderSurrenderButton(t);
    renderSurrenderVote(t);
    if (dom.prepArt) dom.prepArt.style.backgroundImage = `url('${prepArtFor(t, step)}')`;
    renderPrepTeams(t);
    renderPrepSquad(t);
    renderPrepTrack(t);
    renderPrepTabs(t, plan, step);
    renderPrepMatchup(t, plan, step);
    if (dom.prepSelection) dom.prepSelection.innerHTML = prepSelectionText(t, plan, step) + prepLinkStatusHtml(t);
    renderPrepAuto();
  }

  function prepArtFor(t, step) {
    const me = E.playerTeam(t);
    if (step === 'city' && t.cityVote) {
      const id = t.cityVote.mine || (t.cityVote.done ? t.cityVote.winner : t.cityVote.choices[0]);
      const city = cityOf(id);
      if (city) return city.art;
    }
    if (step === 'match' || step === 'next') {
      const map = E.arenaOf(t);
      if (map) return map.art || (map.city && map.city.art);
    }
    return me.heroes[0] ? champOf(me.heroes[0].champId).splash : '';
  }

  function renderPrepTeams(t) {
    if (!dom.prepStandings) return;
    dom.prepStandings.innerHTML = t.teams.map((team) => `
      <div class="team-chip ${team.isPlayer ? 'is-you' : ''} ${team.alive ? '' : 'is-out'}" style="--team-color:${team.color}" title="${esc(team.name)}：队伍生命 ${team.hp}，${team.wins} 胜 ${team.losses} 负${team.alive ? '' : `，第 ${team.eliminatedRound} 回合出局`}">
        <i>${team.glyph}</i>
        <div class="team-chip-body">
          <b>${esc(team.name)}</b>
          <span class="team-hp"><em style="width:${hpPct(team.hp)}%"></em></span>
        </div>
        <strong>${team.hp}</strong>
      </div>`).join('');
  }

  function squadAugmentHtml(id, hero) {
    const aug = augOf(id, hero.augmentLevels?.[id]);
    if (!aug) return '';
    const icon = aug.icon ? `<img class="aug-pip-icon" src="${aug.icon}" alt="">` : '<i>✦</i>';
    return `<span class="aug-pip tier-${aug.tier}" ${augTipAttrs(aug, 'prep')}>${icon}<span class="aug-pip-name">${esc(aug.name)}</span>${augStarsHtml(aug.level, aug.maxLevel)}</span>`;
  }

  function slotIconHtml(slot, heroIndex, slotIndex, inShop) {
    const itemId = slot.items[slotIndex];
    const item = itemId ? itemOf(itemId) : null;
    if (!item) return `<span class="slot is-empty" aria-label="空装备栏">${slotIndex + 1}</span>`;
    return `<span class="slot is-filled tier-${item.tier || 'basic'}" ${itemTipAttrs(item)}>
      <img src="${item.icon}" alt="">${inShop ? `<button class="slot-sell" type="button" data-sell="${heroIndex}:${slotIndex}" aria-label="出售并返还 ${U.num(item.sell == null ? E.basePrice(item) * 0.5 : item.sell)} 金币">✕</button>` : ''}
    </span>`;
  }

  function forgeSlotHtml(slot, name) {
    const hasBlade = slot && (slot.forgeBlade || (Array.isArray(slot.forgeAmps) && slot.forgeAmps.length));
    if (!hasBlade) return '';
    const blade = ARENA().FORGE_BLADE || { name: '碎片之刃', icon: 'assets/forge-blade.svg' };
    return `<span class="slot is-forge" ${forgeDataAttrs(slot, name)}>
      <img src="${blade.icon}" alt="${esc(blade.name)}"><b class="slot-forge-mark">✦</b>
    </span>`;
  }

  function forgeRelicHtml(slot, name) {
    const hasBlade = slot && (slot.forgeBlade || (Array.isArray(slot.forgeAmps) && slot.forgeAmps.length));
    if (!hasBlade) return '';
    const blade = ARENA().FORGE_BLADE || { name: '碎片之刃', icon: 'assets/forge-blade.svg' };
    return `<span class="relic is-forge" ${forgeDataAttrs(slot, name)}><img src="${blade.icon}" alt="${esc(blade.name)}"></span>`;
  }

  function squadHeroHtml(t, team, slot, index, inShop, stat) {
    const champ = champOf(slot.champId) || { name: slot.champId, portrait: '', splash: '', roleName: '', roles: [] };
    const slotCapacity = slot.itemSlots || D.RULES.itemSlots;
    const freeSlots = slotCapacity - slot.items.length;
    const chosen = inShop && ui.shop.hero === index;
    return `
      <article class="squad-hero ${index === 0 ? 'is-you' : ''} ${chosen ? 'is-target is-pickable' : ''}" ${chosen ? `data-squad-hero="${index}"` : ''} style="--role-color:${roleColor(champ)}">
        <img class="squad-hero-art" src="${champ.splash}" alt="" loading="lazy">
        <div class="squad-hero-head">
          <img class="squad-hero-face" src="${avatarSrc(champ.portrait)}" alt="">
          <div><b>${esc(champ.name)}${index === 0 ? ' <span class="mine-tag">我的英雄</span>' : ''}</b><small>${esc(slotOwnerText(team, index))} · ${esc(champ.roleName)}</small></div>
          <span class="squad-hero-role">${roleGlyph(champ)}</span>
        </div>
        <div class="squad-items">
          ${Array.from({ length: slotCapacity }, (_, slotIndex) => slotIconHtml(slot, index, slotIndex, inShop && index === 0)).join('')}
          ${forgeSlotHtml(slot, champ.name)}
        </div>
        ${slot.juices && slot.juices.length ? `<div class="squad-juices">${slot.juices.map(({ id, choice }) => {
          const juice = ARENA().JUICE_BY_ID[id];
          const route = juice && choice && juice.choices ? juice.choices[choice] : null;
          return juice ? `<img src="${juice.icon}" alt="" title="${esc(`${juice.name}${route ? ` · ${route.label}` : ''}：${stripHtml(juice.desc)}`)}">` : '';
        }).join('')}</div>` : ''}
        ${stat ? squadStatsHtml(stat) : ''}
        ${inShop && index === 0 ? `<small class="squad-hero-note">${freeSlots > 0 ? `空位 ${freeSlots} · 你的装备` : '装备栏已满'}</small>` : ''}
      </article>`;
  }

  function potionShelfHtml(t, me) {
    const hero = me.heroes[0];
    const potions = ARENA().POTIONS || {};
    const order = ARENA().POTION_ORDER || ['health', 'mana'];
    const locked = Boolean(t.battle || t.phase !== 'prep' || t.phase === 'over');
    const usesMana = champOf(hero.champId).resource === '法力';
    const buttons = order.filter((id) => id !== 'mana' || usesMana).map((id) => {
      const cfg = potions[id];
      if (!cfg) return '';
      const count = Number(hero.potions && hero.potions[id]) || 0;
      const price = E.potionPrice(me, cfg, t, 0);
      const full = count >= cfg.max;
      const poor = hero.gold < price;
      const disabled = locked || full || poor;
      const title = locked ? '进入战斗后本回合药剂栏已锁定，下回合开场前再购买'
        : full ? `${cfg.name}栏已满（${cfg.max}/${cfg.max}）`
          : poor ? `还差 ${price - hero.gold} 金币`
            : `${cfg.desc} 售价 ${price} 金币`;
      return `<button class="potion-buy is-${id}" type="button" data-buy-potion="${id}" ${disabled ? 'disabled' : ''} title="${esc(title)}">
        <img src="${cfg.icon}" alt="">
        <span><b>${esc(cfg.name)}</b><small>${count}/${cfg.max} · 任意时刻可用</small></span>
        <em>${full ? '已满' : `◆ ${price}`}</em>
      </button>`;
    }).join('');
    return `<section class="squad-block squad-potions">
      <h3><span>固定药剂栏</span><small>战前金币购买 · ${usesMana ? 4 : 2} 格</small></h3>
      <p class="potion-shelf-note">每回合开场前用个人金币补满；进入战斗后，不论是否轮到你的回合都可以即时饮用，不消耗行动。生命药剂回复 ${Math.round(potions.health.healPct * 100)}% 最大生命。${usesMana ? '法力药剂回复 ' + Math.round(potions.mana.restorePct * 100) + '% 最大法力。' : ''}</p>
      <div class="potion-shop-row">${buttons}</div>
    </section>`;
  }

  function openGuestChoiceModal(t, key) {
    const pending = E.pendingGuestChoices ? E.pendingGuestChoices(t) : [];
    const def = pending.find((item) => item.key === key || item.guest === key) || pending[0];
    if (!def) return false;
    const guest = cityOf(def.guest) || {};
    const yone = def.key === 'yonePath';
    const votes = E.playerTeam(t).guestState?.yoneVotes || {};
    const seats = E.humanSeatsOf(t);
    const voteNote = yone ? '<p class="shop-choice-intro">真人每人一票，票多的路线全队生效。平票随机，20 秒未投自动补票。</p>' : '';
    const label = opt => {
      if (!yone) return '选择';
      const count = seats.filter(i => votes[i] === opt.value).length;
      return count + ' 票 · ' + (votes[0] === opt.value ? '我的选择' : votes[0] ? '等待队友' : '投票');
    };
    const optionsHtml = def.options.map((opt, idx) => `
      <button class="guest-choice-card ${yone && votes[0] === opt.value ? 'is-mine' : ''}" ${yone && votes[0] ? 'disabled' : ''} type="button" data-guest-pick="${esc(def.key)}:${esc(opt.value)}" style="--city-color:${guest.color || '#c8aa6e'}">
        <span class="guest-choice-index">0${idx + 1}</span>
        <b>${esc(opt.label)}</b>
        <span class="guest-choice-detail">${esc(opt.detail)}</span>
        <em>${label(opt)}</em>
      </button>`).join('');
    openModal(`
      <section class="shop-choice-modal guest-choice-modal">
        <p class="eyebrow">GUEST CHOICE · 主宾抉择</p>
        <div class="guest-choice-head">
          ${guest.icon ? `<img src="${guest.icon}" alt="">` : `<i>${guest.glyph || '✦'}</i>`}
          <div><small>${esc(guest.subtitle || '主宾')}</small><h2>${esc(def.title)}</h2></div>
        </div>
        <p class="shop-choice-intro">${esc(def.desc)}</p>${voteNote}
        <div class="guest-choice-grid ${def.options.length === 2 ? 'is-two' : ''}">${optionsHtml}</div>
      </section>`);
    $$('[data-guest-pick]', dom.modalRoot).forEach((button) => {
      button.addEventListener('click', () => {
        const choice = button.dataset.guestPick || '';
        const splitAt = choice.indexOf(':');
        const choiceKey = splitAt >= 0 ? choice.slice(0, splitAt) : choice;
        const value = splitAt >= 0 ? choice.slice(splitAt + 1) : '';
        if (linkIsGuest()) {
          if (yone) {
            for (const btn of $$('[data-guest-pick]', dom.modalRoot)) btn.disabled = true;
            button.classList.add('is-mine');
            $('em', button).textContent = '我的选择 · 提交中';
          } else closeModal();
          void linkSend('prep_shared', { action: 'guest_choice', key: choiceKey, value }).then(sent => {
            if (!sent && ui.screen === 'screen-prep') { toast('路线提交失败，请重试'); openGuestChoiceModal(t, choiceKey); }
          });
          return;
        }
        const result = E.chooseGuestChoice(t, choiceKey, value, 0);
        if (!result.ok) { toast(result.reason || '无法选择主宾路线'); return; }
        sfx('gold');
        if (!result.pending) closeModal();
        refreshPrep();
        broadcastHostPrepStateNow('guest-choice');
      });
    });
    return true;
  }

  function openTahmModal(t) {
    if (!(E.guestTahmAvailable && E.guestTahmAvailable(t))) {
      toast('当前无法进行恶魔交易');
      return false;
    }
    const guest = cityOf('guest_tahmkench') || {};
    openModal(`
      <section class="shop-choice-modal guest-choice-modal">
        <p class="eyebrow">TAHM KENCH · 黑暗交易</p>
        <div class="guest-choice-head">
          ${guest.icon ? `<img src="${guest.icon}" alt="">` : `<i>${guest.glyph || '✦'}</i>`}
          <div><small>${esc(guest.subtitle || '主宾')}</small><h2>塔姆 · 黑暗交易</h2></div>
        </div>
        <p class="shop-choice-intro">支付 <b>8</b> 点队伍生命，换取每位英雄 <b>500</b> 金币或一件随机属性锻造器。每 3 回合可进行一次，队伍生命需高于 8。</p>
        <div class="guest-choice-grid is-two">
          <button class="guest-choice-card" type="button" data-tahm-modal-deal="gold" style="--city-color:${guest.color || '#c8aa6e'}">
            <span class="guest-choice-index">01</span><b>换取金币</b><span class="guest-choice-detail">每位英雄 +500 金币</span><em>接受交易</em>
          </button>
          <button class="guest-choice-card" type="button" data-tahm-modal-deal="power" style="--city-color:${guest.color || '#c8aa6e'}">
            <span class="guest-choice-index">02</span><b>换取战力</b><span class="guest-choice-detail">每位英雄 1 件属性锻造器</span><em>接受交易</em>
          </button>
        </div>
      </section>`);
    $$('[data-tahm-modal-deal]', dom.modalRoot).forEach((button) => {
      button.addEventListener('click', () => {
        if (linkIsGuest()) {
          closeModal();
          void linkSend('prep_shared', { action: 'tahm_deal', choice: button.dataset.tahmModalDeal });
          return;
        }
        const result = E.tahmDeal(t, button.dataset.tahmModalDeal);
        if (!result.ok) { toast(result.reason || '无法进行恶魔交易'); return; }
        sfx('gold');
        closeModal();
        refreshPrep();
        broadcastHostPrepStateNow('tahm');
      });
    });
    return true;
  }

  function maybeOpenGuestChoiceModal(t) {
    if (!t || !E.pendingGuestChoices) return;
    const pending = E.pendingGuestChoices(t);
    const modal = dom.modalRoot?.querySelector('[data-guest-pick^="yonePath:"]');
    if (modal) {
      if (pending.some(def => def.key === 'yonePath')) return openGuestChoiceModal(t, 'yonePath');
      closeModal();
    }
    if (!pending.length) { ui.guestPromptKey = ''; return; }
    if (!dom.modalRoot || !dom.modalRoot.hidden) return;
    const key = t.id + ':' + pending.map((def) => `${def.key}:${def.guest}`).join(',');
    if (ui.guestPromptKey === key) return;
    ui.guestPromptKey = key;
    openGuestChoiceModal(t, pending[0].key);
  }

  function renderPrepSquad(t) {
    const box = dom.prepSquad;
    if (!box) return;
    const me = E.playerTeam(t);
    const guests = t.cityIds.map((id) => cityOf(id)).filter(Boolean);
    const inShop = false;
    const stats = E.teamHeroStats(t, me);
    const pendingChoices = E.pendingGuestChoices ? E.pendingGuestChoices(t) : [];
    const pendingByGuest = new Map(pendingChoices.map((def) => [def.guest, def]));
    const tahmAvailable = Boolean(E.guestTahmAvailable && E.guestTahmAvailable(t));
    const guestChips = guests.map((guest) => {
      const pendingDef = pendingByGuest.get(guest.id);
      const isTahm = tahmAvailable && guest.id === 'guest_tahmkench';
      const action = pendingDef ? `data-guest-open="${esc(pendingDef.key)}"` : (isTahm ? 'data-tahm-open="1"' : '');
      const actionable = Boolean(action);
      const attrs = `class="squad-guest-card ${actionable ? 'is-actionable' : ''}" style="--city-color:${guest.color}" data-hover-tip="guest" data-guest-id="${esc(guest.id)}" ${action} aria-label="${esc(guest.name)}：${actionable ? '点击' + (pendingDef ? '选择' + esc(guest.subtitle) : '进行黑暗交易') : esc(guest.subtitle || '主宾')}"`;
      const inner = `
        <span class="squad-guest-art" style="background-image:url('${guest.art || ''}')"></span>
        <span class="squad-guest-face">${guest.icon ? `<img src="${guest.icon}" alt="">` : `<i>${guest.glyph || '✦'}</i>`}</span>
        <span class="squad-guest-copy"><b>${esc(guest.name)}</b><small>${esc(guest.subtitle || '主宾')}</small></span>
        <em class="squad-guest-tag">${actionable ? (pendingDef ? '点击选择' : '黑暗交易') : guest.id === 'guest_yone' ? (me.guestState?.yonePath === 'hunter' ? '猎手路线' : '恶魔路线') : '生效中'}</em>`;
      return actionable ? `<button type="button" ${attrs}>${inner}</button>` : `<div ${attrs} tabindex="0">${inner}</div>`;
    }).join('');
    const markup = `
      <header class="squad-head" style="--team-color:${me.color}">
        <span class="squad-glyph">${me.glyph}</span>
        <div><b>${esc(me.name)}</b><small>${me.wins} 胜 ${me.losses} 负 · 全队 LV.${E.heroLevel(t)}</small></div>
      </header>
      <div class="squad-life"><span>队伍生命</span><b>${me.hp}<small> / ${ARENA().HP_START}</small></b></div>
      <div class="squad-hp"><i style="width:${hpPct(me.hp)}%"></i></div>
      <button class="squad-stats-toggle ${ui.statsDetail ? 'is-on' : ''}" type="button" data-stats-toggle="1" title="切换英雄属性面板的详细程度">
        <i>${ui.statsDetail ? '▣' : '▢'}</i>${ui.statsDetail ? '详细属性' : '简洁属性'}<em>点击切换</em>
      </button>
      ${me.heroes.map((slot, index) => squadHeroHtml(t, me, slot, index, inShop, stats[index])).join('')}
      <section class="squad-block squad-augments-block">
        <h3 data-hover-tip="augments" data-aug-ids="${esc(me.heroes[0].augments.join(','))}"><span>我的海克斯</span><small>${me.heroes[0].augments.length}</small></h3>
        <div class="squad-augments">${me.heroes[0].augments.length ? me.heroes[0].augments.map((id) => squadAugmentHtml(id, me.heroes[0])).join('') : '<p class="squad-empty">第 1 回合发放海克斯 · 悬停可查看详情</p>'}</div>
      </section>
      <section class="squad-block squad-guests-block">
        <h3><span>已选主宾</span><small>${guests.length} / ${ARENA().MAX_GUESTS} · 悬停看效果</small></h3>
        <div class="squad-cities">${guestChips || '<p class="squad-empty">第 2 回合开始投票</p>'}</div>
      </section>`;
    if (box._markup === markup) return;
    const top = box.scrollTop;
    box.innerHTML = markup;
    box._markup = markup;
    box.scrollTop = top;
  }

  function guestRulesHtml(t, me) {
    const guests = (t.cityIds || []).map((id) => cityOf(id)).filter(Boolean);
    if (!guests.length) return '';
    const tb = me.guestState || {};
    const book = t.guestState || {};
    const choices = E.pendingGuestChoices ? E.pendingGuestChoices(t) : [];
    const bits = [];
    if (t.cityIds.includes('guest_kayle')) {
      const k = tb.kayle;
      bits.push(k && k.active ? `凯尔护佑生效中（自第 ${k.sinceRound} 回合）` : '凯尔护佑已触发');
    }
    if (t.cityIds.includes('guest_lux')) bits.push(`光辉 ${Math.min(5, tb.luxCharge || 0)} / 5 层`);
    if (t.cityIds.includes('guest_ivern')) bits.push(`草丛 ${Math.min(5, tb.bushes || 0)} / 5 片`);
    if (t.cityIds.includes('guest_yone')) bits.push(`猎手胜场 ${tb.hunterWins || 0}`);
    if (t.cityIds.includes('guest_atakhan') && book.atakhan && book.atakhan.kills) {
      bits.push(`阿塔坎累计击杀 ${book.atakhan.kills[me.id] || 0}`);
    }
    if (t.cityIds.includes('guest_ornn') && book.ornn && book.ornn.bought && book.ornn.bought[me.id]) {
      bits.push(`奥恩已购棱彩 ${book.ornn.bought[me.id]} 件`);
    }
    if (t.cityIds.includes('guest_tahmkench') && Number.isFinite(tb.tahmRound) && tb.tahmRound >= 0) {
      bits.push(`上次恶魔交易：第 ${tb.tahmRound} 回合`);
    }
    if (t.cityIds.includes('guest_kindred')) bits.push((tb.kindredPath || 'wolf') === 'lamb' ? (tb.lambUsed ? '羊灵复活已使用' : '羊灵复活可用') : '狼灵处决路线');
    if (t.cityIds.includes('guest_taric') && (tb.taricMode || 'guard') === 'guard') {
      const since = Number.isFinite(tb.taricRound) ? tb.taricRound : (t.round || 1);
      bits.push(`无敌壁垒 ${Math.min(2, Math.max(0, Math.floor((t.round - since) / 3)))} / 2 层`);
    }
    const statusHtml = bits.length ? `<p class="guest-state-line">${esc(bits.join(' · '))}</p>` : '';
    const choicesHtml = choices.map((def) => `<div class="guest-choice">
        <b>${esc(def.title)}</b><small>${esc(def.desc)}</small>
        <div class="guest-choice-opts">${def.options.map((opt) => `<button type="button" class="btn btn-ghost guest-choice-btn" data-guest-choice="${def.key}:${opt.value}" title="${esc(opt.detail)}"><span>${esc(opt.label)}</span><em>${esc(opt.detail)}</em></button>`).join('')}</div>
      </div>`).join('');
    const tahm = E.guestTahmAvailable && E.guestTahmAvailable(t) ? `<div class="guest-choice">
        <b>塔姆 · 黑暗交易</b><small>支付 8 点队伍生命，换取每位英雄 500 金币或一件随机属性锻造器。</small>
        <div class="guest-choice-opts">
          <button type="button" class="btn btn-ghost guest-choice-btn" data-tahm-deal="gold"><span>换取金币</span><em>每位英雄 +500 金币</em></button>
          <button type="button" class="btn btn-ghost guest-choice-btn" data-tahm-deal="power"><span>换取战力</span><em>每位英雄 1 件属性锻造器</em></button>
        </div>
      </div>` : '';
    return `<section class="squad-block guest-rules-block">
        <h3><span>主宾法则</span><small>${guests.length} 项生效中</small></h3>
        <div class="guest-rules">${guests.map((guest) => `<div class="guest-rule" style="--city-color:${guest.color}"><b>${esc(guest.name)} · ${esc(guest.subtitle)}</b><p>${esc(guest.desc)}</p></div>`).join('')}</div>
        ${statusHtml}${choicesHtml}${tahm}
      </section>`;
  }

  function ornnShopHtml(t, me) {
    const info = E.ornnShopInfo ? E.ornnShopInfo(t) : null;
    if (!info || !info.offers.length) return '';
    const hero = me.heroes[0];
    const full = hero.items.length >= (hero.itemSlots || D.RULES.itemSlots);
    return `<section class="shelf ornn-shelf">
      <header class="step-head"><p><b>奥恩的熔炉</b> · 当前售价 <b>${U.num(info.price)}</b> 金币（每购买一件后续 +500），装备将给予 <b>${esc(champOf(hero.champId).name)}</b>${full ? ' · 装备栏已满' : ''}。</p></header>
      <div class="shelf-grid">${info.offers.map((id) => {
        const item = itemOf(id);
        if (!item) return '';
        const blocked = full || hero.items.includes(id) || hero.gold < info.price || (info.count || 0) >= 3;
        return `<button class="shelf-item tier-prismatic ${blocked ? 'is-blocked' : ''}" type="button" data-ornn-buy="${id}" ${itemTipAttrs(item)}>
          <span class="shelf-icon"><img src="${item.icon}" alt=""></span>
          <span class="shelf-name">${esc(item.name)}</span>
          <span class="shelf-meta"><small>棱彩装备</small><b>${U.num(info.price)}</b></span>
        </button>`;
      }).join('')}</div>
    </section>`;
  }

  function trackPlan(round) {
    const A = ARENA();
    return A.roundPlan(round);
  }

  function trackLabel(round) {
    const plan = trackPlan(round);
    const parts = [];
    if (plan.level) parts.push(`英雄 Lv.${plan.level}`);
    if (plan.gold) parts.push(`+${U.num(plan.gold)} 金币`);
    if (plan.augment) parts.push('海克斯三选一');
    if (plan.vote) parts.push('主宾投票');
    if (plan.craft) parts.push('锻体制作');
    if (plan.prismatic) parts.push('棱彩装备铁砧');
    if (plan.shop) parts.push('装备商店');
    parts.push(plan.battle ? '对战' : '休整');
    return parts.join(' · ');
  }

  function renderPrepTrack(t) {
    const box = dom.prepTrack;
    if (!box) return;
    const total = Math.max(16, t.round + 2);
    // 只展示最新三个回合（上一回合 / 本回合 / 下一回合）的信息。
    const from = Math.max(1, Math.min(t.round, total - 2));
    const to = Math.min(total, from + 2);
    let html = '';
    for (let r = from; r <= to; r += 1) {
      const plan = trackPlan(r);
      const bits = ['level', 'vote', 'craft', 'augment', 'prismatic', 'gold', 'shop', 'battle']
        .filter((key) => key === 'level' ? plan.levelUp : plan[key]);
      html += `<div class="track-cell ${r < t.round ? 'is-past' : ''} ${r === t.round ? 'is-now' : ''}" title="第 ${r} 回合：${trackLabel(r)}">
        <span class="track-round">${r}</span>
        <span class="track-bits">${bits.map((key) => `<i class="is-${key}">${TRACK_GLYPH[key]}</i>`).join('')}</span>
      </div>`;
    }
    box.innerHTML = html;
  }

  function prepStepDone(t, key) {
    if (key === 'city') return Boolean(t.cityVote && t.cityVote.done);
    if (key === 'craft') return Boolean(t.craft && t.craft.picked);
    if (key === 'augment') return Boolean((!t.augment || t.augment.picked) && (!t.bonusAugment || t.bonusAugment.picked));
    if (key === 'prismatic') return !t.prismatic || t.prismatic.done;
    return false;
  }

  function renderPrepTabs(t, plan, step) {
    if (!dom.prepSteps) return;
    const currentIndex = plan.steps.indexOf(step);
    dom.prepSteps.innerHTML = plan.steps.map((key, index) => {
      const meta = ARENA().STEP_META[key] || { label: key, en: '' };
      const done = prepStepDone(t, key);
      // 只能留在当前环节：之前的环节不能回退，之后的环节必须先完成当前选择才能解锁。
      const past = index < currentIndex;
      const future = index > currentIndex;
      const locked = past || future;
      const lockedTip = past ? '已经完成该环节，不能返回' : '先完成当前环节后解锁';
      return `<button class="prep-tab ${key === step ? 'is-active' : ''} ${done ? 'is-done' : ''} ${locked ? 'is-locked' : ''} ${future ? 'is-future' : ''}" data-step="${key}" type="button" ${locked ? 'disabled' : ''} aria-disabled="${locked ? 'true' : 'false'}" title="${locked ? lockedTip : meta.title || meta.label}">
        <b>${done ? '✓' : String(index + 1).padStart(2, '0')}</b>
        <span>${meta.label}<small>${meta.en}</small></span>
      </button>`;
    }).join('');
  }

  function renderPrepMatchup(t, plan, step) {
    const box = dom.prepMatchup;
    if (!box) return;
    const me = E.playerTeam(t);
    const loss = ARENA().lossFor(t.round);
    if (!plan.battle) {
      box.innerHTML = `<span class="matchup-chip is-rest"><i>·</i><span><b>本回合无战斗</b><small>休整 · 不扣队伍生命</small></span></span>`;
      return;
    }
    const opponent = t.playerMatch && t.playerMatch.opponentId ? E.teamById(t, t.playerMatch.opponentId) : null;
    const map = E.arenaOf(t);
    const arenaChip = `<span class="matchup-chip is-arena" title="${esc(map ? map.note : '')}"><i>◈</i><span><b>${esc(map ? map.name : '斗魂竞技场')}</b><small>${map && map.neutral === 'flower' ? '✿ 能量花卉' : '无中立单位'}</small></span></span>`;
    if (!opponent) {
      box.innerHTML = `${arenaChip}<span class="matchup-chip is-rest"><i>·</i><span><b>本轮轮空</b><small>没有对手 · 不扣队伍生命</small></span></span>`;
      return;
    }
    box.innerHTML = `${arenaChip}
      <button class="matchup-chip is-foe is-scout" type="button" data-foe-stats="${opponent.id}" style="--team-color:${opponent.color}" title="查看 ${esc(opponent.name)} 三人队的最终属性">
        <i>${opponent.glyph}</i>
        <span><b>VS ${esc(opponent.name)}</b><small>生命 ${opponent.hp} · ${opponent.wins} 胜 ${opponent.losses} 负</small></span>
        <em class="chip-scout">▤ 属性</em>
      </button>
      <span class="matchup-chip is-loss"><i>${loss}</i><span><b>战败扣血</b><small>你的生命 ${me.hp}</small></span></span>`;
  }

  /* ---------- 对手属性（侦察弹窗） ----------------------------------------- */
  function foeHeroHtml(t, team, slot, index, stat) {
    const champ = champOf(slot.champId) || { name: slot.champId, portrait: '', roleName: '' };
    const gear = slot.items.map((id) => {
      const item = itemOf(id);
      return item ? `<span class="foe-item tier-${item.tier || 'basic'}" ${itemTipAttrs(item)}><img src="${item.icon}" alt=""></span>` : '';
    }).join('');
    return `
      <article class="foe-hero" style="--role-color:${roleColor(champ)}">
        <header class="foe-hero-head">
          <img class="foe-face" src="${avatarSrc(champ.portrait)}" alt="">
          <div><b>${esc(champ.name)}${index === 0 ? ' <span class="mine-tag">我的英雄</span>' : ''}</b><small>${esc(slotOwnerText(team, index))} · ${esc(champ.roleName)}</small></div>
          <span class="foe-level">LV.${stat.level}</span>
        </header>
        <div class="foe-gear">${gear || '<span class="foe-none">没有装备</span>'}</div>
        <div class="squad-augments">${slot.augments.map(id => squadAugmentHtml(id, slot)).join('')}</div>
        <div class="stat-grid">${statCellsHtml(stat, true)}</div>
      </article>`;
  }

  function showFoeStats(teamId) {
    const t = Arena.state.tournament;
    if (!t) return;
    const team = E.teamById(t, teamId);
    if (!team) return;
    const stats = E.teamHeroStats(t, team);
    const forge = team.forge || null;
    openModal(`
      <p class="eyebrow">SCOUT REPORT · 对手属性</p>
      <h2>${esc(team.name)}</h2>
      <div class="foe-meta" style="--team-color:${team.color}">
        <span class="foe-glyph">${team.glyph}</span>
        <span>队伍生命 <b>${team.hp}</b></span>
        <span>${team.wins} 胜 ${team.losses} 负</span>
        <span>全队 <b>LV.${E.heroLevel(t)}</b></span>
        <span>锻体 <b>${forge ? forge.count : 0}</b> 次</span>
      </div>
      <div class="foe-augments"><span class="foe-label">海克斯</span>${team.augments.length ? team.augments.map((id) => squadAugmentHtml(id)).join('') : '<span class="foe-none">还没有海克斯</span>'}</div>
      <div class="foe-list">${team.heroes.map((slot, index) => foeHeroHtml(t, team, slot, index, stats[index])).join('')}</div>
      <p class="foe-note">最终面板 = 基础属性 + 装备 + 海克斯 + 属性铁砧，与进入战斗时一致；点击空白处关闭。</p>
    `);
  }

  function prepSelectionText(t, plan, step) {
    const me = E.playerTeam(t);
    if (step === 'city' && t.cityVote) {
      const vote = t.cityVote;
      if (vote.mine) return '';
      return vote.done ? '你选择了弃权' : '你尚未投票，可弃权继续';
    }
    if (step === 'craft' && t.craft) {
      const shard = t.craft.picked && t.craft.picked.shardId
        ? ARENA().FORGE_BY_ID[t.craft.picked.shardId]
        : null;
      return shard ? '' : '选择一块免费锻体碎片';
    }
    if (step === 'prismatic' && t.prismatic) {
      const item = t.prismatic.picked && itemOf(t.prismatic.picked);
      return item ? '' : '选择一件棱彩装备';
    }
    if (step === 'augment' && t.augment) {
      const aug = t.augment;
      const tierName = (ARENA().TIERS[aug.tier] || {}).name || '';
      if (!aug.picked && aug.mode === 'full') return '强化栏已满 · 选择移除或升级';
      if (!aug.picked && aug.mode === 'replacement') return `已移除【${esc(augOf(aug.replacedId).name)}】 · ${tierName}三选一`;
      if (!aug.picked && aug.mode === 'anvil') return '已达等级上限 · 免费锻体';
      if (aug.picked) return '';
      return `${tierName}位阶（系统随机） · 尚未选择`;
    }
    if (step === 'match') return plan.battle ? `战败扣除 <b>${ARENA().lossFor(t.round)}</b> 队伍生命 · 你的生命 <b>${me.hp}</b>` : '';
    if (step === 'next') return `第 ${t.round + 1} 回合：${E.roundPlan(t.round + 1).title.join(' · ')}`;
    if (t.shop) {
      const hero = me.heroes[0];
      return `${esc(champOf(hero.champId).name)} 的个人金币 <b>${U.num(hero.gold)}</b> · 补给商店可随时打开，装备、属性与饮品各自结算`;
    }
    return '';
  }

  function renderPrepStep() {
    const t = Arena.state.tournament;
    if (!t || ui.screen !== 'screen-prep' || !dom.prepStage) return;
    clearTimer('vote');
    const step = ui.prepStep;
    if (step === 'city') renderCityStep(t);
    else if (step === 'craft') renderCraftStep(t);
    else if (step === 'augment') renderAugmentStep(t);
    else if (step === 'prismatic') renderPrismaticStep(t);
    else if (step === 'match') renderMatchStep(t);
    else renderRestStep(t);
    // 主宾投票：其他参赛者的选择陆续公开。
    if (step === 'city' && t.cityVote && !t.cityVote.done) {
      every('vote', () => {
        const next = E.revealCityVote(t);
        if (next && ui.screen === 'screen-prep' && ui.prepStep === 'city') renderCityStep(t, true);
        if (!next) clearTimer('vote');
      }, 260);
    }
  }

  /* 主宾投票：系统从已投出的选票中随机抽取一票 ------------------------------ */
  function cityVoteCard(t, guestId, tally, total) {
    const vote = t.cityVote;
    const guest = cityOf(guestId);
    const count = tally[guestId] || 0;
    const share = total ? Math.round((count / total) * 100) : Math.round(100 / vote.choices.length);
    const mine = vote.mine === guestId;
    const winner = vote.done && vote.winner === guestId;
    const voterEntries = Object.entries(vote.votes || {}).filter(([, id]) => id === guestId);
    const playerTeam = E.playerTeam(t);
    const playerVoteId = `${playerTeam.id}:0`;
    const humanSeats = (typeof E.humanSeatsOf === 'function' ? E.humanSeatsOf(t) : [0]) || [0];
    const humanSeatSet = new Set(humanSeats);
    humanSeats.forEach((index) => {
      const voterId = `${playerTeam.id}:${index}`;
      if (vote.votes && vote.votes[voterId]) return;
      const value = vote.mineByHero && Object.prototype.hasOwnProperty.call(vote.mineByHero, index)
        ? vote.mineByHero[index] : (index === 0 ? vote.mine : null);
      if (value === guestId) voterEntries.push([voterId, guestId]);
    });
    const voters = voterEntries.map(([voterId]) => {
      const queued = vote.queue.find((entry) => entry.voterId === voterId);
      let team = null;
      let heroIndex = 0;
      let isHumanVoter = false;
      if (queued) {
        team = E.teamById(t, queued.teamId);
        heroIndex = queued.heroIndex;
      } else {
        const parts = String(voterId).split(':');
        team = E.teamById(t, parts[0]) || playerTeam;
        heroIndex = Number(parts[1]) || 0;
        isHumanVoter = Boolean(team && team.isPlayer && humanSeatSet.has(heroIndex));
      }
      const hero = team && team.heroes ? team.heroes[heroIndex] : null;
      if (!team) return null;
      const isYou = Boolean(isHumanVoter && heroIndex === 0);
      const ownerName = hero && hero.owner && hero.owner.name ? hero.owner.name : '';
      const label = isHumanVoter
        ? (isYou ? '你' : (ownerName || (hero ? champOf(hero.champId).name : '真人队友')))
        : (hero ? champOf(hero.champId).name : team.name);
      return { team, hero, isYou: Boolean(isYou || (!isHumanVoter && false)), label };
    }).filter(Boolean);
    const voterMarkup = voters.length
      ? voters.map(({ team, hero, isYou, label }) => `<span class="voter ${isYou ? 'is-you' : ''}" style="--team-color:${team.color}" title="${esc(team.name)} · ${esc(hero ? champOf(hero.champId).name : '')}"><i>${team.glyph}</i>${esc(label)}</span>`).join('')
      : '<span class="voter-empty">还没有参赛者选择它</span>';
    return `
      <article class="vote-card ${mine ? 'is-mine' : ''} ${winner ? 'is-winner' : ''} ${vote.done && !winner ? 'is-lost' : ''}" style="--city-color:${guest.color};--city-color2:${guest.color2}" data-city="${guestId}">
        <div class="vote-card-art" style="background-image:url('${guest.art}')"></div>
        <div class="vote-card-shade"></div>
        <div class="vote-card-top">
          <span class="vote-glyph">${guest.icon ? `<img src="${guest.icon}" alt="">` : guest.glyph}</span>
          <div><small>${esc(guest.subtitle)}</small><h3>${esc(guest.name)}</h3></div>
          <span class="vote-tag">${esc(guest.vote)}</span>
        </div>
        <div class="vote-card-body">
          <p class="vote-desc"><b>主宾规则</b>${esc(guest.effectDescription || guest.desc)}</p>
          <div class="vote-bar"><i style="width:${share}%"></i></div>
          <div class="vote-count"><span><b>${count}</b> 票 · ${share}% 抽中概率</span><em>${winner ? '当选' : mine ? '你的选择' : ''}</em></div>
          <div class="vote-voters">${voterMarkup}</div>
        </div>
      </article>`;
  }

  // 城邦投票揭晓：亮白框依次滚动一圈，最后停在随机抽中的主宾上。
  function playCityVoteRoll(t, vote) {
    const board = $('.vote-board', dom.prepStage);
    if (!board || !vote.done || !vote.winner) return;
    const key = `${t.id || ''}:${t.round}:${vote.winner}`;
    const winnerCard = $(`.vote-card[data-city="${vote.winner}"]`, board);
    if (ui.cityRollKey === key) {
      if (winnerCard) winnerCard.classList.add('is-draw-winner');
      return;
    }
    const cards = $$('.vote-card', board);
    if (!cards.length) return;
    ui.cityRollKey = key;
    clearTimeout(ui.cityRollTimer);
    const winnerIndex = Math.max(0, cards.indexOf(winnerCard));
    let totalSteps = cards.length * 2;
    const lastBase = (totalSteps - 1 + cards.length) % cards.length;
    totalSteps += ((winnerIndex - lastBase + cards.length) % cards.length) + 1;
    board.classList.add('is-city-rolling');
    let step = 0;
    let active = null;
    const tick = () => {
      if (ui.screen !== 'screen-prep' || !board.isConnected) return;
      if (active) active.classList.remove('is-roll-active');
      if (step < totalSteps) {
        active = cards[step % cards.length];
        active.classList.add('is-roll-active');
        step += 1;
        const progress = step / totalSteps;
        const delay = 55 + Math.round(progress * progress * 130);
        ui.cityRollTimer = setTimeout(tick, delay);
        return;
      }
      board.classList.remove('is-city-rolling');
      if (active) active.classList.remove('is-roll-active');
      if (winnerCard) winnerCard.classList.add('is-draw-winner');
    };
    tick();
  }

  function renderCityStep(t, revealOnly = false) {
    const vote = t.cityVote;
    if (!vote) { dom.prepStage.innerHTML = emptyStage('本回合没有主宾投票。'); return; }
    const A = ARENA();
    const tally = E.cityTally(t);
    const playerTeam = E.playerTeam(t);
    const teamId = playerTeam.id;
    const humanSeats = (typeof E.humanSeatsOf === 'function' ? E.humanSeatsOf(t) : [0]) || [0];
    const total = Object.values(tally).reduce((sum, count) => sum + count, 0);
    const voted = vote.mine !== null && vote.mine !== undefined;
    let pendingHumanVoted = 0;
    let waitingHumans = 0;
    humanSeats.forEach((index) => {
      const voterId = `${teamId}:${index}`;
      const value = vote.mineByHero && Object.prototype.hasOwnProperty.call(vote.mineByHero, index)
        ? vote.mineByHero[index] : (index === 0 ? vote.mine : null);
      const cast = value !== null && value !== undefined;
      if (!cast) waitingHumans += 1;
      else if (!(vote.votes && vote.votes[voterId])) pendingHumanVoted += 1;
    });
    const shown = Object.keys(vote.votes || {}).length + pendingHumanVoted;
    const totalVotes = Number(vote.totalVoters) || (vote.queue.length + humanSeats.length);
    const waiting = Math.max(0, vote.queue.length - vote.revealed);
    const humanNote = humanSeats.length > 1 ? ` · 真人已投 ${humanSeats.length - waitingHumans}/${humanSeats.length}` : '';
    const progress = vote.done ? '投票已结算' : `已公开 ${shown} / ${totalVotes} 票${waiting ? ' · 其他队伍仍在选择' : ''}${humanNote}`;
    const waitingOthers = !vote.done && voted && waitingHumans > 0;
    const waitingText = waitingOthers
      ? `你已投票${vote.mine ? `（${esc((cityOf(vote.mine) || {}).name || '')}）` : '（弃权）'}，等待其他真人完成主宾投票…`
      : '全场主宾按票抽取，每名真人可投一票或弃权。永恩当选后，全队真人另行投票决定路线。';
    // 逐票更新只变更票数、进度条与投票人，不重建悬停中的立绘。
    const board = $('.vote-board', dom.prepStage);
    if (revealOnly && board && !vote.done) {
      $('.vote-progress', board).textContent = progress;
      for (const id of vote.choices) {
        const card = $(`[data-city="${id}"]`, board);
        if (!card) continue;
        const fragment = document.createElement('template');
        fragment.innerHTML = cityVoteCard(t, id, tally, total);
        for (const selector of ['.vote-count', '.vote-voters']) {
          const old = $(selector, card), current = $(selector, fragment.content);
          if (old.innerHTML !== current.innerHTML) old.replaceChildren(...current.childNodes);
        }
        $('.vote-bar i', card).style.width = $('.vote-bar i', fragment.content).style.width;
      }
      return;
    }
    dom.prepStage.innerHTML = `
      <div class="vote-board ${voted ? 'is-voted' : ''}">
        <header class="vote-head">
          <p>${vote.done
            ? `投票揭晓：<b style="color:${(cityOf(vote.winner) || {}).color || 'var(--gold-bright)'}">${esc((cityOf(vote.winner) || {}).name || '')}</b> 成为本局主宾${vote.mine === vote.winner ? '；你投中了它' : ''}。`
            : waitingText}</p>
          ${vote.done || voted ? '' : '<button type="button" class="btn btn-ghost" data-city-abstain>弃权</button>'}
          <span class="vote-progress">${progress}</span>
        </header>
        <div class="vote-grid">
          ${vote.choices.map((id) => cityVoteCard(t, id, tally, total)).join('')}
        </div>
      </div>`;
    if (vote.done) playCityVoteRoll(t, vote);
  }

  function renderPrismaticStep(t) {
    const offer = t.prismatic;
    const hero = E.playerTeam(t).heroes[0];
    if (!offer) { dom.prepStage.innerHTML = emptyStage('本回合没有棱彩装备铁砧。'); return; }
    if (offer.done) {
      const item = itemOf(offer.picked);
      dom.prepStage.innerHTML = `<div class="aug-board prismatic-board"><header class="step-head tier-head tier-prismatic" style="--tier-color:#d59bff;--tier-color2:#6f3fb0"><span class="tier-badge"><i>✦</i>PRISMATIC</span><p><b>棱彩装备</b> · 已选定</p></header><p class="craft-picked">${item ? `<img src="${item.icon}" alt="" ${itemTipAttrs(item)}><b>${esc(item.name)}</b>` : '已完成选择'}</p></div>`;
      return;
    }
    const rerolled = Array.isArray(offer.rerolled) ? offer.rerolled : [false, false, false];
    const full = hero.items.length >= (hero.itemSlots || D.RULES.itemSlots);
    const offers = (offer.offers || []).map((id, index) => {
      const item = itemOf(id);
      if (!item) return '';
      const picked = offer.picked === id;
      const canReroll = !rerolled[index] && !offer.done;
      return `
        <article class="aug-card prismatic-card tier-prismatic ${picked ? 'is-picked' : ''} ${offer.picked && !picked ? 'is-faded' : ''}" style="--tier-color:#d59bff;--tier-color2:#6f3fb0" data-prismatic-card="${esc(id)}">
          <div class="aug-card-bg" style="background-image:url('${item.icon}')"></div>
          <div class="aug-card-inner">
            <header><span class="aug-gem">✦</span><small class="aug-rank">棱彩装备 · PRISMATIC ITEM</small></header>
            <div class="aug-scroll-body">
              <div class="aug-title"><img class="aug-icon is-item-icon" src="${item.icon}" alt="" ${itemTipAttrs(item)}><h3>${esc(item.name)}</h3></div>
              <p class="aug-text">${item.desc || ''}</p>
            </div>
            <footer>
              <button class="btn ${picked ? 'btn-ghost' : 'btn-gold'}" type="button" data-prismatic="${esc(id)}" ${itemTipAttrs(item)} ${full || offer.done ? 'disabled' : ''}>${picked ? '✓ 已选择' : '选择这件装备'}</button>
              <button class="btn btn-ghost aug-reroll prismatic-reroll" type="button" data-prismatic-reroll="${index}" ${canReroll ? '' : 'disabled'} title="随机换成另一件棱彩装备">${canReroll ? '↻ 重抽 ×1' : '已重抽'}</button>
            </footer>
          </div>
        </article>`;
    }).join('');
    dom.prepStage.innerHTML = `<div class="aug-board prismatic-board">
      <header class="step-head tier-head tier-prismatic" style="--tier-color:#d59bff;--tier-color2:#6f3fb0">
        <span class="tier-badge"><i>✦</i>PRISMATIC</span>
        <p><b>棱彩装备铁砧</b> · 从三件棱彩装备中选择一件，每个位置可以重抽一次。</p>
        <small class="augment-source-note">装备栏 ${hero.items.length} / ${hero.itemSlots || D.RULES.itemSlots} · 选中的装备占用一个栏位</small>
        ${full ? '<p class="augment-summoner-note">装备栏已满，请打开补给商店出售一件装备后再选择。</p>' : ''}
      </header>
      <div class="aug-grid prismatic-grid">${offers}</div>
      ${offer.picked ? `<p class="craft-picked">已选 ${esc(itemOf(offer.picked).name)}</p>` : ''}
    </div>`;
  }

  function forgeShardCardHtml(shard, { attrName, attrValue, subLabel, ctaLabel = '选择这块碎片', disabled = false, picked = false, faded = false } = {}) {
    const tierKey = ['silver', 'gold', 'prismatic'].includes(shard.tier) ? shard.tier : 'silver';
    const tier = ARENA().FORGE_TIERS[tierKey] || ARENA().TIERS[tierKey] || ARENA().TIERS.silver;
    const isBlade = shard.id === 'fp_amp';
    const iconHtml = isBlade
      ? `<img class="aug-icon is-shard-icon" src="${ARENA().FORGE_BLADE.icon}" alt="">`
      : `<span class="aug-icon aug-icon-emblem" aria-hidden="true"><i>${tier.gem || '◆'}</i></span>`;
    const bgStyle = isBlade ? ` style="background-image:url('${ARENA().FORGE_BLADE.icon}')"` : '';
    const subtitle = subLabel || `${tier.name || '属性碎片'} · ${tier.en || 'STAT SHARD'}`;
    return `
      <article class="aug-card shard-choice-card tier-${tierKey} ${picked ? 'is-picked' : ''} ${faded ? 'is-faded' : ''}" style="--tier-color:${tier.color};--tier-color2:${tier.color2}">
        <div class="aug-card-bg"${bgStyle}></div>
        <div class="aug-card-inner">
          <header><span class="aug-gem">${tier.gem || '◆'}</span><small class="aug-rank">${esc(subtitle)}</small></header>
          <div class="aug-scroll-body">
            <div class="aug-title">${iconHtml}<h3>${esc(shard.name)}</h3></div>
            <p class="aug-text">${shard.desc || ''}</p>
          </div>
          <footer>
            <button class="btn ${picked ? 'btn-ghost' : 'btn-gold'}" type="button" ${attrName}="${esc(attrValue)}" ${disabled ? 'disabled' : ''}>${picked ? '✓ 已选择' : esc(ctaLabel)}</button>
          </footer>
        </div>
      </article>`;
  }

  function craftShardCardHtml(shardId) {
    const shard = E.forgeOption(null, shardId, E.playerTeam(Arena.state.tournament));
    if (!shard) return '';
    const craft = Arena.state.tournament.craft;
    const selected = Boolean(craft.picked && craft.picked.shardId === shardId);
    return forgeShardCardHtml(shard, {
      attrName: 'data-craft-shard',
      attrValue: shardId,
      subLabel: '棱彩属性 · 免费铁砧',
      ctaLabel: '选择这个属性',
      disabled: Boolean(craft.picked),
      picked: selected,
      faded: Boolean(craft.picked && !selected),
    });
  }

  const CRAFT_PLAN_ART = {
    'fifth-augment': { art: 'assets/craft/fifth-augment.png', tone: '#7ac8e8', label: 'EXTRA AUGMENT SLOT' },
    'augment-levels': { art: 'assets/craft/augment-upgrade.png', tone: '#e6c15a', label: 'AUGMENT UPGRADE' },
    'prismatic-stat': { art: 'assets/craft/prismatic-anvil.png', tone: '#d59bff', label: 'PRISMATIC STAT ANVIL' },
  };

  function renderCraftStep(t) {
    if (!t.craft) { dom.prepStage.innerHTML = emptyStage('本回合没有制作阶段。'); return; }
    const me = E.playerTeam(t);
    const hero = me.heroes[0];
    const craft = t.craft;
    const removableAugments = hero.augments.filter((id) => E.canDiscardAugmentForLevels(hero, id));
    const fullSlots = (hero.augmentSlots || 4) >= D.RULES.maxAugments;
    const fifthDesc = fullSlots
      ? '海克斯栏位已满，等待五回合后仍可获得一枚额外白银海克斯。'
      : '解锁第五格海克斯；等待五回合后获得一枚额外白银海克斯。';
    const options = [
      ['fifth-augment', '第五格海克斯', fifthDesc],
      ['augment-levels', '强化升级', '放弃一枚海克斯，其他强化随机获得两级。'],
      ['prismatic-stat', '棱彩属性铁砧', '从三项棱彩属性中选择一项，强化自己的英雄。'],
    ];
    const removal = !craft.picked && craft.selected === 'augment-levels'
      ? `<section class="craft-review"><h3>选出要放弃的海克斯</h3><div class="craft-level-choices">${removableAugments.map((id) => {
        const aug = augOf(id, hero.augmentLevels?.[id]);
        const tier = augmentTierMeta(aug.tier);
        const selected = craft.removeId === id;
        return `<button class="craft-level-card hex-frame ${selected ? 'is-selected' : ''}" type="button" data-craft-remove="${id}" aria-pressed="${selected}" style="--aug-tone:${tier.color}" ${augTipAttrs(aug, 'prep')}>
          ${hexFace(aug)}<span class="hex-choice">${selected ? '✓ 将放弃' : '选择放弃'}</span>
        </button>`;
      }).join('')}</div>
      <footer class="craft-confirm"><span>${craft.removeId ? `放弃【${esc(augOf(craft.removeId).name)}】，其余强化随机提升两级` : '选择一枚强化后再确认'}</span>
      <button class="btn btn-gold" type="button" data-craft-confirm-augment ${craft.removeId ? '' : 'disabled'}>确认放弃并升级</button></footer></section>`
      : '';
    const shardChoice = craft.selected === 'prismatic-stat' && !craft.picked
      ? `<div class="aug-board craft-shard-board">
          <header class="step-head tier-head tier-prismatic" style="--tier-color:#d59bff;--tier-color2:#6f3fb0">
            <span class="tier-badge"><i>✦</i>PRISMATIC STAT</span>
            <p><b>选择棱彩属性</b> · 免费棱彩属性铁砧，三项均为棱彩阶，属性永久加给你的英雄。</p>
          </header>
          <div class="aug-grid">${craft.offers.map(craftShardCardHtml).join('')}</div>
        </div>`
      : '';
    const status = craft.picked
      ? craft.picked === 'fifth-augment' ? `制作方案已完成。第 ${t.round + 5} 回合领取额外白银海克斯。`
        : craft.picked.option === 'prismatic-stat'
          ? `已为 ${esc(champOf(me.heroes[craft.picked.heroIndex].champId).name)} 获得 ${esc((ARENA().FORGE_BY_ID[craft.picked.shardId] || {}).name)}。`
          : `制作方案已完成。${(craft.picked.levels || []).map(({ id, level }) => `${esc(augOf(id).name)} ${augStarsText(level)}`).join('、')}`
      : '';
    if (shardChoice) {
      dom.prepStage.innerHTML = shardChoice;
      return;
    }
    dom.prepStage.innerHTML = `<div class="craft-board">
      <header class="step-head"><p>第 8 回合选择一项官方制作方案。你可以获得第五格海克斯、放弃一枚海克斯并升级其余强化，或领取棱彩属性铁砧。</p></header>
      ${craft.selected ? '' : `<div class="craft-grid">${options.map(([id, name, desc]) => {
        const meta = CRAFT_PLAN_ART[id] || { art: '', tone: '#e6c15a', label: 'ARENA CRAFT' };
        return `<button class="forge-card craft-card craft-plan-card" type="button" data-craft-plan="${id}" style="--shard-color:${meta.tone}" ${id === 'augment-levels' && !removableAugments.length ? 'disabled title="当前强化组合无法升级两级"' : ''}>
          <span class="craft-plan-art"><img src="${meta.art}" alt="" loading="lazy"><i class="craft-plan-shade"></i></span>
          <span class="forge-body craft-plan-copy"><small>${meta.label}</small><b>${name}</b><em>${desc}</em></span>
          <span class="forge-cost">选择</span>
        </button>`;
      }).join('')}</div>`}
      ${removal}${status ? `<p class="craft-picked">${status}</p>` : ''}
    </div>`;
  }

  // 多等级海克斯：当前等级完整效果已展示在卡片正文；其余等级只给出一行数值/效果增量。
  // 海克斯属性名识别：把描述里 <b> 高亮的数值与上下文里的属性名对应起来。
  function augmentAttrLabel(before, after) {
    const b = String(before || '').replace(/\s+$/, '');
    const a = String(after || '').replace(/^\s+/, '');
    if (/治疗与护盾效果(?:提高|提升)?$/.test(b)) return '治疗与护盾效果';
    if (/其效果提高$/.test(b) && /治疗与护盾/.test(before)) return '治疗与护盾效果';
    if (/护盾效果(?:提高|提升)?$/.test(b)) return '护盾效果';
    if (/治疗效果(?:提高|提升)?$/.test(b)) return '治疗效果';
    if (/治疗强度(?:提高|提升)?$/.test(b) || /^治疗强度/.test(a)) return '治疗强度';
    if (/减速效果(?:提高|提升)?$/.test(b)) return '减速效果';
    if (/(?:购买装备的)?花费降低$/.test(b)) return '装备花费降低';
    if (/法力消耗降低$/.test(b)) return '法力消耗降低';
    if (/技能牌费用降低$/.test(b)) return '技能牌费用降低';
    if (/费用提高$/.test(b)) return '费用提高';
    if (/护盾值(?:提高|提升)?$/.test(b)) return '护盾';
    if (/^的护盾|^护盾/.test(a)) return '护盾';
    if (/^护甲(?:和|与)魔抗/.test(a) || /护甲(?:和|与)魔抗(?:再)?(?:提高|提升)$/.test(b)) return '护甲与魔抗';
    if (/^点?最大法力/.test(a)) return '最大法力';
    if (/最大生命重新站起/.test(a) || /^的最大生命值/.test(a)) return '复活生命';
    if (/^点?最大生命/.test(a)) return '最大生命值';
    if (/^点生命值|^点生命/.test(a)) return /(?:回复|恢复)\s*$/.test(b) ? '生命回复' : '生命值';
    if (/^点每回合生命回复/.test(a)) return '生命回复';
    if (/^点法力/.test(a)) return /返还\s*$/.test(b) ? '法力返还' : /(?:回复|获得)\s*$/.test(b) ? '法力回复' : '法力';
    if (/^点适应之力|^适应之力/.test(a) || /^点/.test(a) && /各\s*$/.test(b) && /适应之力/.test(before)) return '适应之力';
    if (/^全能吸血/.test(a)) return '全能吸血';
    if (/^点生命偷取|^生命偷取/.test(a)) return '生命偷取';
    if (/^点法术强度/.test(a) || /^法术强度/.test(a) || /法术强度(?:再)?(?:提高|提升)$/.test(b)) return '法术强度';
    if (/^点攻击力/.test(a) || /^攻击力/.test(a) || /攻击力(?:再)?(?:提高|提升)$/.test(b)) return '攻击力';
    if (/^点护甲/.test(a) || /^护甲/.test(a)) return '护甲';
    if (/^点魔抗/.test(a) || /^魔抗/.test(a)) return '魔抗';
    if (/^点穿甲/.test(a) || /^穿甲/.test(a)) return '穿甲';
    if (/^点金币|^枚金币|^金币/.test(a)) return '金币';
    if (/^点属性锻造器|^个属性锻造器/.test(a)) return '属性锻造器';
    if (/^点?减速抗性/.test(a)) return '减速抗性';
    const directDmg = a.match(/^点?(魔法伤害|物理伤害|真实伤害)/) || a.match(/^的?(真实伤害|魔法伤害|物理伤害)/);
    if (directDmg) return directDmg[1];
    if (/^点护盾/.test(a)) return '护盾';
    if (/^护甲穿透/.test(a)) return '护甲穿透';
    if (/^法术穿透/.test(a)) return '法术穿透';
    if (/^暴击几率|^暴击率/.test(a) || /暴击几率(?:与)?$/.test(b)) return '暴击几率';
    if (/^暴击伤害/.test(a) || /暴击伤害(?:额外)?(?:提高|提升)?$/.test(b)) return '暴击伤害';
    if (/^命中率/.test(a) || /命中率(?:提高|提升)?$/.test(b)) return '命中率';
    if (/^闪避率/.test(a) || /闪避率(?:提高|提升)?$/.test(b)) return '闪避率';
    if (/^伤害加成|^伤害增幅|^伤害提升/.test(a) || /(?:造成的|你的)?伤害(?:再)?(?:提高|提升|加成)$/.test(b)) return '伤害增幅';
    if (/^受到的伤害降低|^伤害减免/.test(a) || /受到的伤害降低$/.test(b)) return '伤害减免';
    if (/其造成的伤害降低$|共降低$/.test(b)) return '虚弱减伤';
    if (/^最大生命值/.test(a) || /最大生命值(?:再)?(?:提高|提升)$/.test(b)) return '最大生命值';
    if (/^层易伤/.test(a)) return '易伤层数';
    if (/^层灼烧/.test(a)) return '灼烧层数';
    if (/^层迟滞/.test(a)) return '迟滞层数';
    if (/^层/.test(a)) {
      if (/最多\s*$/.test(b)) return '最大层数';
      const m = a.match(/^层([\u4e00-\u9fa5]{1,4})/);
      if (m) return `${m[1]}层数`;
    }
    if (/^支箭矢/.test(a)) return '箭矢数';
    if (/^枚飞弹/.test(a)) return '飞弹数';
    if (/^张技能牌/.test(a)) return '触发牌数';
    if (/^张牌/.test(a)) return /抽\s*$/.test(b) ? '抽牌数' : '牌数';
    if (/^几率|^概率/.test(a)) return '触发几率';
    if (/^个自己的回合/.test(a)) return '触发间隔';
    if (/^回合/.test(a)) return /持续\s*$/.test(b) ? '持续回合' : '回合数';
    if (/^次/.test(a)) return '触发次数';
    if (/^点/.test(a)) {
      const noun = a.slice(1).split(/[并，。；、（）\s]/)[0];
      if (noun && noun.length <= 8) return noun;
    }
    if (/^的(护盾|生命值|伤害)/.test(a)) return a.match(/^的(护盾|生命值|伤害)/)[1];
    if (/攻击力(?:降低|减少)$|法术强度(?:降低|减少)$/.test(b)) {
      const m = b.match(/(攻击力|法术强度)/);
      return `${m[1]}降低`;
    }
    if (/伤害成长/.test(before.slice(-18)) && /(?:攻击力的|法术强度的|法强的)$/.test(b)) return '伤害成长';
    const m = b.match(/(?:获得|提高|提升|降低|回复|为|提供|造成|施加|消耗|偷取|召唤|发射|抽出|叠加|增加)([\u4e00-\u9fa5]{2,7})$/);
    return m ? m[1] : '';
  }

  function augmentAttrList(desc) {
    const raw = String(desc || '')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/[（(]\s*Lv\.\s*\d+\s*强化[^）)]*[）)]/g, '');
    const list = [];
    const seen = new Set();
    const re = /<b>([^<]+)<\/b>/g;
    let match;
    while ((match = re.exec(raw))) {
      const value = match[1].replace(/<[^>]+>/g, '').trim();
      if (!/\d/.test(value)) continue;
      const before = raw.slice(Math.max(0, match.index - 36), match.index).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
      const after = raw.slice(match.index + match[0].length, match.index + match[0].length + 36).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      // 触发阈值（“低于 40% 以下 / 不高于 50%”）不是海克斯提供的属性，不列入属性栏。
      if (/^(?:以下|以上|的敌人|的友军)/.test(after) || /(?:不高于|低于|高于)$/.test(before.trimEnd())) continue;
      const label = augmentAttrLabel(before, after) || '效果';
      const key = `${label}\u0000${value}`;
      if (seen.has(key)) continue;
      seen.add(key);
      list.push({ label, value });
    }
    return list;
  }

  function augmentCurrentAttrsText(aug) {
    if (!aug) return '基础效果';
    const list = augmentAttrList(aug.desc);
    if (!list.length) {
      const mods = Object.entries(aug.mods || {})
        .filter(([key, value]) => STAT_LABEL[key] && value)
        .map(([key, value]) => statText(key, value));
      return mods.join(' · ') || '基础效果';
    }
    return list.map((item) => `${item.label}${item.value}`).join(' · ');
  }

  function augmentLevelDeltaText(id, lv) {
    const cur = augOf(id, lv);
    const prev = augOf(id, lv - 1);
    if (!cur || !prev) return '效果进一步提升';
    const curAttrs = augmentAttrList(cur.desc);
    const prevAttrs = augmentAttrList(prev.desc);
    const diffs = [];
    const count = Math.min(curAttrs.length, prevAttrs.length);
    for (let i = 0; i < count; i += 1) {
      const oldItem = prevAttrs[i];
      const newItem = curAttrs[i];
      if (oldItem.value !== newItem.value || oldItem.label !== newItem.label) {
        const label = newItem.label !== '效果' ? newItem.label : oldItem.label;
        if (oldItem.value !== newItem.value) diffs.push(`${label}${oldItem.value} → ${newItem.value}`);
        else diffs.push(`${label}${newItem.value}`);
      }
    }
    for (let i = count; i < curAttrs.length; i += 1) {
      diffs.push(`新增：${curAttrs[i].label}${curAttrs[i].value}`);
    }
    if (diffs.length) return diffs.join('、');
    const plain = (text) => stripHtml(String(text || '')
      .replace(/[（(]\s*Lv\.\s*\d+\s*强化[^）)]*[）)]/g, ''))
      .replace(/\s+/g, ' ').trim();
    const before = plain(prev.desc);
    const after = plain(cur.desc);
    if (after && before !== after) {
      let start = 0;
      while (start < before.length && start < after.length && before[start] === after[start]) start++;
      let end = 0;
      while (end < before.length - start && end < after.length - start && before[before.length - 1 - end] === after[after.length - 1 - end]) end++;
      const removed = before.slice(start, before.length - end).trim();
      const added = after.slice(start, after.length - end).trim();
      if (added && !removed) return `新增：${added.length > 42 ? added.slice(0, 42) + '…' : added}`;
      if (added && removed) return `${removed.slice(0, 24)} → ${added.slice(0, 30)}`;
    }
    const modDiffs = [];
    const modValue = (key, value) => {
      const shown = STAT_RATIO.has(key) && Math.abs(value) <= 1.5 ? value * 100 : value;
      return `${Math.round(shown * 10) / 10}${STAT_PCT.has(key) ? '%' : ''}`;
    };
    Object.keys(cur.mods || {}).forEach((key) => {
      const oldValue = Number(prev.mods?.[key]);
      const newValue = Number(cur.mods?.[key]);
      if (Number.isFinite(newValue) && newValue > oldValue) {
        modDiffs.push(`${statLabel(key)}${Number.isFinite(oldValue) ? `${modValue(key, oldValue)} → ` : ''}${modValue(key, newValue)}`);
      }
    });
    return modDiffs.length ? modDiffs.join('、') : '效果进一步提升';
  }

  function augmentLevelPreviewHtml(aug) {
    if (!aug) return '';
    if (aug.maxLevel <= 1) {
      return `<div class="aug-level-bar is-single"><span class="aug-level-stars">${augStarsHtml(1, 1)}</span><small>单阶强化</small></div>`;
    }
    const current = Math.max(1, Math.min(aug.maxLevel, Number(aug.level) || 1));
    return `<div class="aug-level-ladder" aria-label="各等级提升">${Array.from({ length: aug.maxLevel }, (_, idx) => {
      const lv = idx + 1;
      if (lv === current) {
        return `<div class="aug-level-item is-current">
          <span class="aug-level-stars">★${lv}</span>
          <span class="aug-level-desc"><b>当前属性</b>：${esc(augmentCurrentAttrsText(aug))}</span>
        </div>`;
      }
      const delta = lv === 1 ? '基础效果' : augmentLevelDeltaText(aug.id, lv);
      return `<div class="aug-level-item">
        <span class="aug-level-stars">★${lv}</span>
        <span class="aug-level-desc">${lv > current ? '升至' : '达到'} ${lv} 级：${esc(delta)}</span>
      </div>`;
    }).join('')}</div>`;
  }

  /* 海克斯：普通三选一，满栏时先选自己的强化 -------------------------- */
  function augmentCardHtml(t, augId, index, offer, source) {
    const aug = offer;
    const data = augOf(augId);
    const tier = ARENA().TIERS[data.tier] || ARENA().TIERS.gold;
    const picked = aug.picked === augId;
    const canReroll = source === 'primary' && (!aug.mode || aug.mode === 'open') && !aug.rerolled[index] && !aug.picked;
    return `
      <article class="aug-card tier-${data.tier} ${picked ? 'is-picked' : ''} ${aug.picked && !picked ? 'is-faded' : ''}" style="--tier-color:${tier.color};--tier-color2:${tier.color2}" data-aug-card="${augId}">
        <div class="aug-card-bg" style="background-image:url('${data.icon}')"></div>
        <div class="aug-card-inner">
          <header><span class="aug-gem">${tier.gem}</span><small class="aug-rank">${tier.name} · ${augStarsHtml(data.level, data.maxLevel)}</small></header>
          <div class="aug-scroll-body">
            <div class="aug-title"><img class="aug-icon" src="${data.icon}" alt=""><h3>${esc(data.name)}</h3></div>
            <p class="aug-text">${data.desc}</p>
            ${augmentLevelPreviewHtml(data)}
          </div>
          <footer>
            <button class="btn ${picked ? 'btn-ghost' : 'btn-gold'}" type="button" data-aug="${augId}" data-aug-source="${source}" ${aug.picked ? 'disabled' : ''}>${picked ? '✓ 已选择' : '选择这个海克斯'}</button>
            ${source === 'primary' && (!aug.mode || aug.mode === 'open') ? `<button class="btn btn-ghost aug-reroll" type="button" data-reroll="${index}" data-reroll-source="${source}" ${canReroll ? '' : 'disabled'} title="${aug.mixedTiers ? '随机换成一个任意位阶的另一个海克斯' : '随机换成同位阶的另一个海克斯'}">${canReroll ? '↻ 重抽 ×1' : '已重抽'}</button>` : ''}
          </footer>
        </div>
      </article>`;
  }

  function hexFace(aug) {
    const tier = augmentTierMeta(aug.tier);
    return `<span class="hex-gem"><img src="${aug.icon}" alt=""></span>
      <b class="hex-name">${esc(aug.name)}</b>
      <span class="hex-tier">${tier.name}</span>
      <span class="hex-stars">${augStarsHtml(aug.level, aug.maxLevel)}</span>`;
  }

  function ownedAugmentChoices(hero, offer) {
    return `<div class="owned-augments">${hero.augments.map(id => {
      const aug = augOf(id, hero.augmentLevels?.[id]);
      const tier = augmentTierMeta(aug.tier);
      const nextLabel = aug.tier === 'silver' ? '换黄金 · 三选一' : aug.tier === 'gold' ? '换棱彩 · 三选一' : '重选棱彩 · 三选一';
      const upgrade = offer.levelOffers.includes(id);
      const higher = upgrade && augOf(id, aug.level + 1);
      return `<article class="owned-augment hex-frame" style="--aug-tone:${tier.color}">
        <div class="hex-info" ${augTipAttrs(aug, 'prep')}>${hexFace(aug)}</div>
        ${upgrade ? `<button class="btn btn-gold" type="button" data-aug-level="${id}" data-aug-source="primary" ${augTipAttrs(higher, 'prep')}>升级至 ${augStarsText(higher.level)}</button>` : '<span class="hex-limit">已满级</span>'}
        ${offer.replaceable.includes(id) ? `<button class="btn btn-ghost" type="button" data-aug-replace="${id}">${nextLabel}</button>` : '<span class="hex-limit">不可替换</span>'}
      </article>`;
    }).join('')}</div>`;
  }

  function guestAugmentExtrasHtml(t, data) {
    if (!data || data.picked) return '';
    if ((data.evelynnPicks || 0) >= 1) return '';
    const tierName = (tier) => (ARENA().TIERS[tier] || {}).name || '';
    const parts = [];
    if (data.fiddleBonus) parts.push(`<p class="aug-guest-note">费德提克附带的随机效果：<b>${esc(data.fiddleBonus.name)}</b> · ${esc(data.fiddleBonus.desc)}</p>`);
    if (data.hweiBonus) parts.push(`<p class="aug-guest-note">彗附带的随机属性：<b>${esc(data.hweiBonus.name)}</b> · ${esc(data.hweiBonus.desc)}</p>`);
    if (data.mixedTiers) parts.push('<p class="aug-guest-note">绝对混乱：每一枚海克斯都会独立随机来自白银、黄金或棱彩位阶。</p>');
    if (data.brokenOffer) parts.push(`<div class="aug-guest-action"><button class="btn btn-ghost guest-aug-btn" type="button" data-broken-augment="1"><b>领取破碎强化【${esc(data.brokenOffer.name)}】</b><small>${esc(tierName(data.brokenOffer.tier))}位阶 · 两败后碎裂为属性锻造器，三胜后恢复完整并升级</small></button></div>`);
    if (data.greedOffer) parts.push(`<div class="aug-guest-action"><button class="btn btn-ghost guest-aug-btn" type="button" data-greed-augment="1"><b>贪欲之舞【${esc(data.greedOffer.name)}】</b><small>${esc(tierName(data.greedOffer.tier))}位阶 · 牺牲当前位阶最低的一枚已有强化来换取</small></button></div>`);
    return parts.length ? `<div class="aug-guest-extras">${parts.join('')}</div>` : '';
  }

  function renderAugmentStep(t) {
    const bonusTier = t.bonusAugment && (ARENA().TIERS[t.bonusAugment.tier] || ARENA().TIERS.silver);
    const offers = [
      t.augment && (!t.augment.picked || !t.bonusAugment) && { data: t.augment, source: 'primary', title: '本回合海克斯' },
      t.bonusAugment && (!t.augment || t.augment.picked) && { data: t.bonusAugment, source: 'bonus', title: `额外${bonusTier ? bonusTier.name : '白银'}海克斯` },
    ].filter(Boolean);
    if (!offers.length) { dom.prepStage.innerHTML = emptyStage('本回合没有海克斯。'); return; }
    const me = E.playerTeam(t);
    const summonerLocked = me.heroes[0].augments.some((id) => {
      const augment = augOf(id);
      return Boolean(augment && augment.mods && augment.mods.summonerCard);
    });
    dom.prepStage.innerHTML = offers.map(({ data, source, title }) => {
      const mixed = Boolean(data.mixedTiers) && data.mode === 'open';
      const tier = ARENA().TIERS[mixed ? 'silver' : data.tier] || ARENA().TIERS.gold;
      const tierLabel = mixed ? '任意位阶' : tier.name;
      const tierColor = mixed ? '#b7c8dc' : tier.color;
      const tierColor2 = mixed ? '#f0dca6' : tier.color2;
      const full = source === 'primary' && data.mode === 'full';
      const anvil = source === 'primary' && data.mode === 'anvil' && !data.picked
        ? `<div class="aug-grid">${(data.anvil.offers || []).map((id) => {
          const shard = E.forgeOption(null, id, me);
          return shard ? forgeShardCardHtml(shard, { attrName: 'data-aug-anvil', attrValue: id, ctaLabel: '领取这块碎片' }) : '';
        }).join('')}</div>`
        : '';
      const replacing = data.mode === 'replacement';
      const evelynnSecond = data.mode === 'open' && data.evelynnExtra && (data.evelynnPicks || 0) >= 1;
      const evelynnFirst = data.mode === 'open' && data.evelynnExtra && !evelynnSecond;
      const firstPickName = data.evelynnFirstPick ? (augOf(data.evelynnFirstPick).name || data.evelynnFirstPick) : '';
      const evelynnSecondIntro = `伊芙琳的赠礼 2/2：已获得【${firstPickName}】，再从三枚${tierLabel}强化中选择一枚。`;
      const evelynnFirstIntro = `伊芙琳的赠礼 1/2：从三枚${tierLabel}强化中选择一枚，选定后还会再出现三枚强化供你选择。`;
      const intro = source === 'bonus'
        ? (evelynnSecond ? evelynnSecondIntro : evelynnFirst ? evelynnFirstIntro : `从三枚${tierLabel}强化中选择一枚。`)
        : full
          ? '悬停升级按钮预览下一级。替换会移除原强化，白银换黄金、黄金换棱彩、棱彩也可重新替换为棱彩三选一。'
          : replacing ? `已移除【${augOf(data.replacedId).name}】，请选择一枚${tierLabel}海克斯。`
            : anvil ? '所有强化已满级，选择一块免费锻体碎片。'
              : evelynnSecond ? evelynnSecondIntro
                : evelynnFirst ? evelynnFirstIntro
                  : mixed ? '从三枚强化中选择一枚；三枚各自独立随机来自白银、黄金或棱彩位阶。'
                    : `从三枚${tierLabel}强化中选择一枚，每个位置可以重抽一次。`;
      const sourceNote = source === 'bonus' && data.sourceLabel ? `<p class="augment-source-note">${esc(data.sourceLabel)}</p>` : '';
      const evelynnNote = data.mode === 'open' && data.evelynnExtra && !data.picked
        ? `<p class="augment-source-note aug-evelynn-note">伊芙琳 · 第 ${evelynnSecond ? '2' : '1'} / 2 次选择${evelynnSecond && firstPickName ? ` · 已获得【${esc(firstPickName)}】` : ''}</p>`
        : '';
      return `<div class="aug-board">
        <header class="step-head tier-head ${mixed ? 'tier-mixed is-mixed-tiers' : `tier-${data.tier}`}" style="--tier-color:${tierColor};--tier-color2:${tierColor2}">
          <span class="tier-badge">${full || anvil ? '强化栏已满' : mixed ? '<i>✦</i>任意位阶' : `<i>${tier.gem}</i>${tier.en}`}</span>
          <p><b>${title}</b> · ${esc(intro)}</p>
          ${sourceNote}
          ${evelynnNote}
          ${summonerLocked ? '<p class="augment-summoner-note">已拥有召唤师技能类海克斯：本局不会再出现同类强化。</p>' : ''}
        </header>
        ${source === 'primary' ? guestAugmentExtrasHtml(t, data) : ''}
        ${data.picked ? `<p class="craft-picked">强化阶段已完成。</p>` : full ? ownedAugmentChoices(me.heroes[0], data) : anvil || `<div class="aug-grid">${(data.offers || []).filter((id) => {
          if (!summonerLocked) return true;
          const augment = augOf(id);
          return !(augment && augment.mods && augment.mods.summonerCard);
        }).map((id, index) => augmentCardHtml(t, id, index, data, source)).join('') || '<p class="stage-empty">本局同类召唤师技能海克斯已拥有，没有更多同类强化可选。</p>'}</div>`}
      </div>`;
    }).join('');
  }

  /* 装备补给：初始装备 / 成装 --------------------------------------------- */
  function shopHeroIndex(t, me) {
    return me.heroes[0] && me.heroes[0].items.length < (me.heroes[0].itemSlots || D.RULES.itemSlots) ? 0 : null;
  }

  function shopRerollInfo(t) {
    const hero = E.playerTeam(t).heroes[0];
    const extra = Math.max(0, Number(hero.shopExtraRerolls) || 0);
    if (!hero.shopRerolled) return `本件装备免费刷新 1 次${extra ? ` · 额外 ${extra} 次` : ''}`;
    return extra ? `额外免费刷新 ${extra} 次` : '本件装备已刷新';
  }

  function statLine(item) {
    // 商店详情与购买结算共用同一份 mods，避免出现「店里写 70 法强、买下只加 100」的错位。
    const mods = (item && item.mods) || {};
    const rendered = modsText(mods);
    if (rendered) return rendered;
    const stats = (item && item.stats) || {};
    return Object.keys(stats).map((key) => (STAT_LABEL[key] ? statText(key, stats[key]) : '')).filter(Boolean).join(' · ') || '只有被动效果';
  }

  function shelfItemHtml(t, me, id, heroIndex, detailId) {
    const item = itemOf(id);
    if (!item) return '';
    const cost = E.itemCostFor(me, item, t, heroIndex == null ? 0 : heroIndex);
    const base = E.basePrice(item);
    const slot = heroIndex != null ? me.heroes[heroIndex] : null;
    const bootsBlocked = Boolean(slot && shopIsBoots(item) && shopHeroHasBoots(slot));
    const blocked = !slot || slot.forgeBlade || slot.gold < cost || bootsBlocked || slot.items.length >= (slot.itemSlots || D.RULES.itemSlots) || slot.items.includes(id) || t.shop.bought >= E.purchaseLimit(t);
    return `<button class="shelf-item tier-${item.tier || 'basic'} ${id === detailId ? 'is-selected' : ''} ${blocked ? 'is-blocked' : ''}" type="button" data-item="${id}" ${itemTipAttrs(item)}>
      <span class="shelf-icon"><img src="${item.icon}" alt=""></span>
      <span class="shelf-name">${esc(item.name)}</span>
      <span class="shelf-meta"><small>${ITEM_TIER_LABEL[item.tier] || '装备'}</small><b>${base !== cost ? `<s>${U.num(base)}</s>` : ''}${U.num(cost)}</b></span>
    </button>`;
  }

  function itemDetailHtml(t, me, item) {
    const slotIndex = ui.shop.hero == null ? shopHeroIndex(t, me) : ui.shop.hero;
    const cost = E.itemCostFor(me, item, t, slotIndex == null ? 0 : slotIndex);
    const base = E.basePrice(item);
    const slot = slotIndex != null ? me.heroes[slotIndex] : null;
    const champ = slot ? champOf(slot.champId) : null;
    const reasons = [];
    if (t.shop.bought >= E.purchaseLimit(t)) reasons.push('本回合的成装购买次数已用完');
    if (!slot) reasons.push('三名英雄的装备栏都满了');
    else if (slot.items.includes(item.id)) reasons.push(`${champ.name}已经装备了同名装备`);
    else if (slot.forgeBlade) reasons.push('碎片之刃生效中，无法购买装备');
    else if (shopIsBoots(item) && shopHeroHasBoots(slot)) reasons.push('只能装备一双鞋子，请先出售当前鞋子再更换');
    else if (slot.items.length >= (slot.itemSlots || D.RULES.itemSlots)) reasons.push(`${champ.name}的装备栏已满`);
    if (!reasons.length && slot && slot.gold < cost) reasons.push(`还差 ${cost - slot.gold} 金币`);
    const disabled = reasons.length ? 'disabled' : '';
    return `
      <div class="detail-head">
        <img src="${item.icon}" alt="" ${itemTipAttrs(item)}>
        <div><small>${ITEM_TIER_LABEL[item.tier] || '装备'} · ${item.plainName || item.name}</small><h3>${esc(item.name)}</h3></div>
      </div>
      <p class="detail-stats">${esc(statLine(item))}</p>
      <p class="detail-desc">${item.desc}</p>
      <p class="detail-price">${base !== cost ? `<s>${U.num(base)}</s>` : ''}<b>${U.num(cost)}</b> 金币${base !== cost ? ` <em>海克斯折扣 −${Math.round((1 - cost / base) * 100)}%</em>` : ''}</p>
      <button class="btn btn-gold detail-buy" type="button" data-buy="${item.id}" ${disabled}>${champ ? `购买并装备给 ${esc(champ.name)}` : '无法购买'}</button>
      ${reasons.length ? `<p class="detail-reason">${esc(reasons[0])}</p>` : ''}`;
  }

  function buyerHtml(me, slot, index, heroIndex) {
    const champ = champOf(slot.champId);
    const free = (slot.itemSlots || D.RULES.itemSlots) - slot.items.length;
    return `<button class="buyer ${index === heroIndex ? 'is-active' : ''} ${free ? '' : 'is-full'}" type="button" data-buyer="${index}" ${index === 0 ? '' : 'disabled title="每名玩家只能操作自己的英雄"'}>
      <img src="${avatarSrc(champ.portrait)}" alt="">
      <span><b>${esc(champ.name)}</b><small>${free ? `空位 ${free}` : '装备栏已满'}</small></span>
    </button>`;
  }

  function forgeBuyerHtml(me, slot, index, heroIndex) {
    const champ = champOf(slot.champId);
    return `<button class="buyer ${index === heroIndex ? 'is-active' : ''}" type="button" data-buyer="${index}" ${index === 0 ? '' : 'disabled title="每名玩家只能操作自己的英雄"'}>
      <img src="${avatarSrc(champ.portrait)}" alt="">
      <span><b>${esc(champ.name)}</b><small>属性锻体目标</small></span>
    </button>`;
  }

  /* ---------- 属性面板 / 锻体 --------------------------------------------- */
  const STAT_LABEL = {
    hp: '生命', mp: '法力', ad: '攻击力', ap: '法强', armor: '护甲', mr: '魔抗',
    hit: '命中率', dodge: '闪避率', crit: '暴击率', critDmg: '暴击伤害',
    lifesteal: '生命偷取', omnivamp: '全能吸血', lethality: '穿甲',
    armorPenPct: '护甲穿透', magicPenPct: '法术穿透', hpPct: '生命增幅', adPct: '攻击力增幅',
    apPct: '法强增幅', armorPct: '护甲增幅', mrPct: '魔抗增幅', allStatsPct: '全属性增幅', range: '攻击距离',
    hpRegen: '生命回复', mpRegen: '法力回复', healPower: '治疗强度', shieldPower: '护盾强度',
    hpRegenPct: '生命回复增幅', physAmp: '物理伤害增幅', ultAmpPct: '终极技能增伤',
    all: '全属性', roundEndGold: '回合结束金币', goldPerRound: '来财', goldPerKill: '击杀赏金', shopDiscount: '商店折扣', freeRerolls: '免费刷新',
    basicBleed: '普攻流血', basicBurn: '普攻灼烧', basicVuln: '普攻易伤', dmgAmp: '伤害增幅',
    dmgReduce: '固定减伤', dmgReduceCrit: '暴击减伤', dmgReducePct: '百分比减伤', eCostReduce: '技能费用减免',
    executeBelow: '斩杀生命线', extraAugment: '额外强化数', extraCard: '额外卡牌',
    extraItemSlot: '额外装备栏', firstAttackBonus: '首击增伤', firstCardBonus: '首张牌增伤',
    firstUltFree: '首个终极技能免费', healOnKill: '击杀治疗', lowHpAmp: '低生命增伤',
    magicAmp: '魔法伤害增幅', onKillDraw: '击杀抽牌', qCostReduce: 'Q 技能费用减免',
    rCostReduce: 'R 技能费用减免', reviveOnce: '额外复活', revivePct: '复活生命比例',
    roundDamage: '回合伤害', roundDraw: '回合抽牌', roundEnergy: '回合能量',
    roundMana: '每回合法力', maxMana: '法力上限', onKillMana: '击杀回蓝',
    qManaReduce: 'Q 法力消耗减免', wManaReduce: 'W 法力消耗减免', eManaReduce: 'E 法力消耗减免',
    ultManaReduce: '终极技能法力消耗减免',
    roundHeal: '回合治疗', spellCrit: '技能暴击', startShield: '开场护盾',
    statusAmp: '状态效果增幅', statusOnHit: '命中状态效果', ultBonus: '终极技能增伤',
    ultCostReduce: '终极技能费用减免', wCostReduce: 'W 技能费用减免',
    basicBonus: '普攻额外伤害', energyMax: '能量上限', healOnAttack: '普攻治疗',
    startGold: '开局金币', thorns: '反伤', ultDraw: '终极技能抽牌',
  };
  const STAT_PCT = new Set([
    'hit', 'dodge', 'crit', 'critDmg', 'lifesteal', 'omnivamp', 'armorPenPct', 'magicPenPct',
    'hpPct', 'adPct', 'apPct', 'armorPct', 'mrPct', 'allStatsPct', 'hpRegenPct', 'healPower', 'shieldPower', 'shopDiscount',
    'dmgAmp', 'physAmp', 'magicAmp', 'ultAmpPct', 'dmgReducePct', 'dmgReduceCrit', 'revivePct', 'executeBelow', 'firstAttackBonus', 'firstCardBonus',
    'lowHpAmp',
  ]);
  const STAT_RATIO = new Set([
    'armorPenPct', 'magicPenPct', 'hpPct', 'adPct', 'apPct', 'armorPct', 'mrPct', 'allStatsPct', 'hpRegenPct',
    'healPower', 'shieldPower', 'dmgAmp', 'physAmp', 'magicAmp', 'ultAmpPct', 'dmgReducePct', 'dmgReduceCrit', 'revivePct', 'executeBelow',
    'firstAttackBonus', 'firstCardBonus', 'lowHpAmp',
  ]);
  const STAT_COLOR = {
    hp: 'stat-val-hp', ad: 'stat-val-ad', ap: 'stat-val-ap', armor: 'stat-val-armor', mr: 'stat-val-mr',
    hit: 'stat-val-as', dodge: 'stat-val-as', crit: 'stat-val-crit', critDmg: 'stat-val-critdmg',
    lifesteal: 'stat-val-lifesteal', omnivamp: 'stat-val-lifesteal',
    armorPenPct: 'stat-val-armorpen', lethality: 'stat-val-armorpen',
    magicPenPct: 'stat-val-magicpen',
  };
  function statColorClass(key) { return STAT_COLOR[key] || ''; }
  function statLabel(key) { return STAT_LABEL[key] || key; }
  function statText(key, value) {
    if (typeof value === 'boolean') return `${statLabel(key)} ${value ? '开启' : '关闭'}`;
    const number = Number(value);
    if (!Number.isFinite(number)) return `${statLabel(key)}：${value}`;
    const displayValue = STAT_RATIO.has(key) && Math.abs(number) <= 1.5 ? number * 100 : number;
    const rounded = Math.round(displayValue * 10) / 10;
    return `${statLabel(key)} ${rounded > 0 ? '+' : ''}${rounded}${STAT_PCT.has(key) ? '%' : ''}`;
  }
  function modsText(mods) {
    if (!mods) return '';
    return Object.keys(mods)
      .filter((key) => STAT_LABEL[key] && mods[key])
      .map((key) => statText(key, mods[key]))
      .join(' · ');
  }

  // 最终面板的单元格：简略只显示前 8 项，详细按固定顺序展示全部 14 项。
  function statCellsHtml(stat, detail) {
    if (!stat) return '';
    const int = (value) => Math.round(Number(value) || 0);
    const cells = [
      ['ad', '攻击力', int(stat.ad)],
      ['ap', '法强', int(stat.ap)],
      ['armor', '护甲', int(stat.armor)],
      ['mr', '魔抗', int(stat.mr)],
      ['hit', '命中', `${int(stat.hit)}%`],
      ['dodge', '闪避', `${int(stat.dodge)}%`],
      ['crit', '暴击', `${int(stat.crit)}%`],
      ['critDmg', '暴伤', `${int(stat.critDmg)}%`],
    ];
    if (detail) {
      const resource = stat.resource;
      const resourceLabel = resource ? (resource.name === '法力' ? '法力' : resource.name) : '';
      const regenLabel = resource ? (resource.name === '法力' ? '回蓝' : `回${resource.name}`) : '';
      cells.push(
        ['lifesteal', '吸血', `${int((Number(stat.lifesteal) || 0) + (Number(stat.omnivamp) || 0))}%`],
        ['armorPenPct', '穿甲', `${int(stat.armorPen)}%`],
        ['magicPenPct', '法穿', `${int(stat.magicPen)}%`],
      );
      if (resource) cells.push(['maxMana', resourceLabel, int(resource.max)]);
      cells.push(['hpRegenPerRound', '回血', `+${int(stat.hpRegenPerRound)}`]);
      if (resource) cells.push(['manaRegenPerRound', regenLabel, `+${int(resource.regen != null ? resource.regen : stat.manaRegenPerRound)}`]);
    }
    return cells.map(([key, label, value]) => `<span class="stat-cell"><small>${label}</small><b class="${statColorClass(key)}">${value}</b></span>`).join('');
  }

  function squadStatsHtml(stat) {
    return `<div class="squad-stats ${ui.statsDetail ? 'is-detail' : ''}" title="最终属性：基础 + 装备 + 海克斯 + 属性铁砧">${statCellsHtml(stat, ui.statsDetail)}</div>`;
  }

  // 战局信息只保留最近三个回合，旧回合不再展开。
  function squadRecentRoundsHtml(t) {
    const rounds = (t.history || []).slice(-3).reverse();
    return `
      <section class="squad-block recent-rounds">
        <h3><span>最近三回合</span><small>${rounds.length} 场</small></h3>
        ${rounds.length ? rounds.map((entry) => {
          const foe = entry.opponentId ? E.teamById(t, entry.opponentId) : null;
          const result = entry.bye ? '轮空' : entry.won ? '胜利' : '失败';
          const tone = entry.bye ? 'is-bye' : entry.won ? 'is-win' : 'is-loss';
          return `<div class="recent-round-row ${tone}">
            <span class="recent-round-no">R${String(entry.round).padStart(2, '0')}</span>
            <div><b>${entry.bye ? '本轮无对手' : `VS ${esc(foe ? foe.name : '对手')}`}</b><small>队伍生命 ${entry.hp}${entry.loss ? ` · −${entry.loss}` : ''}</small></div>
            <em>${result}</em>
          </div>`;
        }).join('') : '<p class="squad-empty">还没有完成的回合</p>'}
      </section>`;
  }

  function squadForgeHtml(t, me) {
    const hero = me.heroes[0];
    const count = hero.forgeCount || 0;
    if (!count && ui.prepStep !== 'shop') return '';
    const mods = modsText(hero.forgeMods);
    const amps = (hero.forgeAmps || []).map((amp) => `${statLabel(amp.stat)} +${Math.round((amp.pct || 0) * 100)}%`).join(' · ');
    const milestone = hero.forgeBlade ? `<p class="forge-milestone is-active">碎片之刃 · ${esc(amps)} · 无法购买装备</p>` : '';
    return `
      <section class="squad-block squad-forge">
        <h3><span>属性锻体</span><small>${count} 次 · ${esc(champOf(hero.champId).name)}</small></h3>
        ${mods ? `<p class="forge-total" title="全队锻体属性合计">${mods}</p>` : '<p class="squad-empty">尚未获得属性锻造器</p>'}
        ${milestone}
      </section>`;
  }

  function forgeShardHtml(id) {
    const t = Arena.state.tournament;
    const shard = E.forgeOption(t.shop?.forge?.pending, id, E.playerTeam(t));
    if (!shard) return '';
    const A = ARENA();
    const tier = (A.FORGE_TIERS || {})[shard.tier] || {};
    return `<button class="forge-card tier-${shard.tier}" type="button" data-forge="${shard.id}"
        style="--shard-color:${tier.color || '#c8d6e5'};--shard-color2:${tier.color2 || '#5f7388'}"
        title="${esc(shard.name)}：${esc(stripHtml(shard.desc))}">
      <span class="forge-gem">${tier.gem || '◆'}</span>
      <span class="forge-body">
        <small>${esc(tier.name || '碎片')}</small>
        <b>${esc(shard.name)}</b>
        <em>${shard.desc}</em>
      </span>
      <span class="forge-cost">领取</span>
    </button>`;
  }

  function forgeShelfHtml(t, me) {
    const A = ARENA();
    const forgeShop = t.shop && t.shop.forge;
    const pending = forgeShop && forgeShop.pending;
    const forge = me.forge || null;
    const count = forge ? forge.count : 0;
    const heroIndex = ui.shop.hero == null ? 0 : ui.shop.hero;
    const forgePrice = E.shopPrice(me, A.STAT_ANVIL_PRICE, t, heroIndex);
    return `
      <section class="forge-shelf">
        <header class="forge-head">
          <div class="forge-title"><span class="forge-mark">✦</span><div><small>STAT ANVIL · 属性锻造器</small><h3>${pending ? `${esc(A.FORGE_TIERS[pending.tier].name)}三选一` : '锻体商店'}</h3></div></div>
          <p>每个锻造器 <b>${U.num(forgePrice)}</b> 金币。随机提供三种属性，选择后永久加给你的英雄。</p>
        </header>
        ${pending ? `<div class="shop-buyers">${me.heroes.map((slot, index) => forgeBuyerHtml(me, slot, index, heroIndex)).join('')}</div>` : ''}
        <div class="forge-grid">${pending
          ? pending.offers.map((id) => forgeShardHtml(id)).join('')
          : `<button class="forge-buy" type="button" data-forge-buy ${me.heroes[heroIndex].gold >= forgePrice ? '' : 'disabled'}><b>购买属性锻造器</b><span>${U.num(forgePrice)} 金币 · 三选一</span></button>`}</div>
        <footer class="forge-foot">
          <span>全队已完成 <b>${count}</b> 次锻体</span>
          <span>${esc(champOf(me.heroes[heroIndex].champId).name)} 金币 <b>${U.num(me.heroes[heroIndex].gold)}</b></span>
        </footer>
      </section>`;
  }

  function juiceShelfHtml(t, me, heroIndex) {
    const hero = me.heroes[heroIndex];
    const owned = new Set((hero.juices || []).map((juice) => juice.id));
    return `
      <section class="forge-shelf juice-shelf">
        <header class="forge-head">
          <div class="forge-title"><span class="forge-mark">✦</span><div><small>JUICE · 饮品</small><h3>临时战斗增益</h3></div></div>
          <p>每种饮品每回合最多购买一份，下一场战斗开始时生效。饮品不占装备栏。</p>
        </header>
        <div class="forge-grid">${ARENA().JUICES.map((juice) => {
          const price = E.itemCostFor(me, juice, t, heroIndex);
          const used = owned.has(juice.id);
          const routes = juice.choices
            ? Object.entries(juice.choices).map(([choice, route]) => `
              <button class="forge-card tier-gold" type="button" data-buy-juice="${juice.id}:${choice}"
                title="${esc(`${juice.name}：${route.label} · ${stripHtml(juice.desc)}`)}"
                ${used || hero.gold < price ? 'disabled' : ''}>
                <img src="${juice.icon}" alt="">
                <span class="forge-body"><b>${esc(juice.name)} · ${esc(route.label)}</b><em>${price} 金币 · ${stripHtml(juice.desc)}</em></span>
                <span class="forge-cost">${used ? '已购买' : '购买'}</span>
              </button>`).join('')
            : `<button class="forge-card tier-gold" type="button" data-buy-juice="${juice.id}"
                title="${esc(`${juice.name}：${stripHtml(juice.desc)}`)}" ${used || hero.gold < price ? 'disabled' : ''}>
                <img src="${juice.icon}" alt="">
                <span class="forge-body"><b>${esc(juice.name)}</b><em>${price} 金币 · ${stripHtml(juice.desc)}</em></span>
                <span class="forge-cost">${used ? '已购买' : '购买'}</span>
              </button>`;
          return routes;
        }).join('')}</div>
      </section>`;
  }

  function buyForge() {
    const t = Arena.state.tournament;
    if (!t || !t.shop) return;
    const heroIndex = ui.shop.hero == null ? 0 : ui.shop.hero;
    const result = E.buyForgeAnvil(t, heroIndex);
    if (!result.ok) { toast(result.reason || '无法锻体'); return; }
    sfx('gold');
    refreshPrep();
  }

  function renderShopStep(t) {
    const shop = t.shop;
    if (!shop) { dom.prepStage.innerHTML = emptyStage('本回合没有装备补给。'); return; }
    const me = E.playerTeam(t);
    const A = ARENA();
    const limit = E.purchaseLimit(t);
    const heroIndex = ui.shop.hero == null ? shopHeroIndex(t, me) : ui.shop.hero;
    const buyerIndex = heroIndex == null ? 0 : heroIndex;
    const costOf = (id) => E.itemCostFor(me, itemOf(id), t, buyerIndex);
    const detailId = shop.items.includes(ui.shop.item) ? ui.shop.item : (shop.items.find((id) => me.heroes[buyerIndex].gold >= costOf(id)) || shop.items[0] || null);
    ui.shop.item = detailId;
    const eco = E.teamEconomy(t, me, buyerIndex);
    dom.prepStage.innerHTML = `
      <div class="shop-board">
        <div class="shop-main">
          <section class="shelf">
            <header class="step-head">
              <p>装备商店每回合开放。传奇装备每件 2500 金币；随机传奇装备锻造器售价 <b>${U.num(A.LEGENDARY_ANVIL_PRICE)}</b> 金币。每名英雄基础装备栏 <b>${D.RULES.itemSlots}</b> 格（【多功能工具】等海克斯可额外扩容）。属性锻造器 <b>${U.num(A.STAT_ANVIL_PRICE)}</b> 金币，随机三选一。</p>
            </header>
            <div class="shelf-grid">
              ${shop.items.length ? shop.items.map((id) => shelfItemHtml(t, me, id, heroIndex, detailId)).join('') : '<p class="shelf-empty">货架已空，可以刷新或直接进入下一步。</p>'}
            </div>
            <footer class="shelf-foot">
              <span>${esc(champOf(me.heroes[buyerIndex].champId).name)} 本轮已购 <b>${me.heroes[buyerIndex].shopBought || 0}</b> 件</span>
              ${eco.shopDiscount ? `<span>海克斯折扣 <b>−${eco.shopDiscount}%</b></span>` : ''}
              <button class="btn btn-ghost" id="btn-shelf-reroll" type="button" data-reroll-shop="1">↻ 刷新货架 · ${shopRerollInfo(t)}</button>
            </footer>
          </section>
          ${forgeShelfHtml(t, me)}
          ${ornnShopHtml(t, me)}
          ${juiceShelfHtml(t, me, buyerIndex)}
        </div>
        <aside class="shop-side">
          <div class="shop-detail">${detailId ? itemDetailHtml(t, me, itemOf(detailId)) : '<p class="squad-empty">货架已空</p>'}</div>
          <div class="shop-buyers">
            <p class="side-label">装备给</p>
            ${me.heroes.map((slot, index) => buyerHtml(me, slot, index, heroIndex)).join('')}
          </div>
        </aside>
      </div>`;
  }

  function buyShopItem() {
    const t = Arena.state.tournament;
    if (!t || !t.shop) return;
    const me = E.playerTeam(t);
    const item = ui.shop.item ? itemOf(ui.shop.item) : null;
    if (!item) { toast('货架已经空了'); return; }
    const heroIndex = ui.shop.hero == null ? shopHeroIndex(t, me) : ui.shop.hero;
    const result = heroIndex == null ? { ok: false, reason: '三名英雄的装备栏都满了' } : E.buyItem(t, item.id, heroIndex);
    if (!result.ok) { toast(result.reason || '无法购买'); return; }
    const hero = me.heroes[heroIndex];
    sfx('gold');
    ui.shop.item = null;
    ui.shop.hero = null;
    refreshPrep();
  }

  function rerollShelf() {
    const t = Arena.state.tournament;
    if (!t) return;
    const result = E.rerollShop(t);
    if (!result.ok) { toast(result.reason || '无法刷新'); return; }
    ui.shop.item = null;
    refreshPrep();
  }

  function sellSquadItem(heroIndex, slotIndex) {
    const t = Arena.state.tournament;
    if (!t) return;
    const result = E.sellItem(t, heroIndex, slotIndex);
    if (!result.ok) { toast(result.reason || '无法出售'); return; }
    sfx('gold');
    toast(`出售【${(result.item || {}).name || '装备'}】，返还 ${U.num(result.refund)} 金币${t.shop && t.shop.mode === 'completed' && t.shop.bought < E.purchaseLimit(t) ? ' · 本回合可以再买 1 件成装' : ''}`, 2200);
    ui.shop.item = null;
    ui.shop.hero = null;
    refreshPrep();
  }

  /* ======================================================================
     补给商店：独立软件面板（点开商店，显示全部装备，随时购买）
     不占用战备流程步骤；只能为自己操控的英雄购买。
     ====================================================================== */
  function shopHeroOf(t) { return E.playerTeam(t).heroes[0]; }

  function shopLiveStats(t) {
    const list = E.teamHeroStats(t, E.playerTeam(t));
    return list && list[0] ? list[0] : null;
  }

  function shopPurchaseGain(before, after, itemName) {
    if (!before || !after) return null;
    const fields = [
      ['maxHp', '生命', ''], ['ad', '攻击力', ''], ['ap', '法强', ''], ['armor', '护甲', ''],
      ['mr', '魔抗', ''], ['crit', '暴击率', '%'], ['critDmg', '暴击伤害', '%'], ['hit', '命中率', '%'],
      ['dodge', '闪避率', '%'], ['lifesteal', '生命偷取', '%'], ['omnivamp', '全能吸血', '%'],
      ['armorPen', '护甲穿透', '%'], ['magicPen', '法术穿透', '%'],
      ['hpRegenPerRound', '生命回复/回合', ''], ['manaRegenPerRound', '法力回复/回合', ''],
    ];
    const deltas = fields.map(([key, label, suffix]) => ({
      label, suffix, delta: Math.round((Number(after[key]) || 0) - (Number(before[key]) || 0)),
    })).filter((entry) => entry.delta !== 0);
    return { name: itemName || '装备', deltas };
  }

  // 补给商店顶部不再展示实时属性条；购买装备仍通过引擎重算属性并即时生效。
  function openShopApp(tab) {
    const t = Arena.state.tournament;
    if (t?.humanFinished?.[0]) { toast('已完成战备，等待队友'); return; }
    if (!t?.shop || ui.screen !== 'screen-prep') { toast('只有战备阶段可以打开补给商店'); return; }
    if (tab) ui.shop.tab = tab;
    ui.shop.lastGain = null;
    dom.shopApp.hidden = false;
    $('#screen-prep').inert = true;
    renderPrepAuto();
    dom.btnShopClose.focus({ preventScroll: true });
    if (dom.shopRound) dom.shopRound.textContent = String(t.round).padStart(2, '0');
    renderShopApp();
    const pendingRandom = t.shop.randomOffers && t.shop.randomOffers.pending;
    const pendingForge = t.shop.forge && t.shop.forge.pending;
    if (pendingRandom) openShopChoiceModal(t, 'random');
    else if (pendingForge) openShopChoiceModal(t, 'forge');
  }

  function closeShopApp() {
    const t = Arena.state.tournament;
    if (t?.shop?.forge?.pending) {
      openShopChoiceModal(t, 'forge');
      return;
    }
    hideHoverTip();
    dom.shopApp.hidden = true;
    $('#screen-prep').inert = false;
    dom.btnShopLauncher.focus({ preventScroll: true });
    renderPrepAuto();
    if (t) refreshPrep();
  }

  function shopAppRefresh() {
    renderShopApp();
    if (ui.screen === 'screen-prep' && Arena.state.tournament) {
      schedulePrep(Arena.state.tournament);
      renderPrepChrome();
      notifyPrepChanged('shop');
    }
  }

  function shopGoldText(t) {
    return U.num(shopHeroOf(t).gold);
  }

  const SHOP_ROLE_LABEL = {
    all: '全部', fighter: '战士', mage: '法师', assassin: '刺客', marksman: '射手', tank: '坦克', support: '辅助',
  };
  const SHOP_ROLE_ORDER = ['fighter', 'mage', 'assassin', 'marksman', 'tank', 'support'];

  function shopRolesOf(entry, item) {
    return (entry && entry.roles) || (typeof E.itemRoles === 'function' ? E.itemRoles(item) : []) || [];
  }

  const shopIsBoots = (item) => Boolean(item && ((typeof E.isBootsItem === 'function' && E.isBootsItem(item)) || (item.tier === 'starter' && Number(item.cost) === 500 && /鞋|靴/.test(item.name || ''))));
  const shopHeroHasBoots = (hero) => Boolean(hero && Array.isArray(hero.items) && hero.items.some((id) => shopIsBoots(itemOf(id))));

  function shopEquippedHtml(t, hero) {
    const cap = Math.max(hero.itemSlots || D.RULES.itemSlots, hero.items.length);
    const itemCount = hero.items.length;
    if (!Number.isInteger(ui.shop.sellSlot) || ui.shop.sellSlot < 0 || ui.shop.sellSlot >= itemCount) {
      ui.shop.sellSlot = itemCount ? 0 : null;
    }
    const selectedIdx = ui.shop.sellSlot;
    // 补给商店固定显示六个普通装备栏，碎片之刃单独占一个额外栏位。
    const cellCount = 6;
    const slots = Array.from({ length: cellCount }, (_, slot) => {
      if (slot >= cap) {
        return `<span class="shop-gear-slot is-locked" aria-label="装备栏 ${slot + 1} 未解锁"><span>${slot + 1}</span></span>`;
      }
      const id = hero.items[slot];
      const item = id ? itemOf(id) : null;
      if (!item) return `<span class="shop-gear-slot is-empty" aria-label="空装备栏 ${slot + 1}">${slot + 1}</span>`;
      const selected = slot === selectedIdx;
      return `<button class="shop-gear-slot tier-${item.tier || 'basic'} ${selected ? 'is-selected' : ''}" type="button" data-shop-gear-select="${slot}" ${itemTipAttrs(item)} aria-label="选择${esc(item.name)}" aria-pressed="${selected}">
        <img src="${item.icon}" alt=""><span>${slot + 1}</span>
      </button>`;
    }).join('');
    const hasForgeBlade = Boolean(hero.forgeBlade || (Array.isArray(hero.forgeAmps) && hero.forgeAmps.length));
    const blade = ARENA().FORGE_BLADE || { name: '碎片之刃', icon: 'assets/forge-blade.svg' };
    const forgeSlot = hasForgeBlade ? `<span class="shop-gear-slot is-forge" ${forgeDataAttrs(hero, hero.name)} aria-label="${esc(blade.name)}（已装备 · 无法出售）">
          <img src="${blade.icon}" alt="${esc(blade.name)}"><span>${esc(blade.name)}</span>
        </span>` : '';
    const selectedItem = selectedIdx != null ? itemOf(hero.items[selectedIdx]) : null;
    const refund = selectedItem
      ? (typeof E.sellRefund === 'function' ? E.sellRefund(selectedItem) : Math.floor((selectedItem.cost || E.basePrice(selectedItem) || 0) * 0.5))
      : 0;
    const lastSale = ui.shop.lastSale && ui.shop.lastSale.tournament === t && ui.shop.lastSale.round === t.round
      ? ui.shop.lastSale : null;
    const undoBtn = `<button class="shop-sell-undo" type="button" data-shop-undo ${lastSale ? '' : 'disabled'} title="${lastSale ? `撤回上一次出售：重新获得【${esc(lastSale.itemName)}】并扣回 ${U.num(lastSale.refund)} 金币` : '没有可撤回的出售操作'}">↩ 撤回</button>`;
    const sellBtn = selectedItem
      ? `<button class="shop-sell-one" type="button" data-shop-sell="${selectedIdx}">出售【${esc(selectedItem.name)}】<em>◆ ${U.num(refund)}</em></button>`
      : '<button class="shop-sell-one" type="button" disabled>出售装备</button>';
    const hint = lastSale
      ? `已出售【${esc(lastSale.itemName)}】 · 可点击左侧「撤回」恢复装备并扣回 ${U.num(lastSale.refund)} 金币`
      : '';
    return `<section class="shop-equipped">
      <h3>我的装备 · ${Math.min(itemCount, 6)} / 6${hasForgeBlade ? '<small>碎片之刃 · 已装备</small>' : ''}</h3>
      <div class="shop-gear-layout">
        <div class="shop-gear-grid" role="group" aria-label="装备栏">${slots}</div>
        <div class="shop-gear-side">${forgeSlot}</div>
      </div>
      ${hero.items.slice(6).map((id, i) => `<button type="button" class="bonus-gear" data-shop-gear-select="${i + 6}" aria-pressed="${selectedIdx === i + 6}">强化额外装备 · ${esc(itemOf(id)?.name || id)}</button>`).join('')}
      <div class="shop-sell-actions">${undoBtn}${sellBtn}</div>
      ${hint ? `<p class="shop-sell-hint">${hint}</p>` : ''}
    </section>`;
  }

  function shopItemCardHtml(t, id, options = {}) {
    const item = itemOf(id);
    if (!item) return '';
    const hero = shopHeroOf(t);
    const cost = options.cost != null ? options.cost : E.itemCostFor(E.playerTeam(t), item, t, 0);
    const selected = ui.shop.item === id;
    const roles = shopRolesOf(options.entry, item);
    const bootsBlocked = shopIsBoots(item) && shopHeroHasBoots(hero);
    const blocked = hero.forgeBlade || hero.gold < cost || hero.items.includes(id) || bootsBlocked || hero.items.length >= (hero.itemSlots || D.RULES.itemSlots);
    return `<button class="shop-item-card tier-${item.tier || 'basic'} ${selected ? 'is-selected' : ''} ${blocked ? 'is-blocked' : ''}" type="button" data-shop-item="${id}" ${itemTipAttrs(item)}>
      <span class="shop-item-icon"><img src="${item.icon}" loading="lazy" decoding="async" alt=""></span>
      <span class="shop-item-name">${esc(item.name)}</span>
      <span class="shop-item-cost">◆ ${U.num(cost)}</span>
      ${roles.length ? `<span class="shop-item-roles">${roles.map((role) => `<i class="role-${esc(role)}">${esc(SHOP_ROLE_LABEL[role] || role)}</i>`).join('')}</span>` : ''}
    </button>`;
  }

  function shopItemDetailHtml(t, id) {
    const item = itemOf(id);
    if (!item) return '<p class="shop-empty">选择一件装备查看详情</p>';
    const hero = shopHeroOf(t);
    const cost = E.itemCostFor(E.playerTeam(t), item, t, 0);
    const base = E.basePrice(item);
    const reasons = [];
    if (hero.forgeBlade) reasons.push('碎片之刃生效中，无法购买装备');
    else if (hero.items.includes(id)) reasons.push('你已经装备了同名装备');
    else if (shopIsBoots(item) && shopHeroHasBoots(hero)) reasons.push('只能装备一双鞋子，先出售当前鞋子再更换');
    else if (hero.items.length >= (hero.itemSlots || D.RULES.itemSlots)) reasons.push('你的装备栏已满');
    if (!reasons.length && hero.gold < cost) reasons.push(`还差 ${U.num(cost - hero.gold)} 金币`);
    return `
      <div class="shop-detail-head" ${itemTipAttrs(item)}>
        <img src="${item.icon}" alt="" ${itemTipAttrs(item)}>
        <div><small>${ITEM_TIER_LABEL[item.tier] || '装备'} · ${esc(item.plainName || item.name)}</small><h3>${esc(item.name)}</h3></div>
      </div>
      <p class="shop-detail-price">${base !== cost ? `<s>${U.num(base)}</s>` : ''}<b>${U.num(cost)}</b> 金币</p>
      <button class="btn btn-gold" type="button" data-shop-buy="${id}" ${reasons.length ? 'disabled' : ''}>购买</button>
      <p class="shop-detail-reason">${esc(reasons[0] || '购买后立即装备')}</p>
      ${shopEquippedHtml(t, hero)}`;
  }

  function shopPotionIds(hero) {
    // 无蓝量英雄也展示法力药剂，但购买按钮禁用并给出原因。
    return ARENA().POTION_ORDER || ['health', 'mana'];
  }

  function shopPotionsHtml(t, hero) {
    const potions = ARENA().POTIONS || {};
    const me = E.playerTeam(t);
    const locked = Boolean(t.battle || t.phase !== 'prep' || t.phase === 'over');
    const usesMana = champOf(hero.champId).resource === '法力';
    const cards = shopPotionIds(hero).map((id) => {
      const cfg = potions[id];
      if (!cfg) return '';
      const count = Number(hero.potions && hero.potions[id]) || 0;
      const price = E.potionPrice(me, cfg, t, 0);
      const full = count >= cfg.max;
      const poor = hero.gold < price;
      const unusable = id === 'mana' && !usesMana;
      const disabled = locked || unusable || full || poor;
      const reason = unusable ? '该英雄没有法力，无法购买'
        : locked ? '进入战斗后无法购买药剂'
          : full ? `已达到上限 ${count}/${cfg.max}`
            : poor ? `还差 ${price - hero.gold} 金币` : '购买后可在战斗药剂栏随时饮用';
      return `<button class="shop-potion-card is-${id} ${unusable ? 'is-unusable' : ''}" type="button" data-buy-potion="${id}" ${disabled ? 'disabled' : ''} title="${esc(`${cfg.name}：${cfg.desc} ${reason}`)}">
        <img src="${cfg.icon}" alt="">
        <span><b>${esc(cfg.name)}</b><small>${esc(cfg.desc)}</small><em>已持有 ${count}/${cfg.max}</em></span>
        <strong>${unusable ? '无蓝量' : full ? '已满' : `◆ ${price}`}</strong>
      </button>`;
    }).join('');
    return `<section class="shop-potions" aria-label="药剂购买">
      <h3>战备药剂 <small>商店购买 · 每回合限购至多 2 瓶 · 战斗内随时饮用</small></h3>
      <div class="shop-potion-grid">${cards}</div>
    </section>`;
  }

  function shopPotionStockHtml(t, hero) {
    const potions = ARENA().POTIONS || {};
    return `<b>药品数量</b>${shopPotionIds(hero).map((id) => {
      const cfg = potions[id];
      if (!cfg) return '';
      const count = Number(hero.potions && hero.potions[id]) || 0;
      return `<span class="shop-potion-count is-${id}"><img src="${cfg.icon}" alt=""><small>${esc(cfg.name)}</small><em>${count} / ${cfg.max}</em></span>`;
    }).join('')}`;
  }

  function shopItemsTabHtml(t) {
    const allCatalog = typeof E.shopCatalog === 'function' ? E.shopCatalog(t) : [];
    if (!allCatalog.length) return '<p class="shop-empty">商店暂时没有可购买的装备</p>';
    const hero = shopHeroOf(t);
    const role = ui.shop.role || 'all';
    const catalog = role === 'all'
      ? allCatalog
      : allCatalog.filter((entry) => shopRolesOf(entry, itemOf(entry.id)).includes(role));
    if (!ui.shop.item || !catalog.some((entry) => entry.id === ui.shop.item)) ui.shop.item = catalog[0] ? catalog[0].id : null;
    const roleTabs = `<nav class="shop-role-tabs" aria-label="按英雄定位筛选装备">${['all', ...SHOP_ROLE_ORDER].map((roleId) => `
      <button class="shop-role-tab ${role === roleId ? 'is-active' : ''}" type="button" data-shop-role="${roleId}">${esc(SHOP_ROLE_LABEL[roleId] || roleId)}</button>`).join('')}</nav>`;
    const randomOffer = t.shop.randomOffers;
    const forge = t.shop.forge || {};
    const randomPrice = E.anvilPrice(E.playerTeam(t), ARENA().LEGENDARY_ANVIL_PRICE, t, 0);
    const randomBlocked = hero.forgeBlade || Boolean(forge.pending) || Boolean(randomOffer && randomOffer.pending)
      || hero.items.length >= (hero.itemSlots || D.RULES.itemSlots) || hero.gold < randomPrice;
    const statAnvilPrice = E.anvilPrice(E.playerTeam(t), ARENA().STAT_ANVIL_PRICE || 750, t, 0);
    const forgePending = Boolean(forge.pending);
    const forgeBlocked = !forgePending && (Boolean(randomOffer && randomOffer.pending) || hero.gold < statAnvilPrice);
    const specialCards = `
      <section class="shop-tool-row is-double" aria-label="锻造器">
        <button class="shop-tool-card is-random" type="button" data-shop-random-open="1" ${randomBlocked ? 'disabled' : ''}>
          <span class="shop-tool-icon" aria-hidden="true">?</span>
          <span class="shop-tool-copy"><b>随机装备锻造器</b><small>${hero.forgeBlade ? '碎片之刃生效中，无法购买装备' : '先选定位 · 随机三选一 · ' + U.num(randomPrice) + ' 金币'}</small></span>
        </button>
        <button class="shop-tool-card is-forge ${forgePending ? 'is-pending' : ''}" type="button" data-shop-forge-buy="1" ${forgeBlocked ? 'disabled' : ''}>
          <span class="shop-tool-icon" aria-hidden="true">✦</span>
          <span class="shop-tool-copy"><b>随机属性锻造器</b><small>${forgePending ? '已购买 · 点击选择属性碎片' : (hero.gold < statAnvilPrice ? '金币不足 · ' + U.num(statAnvilPrice) + ' 金币' : '三选一属性 · ' + U.num(statAnvilPrice) + ' 金币')}</small></span>
        </button>
      </section>`;
    const drinks = ARENA().JUICES.map((juice) => {
      const price = E.juicePrice(E.playerTeam(t), juice.cost, t, 0);
      const purchased = hero.juices.some((entry) => entry.id === juice.id);
      const routes = juice.choices
        ? Object.entries(juice.choices).map(([choice, route]) => ({ choice, route }))
        : [{ choice: '', route: juice }];
      return routes.map(({ choice, route }) => `
        <button class="shop-juice-card" type="button" data-shop-juice="${juice.id}${choice ? `:${choice}` : ''}" ${purchased || hero.gold < price ? 'disabled' : ''}>
          <img src="${juice.icon}" alt="">
          <span><b>${esc(juice.name)}${choice ? ` · ${esc(route.label)}` : ''}</b><small>${stripHtml(juice.desc)}</small></span>
          <em>${purchased ? '本回合已购买' : `◆ ${U.num(price)}`}</em>
        </button>`).join('');
    }).join('');
    return `
      ${roleTabs}
      <div class="shop-catalog">
        <div class="shop-item-grid">
          ${specialCards}
          ${catalog.map((entry) => shopItemCardHtml(t, entry.id, { cost: entry.cost, entry })).join('') || '<p class="shop-empty">该定位暂时没有可购买装备</p>'}
          ${shopPotionsHtml(t, hero)}
          <section class="shop-drinks"><h3>对战饮品</h3><div class="shop-drink-grid">${drinks}</div></section>
        </div>
        <aside class="shop-detail-panel" id="shop-detail-panel">${ui.shop.item ? shopItemDetailHtml(t, ui.shop.item) : '<p class="shop-empty">选择一件装备查看详情</p>'}</aside>
      </div>`;
  }

  function openShopRandomRoleModal(t) {
    const counts = {};
    SHOP_ROLE_ORDER.forEach((role) => {
      const list = typeof E.shopCatalogByRole === 'function' ? E.shopCatalogByRole(t, role) : [];
      counts[role] = list.filter((entry) => entry.item && entry.item.tier === 'legendary').length;
    });
    const icons = { fighter: '⚔', mage: '✦', assassin: '✧', marksman: '➶', tank: '⬟', support: '✚' };
    const cards = SHOP_ROLE_ORDER.map((role) => `
      <button class="shop-role-pick role-${role}" type="button" data-shop-random-role="${role}">
        <i aria-hidden="true">${icons[role] || '◆'}</i>
        <b>${esc(SHOP_ROLE_LABEL[role] || role)}</b>
        <small>${counts[role]} 件传奇装备</small>
      </button>`).join('');
    openModal(`
      <section class="shop-choice-modal is-role-pick">
        <p class="eyebrow">RANDOM ITEM ANVIL · 选择定位</p>
        <h2>先选择装备定位</h2>
        <p class="shop-choice-intro">选择一个定位后，随机装备锻造器只会从该定位的传奇装备中给出三选一；选定装备时才扣除金币。</p>
        <div class="shop-role-pick-grid">${cards}</div>
        <button class="btn btn-ghost shop-choice-cancel" type="button" data-shop-role-cancel="1">放弃本次（不扣金币）</button>
      </section>`);
    $$('[data-shop-role-cancel]', dom.modalRoot).forEach((button) => {
      button.addEventListener('click', () => closeModal());
    });
    $$('[data-shop-random-role]', dom.modalRoot).forEach((button) => {
      button.addEventListener('click', () => {
        const result = E.openRandomShopOffers(t, button.dataset.shopRandomRole);
        if (!result.ok) { toast(result.reason || '无法购买随机装备锻造器'); return; }
        sfx('gold');
        openShopChoiceModal(t, 'random');
        shopAppRefresh();
      });
    });
  }

  function openShopChoiceModal(t, kind) {
    let choices;
    let heading;
    let intro;
    let footer = '';
    if (kind === 'random') {
      const offer = E.shopRandomOffers(t);
      const rerolled = Array.isArray(offer.rerolled) ? offer.rerolled : [];
      choices = (offer.offers || []).map((id, index) => {
        const item = itemOf(id);
        const used = Boolean(rerolled[index]);
        return item ? `
          <article class="shop-choice-card is-random-item tier-${item.tier || 'basic'}">
            <button class="shop-choice-pick" type="button" data-shop-choice="${id}" ${itemTipAttrs(item)}>
              <img src="${item.icon}" alt="">
              <span><b>${esc(item.name)}</b></span>
            </button>
            <button class="shop-choice-reroll" type="button" data-shop-choice-reroll="${index}" ${used ? 'disabled' : ''}>${used ? '已替换' : '↻ 换这件'}</button>
          </article>` : '';
      }).join('');
      const roleLabel = offer.role ? (SHOP_ROLE_LABEL[offer.role] || offer.role) : '';
      heading = roleLabel ? `选择一件${roleLabel}随机装备` : '选择一件随机装备';
      intro = `${roleLabel ? `已选择${roleLabel}定位，` : ''}已开启装备锻造器，选择后占用一个装备格并扣除 <b>${U.num(offer.cost || 0)}</b> 金币。每件装备都可以单独替换 <b>1</b> 次。`;
      footer = '';
    } else {
      const pending = t.shop.forge && t.shop.forge.pending;
      choices = (pending && pending.offers || []).map((id) => {
        const shard = E.forgeOption(pending, id, E.playerTeam(t));
        if (!shard) return '';
        const tier = ARENA().FORGE_TIERS[shard.tier] || {};
        return forgeShardCardHtml(shard, {
          attrName: 'data-shop-choice',
          attrValue: id,
          subLabel: `${tier.name || '属性碎片'} · ${shard.id === 'fp_amp' ? 'PRISMATIC BLADE' : (tier.en || 'STAT ANVIL')}`,
          ctaLabel: '选择这块碎片',
        });
      }).join('');
      heading = '选择一块属性碎片';
      intro = '从三块碎片中选一块。棱彩属性增幅碎片仅在选中后生效。';
    }
    openModal(`
      <section class="shop-choice-modal ${kind === 'forge' ? 'is-forge-shards' : ''}">
        <p class="eyebrow">SUPPLY FORGE · 三选一</p>
        <h2>${heading}</h2>
        <p class="shop-choice-intro">${intro}</p>
        <div class="${kind === 'forge' ? 'aug-grid shop-shard-grid' : 'shop-choice-grid is-random'}">${choices}</div>
        ${footer}
      </section>`, {
      dismissible: kind !== 'random',
      onClose: () => {
        // 属性碎片选择允许稍后通过商店继续，不取消待选状态。
      },
    });
    $$('[data-shop-choice]', dom.modalRoot).forEach((button) => {
      button.addEventListener('click', () => {
        const result = kind === 'random'
          ? E.chooseRandomShopOffer(t, button.dataset.shopChoice)
          : E.chooseForgeShard(t, button.dataset.shopChoice, 0);
        if (!result.ok) { toast(result.reason || '无法完成选择'); return; }
        closeModal();
        sfx('gold');
        shopAppRefresh();
        const queuedForge = kind === 'forge' && t.shop && t.shop.forge && t.shop.forge.pending;
        if (queuedForge) setTimeout(() => openShopChoiceModal(t, 'forge'), 0);
      });
    });
    if (kind === 'random') {
      $$('[data-shop-choice-reroll]', dom.modalRoot).forEach((button) => {
        button.addEventListener('click', () => {
          const result = E.rerollShopRandomOffer(t, Number(button.dataset.shopChoiceReroll));
          if (!result.ok) { toast(result.reason || '无法替换'); return; }
          sfx('click');
          openShopChoiceModal(t, 'random');
        });
      });
    }
  }

  function shopRandomTabHtml(t) {
    if (typeof E.shopRandomOffers !== 'function') return '<p class="shop-empty">随机铁砧暂未开放</p>';
    let offer = t.shop.randomOffers;
    if (!offer) { offer = E.shopRandomOffers(t); }
    const hero = shopHeroOf(t);
    const cards = (offer.offers || []).map((id) => {
      const item = itemOf(id);
      if (!item) return '';
      const cost = E.itemCostFor(E.playerTeam(t), item, t, 0);
      const blocked = hero.forgeBlade || hero.gold < cost || hero.items.includes(id) || hero.items.length >= (hero.itemSlots || D.RULES.itemSlots);
      return `<article class="shop-random-card tier-${item.tier || 'basic'}" ${itemTipAttrs(item)}>
        <img src="${item.icon}" alt="">
        <b>${esc(item.name)}</b>
        <p>${item.desc || ''}</p>
        <span class="shop-random-cost">◆ ${U.num(cost)}</span>
        <button class="btn ${blocked ? 'btn-ghost' : 'btn-gold'}" type="button" data-shop-random-buy="${id}" ${blocked ? 'disabled' : ''}>${blocked ? '无法购买' : '购买这件'}</button>
      </article>`;
    }).join('');
    return `
      <div class="shop-random-head">
        <p>随机传奇装备锻造器：花 <b>${U.num(ARENA().LEGENDARY_ANVIL_PRICE)}</b> 金币，随机获得三件装备并选择一件。直接购买时，每件装备按自己的标价收费。</p>
        <button class="btn btn-ghost" type="button" data-shop-random-reroll="1" ${offer.rerolled ? 'disabled' : ''}>${offer.rerolled ? '本轮已重抽' : '↻ 免费重抽一次'}</button>
      </div>
      <div class="shop-random-row">${cards}</div>`;
  }

  function shopForgeTabHtml(t) {
    const hero = shopHeroOf(t);
    const pending = t.shop.forge && t.shop.forge.pending;
    const forgePrice = E.shopPrice(E.playerTeam(t), ARENA().STAT_ANVIL_PRICE, t, 0);
    const mods = Object.keys(hero.forgeMods || {}).filter((key) => hero.forgeMods[key] && statLabel(key)).map((key) => statText(key, hero.forgeMods[key]));
    return `
      <div class="shop-forge-head">
        <p>属性锻造器 <b>${U.num(forgePrice)}</b> 金币：购买后从三种随机属性中选择一项，永久叠加到你的英雄身上。</p>
        <span class="shop-forge-count">已叠加 <b>${hero.forgeCount || 0}</b> 层</span>
      </div>
      ${pending ? `
        <div class="shop-forge-pending"><b>选择一项属性</b><small>三选一 · 属性会一直叠加</small></div>
        <div class="shop-forge-grid">${(pending.offers || []).map((id) => {
          const shard = E.forgeOption(pending, id, E.playerTeam(t));
          if (!shard) return '';
          const tier = ARENA().FORGE_TIERS[shard.tier] || {};
          return `<button class="shop-forge-card tier-${shard.tier}" type="button" data-shop-shard="${id}" style="--shard-color:${tier.color || '#c8d6e5'}">
            <span class="shop-forge-gem">${tier.gem || '◆'}</span>
            <span><small>${esc(tier.name || '属性')}</small><b>${esc(shard.name)}</b><em>${shard.desc}</em></span>
          </button>`;
        }).join('')}</div>` : `
        <button class="shop-forge-buy" type="button" data-shop-forge-buy="1" ${hero.gold >= forgePrice ? '' : 'disabled'}>
          <b>购买属性锻造器 · 三选一</b><span>${U.num(forgePrice)} 金币 · 属性永久叠加</span>
        </button>`}
      <div class="shop-forge-total">
        <span>当前叠加属性</span>
        <p>${mods.length ? mods.join(' · ') : '尚未获得属性锻体'}</p>
      </div>`;
  }

  function shopJuiceTabHtml(t) {
    const hero = shopHeroOf(t);
    const owned = new Set((hero.juices || []).map((juice) => juice.id));
    return `<div class="shop-juice-grid">${ARENA().JUICES.map((juice) => {
      const price = E.itemCostFor(E.playerTeam(t), juice, t, 0);
      const used = owned.has(juice.id);
      const routes = juice.choices
        ? Object.entries(juice.choices).map(([choice, route]) => `<button class="shop-juice-card" type="button" data-shop-juice="${juice.id}:${choice}" ${used || hero.gold < price ? 'disabled' : ''}>
            <img src="${juice.icon}" alt=""><span><b>${esc(juice.name)} · ${esc(route.label)}</b><small>${stripHtml(juice.desc)}</small></span><em>${used ? '已购买' : `◆ ${U.num(price)}`}</em>
          </button>`).join('')
        : `<button class="shop-juice-card" type="button" data-shop-juice="${juice.id}" ${used || hero.gold < price ? 'disabled' : ''}>
            <img src="${juice.icon}" alt=""><span><b>${esc(juice.name)}</b><small>${stripHtml(juice.desc)}</small></span><em>${used ? '已购买' : `◆ ${U.num(price)}`}</em>
          </button>`;
      return routes;
    }).join('')}</div>`;
  }

  function shopOwnedTabHtml(t) {
    const hero = shopHeroOf(t);
    const slots = Array.from({ length: Math.max(hero.itemSlots || D.RULES.itemSlots, hero.items.length) }, (_, slotIndex) => {
      const id = hero.items[slotIndex];
      const item = id ? itemOf(id) : null;
      if (!item) return `<div class="shop-owned-slot is-empty">空装备栏 ${slotIndex + 1}</div>`;
      return `<div class="shop-owned-slot tier-${item.tier || 'basic'}" ${itemTipAttrs(item)}>
        <img src="${item.icon}" alt=""><span><b>${esc(item.name)}</b></span>
        <button class="btn btn-ghost btn-small" type="button" data-shop-sell="${slotIndex}">出售 · ◆ ${U.num(E.sellRefund(item))}</button>
      </div>`;
    }).join('');
    const blade = hero.forgeBlade || (Array.isArray(hero.forgeAmps) && hero.forgeAmps.length);
    const forgeOwned = blade ? (() => {
      const data = ARENA().FORGE_BLADE || { name: '碎片之刃', icon: 'assets/forge-blade.svg' };
      const amps = (hero.forgeAmps || []).map((amp) => `${statLabel(amp.stat)} +${Math.round((amp.pct || 0) * 100)}%`).join(' · ');
      return `<div class="shop-owned-slot is-forge" ${forgeDataAttrs(hero, champOf(hero.champId).name)}>
        <img src="${data.icon}" alt=""><span><b>${esc(data.name)}</b><small>锻体 ${hero.forgeCount || 0} 次${amps ? ` · ${esc(amps)}` : ''} · 不占装备栏</small></span>
      </div>`;
    })() : '';
    return `<div class="shop-owned">
      <header><b>${esc(champOf(hero.champId).name)}（你）</b><span>金币 ◆ ${U.num(hero.gold)} · 只能出售/更换自己英雄的装备</span></header>
      <div class="shop-owned-grid">${slots}${forgeOwned}</div>
    </div>`;
  }

  function renderShopApp() {
    const t = Arena.state.tournament;
    if (!t || !t.shop || !dom.shopAppBody) return;
    const hero = shopHeroOf(t);
    if (dom.shopGold) dom.shopGold.textContent = U.num(hero.gold);
    if (dom.shopLauncherGold) dom.shopLauncherGold.textContent = `◆ ${U.num(hero.gold)}`;
    const tab = 'items';
    $$('[data-shop-tab]', dom.shopAppTabs).forEach((btn) => btn.classList.toggle('is-active', btn.dataset.shopTab === tab));
    if (dom.shopAppHint) {
      dom.shopAppHint.textContent = `个人金币 ◆ ${U.num(hero.gold)} · 未使用的金币保留到下一回合`;
    }
    const body = dom.shopAppBody;
    const oldGrid = $('.shop-item-grid', body);
    if (oldGrid) ui.shop.scrollTop = oldGrid.scrollTop;
    body.innerHTML = shopItemsTabHtml(t);
    const grid = $('.shop-item-grid', body);
    if (grid) grid.scrollTop = ui.shop.scrollTop || 0;
    const potionStock = $('#shop-potion-count');
    if (potionStock) potionStock.innerHTML = shopPotionStockHtml(t, hero);
  }

  function onShopAppClick(event) {
    const t = Arena.state.tournament;
    if (!t || !t.shop) return;
    const potionBtn = event.target.closest('[data-buy-potion]');
    if (potionBtn) {
      const potionId = potionBtn.dataset.buyPotion;
      const result = E.buyPotion(t, potionId, 0);
      if (!result.ok) { toast(result.reason || '无法购买药剂'); return; }
      sfx('gold');
      shopAppRefresh();
      return;
    }
    const roleBtn = event.target.closest('[data-shop-role]');
    if (roleBtn) {
      if (ui.shop.role === roleBtn.dataset.shopRole) return;
      const grid = $('.shop-item-grid', dom.shopAppBody);
      if (grid) grid.scrollTop = 0;
      ui.shop.role = roleBtn.dataset.shopRole || 'all';
      ui.shop.item = null;
      renderShopApp();
      return;
    }
    const randomOpen = event.target.closest('[data-shop-random-open]');
    if (randomOpen) {
      const hero = shopHeroOf(t);
      if (hero.forgeBlade) { toast('碎片之刃生效中，无法购买装备'); return; }
      if (hero.items.length >= (hero.itemSlots || D.RULES.itemSlots)) { toast('装备栏已满，先出售一件装备'); return; }
      const price = E.anvilPrice(E.playerTeam(t), ARENA().LEGENDARY_ANVIL_PRICE, t, 0);
      if (hero.gold < price) { toast(`还差 ${price - hero.gold} 金币`); return; }
      openShopRandomRoleModal(t);
      return;
    }
    const select = event.target.closest('[data-shop-item]');
    if (select && !event.target.closest('[data-shop-buy]')) {
      ui.shop.item = select.dataset.shopItem;
      $('.shop-item-card.is-selected', dom.shopAppBody)?.classList.remove('is-selected');
      select.classList.add('is-selected');
      $('#shop-detail-panel').innerHTML = shopItemDetailHtml(t, ui.shop.item);
      return;
    }
    const buy = event.target.closest('[data-shop-buy]');
    if (buy) {
      const beforeStats = shopLiveStats(t);
      const result = typeof E.buyCatalogItem === 'function'
        ? E.buyCatalogItem(t, buy.dataset.shopBuy)
        : { ok: false, reason: '商店接口未就绪' };
      if (!result.ok) { toast(result.reason || '无法购买'); return; }
      ui.shop.lastGain = shopPurchaseGain(beforeStats, shopLiveStats(t), result.item ? result.item.name : '装备');
      sfx('gold');
      ui.shop.item = buy.dataset.shopBuy;
      shopAppRefresh();
      return;
    }
    const randomBuy = event.target.closest('[data-shop-random-buy]');
    if (randomBuy) {
      const beforeStats = shopLiveStats(t);
      const result = typeof E.buyRandomOffer === 'function'
        ? E.buyRandomOffer(t, randomBuy.dataset.shopRandomBuy)
        : { ok: false, reason: '随机铁砧未就绪' };
      if (!result.ok) { toast(result.reason || '无法购买'); return; }
      ui.shop.lastGain = shopPurchaseGain(beforeStats, shopLiveStats(t), result.item ? result.item.name : '装备');
      sfx('gold');
      shopAppRefresh();
      return;
    }
    const reroll = event.target.closest('[data-shop-random-reroll]');
    if (reroll) {
      const result = typeof E.rerollShopRandomOffers === 'function'
        ? E.rerollShopRandomOffers(t)
        : { ok: false, reason: '随机铁砧未就绪' };
      if (!result.ok) { toast(result.reason || '无法重抽'); return; }
      shopAppRefresh();
      return;
    }
    const forgeBuy = event.target.closest('[data-shop-forge-buy]');
    if (forgeBuy) {
      if (t.shop.forge?.pending) { openShopChoiceModal(t, 'forge'); return; }
      const result = E.buyForgeAnvil(t, 0);
      if (!result.ok) { toast(result.reason || '无法购买属性锻造器'); return; }
      sfx('gold');
      openShopChoiceModal(t, 'forge');
      shopAppRefresh();
      return;
    }
    const shard = event.target.closest('[data-shop-shard]');
    if (shard) {
      const result = E.chooseForgeShard(t, shard.dataset.shopShard, 0);
      if (!result.ok) { toast(result.reason || '无法选择属性'); return; }
      sfx('gold');
      shopAppRefresh();
      if (t.shop?.forge?.pending) setTimeout(() => openShopChoiceModal(t, 'forge'), 0);
      return;
    }
    const juice = event.target.closest('[data-shop-juice]');
    if (juice) {
      const [juiceId, choice] = juice.dataset.shopJuice.split(':');
      const result = E.buyJuice(t, juiceId, choice || null, 0);
      if (!result.ok) { toast(result.reason || '无法购买饮品'); return; }
      sfx('gold');
      shopAppRefresh();
      return;
    }
    const gearSelect = event.target.closest('[data-shop-gear-select]');
    if (gearSelect) {
      ui.shop.sellSlot = Number(gearSelect.dataset.shopGearSelect);
      const detail = $('#shop-detail-panel');
      if (detail && ui.shop.item) detail.innerHTML = shopItemDetailHtml(t, ui.shop.item);
      return;
    }
    const undo = event.target.closest('[data-shop-undo]');
    if (undo) {
      const sale = ui.shop.lastSale;
      if (!sale) return;
      if (sale.tournament !== t || sale.round !== t.round) {
        ui.shop.lastSale = null;
        shopAppRefresh();
        return;
      }
      const result = E.undoSellItem(t, sale.heroIndex ?? 0, sale);
      if (!result.ok) { toast(result.reason || '无法撤回出售'); return; }
      ui.shop.lastSale = null;
      const hero = shopHeroOf(t);
      ui.shop.sellSlot = Math.min(result.slotIndex, Math.max(0, hero.items.length - 1));
      ui.shop.lastGain = null;
      sfx('click');
      toast(`已撤回出售，重新获得【${sale.itemName}】，扣回 ${U.num(sale.refund)} 金币`, 2200);
      shopAppRefresh();
      return;
    }
    const sell = event.target.closest('[data-shop-sell]');
    if (sell) {
      const index = Number(sell.dataset.shopSell);
      const result = E.sellItem(t, 0, index);
      if (!result.ok) { toast(result.reason || '无法出售'); return; }
      const itemName = (result.item && result.item.name) || '装备';
      ui.shop.lastSale = {
        tournament: t, round: t.round, heroIndex: 0, itemId: result.itemId || (result.item && result.item.id),
        itemName, refund: result.refund, slotIndex: result.slotIndex ?? index, wasPrismatic: Boolean(result.wasPrismatic),
      };
      ui.shop.sellSlot = null;
      ui.shop.lastGain = null;
      sfx('gold');
      toast(`已出售【${itemName}】，返还 ${U.num(result.refund)} 金币 · 可点击左侧「撤回」`, 2200);
      shopAppRefresh();
    }
  }

  function bindShopAppEvents() {
    dom.btnShopLauncher && dom.btnShopLauncher.addEventListener('click', () => openShopApp());
    dom.btnShopClose && dom.btnShopClose.addEventListener('click', closeShopApp);
    dom.shopApp.addEventListener('click', event => {
      if (event.target === dom.shopApp) closeShopApp();
    });
    dom.shopAppTabs && dom.shopAppTabs.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-shop-tab]');
      if (!btn) return;
      ui.shop.tab = btn.dataset.shopTab;
      renderShopApp();
    });
    dom.shopAppBody && dom.shopAppBody.addEventListener('click', onShopAppClick);
  }

  function skillHoverHtml(el) {
    const name = el.dataset.skillName || '技能';
    const champ = el.dataset.skillChamp || '';
    const type = el.dataset.skillType === 'summoner' ? '召唤师技能' : '英雄技能';
    const key = el.dataset.skillKey || '';
    const desc = el.dataset.skillDesc || '';
    const icon = el.dataset.skillIcon || champOf(el.dataset.skillOwner)?.cards?.[key]?.icon;
    const art = icon ? `<img src="${esc(icon)}" alt="${esc(name)}">` : '<i>✦</i>';
    return `<div class="hover-tip-head" style="--tip-color:#e6c15a">${art}<div><small>${esc(type)}${key ? ` · ${esc(key)}` : ''}${champ ? ` · ${esc(champ)}` : ''}</small><b>${esc(name)}</b></div></div>
      ${desc ? `<p class="hover-tip-desc">${esc(desc)}</p>` : '<p class="hover-tip-desc">该技能没有更多描述。</p>'}`;
  }

  function statusHoverHtml(el) {
    const name = el.dataset.statusName || '战斗状态';
    const meta = el.dataset.statusMeta || '';
    const turns = el.dataset.statusTurns || '';
    const source = el.dataset.statusSource;
    const desc = el.dataset.statusDesc || '';
    const highlightedSource = source
      ? esc(source).replace(/(剩余\s*\d+\s*回合|\d+\s*回合)/g, '<mark class="hover-tip-turns-inline">$1</mark>')
      : '';
    return `<div class="hover-tip-head" style="--tip-color:#68d8d0"><i>◎</i><div><small>战斗状态${meta ? ` · ${esc(meta)}` : ''}</small><b>${esc(name)}</b></div></div>
      ${turns ? `<p class="hover-tip-turns"><span>剩余时间</span><strong>${esc(turns)}</strong></p>` : ''}
      ${highlightedSource ? `<p class="hover-tip-note"><b>施加来源</b>${highlightedSource}</p>` : ''}
      ${desc ? `<p class="hover-tip-desc">${esc(desc)}</p>` : ''}`;
  }

  function bindHoverTipEvents() {
    // 重绘会移除/替换卡片，此时浏览器不保证触发 mouseout。
    // 只在悬停详情处于打开状态时才按需监测目标节点断开，避免全局 MutationObserver 在战斗重绘时高频触发。
    let hoverObserver = null;
    const syncHoverObserver = () => {
      if (ui.hoverTipOn && !hoverObserver) {
        hoverObserver = new MutationObserver(() => {
          if (!ui.hoverTipOn) { hoverObserver.disconnect(); hoverObserver = null; return; }
          if (!ui.hoverTarget || ui.hoverTarget.isConnected) return;
          if (Number.isFinite(ui.pointerX) && Number.isFinite(ui.pointerY)) {
            const under = document.elementFromPoint(ui.pointerX, ui.pointerY);
            const next = under && under.closest ? under.closest('[data-hover-tip]') : null;
            if (next) { showTipForTarget(next, { clientX: ui.pointerX, clientY: ui.pointerY, target: next }); return; }
          }
          hideHoverTip();
        });
        hoverObserver.observe(dom.app || document.body, { childList: true, subtree: true });
      } else if (!ui.hoverTipOn && hoverObserver) {
        hoverObserver.disconnect();
        hoverObserver = null;
      }
    };
    document.addEventListener('click', () => { hideHoverTip(); syncHoverObserver(); }, true);
    document.addEventListener('scroll', event => {
      // 战报与其他滚动区域的自动跟随不应关闭静止指针下的详情。
      if (event.target === document || event.target.contains?.(ui.hoverTarget)) { hideHoverTip(); syncHoverObserver(); }
    }, true);
    window.addEventListener('blur', () => { hideHoverTip(); syncHoverObserver(); });
    const isChoiceTipSuppressed = (el) => Boolean(el && el.closest && el.closest('.aug-board, .shop-choice-modal, .aug-card'));
    const showTipForTarget = (el, event) => {
      if (isChoiceTipSuppressed(el)) { hideHoverTip(); return; }
      const kind = el.dataset.hoverTip;
      if (kind === 'augment') showHoverTip(augmentHoverHtml(augOf(el.dataset.augId, el.dataset.augRank), el.dataset.augCtx || ''), event);
      else if (kind === 'guest') {
        const guest = cityOf(el.dataset.guestId);
        if (guest) showHoverTip(`<div class="hover-tip-head" style="--tip-color:${guest.color}">
          ${guest.icon ? `<img src="${guest.icon}" alt="">` : `<i>${guest.glyph || '✦'}</i>`}<div><small>已选主宾 · ${esc(guest.subtitle || '主宾')}</small><b>${esc(guest.name)}</b></div>
          </div><p class="hover-tip-desc"><b>主宾效果</b>${esc(guest.effectDescription || guest.desc)}</p>`, event);
      }
      else if (kind === 'augments') showHoverTip(augmentListHoverHtml((el.dataset.augIds || '').split(',').filter(Boolean)), event);
      else if (kind === 'item') showHoverTip(itemHoverHtml(itemOf(el.dataset.itemId)), event);
      else if (kind === 'forge') showHoverTip(forgeHoverHtml(el), event);
      else if (kind === 'skill') showHoverTip(skillHoverHtml(el), event);
      else if (kind === 'status') showHoverTip(statusHoverHtml(el), event);
      syncHoverObserver();
    };
    document.addEventListener('mouseover', (event) => {
      const el = event.target.closest('[data-hover-tip]');
      if (!el) { if (ui.hoverTipOn) { hideHoverTip(); syncHoverObserver(); } return; }
      showTipForTarget(el, event);
    });
    document.addEventListener('mousemove', (event) => {
      ui.pointerX = event.clientX;
      ui.pointerY = event.clientY;
      if (!ui.hoverTipOn) return;
      if (!ui.hoverTarget?.contains(event.target)) {
        // 受击、暴击等动画会让卡片短暂位移；指针仍停在同一详情源上时不打断悬停。
        const next = event.target.closest ? event.target.closest('[data-hover-tip]') : null;
        const sameOwner = next && ui.hoverTarget && next.dataset.hoverTip === ui.hoverTarget.dataset.hoverTip
          && (next.closest('.hero-card') || {}).dataset?.heroUid === (ui.hoverTarget.closest('.hero-card') || {}).dataset?.heroUid;
        if (!sameOwner) { hideHoverTip(); syncHoverObserver(); return; }
        showTipForTarget(next, event);
        return;
      }
      positionHoverTip(event);
    }, { passive: true });
    document.addEventListener('mouseout', (event) => {
      const el = event.target.closest('[data-hover-tip]');
      if (!el) return;
      if (event.relatedTarget && el.contains(event.relatedTarget)) return;
      hideHoverTip();
      syncHoverObserver();
    });
  }

  /* 对战 / 休整 ----------------------------------------------------------- */
  function matchTeamHtml(team, mine) {
    return `
      <div class="duel-team ${mine ? 'is-you' : 'is-foe'}" style="--team-color:${team.color}">
        <header><i>${team.glyph}</i><div><small>${mine ? 'YOUR TEAM' : 'OPPONENT'} · 队伍生命 ${team.hp}</small><b>${esc(team.name)}</b></div><span>${team.wins} 胜 ${team.losses} 负</span></header>
        <div class="duel-heroes">
          ${team.heroes.map((slot, index) => {
            const champ = champOf(slot.champId);
            return `<div class="duel-hero">
              <img class="duel-hero-art" src="${champ.splash}" alt="" style="object-position:${champ.splashPos || '50% 20%'}">
              <div class="duel-hero-face"><img src="${avatarSrc(champ.portrait)}" alt=""><span><b>${esc(champ.name)}</b><small>${esc(mine ? slotOwnerText(team, index) : (D.ROLE_LABEL[(champ.roles || [])[0]] || ''))}</small></span></div>
              <div class="duel-hero-items">${slot.items.map((id) => { const entry = itemOf(id); return entry ? `<img src="${entry.icon}" alt="${esc(entry.name)}" class="${entry.tier === 'prismatic' ? 'is-prismatic' : ''}" ${itemTipAttrs(entry)}>` : ''; }).join('')}</div>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function renderMatchStep(t) {
    const me = E.playerTeam(t);
    const opponent = t.playerMatch && t.playerMatch.opponentId ? E.teamById(t, t.playerMatch.opponentId) : null;
    const map = E.arenaOf(t);
    const city = map && map.city ? map.city : null;
    const A = ARENA();
    dom.prepStage.innerHTML = `
      <div class="duel-board" style="--map-color:${city ? city.color : '#5ea7d8'}">
        <div class="duel-art" style="background-image:url('${city ? city.art : ''}')"></div>
        <div class="duel-stage">
          ${matchTeamHtml(me, true)}
          <div class="duel-vs"><small>ROUND ${String(t.round).padStart(2, '0')}</small><b>VS</b><span>战败扣除 <em>${A.lossFor(t.round)}</em> 队伍生命</span></div>
          ${opponent ? matchTeamHtml(opponent, false) : `<div class="duel-bye"><b>本轮轮空</b><p>存活的队伍是奇数，没有队伍与你对阵。直接进入结算，队伍生命不变。</p></div>`}
        </div>
        <div class="duel-arena">
          <span class="duel-arena-glyph">◈</span>
          <div class="duel-arena-name"><small>ARENA · 擂台</small><h3>${esc(map ? map.name : '斗魂竞技场')}</h3><p>${esc(map ? map.note : '')}</p></div>
          <ul class="duel-rules">
            <li class="${map && map.neutral === 'flower' ? 'is-on' : ''}">✿ ${map && map.neutral === 'flower' ? '本擂台有能量花卉：普攻汲取回血、护盾并返还普攻' : '本擂台没有中立单位'}</li>
            <li>✚ 发起复活后仍可行动，3 个战斗回合后队友站起</li>
            <li class="${t.cityIds.length ? 'is-on' : ''}">◆ 本局主宾：${t.cityIds.length ? t.cityIds.map((id) => esc((cityOf(id) || {}).name)).join('、') : '暂无（第 2 回合开始投票）'}</li>
          </ul>
        </div>
      </div>`;
  }

  function renderRestStep(t) {
    const me = E.playerTeam(t);
    const next = E.roundPlan(t.round + 1);
    const items = me.heroes.reduce((sum, slot) => sum + slot.items.length, 0);
    dom.prepStage.innerHTML = `
      <div class="rest-board">
        <p class="eyebrow">ROUND BREAK</p>
        <h2>本回合没有战斗</h2>
      <p class="rest-copy">检查三人队的海克斯、装备与主宾，准备好后进入第 <b>${t.round + 1}</b> 回合：<b>${next.title.join(' → ')}</b>。</p>
        <ul class="rest-facts">
          <li><b>${E.heroLevel(t)}</b><span>全队等级</span></li>
          <li><b>${me.augments.length}</b><span>海克斯</span></li>
          <li><b>${items}</b><span>装备</span></li>
          <li><b>${t.cityIds.length}</b><span>已选主宾</span></li>
          <li><b>${U.num(me.gold)}</b><span>金币</span></li>
        </ul>
        <p class="rest-loss">${next.battle ? `下个战斗回合战败将扣除 <b>${ARENA().lossFor(t.round + 1)}</b> 点队伍生命。` : '下个回合同样没有战斗。'}</p>
      </div>`;
  }

  /* ---------- 战备推进 ---------------------------------------------------- */
  function queueAdvance(fromStep, delay) {
    clearTimer('prepNext');
    later('prepNext', () => {
      if (ui.screen !== 'screen-prep' || ui.prepStep !== fromStep) return;
      if (prepStepDone(Arena.state.tournament, fromStep)) prepNext();
    }, delay);
  }

  function prepRequiredMissing(t) {
    const plan = prepPlan(t);
    const me = E.playerTeam(t);
    if (plan.steps.includes('city') && t.cityVote && !t.cityVote.done) return 'city';
    if (plan.steps.includes('augment') && t.augment && !t.augment.picked) return 'augment';
    if (plan.steps.includes('augment') && t.bonusAugment && !t.bonusAugment.picked) return 'augment';
    if (plan.steps.includes('craft') && t.craft && !t.craft.picked) return 'craft';
    if (plan.prismatic && t.prismatic && !t.prismatic.done) return 'prismatic';
    if (t.shop?.forge?.pending || t.shop?.randomOffers?.pending) return 'shop';
    return null;
  }

  function prepNext() {
    const t = Arena.state.tournament;
    if (!t || t.phase === 'over' || t.battle || ui.screen !== 'screen-prep') return;
    clearPrepAuto();
    const plan = prepPlan(t);
    const steps = plan.steps;
    const index = steps.indexOf(ui.prepStep);
    const step = ui.prepStep;
    if (step === 'city' && t.cityVote && !t.cityVote.done) {
      if (t.cityVote.mine === null || t.cityVote.mine === undefined) {
        toast('请先选择一位主宾投票，或点击「弃权」');
        return;
      }
      if (linkIsGuest()) {
        // 客机不能自行结算主宾投票：把自己的票同步给房主，待所有真人投票后由房主统一揭晓。
        flushGuestSeatSync();
        if (dom.prepStage) renderCityStep(t);
        return;
      }
      if (typeof E.cityVoteAllVoted === 'function' && !E.cityVoteAllVoted(t)) {
        refreshPrep();
        broadcastHostPrepStateNow('city-wait');
        toast('已投票，等待其他真人完成主宾投票…', 2400);
        return;
      }
      const result = E.confirmCityVote(t);
      if (!result.ok) { toast(result.reason || '投票失败'); return; }
      if (result.votedByMe) sfx('gold');
      refreshPrep();
      broadcastHostPrepStateNow('city-done');
      toast(`主宾投票：【${result.city.name}】当选（${result.tally[result.winner]} / ${result.total} 票）`, 3600);
      return;
    }
    if (step === 'craft' && !t.craft?.picked) return;
    if (step === 'prismatic' && t.prismatic && !t.prismatic.done) {
      toast('先从棱彩装备铁砧选择一件装备');
      return;
    }
    if (step === 'augment' && plan.steps.includes('augment')
      && ((t.augment && !t.augment.picked) || (t.bonusAugment && !t.bonusAugment.picked))) {
      toast('先选择一个海克斯');
      return;
    }
    if (step === 'match') {
      if (E.pendingGuestChoices(t).length) { openGuestChoiceModal(t, E.pendingGuestChoices(t)[0].key); return; }
      const missing = prepRequiredMissing(t);
      if (missing) {
        if (missing === 'shop') {
          toast('补给商店里还有未领取的锻造器：先完成三选一，再进入战斗。', 3000);
          openShopApp('items');
          return;
        }
        const message = { city: '主宾投票还没结束，先完成投票或弃权', augment: '先选择一个海克斯强化', craft: '先完成制作阶段', prismatic: '先选择一件棱彩装备' };
        toast(message[missing] || '先完成战备选择');
        prepGoStep(missing);
        return;
      }
      if (linkIsGuest()) {
        if (t.humanFinished && t.humanFinished[0]) {
          toast('你已完成战备，等待队友完成…', 2000);
          return;
        }
        t.humanFinished = t.humanFinished || {};
        t.humanFinished[0] = true;
        ui.linkGuestWaitingBattle = true;
        flushGuestSeatSync();
        sfx('gold');
        showLinkWaitScreen('已准备，等待队友完成战备…', '所有真人完成战备后将自动进入战斗');
        return;
      }
      if (!linkIsGuest() && prepGuestSeatIndexInHost(t) >= 0) {
        t.humanFinished = t.humanFinished || {};
        if (t.humanFinished[0]) return;
        t.humanFinished[0] = true;
        prepApplyingRemote = true;
        try { refreshPrep(); } finally { prepApplyingRemote = false; }
        broadcastHostPrepStateNow('host-ready');
        if (typeof E.humanSeatsOf === 'function' && (E.humanSeatsOf(t) || []).every((index) => Boolean(t.humanFinished[index]))) {
          startBattleFromPrep();
        } else {
          sfx('card');
          toast('你已完成战备，等待队友完成战备…', 2600);
        }
        return;
      }
      startBattleFromPrep();
      return;
    }
    if (step === 'next') {
      E.finishRoundForPlayer(t);
      if (t.phase === 'over') { showResultScreen(Arena.state.lastResult || { over: true, round: t.round }); return; }
      showPrep();
      return;
    }
    const next = steps[index + 1];
    if (next) prepGoStep(next);
  }

  // 手动完成当前选择后立即进入下一步，避免旧的 800ms 倒计时重绘出“强化阶段已完成。”或已选装备的过渡画面。
  function advanceCompletedPrep(step) {
    const t = Arena.state.tournament;
    if (!t || !prepStepDone(t, step)) return false;
    clearTimer('prepNext');
    prepNext();
    return true;
  }

  function onPrepStageClick(event) {
    const t = Arena.state.tournament;
    if (!t || ui.screen !== 'screen-prep' || t.humanFinished?.[0]) return;
    const el = event.target.closest('[data-city],[data-city-abstain],[data-prismatic],[data-prismatic-reroll],[data-craft],[data-craft-shard],[data-craft-plan],[data-craft-remove],[data-craft-confirm-augment],[data-aug],[data-aug-level],[data-aug-anvil],[data-aug-replace],[data-reroll],[data-item],[data-buy],[data-buyer],[data-reroll-shop],[data-forge-buy],[data-forge],[data-buy-juice],[data-greed-augment],[data-broken-augment],[data-ornn-buy]');
    if (!el || el.disabled) return;
    if (el.dataset.city || el.hasAttribute('data-city-abstain')) {
      if (ui.prepStep !== 'city' || !t.cityVote || t.cityVote.done) return;
      if (t.cityVote.mine !== null && t.cityVote.mine !== undefined) return;
      const cityId = el.dataset.city || '';
      const cast = E.castCityVote(t, cityId, 0);
      if (!cast.ok) { toast(cast.reason || '无法投票'); return; }
      sfx('gold');
      prepNext();
    } else if (el.dataset.prismaticReroll != null) {
      const result = E.rerollPrismaticOption(t, el.dataset.prismaticReroll);
      if (!result.ok) { toast(result.reason || '无法重抽这个棱彩选项'); return; }
      sfx('gold');
      refreshPrep();
    } else if (el.dataset.prismatic) {
      const result = E.choosePrismaticItem(t, el.dataset.prismatic);
      if (!result.ok) { toast(result.reason || '无法选择这件棱彩装备'); return; }
      sfx('gold');
      if (!advanceCompletedPrep('prismatic')) refreshPrep();
    } else if (el.dataset.craftShard || el.dataset.craft) {
      const result = E.chooseCraftShard(t, el.dataset.craftShard || el.dataset.craft, 0);
      if (!result.ok) { toast(result.reason || '无法完成制作'); return; }
      sfx('gold');
      if (!advanceCompletedPrep('craft')) refreshPrep();
    } else if (el.dataset.craftPlan) {
      const result = E.chooseCraftPlan(t, el.dataset.craftPlan);
      if (!result.ok) { toast(result.reason || '无法选择制作方案'); return; }
      if (!advanceCompletedPrep('craft')) refreshPrep();
    } else if (el.dataset.craftRemove) {
      t.craft.removeId = el.dataset.craftRemove;
      t.craft.upgradeIds = [];
      refreshPrep();
    } else if (el.hasAttribute('data-craft-confirm-augment')) {
      const result = E.chooseCraftPlan(t, 'augment-levels', t.craft.removeId);
      if (!result.ok) { toast(result.reason || '无法升级强化'); return; }
      if (!advanceCompletedPrep('craft')) refreshPrep();
    } else if (el.dataset.augReplace) {
      const result = E.beginAugmentReplacement(t, el.dataset.augReplace);
      if (result.pending) return;
      if (!result.ok) { toast(result.reason || '无法替换海克斯'); return; }
      sfx('card');
      refreshPrep();
    } else if (el.dataset.augLevel) {
      const result = E.pickAugmentLevel(t, el.dataset.augLevel, el.dataset.augSource);
      if (!result.ok) { toast(result.reason || '无法升级海克斯'); return; }
      sfx('gold');
      if (!advanceCompletedPrep('augment')) refreshPrep();
    } else if (el.dataset.augAnvil) {
      const result = E.pickAugmentAnvil(t, el.dataset.augAnvil, 0);
      if (!result.ok) { toast(result.reason || '无法选择属性'); return; }
      sfx('gold');
      if (!advanceCompletedPrep('augment')) refreshPrep();
    } else if (el.hasAttribute('data-greed-augment')) {
      const result = E.pickGreedAugment(t);
      if (!result.ok) { toast(result.reason || '无法领取贪欲强化'); return; }
      sfx('gold');
      refreshPrep();
      if (result.forgeChoice && t.shop?.forge?.pending) openShopChoiceModal(t, 'forge');
    } else if (el.hasAttribute('data-broken-augment')) {
      const result = E.pickBrokenAugment(t);
      if (!result.ok) { toast(result.reason || '无法领取破碎强化'); return; }
      sfx('gold');
      refreshPrep();
    } else if (el.dataset.ornnBuy) {
      if (linkIsGuest()) {
        void linkSend('prep_shared', { action: 'ornn_buy', itemId: el.dataset.ornnBuy });
        return;
      }
      const result = E.buyOrnnPrismatic(t, el.dataset.ornnBuy, 0);
      if (!result.ok) { toast(result.reason || '无法购买棱彩装备'); return; }
      sfx('gold');
      refreshPrep();
      broadcastHostPrepStateNow('ornn');
    } else if (el.dataset.aug) {
      const result = el.dataset.augSource === 'bonus'
        ? E.pickBonusAugment(t, el.dataset.aug)
        : E.pickAugment(t, el.dataset.aug);
      if (!result.ok) { toast(result.reason || '无法选择'); return; }
      sfx('gold');
      if (!advanceCompletedPrep('augment')) refreshPrep();
      if (result.forgeChoice && t.shop?.forge?.pending) {
        const pending = t.shop.forge.pending;
        if (pending.source === 'augment') setTimeout(() => openShopChoiceModal(t, 'forge'), 0);
      }
    } else if (el.dataset.reroll != null) {
      const result = E.rerollAugment(t, Number(el.dataset.reroll), el.dataset.rerollSource);
      if (!result.ok) { toast(result.reason || '无法替换'); return; }
      sfx('card');
      refreshPrep();
    } else if (el.dataset.buyJuice) {
      const [juiceId, choice] = el.dataset.buyJuice.split(':');
      const result = E.buyJuice(t, juiceId, choice || null, 0);
      if (!result.ok) { toast(result.reason || '无法购买饮品'); return; }
      sfx('gold');
      refreshPrep();
    } else if (el.dataset.item) {
      ui.shop.item = el.dataset.item;
      refreshPrep();
    } else if (el.dataset.buyer != null) {
      ui.shop.hero = Number(el.dataset.buyer);
      if (t.shop.forge.pending) t.shop.forge.pending.heroIndex = ui.shop.hero;
      refreshPrep();
    } else if (el.dataset.buy) {
      ui.shop.item = el.dataset.buy;
      buyShopItem();
    } else if (el.hasAttribute('data-forge-buy')) {
      buyForge();
    } else if (el.dataset.forge) {
      const result = E.chooseForgeShard(t, el.dataset.forge, ui.shop.hero == null ? 0 : ui.shop.hero);
      if (!result.ok) { toast(result.reason || '无法锻体'); return; }
      const champ = champOf(E.playerTeam(t).heroes[result.heroIndex].champId);
      sfx('gold');
      refreshPrep();
      if (t.shop?.forge?.pending) setTimeout(() => openShopChoiceModal(t, 'forge'), 0);
    } else if (el.dataset.rerollShop) {
      rerollShelf();
    }
  }

  function onPrepSquadClick(event) {
    const t = Arena.state.tournament;
    if (!t || ui.screen !== 'screen-prep') return;
    const toggle = event.target.closest('[data-stats-toggle]');
    if (toggle) {
      ui.statsDetail = !ui.statsDetail;
      refreshPrep();
      return;
    }
    const guestOpen = event.target.closest('[data-guest-open]');
    if (guestOpen) {
      openGuestChoiceModal(t, guestOpen.dataset.guestOpen);
      return;
    }
    const tahmOpen = event.target.closest('[data-tahm-open]');
    if (tahmOpen) {
      openTahmModal(t);
      return;
    }
    const guestChoice = event.target.closest('[data-guest-choice]');
    if (guestChoice) {
      const [key, value] = guestChoice.dataset.guestChoice.split(':');
      if (linkIsGuest()) {
        void linkSend('prep_shared', { action: 'guest_choice', key, value });
        return;
      }
      const result = E.chooseGuestChoice(t, key, value, 0);
      if (!result.ok) { toast(result.reason || '无法选择主宾路线'); return; }
      sfx('gold');
      refreshPrep();
      broadcastHostPrepStateNow('guest-choice');
      return;
    }
    const tahm = event.target.closest('[data-tahm-deal]');
    if (tahm) {
      if (linkIsGuest()) {
        void linkSend('prep_shared', { action: 'tahm_deal', choice: tahm.dataset.tahmDeal });
        return;
      }
      const result = E.tahmDeal(t, tahm.dataset.tahmDeal);
      if (!result.ok) { toast(result.reason || '无法进行恶魔交易'); return; }
      sfx('gold');
      refreshPrep();
      broadcastHostPrepStateNow('tahm');
      return;
    }
    const potion = event.target.closest('[data-buy-potion]');
    if (potion) {
      const result = E.buyPotion(t, potion.dataset.buyPotion, 0);
      if (!result.ok) { toast(result.reason || '无法购买药剂'); return; }
      sfx('gold');
      refreshPrep();
      return;
    }
    const sell = event.target.closest('[data-sell]');
    if (sell) {
      const [heroIndex, slotIndex] = sell.dataset.sell.split(':').map(Number);
      sellSquadItem(heroIndex, slotIndex);
      return;
    }
    const hero = event.target.closest('[data-squad-hero]');
    if (hero && t.shop) {
      openShopApp('items');
    }
  }

  function onPrepMatchupClick(event) {
    const el = event.target.closest('[data-foe-stats]');
    if (!el) return;
    showFoeStats(el.dataset.foeStats);
  }

  /* ======================================================================
     BATTLE — 3v3 斗魂擂台
     ====================================================================== */
  function startBattleFromPrep() {
    const t = Arena.state.tournament;
    if (!t || t.battle || ui.screen !== 'screen-prep') return;
    if (t.departedSeat > 0) giveSeatToAi(t, t.departedSeat);
    clearTimeout(prepHostBroadcastTimer);
    prepHostBroadcastTimer = null;
    clearPrepTimers();
    sendingBattle = null;
    linkBattleSyncPending = false;
    if (linkBattleSyncTimer) { clearTimeout(linkBattleSyncTimer); linkBattleSyncTimer = null; }
    if (dom.shopApp && !dom.shopApp.hidden) {
      dom.shopApp.hidden = true;
      const prepScreen = $('#screen-prep');
      if (prepScreen) prepScreen.inert = false;
    }
    if (dom.modalRoot && !dom.modalRoot.hidden && typeof closeModal === 'function') closeModal();
    E.aiBuyItems(t);
    const battle = E.startPlayerBattle(t);
    if (!battle) { resolveByeRound(); return; }
    Arena.state.battle = battle;
    Arena.state.lastResult = null;
    ui.lastRenderedLogId = null;
    ui.battleRunning = false;
    setAuto(false);
    startLoading(battle);
  }

  function resolveByeRound() {
    const t = Arena.state.tournament;
    if (!t) return;
    clearPrepTimers();
    const result = E.resolveBye(t);
    Arena.state.lastResult = result;
    continueAfterMainBattle(t, result);
  }

  function spectatorPanelEl() {
    return dom.battleSpectatorPanel || $('#battle-spectator-panel');
  }

  function clampSpectatorPanel(left, top) {
    const panel = spectatorPanelEl();
    const rect = panel ? panel.getBoundingClientRect() : { width: 260, height: 60 };
    const width = Math.max(180, rect.width || 260);
    const height = Math.max(48, rect.height || 60);
    const reservedHeight = panel && panel.classList.contains('is-collapsed') ? Math.min(height, 72) : height;
    return {
      left: U.clamp(left, 4, Math.max(4, window.innerWidth - width - 4)),
      top: U.clamp(top, 4, Math.max(4, window.innerHeight - reservedHeight - 4)),
    };
  }

  function applySpectatorPanelState() {
    const panel = spectatorPanelEl();
    if (!panel) return;
    const collapsed = Boolean(ui.spectatorPanelCollapsed);
    panel.classList.toggle('is-collapsed', collapsed);
    const toggle = $('#btn-spectator-collapse', panel);
    if (toggle) {
      toggle.textContent = collapsed ? '＋' : '—';
      toggle.title = collapsed ? '展开其他队伍对局面板' : '最小化面板';
      toggle.setAttribute('aria-expanded', String(!collapsed));
    }
    if (ui.spectatorPanelPos) {
      const pos = clampSpectatorPanel(Number(ui.spectatorPanelPos.left) || 0, Number(ui.spectatorPanelPos.top) || 0);
      ui.spectatorPanelPos = pos;
      panel.style.position = 'fixed';
      panel.style.left = `${pos.left}px`;
      panel.style.top = `${pos.top}px`;
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
    } else {
      panel.style.position = '';
      panel.style.left = '';
      panel.style.top = '';
      panel.style.right = '';
      panel.style.bottom = '';
    }
  }

  function bindSpectatorPanelControls() {
    const panel = spectatorPanelEl();
    if (!panel || panel.dataset.controlsBound === '1') return;
    panel.dataset.controlsBound = '1';
    const head = $('.spectator-panel-head', panel);
    const toggle = $('#btn-spectator-collapse', panel);
    const reset = $('#btn-spectator-reset', panel);
    if (toggle) {
      toggle.addEventListener('click', (event) => {
        event.stopPropagation();
        ui.spectatorPanelCollapsed = !ui.spectatorPanelCollapsed;
        applySpectatorPanelState();
      });
    }
    if (reset) {
      reset.addEventListener('click', (event) => {
        event.stopPropagation();
        ui.spectatorPanelCollapsed = false;
        ui.spectatorPanelPos = null;
        applySpectatorPanelState();
      });
    }
    if (!head) return;
    let drag = null;
    head.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || event.target.closest('button')) return;
      const rect = panel.getBoundingClientRect();
      panel.style.position = 'fixed';
      panel.style.left = `${rect.left}px`;
      panel.style.top = `${rect.top}px`;
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
      drag = { pointerId: event.pointerId, dx: event.clientX - rect.left, dy: event.clientY - rect.top };
      panel.classList.add('is-dragging');
      try { head.setPointerCapture(event.pointerId); } catch (_) {}
      event.preventDefault();
    });
    head.addEventListener('pointermove', (event) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const pos = clampSpectatorPanel(event.clientX - drag.dx, event.clientY - drag.dy);
      panel.style.left = `${pos.left}px`;
      panel.style.top = `${pos.top}px`;
      ui.spectatorPanelPos = pos;
    });
    const endDrag = (event) => {
      if (!drag) return;
      const pointerId = drag.pointerId;
      drag = null;
      panel.classList.remove('is-dragging');
      try { head.releasePointerCapture(pointerId); } catch (_) {}
    };
    head.addEventListener('pointerup', endDrag);
    head.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', () => {
      if (ui.spectatorPanelPos) applySpectatorPanelState();
    });
  }

  function enterBattle(battle) {
    clearPrepTimers();
    showScreen('screen-battle');
    dom.battleFx?.replaceChildren();
    const arena = battle.arena || null;
    const city = arena ? arena.city : null;
    const mapName = arena ? arena.name : '斗魂竞技场';
    const guestMode = linkIsGuest();
    if (guestMode) {
      const selfId = linkSelfId();
      battle.playerHero = battle.allies.find((hero) => hero.clientId === selfId || (hero.owner && hero.owner.clientId === selfId))
        || battle.allies.find((hero) => hero.isPlayer) || battle.allies[0] || null;
    } else {
      battle.playerHero = battle.allies.find((hero) => hero.isPlayer) || null;
    }
    ui.selectedBattleHeroUid = battle.playerHero ? battle.playerHero.uid : (battle.allies[0] && battle.allies[0].uid) || null;
    ui.timeoutAutoToastUid = null;
    const roundTag = `第 ${battle.tournamentRound || 1} 回合`;
    if (dom.battleArenaName) dom.battleArenaName.textContent = 'SOUL ARENA';
    if (dom.battleArt) dom.battleArt.style.backgroundImage = `url('${arena ? arena.art : (city ? city.art : battle.enemies[0].champ.splash)}')`;
    // 「第 X 回合 · 地图」移到中央 ROUND 徽记正下方；旧顶部位置留空。
    const coreLocation = document.getElementById('battle-core-location');
    if (coreLocation) {
      coreLocation.textContent = `${roundTag} · ${mapName}`;
      coreLocation.style.setProperty('--city-color', city?.color || '#c8aa6e');
    }
    if (dom.battleCity) dom.battleCity.innerHTML = '';
    if (dom.btnBattleAuto) dom.btnBattleAuto.hidden = Boolean(battle.spectator);
    if (dom.btnBattleSpeed) dom.btnBattleSpeed.hidden = Boolean(battle.spectator || guestMode || linkIsHost());
    const targetPool = battle.playerHero ? C.enemiesOf(battle, battle.playerHero) : battle.enemies;
    if (!battle.focusUid || !targetPool.some((hero) => hero.uid === battle.focusUid && hero.alive)) {
      const first = targetPool.find((hero) => hero.alive);
      battle.focusUid = first ? first.uid : null;
    }
    if (dom.battleSpectatorPanel) dom.battleSpectatorPanel.hidden = !battle.spectator;
    bindSpectatorPanelControls();
    applySpectatorPanelState();
    const battleScreen = $('#screen-battle');
    if (battleScreen) battleScreen.classList.toggle('is-spectating', Boolean(battle.spectator));
    renderBattleHeader(battle);
    if (battle.spectator) {
      clearTimer('intro');
      if (dom.battleIntro) dom.battleIntro.hidden = true;
    } else {
      renderBattleIntro(battle, mapName);
    }
    // 新一场战斗：重置各区域缓存，避免沿用上一场战斗的 DOM 签名。
    for (const el of [dom.playerHand, dom.combatLog, dom.battleTeams, dom.neutralUnit, dom.centerVs, dom.potionRack, dom.handHero, dom.battleHeroStats, dom.reviveOptions]) {
      if (el) { el._markup = ''; el._handKey = ''; el._baseMarkup = undefined; }
    }
    if (!guestMode && !battle.spectator) {
      battle.busy = true;
      if (linkIsHost() && battle.allies.some(linkIsRemoteHuman)) openDuel(battle);
    }
    renderBattle(true);
    if (!battle.spectator && !guestMode) {
      startParallelSpectatorClock(Arena.state.tournament);
      later('battleResume', () => { if (Arena.state.battle === battle && !battle.serverStage) resumeBattle(); }, 1400);
    }
  }

  function renderBattleIntro(battle, mapName) {
    if (!dom.battleIntro) return;
    dom.battleIntro.hidden = false;
    if (dom.battleIntroKicker) dom.battleIntroKicker.textContent = `ROUND ${String(battle.tournamentRound).padStart(2, '0')} · SOUL ARENA`;
    if (dom.battleIntroTitle) dom.battleIntroTitle.textContent = `${battle.playerTeamName} VS ${battle.opponentName}`;
    if (dom.battleIntroArena) dom.battleIntroArena.textContent = mapName || '斗魂竞技场';
    if (dom.battleIntroDuel) {
      dom.battleIntroDuel.innerHTML = battle.allies.map((hero, index) => `
        <div class="intro-side ${hero.isPlayer ? '' : 'is-small'}"><img src="${avatarSrc(hero.champ.portrait)}" alt=""><span>${esc(hero.name)}</span></div>
      `).join('') + '<b class="intro-vs">VS</b>' + battle.enemies.map((hero) => `
        <div class="intro-side is-small is-enemy"><img src="${avatarSrc(hero.champ.portrait)}" alt=""><span>${esc(hero.name)}</span></div>
      `).join('');
    }
    later('intro', () => { if (dom.battleIntro) dom.battleIntro.hidden = true; }, 1500);
  }

  const ANIVIA_EGG_SPLASH = 'assets/splash/anivia_egg.png';
  const ANIVIA_EGG_PORTRAIT = 'assets/champions/anivia_egg.png';
  const isAniviaEgg = (hero) => Boolean(hero && hero.champId === 'anivia' && hero.flags && hero.flags.aniviaEgg);

  function heroCardHtml(hero) {
    const resource = C.resourceBar(hero);
    const sideClass = hero.isPlayer ? 'is-player is-you' : hero.side === 'ally' ? 'is-ally' : 'is-enemy';
    const egg = isAniviaEgg(hero);
    return `
      <article class="hero-card ${sideClass} ${egg ? 'is-egg' : ''}" data-hero-uid="${hero.uid}" aria-label="${esc(hero.name)} 的属性">
        <div class="hero-art"><img src="${egg ? ANIVIA_EGG_SPLASH : hero.champ.splash}" alt="${egg ? '凤凰蛋' : esc(hero.name)}" style="object-position:${egg ? '50% 50%' : (hero.champ.splashPos || '50% 20%')}"></div>
        <div class="hero-shade"></div>
        ${hero.side === 'enemy' ? '<div class="hero-topline"><span class="target-flag" hidden>✦ 集火</span></div>' : ''}
        <div class="hero-bottom">
        <div class="hero-name-row"><h3>${esc(hero.name)}</h3><span class="hero-level">LV.${hero.level || 1}</span>${hero.isPlayer ? '<span class="hero-you-badge">你</span>' : ''}</div>
          <p class="hero-title">${esc(hero.champ.title)}</p>
          <div class="hero-bars">
            <div class="hp-labels"><span class="hp-text">${Math.round(hero.hp)} / ${Math.round(hero.maxHp)}</span><small>生命</small></div>
            <div class="hp-track" role="progressbar" aria-label="${esc(hero.name)} 生命值" aria-valuemin="0" aria-valuenow="${Math.max(0, Math.round(hero.hp))}" aria-valuemax="${Math.round(hero.maxHp)}">
              <i class="hp-loss-fill" aria-hidden="true"></i>
              <i class="hp-fill" style="width:${U.pct(hero.hp, hero.maxHp)}%"></i>
            </div>
            <div class="shield-track"><i class="shield-fill" style="width:${U.pct(hero.shield, hero.maxHp)}%"></i></div>
            ${resource ? `<div class="mana-labels"><span class="mana-text">${Math.round(resource.value)} / ${resource.max}</span><small>${resource.name}${resource.regen ? ' · 每回合 +' + Math.round(resource.regen) : ''}</small></div>
            <div class="mana-track" role="progressbar" data-resource="${resource.name}" aria-label="${esc(hero.name)} ${resource.name}" aria-valuemin="0" aria-valuenow="${Math.round(resource.value)}" aria-valuemax="${resource.max}">
              <i class="mana-fill" style="width:${U.pct(resource.value, resource.max)}%"></i>
            </div>` : ''}
          </div>
        </div>
        <span class="down-stamp" hidden></span>
      </article>`;
  }

  function heroGearIconsHtml(hero) {
    const owned = (hero.items || []).map((id) => itemOf(id)).filter(Boolean);
    const cells = Array.from({ length: 6 }, (_, index) => {
      const item = owned[index];
      if (!item) return `<span class="relic is-empty-gear" aria-hidden="true" data-gear-slot="${index + 1}"></span>`;
      return `<span class="relic ${item.tier === 'prismatic' ? 'is-prismatic' : ''}" ${itemTipAttrs(item)}><img src="${item.icon}" alt=""></span>`;
    }).join('');
    const extras = [];
    (hero.juices || []).forEach(({ id, choice }) => {
      const juice = ARENA().JUICE_BY_ID[id];
      const route = juice && choice && juice.choices ? juice.choices[choice] : null;
      if (juice) extras.push(`<span class="relic is-juice" title="${esc(`${juice.name}${route ? ` · ${route.label}` : ''}：${stripHtml(juice.desc)}`)}"><img src="${juice.icon}" alt=""></span>`);
    });
    const forge = forgeRelicHtml(hero, hero.name);
    if (forge) extras.push(forge);
    return {
      grid: `<div class="battle-hero-meta-icons is-gear-icons is-gear-grid">${cells}</div>`,
      side: extras.length ? `<div class="battle-hero-meta-icons is-gear-extra">${extras.join('')}</div>` : '',
    };
  }

  function heroAugmentIconsHtml(hero) {
    const parasite = hero.parasiteMutation;
    return (hero.augments || []).map(id => augOf(id, hero.augmentLevels?.[id])).filter(Boolean)
      .map(aug => {
        const fromParasite = Boolean(parasite && parasite.to === aug.id);
        const ctx = fromParasite ? '由【寄生突变】临时突变而来' : '';
        return `<span class="relic is-augment tier-${esc(aug.tier || 'silver')} ${fromParasite ? 'is-parasite-mutated' : ''}" ${augTipAttrs(aug, ctx)}>
          <img src="${aug.icon}" alt="${esc(aug.name)}"><b>${aug.level}</b>${fromParasite ? '<i class="aug-parasite-mark" aria-label="由寄生突变而来">寄</i>' : ''}
        </span>`;
      }).join('');
  }

  function battleHeroSlotHtml(hero) {
    const sideClass = hero.side === 'enemy' ? 'is-enemy-slot' : 'is-ally-slot';
    const companionClass = hero.isClone ? 'is-companion-slot is-clone-slot' : hero.isPet ? 'is-companion-slot is-pet-slot' : '';
    const gear = heroGearIconsHtml(hero);
    const augments = heroAugmentIconsHtml(hero);
    return `<div class="battle-hero-slot ${sideClass} ${companionClass}" data-battle-hero-uid="${esc(hero.uid)}"${hero.isClone || hero.isPet ? ` data-companion-uid="${esc(hero.uid)}"` : ''}>
      ${heroCardHtml(hero)}
      <aside class="battle-hero-meta" data-hero-info-uid="${esc(hero.uid)}" aria-label="${esc(hero.name)} 的装备、海克斯与状态">
        <div class="battle-hero-meta-loadout">
          <section class="battle-hero-meta-section is-gear-section">
            <b class="battle-hero-meta-label">装备</b>
            <div class="battle-hero-gear-layout">${gear.grid}${gear.side}</div>
          </section>
          <section class="battle-hero-meta-section is-augment-section">
            <b class="battle-hero-meta-label">海克斯</b>
            <div class="battle-hero-meta-icons is-augment-icons">${augments || '<span class="battle-hero-meta-empty">无</span>'}</div>
          </section>
        </div>
        <section class="battle-hero-meta-section is-status-section">
          <b class="battle-hero-meta-label">状态</b>
          <div class="hero-statuses battle-hero-meta-statuses"></div>
        </section>
        ${hero.side === 'enemy' ? '<div class="hero-intent" hidden></div>' : ''}
      </aside>
    </div>`;
  }

  const BUFF_LABEL = {
    ad: '攻', ap: '法', armor: '甲', mr: '抗', hit: '命中', dodge: '闪避', crit: '暴',
    critDmg: '暴伤', dmgAmp: '增伤', lifesteal: '吸血', omnivamp: '全能',
    dmgReducePct: '减伤', adPct: '攻击', armorPct: '护甲', mrPct: '魔抗',
  };

  const BUFF_DESC = {
    ad: '攻击力提高。', ap: '法术强度提高。', armor: '护甲提高。', mr: '魔法抗性提高。',
    hit: '命中率提高，攻击更难被闪避。', dodge: '闪避率提高，更容易躲开物理攻击。',
    crit: '暴击率提高。', critDmg: '暴击伤害提高。', dmgAmp: '造成的伤害提高。',
    lifesteal: '物理伤害吸血提高。', omnivamp: '全能吸血提高。',
    dmgReducePct: '受到的伤害降低。',
  };

  function buffSourceText(buff) {
    const sourceName = buff && buff.sourceName ? String(buff.sourceName) : '';
    const skillName = buff && buff.sourceSkill ? String(buff.sourceSkill) : '';
    if (!sourceName && !skillName) return '来源未知';
    const same = !skillName || skillName === sourceName;
    return `来自 ${sourceName || '未知'}${same ? '' : `的【${skillName}】`}`;
  }

  const STATUS_SHORT_NAME = {
    '弗雷尔卓德的召唤': '雪人召唤',
    '阿木木的愤怒': '木木之怒',
    '鲜血追猎': '血猎',
    '反击风暴': '反击',
    '动力冲刺': '冲刺',
    '尖刺防御': '尖刺',
    '疯狂药剂': '药剂',
    '法术屏障': '法盾',
    '强力粘胶': '粘胶',
    '寒冰屏障': '冰墙',
    '狂乱嘲讽': '嘲讽',
    '射手专注': '专注',
    '火力全开': '火力',
    '无情连打': '连打',
    '武器大师': '武神',
    '恐惧之刺': '恐刺',
    '三重爪击': '三爪',
    '无极剑道': '剑道',
    '高原血统': '血统',
    '星火符刃': '符刃',
    '圣裁之刻': '圣裁',
    '新月护卫': '护卫',
    '活力焕发': '焕发',
    '蓄力一击': '蓄力',
    '憎恨之刺': '憎刺',
    '爆炸火花': '火花',
    '无尽怒火': '怒火',
    '复活符文': '复生',
    '远祖嗥叫': '嗥叫',
    '不可选取': '免选',
  };

  function shortStatusLabel(name) {
    const text = String(name || '').trim();
    if (STATUS_SHORT_NAME[text]) return STATUS_SHORT_NAME[text];
    if (text.length <= 4) return text;
    return text.slice(0, 4);
  }

  function statusChips(hero) {
    const statusHtml = D.STATUS_KEYS.map((key) => {
      const value = hero.statuses[key] || 0;
      if (!value) return '';
      const status = D.STATUSES[key];
      // 显示状态来源：谁（哪个英雄 / 哪个技能）施加的。
      const origin = (hero.statusMeta && hero.statusMeta[key]) || null;
      const sourceName = origin && (origin.sourceName || origin.sourceChampName) ? (origin.sourceName || origin.sourceChampName) : '';
      const skillName = origin && origin.sourceSkillName ? origin.sourceSkillName : '';
      const sameAsOwner = !skillName || skillName === sourceName || skillName === origin.sourceChampName;
      const sourceSkill = sameAsOwner ? '' : `的【${skillName}】`;
      const sourceText = sourceName ? `来自 ${sourceName}${sourceSkill}` : '来源未知';
      const effect = C.statusEffect(hero, key);
      const pct = Number((effect * 100).toFixed(2)) + '%';
      const slowPct = Math.min(5, Number(value) || 0) * 10;
      const aggregate = {
        weak: ['−' + pct, `造成的物理和魔法伤害降低 ${pct}。`],
        healcut: ['−' + pct, `受到的治疗降低 ${pct}。`],
        vulnerable: ['+' + pct, `受到的物理和魔法伤害提高 ${pct}。`],
        slow: [hero.maxMana > 0 ? '−' + slowPct + '%' : '×', `每层使最大法力值降低 10%（最多 5 层，持续到战斗结束）。没有法力的英雄不受影响；当前降低 ${hero.maxMana > 0 ? slowPct : 0}%。`],
      }[key];
      const amount = aggregate ? aggregate[0] : status.dot ? effect : value > 1 ? value : '';
      const name = aggregate ? status.name + ' ' + amount : status.dot ? status.name + ' ' + effect + ' 点' : status.name;
      const desc = aggregate ? aggregate[1] : status.dot ? `回合结束造成 ${effect} 点基础${status.damageType === 'physical' ? '物理' : '魔法'}伤害，经增减伤、抗性和护盾结算后扣血。然后减少 1 点。` : stripHtml(status.desc);
      const timed = origin?.timed;
      const maxRounds = timed?.length ? Math.max(...timed.map(entry => entry.rounds), value - timed.length) : 0;
      const turnsText = maxRounds > 0 ? `剩余 ${maxRounds} 回合` : (!aggregate && !status.dot ? `剩余 ${value} 次` : '');
      return `<span class="status-chip ${sourceName ? 'has-source' : ''}" style="--status-color:${status.color}" data-hover-tip="status" data-status-name="${esc(name)}" data-status-meta="" data-status-turns="${esc(turnsText)}" data-status-source="${esc(sourceText)}" data-status-desc="${esc(desc)}"><b>${status.glyph}</b>${amount}</span>`;
    }).join('');
    // 同类数值只占一个位置，悬停仍能看清每个来源的数值及剩余时间。
    const groups = new Map();
    for (const buff of hero.buffs || []) {
      if (!groups.has(buff.stat)) groups.set(buff.stat, []);
      groups.get(buff.stat).push(buff);
    }
    const buffHtml = [...groups].map(([stat, buffs]) => {
      const label = BUFF_LABEL[stat] || statLabel(stat);
      const percentage = STAT_PCT.has(stat);
      const asRatio = STAT_RATIO.has(stat) || ['lifesteal', 'omnivamp'].includes(stat);
      const value = (buff) => buff.amount * (asRatio && Math.abs(buff.amount) <= 1.5 ? 100 : 1);
      const format = (amount) => (amount > 0 ? '+' : '') + Number(amount.toFixed(2)) + (percentage ? '%' : '');
      const total = stat === 'dmgReducePct' ? hero.dmgReduceBuff * 100 : buffs.reduce((sum, buff) => sum + value(buff), 0);
      const maxTurns = Math.max(0, ...buffs.map((buff) => Number(buff.turns) || 0));
      const sources = buffs.map((buff) => buffSourceText(buff) + ' ' + format(value(buff)) + ' · ' + buff.turns + ' 回合');
      const desc = total < 0 ? statLabel(stat) + '降低。' : BUFF_DESC[stat] || '战斗属性加成。';
      return `<span class="status-chip is-buff has-source" style="--status-color:${total < 0 ? '#ff969d' : '#68d8d0'}" data-hover-tip="status" data-status-name="${esc(statLabel(stat) + ' ' + format(total))}" data-status-meta="${buffs.length} 项" data-status-turns="${maxTurns > 0 ? `最长剩余 ${maxTurns} 回合` : ''}" data-status-source="${esc(sources.join('、'))}" data-status-desc="${esc(desc)}"><b>${esc(label)}</b>${format(total)}</span>`;
    }).join('');
    const rounds = hero.flags.protectedRounds || Math.ceil(hero.flags.controlImmuneRounds || 0);
    const immunity = rounds ? `<span class="status-chip" style="--status-color:#ffdc84" data-hover-tip="status" data-status-name="控制免疫" data-status-meta="" data-status-turns="剩余 ${rounds} 回合" data-status-source="${hero.flags.protectedRounds ? '连续 5 回合受控' : '诸神黄昏'}" data-status-desc="免疫晕眩、击飞、沉默等控制效果。"><b>免控</b></span>` : '';
    const f = hero.flags;
    const battle = Arena.state.battle;
    const remaining = effect => Math.max(0, (effect?.until || 0) - (battle?.round || 0));
    let galioDrHtml = '';
    if (hero.champId === 'galio' && f.galioW && typeof C.galioWReduction === 'function') {
      const rankIdx = Number.isInteger(f.galioW.rank) ? f.galioW.rank : null;
      const magicDr = Math.round(C.galioWReduction(hero, 'magic', rankIdx) * 1000) / 10;
      const physDr = Math.round(C.galioWReduction(hero, 'physical', rankIdx) * 1000) / 10;
      const alive = f.galioW.releaseRound == null;
      const wName = alive ? '杜朗护盾' : '杜朗护盾·余韵';
      const wDesc = alive
        ? '蓄力期间减免即将到来的魔法与物理伤害；普通攻击或使用技能时释放嘲讽与伤害，最多蓄力 3 回合后自动释放。'
        : '杜朗护盾已释放：伤害减免延长 1 回合，本轮结束时消失。';
      galioDrHtml = `
        <span class="status-chip is-galio-dr is-magic-dr has-source" style="--status-color:#7fc8ff" data-hover-tip="status" data-status-name="${wName} · 魔法减伤" data-status-meta="${alive ? '蓄力 ' + Math.min(3, f.galioW.age || 1) + ' 层' : '余韵'}" data-status-turns="${alive ? '技能释放后结束' : '剩余 1 回合'}" data-status-source="加里奥 · W【杜朗护盾】" data-status-desc="${wDesc}"><b>魔减</b>${magicDr}%</span>
        <span class="status-chip is-galio-dr is-phys-dr has-source" style="--status-color:#ffd27a" data-hover-tip="status" data-status-name="${wName} · 物理减伤" data-status-meta="${alive ? '蓄力 ' + Math.min(3, f.galioW.age || 1) + ' 层' : '余韵'}" data-status-turns="${alive ? '技能释放后结束' : '剩余 1 回合'}" data-status-source="加里奥 · W【杜朗护盾】" data-status-desc="物理伤害减免为魔法伤害减免的一半；${wDesc}"><b>物减</b>${physDr}%</span>`;
    }
    const purgeOngoing = hero.champId === 'urgot' && f.urgotPurgeActive
      ? `<span class="status-chip is-ongoing-skill has-source" style="--status-color:#ff9b5e" data-hover-tip="status" data-status-name="净除 · 持续生效中" data-status-meta="持续型技能" data-status-turns="整场战斗" data-status-source="厄加特 · W【净除】" data-status-desc="净除持续生效：每个战斗回合结束时自动发射 3 次链枪。">${(f.urgotPurgeIcon || (hero.champ.cards && hero.champ.cards.W && hero.champ.cards.W.icon)) ? `<img class="status-skill-icon" src="${esc(f.urgotPurgeIcon || hero.champ.cards.W.icon)}" alt="净除">` : '<b>净</b>'}<em>持续中</em></span>`
      : '';
    const nunuCharge = hero.champId === 'nunu' && f.refitNunuW
      ? (() => {
        const card = hero.champ.cards && hero.champ.cards.W;
        const wName = (card && card.name) || '史上最大雪球！';
        const charge = Math.max(1, Math.min(3, Number(f.refitNunuW.age) || 1));
        const turns = charge >= 3 ? '下次行动后自动释放' : `剩余 ${3 - charge} 回合蓄满`;
        return `<span class="status-chip is-ongoing-skill is-nunu-charge has-source" style="--status-color:#8fe3ff" data-hover-tip="status" data-status-name="${esc(wName)} · 蓄力中" data-status-meta="蓄力 ${charge} / 3" data-status-turns="${esc(turns)}" data-status-source="努努和威朗普 · W【${esc(wName)}】" data-status-desc="雪球正在蓄力：每回合结束增加 1 层蓄力，最多 3 层后自动释放；打出普通攻击可以提前释放，冲撞目标及其周围敌人。">${card && card.icon ? `<img class="status-skill-icon" src="${esc(card.icon)}" alt="${esc(wName)}">` : '<b>雪</b>'}<em>蓄力 ${charge}/3</em></span>`;
      })()
      : '';
    const timed = {
      refitSivirW: '弹射', refitHuntTeam: '狩猎', refitAsheQ: '射手专注', refitTwitchR: '火力全开',
      refitJaxStacks: '无情连打', refitJaxR: '武器大师', refitNunuPassive: '弗雷尔卓德的召唤',
      refitHunt: '鲜血追猎', refitCounter: '反击风暴', refitRoll: '动力冲刺', refitRammusW: '尖刺防御',
      refitAmumuGuard: '阿木木的愤怒', refitCurse: '诅咒', refitFrozen: '冰冻', refitSingedR: '疯狂药剂',
      refitSpellShield: '法术屏障', refitLure: '引诱', refitAmbush: '埋伏', refitFrost: '冰霜',
      refitGlue: '强力粘胶', refitIceWall: '寒冰屏障', refitTaunt: '狂乱嘲讽',
    };
    const counters = [
      ['恐惧之刺', f.refitSpikes, '次', '每次普攻命中消耗 1 次。' + (f.refitSpikes ? stripHtml(C.cardDescription(hero, hero.champ.cards.E)) : '')],
      ['盛宴', hero.feast?.stacks, '层', `永久增加 ${hero.feast?.hp || 0} 点生命，恐惧之刺额外穿透 ${Math.floor((hero.feast?.stacks || 0) / 2)} 名敌人。`],
      ['三重爪击', f.xinClawsRemaining, '次'], ['无极剑道', f.masterYiERounds, '回合'],
      ['高原血统', f.masterYiRUltRounds, '回合'], ['星火符刃', f.kayleEActive ? 1 : 0, '次'],
      ['圣裁之刻', f.kayleImmuneRounds, '回合'], ['新月护卫', f.xinzhaoGuardRounds, '回合'],
      ['践踏', f.alistarStompRounds, '回合'], ['活力焕发', f.refitRejuvenation, '回合'],
      ['鲁莽挥击充能', f.olafECharge, '%', '每次普通攻击使【鲁莽挥击】充能 +10%；达到 100% 时获得一张不消耗法力且不受技能牌次数限制的鲁莽挥击。'],
      ['怒气', f.refitAmumuRage, '层'], ['蓄力一击', f.refitJaxW ? 1 : 0, '次'],
      ['憎恨之刺', f.refitEvelynnQ?.remaining, '次'], ['爆炸火花', f.refitTristBomb?.stacks, '层'],
      ['专注', f.refitFocus?.count, '层', `最多 4 层，剩余 ${remaining(f.refitFocus)} 回合。`, remaining(f.refitFocus)],
      ...Object.entries(timed).map(([key, name]) => [name, remaining(f[key]), '回合',
        f[key]?.count ? `当前 ${f[key].count} 层。` : key === 'refitSpellShield' ? '格挡下一整次敌方技能。' : '']),
      ...(battle?.refitEffects || []).filter(e => e.sourceUid === hero.uid && !e.cancelled && e.remaining && e.card && e !== f.refitChannel && e.kind !== 'rejuvenation' && e.kind !== 'jaxE')
        .map(e => [e.card.name, e.remaining, '回合', stripHtml(e.skill?.desc || '')]),
    ];
    const counts = counters.filter(([, count]) => count > 0).map(([name, count, unit, desc, extraRounds]) => {
      const shortName = shortStatusLabel(name);
      const isRound = unit === '回合';
      const turnsText = isRound ? `剩余 ${count} 回合` : (extraRounds > 0 ? `剩余 ${extraRounds} 回合` : '');
      const metaText = isRound ? '' : (unit === '层' ? `累计 ${count}${unit}` : unit === '%' ? `当前 ${count}%` : `剩余 ${count}${unit}`);
      const chipAmount = isRound ? '' : (count > 1 ? String(count) : '');
      return `<span class="status-chip is-counter" style="--status-color:#a9d6ff" data-hover-tip="status" data-status-name="${esc(name)}" data-status-meta="${esc(metaText)}" data-status-turns="${esc(turnsText)}" data-status-desc="${esc(desc || '')}"><b>${esc(shortName)}</b>${chipAmount}</span>`;
    }).join('');
    const special = [
      f.refitHidden && ['隐形', '无法被敌方单体选中，范围伤害仍可命中', ''],
      f.refitUntargetable && ['不可选取', '下回合恢复', '剩余 1 回合'],
      f.refitChannel && ['引导', `已引导 ${f.refitChannel.age} 回合`, ''],
      f.aniviaEgg && ['凤凰蛋', `第 ${f.refitEggUntil} 回合开始时孵化，期间仍可受伤`, f.refitEggUntil ? `剩余 ${Math.max(1, f.refitEggUntil - (battle?.round || 0))} 回合` : ''],
      f.karthusGhost && ['灵体', `第 ${f.refitGhostUntil} 回合开始时消散，技能免费`, f.refitGhostUntil ? `剩余 ${Math.max(1, f.refitGhostUntil - (battle?.round || 0))} 回合` : ''],
      f.refitChronoshift && ['复活符文', '倒下时时光倒流并恢复生命', `剩余 ${remaining(f.refitChronoshift)} 回合`],
      f.refitUndying && ['无尽怒火', `生命下限 ${f.refitUndying.floor}`, `剩余 ${remaining(f.refitUndying)} 回合`],
      f.refitCharm && ['魅惑', '只能普攻魅惑来源', ''],
      f.refitDots?.length && ['毒层', `${f.refitDots.length} 层，各自独立计时`, ''],
    ].filter(Boolean).map(([name, desc, turns]) => `<span class="status-chip" style="--status-color:#c7a5ff" data-hover-tip="status" data-status-name="${esc(name)}" data-status-turns="${esc(turns || '')}" data-status-desc="${esc(desc)}"><b>${esc(shortStatusLabel(name))}</b></span>`).join('');
    return immunity + galioDrHtml + purgeOngoing + nunuCharge + counts + special + statusHtml + buffHtml;
  }

  function cloneCardHtml(clone) {
    const pct = Math.max(0, Math.min(100, U.pct(clone.hp, clone.maxHp)));
    const isPet = Boolean(clone.isPet);
    const marker = isPet ? `data-companion-uid="${clone.uid}"` : `data-clone-uid="${clone.uid}"`;
    return `<article class="void-clone-card ${clone.side === 'enemy' ? 'is-enemy' : 'is-ally'} ${battleFocusIs(clone.uid) ? 'is-target' : ''}" ${marker}>
      <img src="${avatarSrc(clone.champ.portrait)}" alt="">
      <div class="void-clone-main">
        <header><b>${esc(clone.name)}</b><i>${isPet ? '友方单位' : '嘲讽'}</i></header>
        <p>${clone.refitTwitchDecoy ? `剩余 ${clone.turnsRemaining} 轮 · 无法攻击，优先承受单体伤害` : isPet ? `剩余 ${clone.turnsRemaining} 轮 · 追击并灼烧敌人` : '无法攻击 · 敌人必须优先攻击'}</p>
        <div class="void-clone-hp"><span style="width:${pct}%"></span></div>
        <small>${U.num(Math.max(0, Math.round(clone.hp)))} / ${U.num(Math.round(clone.maxHp))}</small>
      </div>
    </article>`;
  }

  function battleFocusIs(uid) {
    const battle = Arena.state.battle;
    return Boolean(battle && battle.focusUid === uid);
  }

  function renderClones(battle) {
    if (!dom.voidClones) return;
    if (dom.voidClones.hidden !== true) dom.voidClones.hidden = true;
    if (dom.voidClones.firstChild) dom.voidClones.innerHTML = '';
  }

  function renderBattle(force) {
    const battle = Arena.state.battle;
    if (!battle || ui.screen !== 'screen-battle') return;
    const companions = (battle.companions || []).concat(battle.clones || []).filter((unit) => unit.alive);
    const allies = battle.allies.concat(companions.filter((unit) => unit.side === 'ally'));
    const enemies = battle.enemies.concat(companions.filter((unit) => unit.side === 'enemy'));
    const rebuilt = force
      || !dom.allyColumn || !dom.enemyColumn
      || dom.allyColumn.children.length !== allies.length
      || dom.enemyColumn.children.length !== enemies.length;
    if (rebuilt) {
      // 复制人与召唤物使用与英雄完全一致的卡片布局（头像/血条/装备栏/海克斯栏/状态栏）。
      const unitHtml = (unit) => battleHeroSlotHtml(unit);
      dom.allyColumn.innerHTML = allies.map(unitHtml).join('');
      dom.enemyColumn.innerHTML = enemies.map(unitHtml).join('');
    }
    battle.allies.concat(battle.enemies).forEach((hero) => updateHeroCard(hero, battle));
    companions.forEach((companion) => updateHeroCard(companion, battle));
    renderClones(battle);
    renderNeutral(battle);
    renderBattleHeader(battle);
    updateBattleClock(battle);
    renderTurnState(battle);
    renderCombatLog(battle);
    renderHand(battle);
    renderPotionRack(battle);
    renderFloats(battle);
    renderSurrenderVote(Arena.state.tournament);
    renderSurrenderButton(Arena.state.tournament);
    if (linkIsHost() && Arena.state.battle === battle) {
      scheduleLinkBattleSync(!battle.busy && linkIsRemoteHuman(C.activeHeroOf(battle)));
    }
  }

  function updateCompanionCard(companion) {
    const selector = companion.isPet
      ? `.void-clone-card[data-companion-uid="${companion.uid}"]`
      : `.void-clone-card[data-clone-uid="${companion.uid}"]`;
    const el = $(selector);
    if (!el) return;
    el.classList.toggle('is-down', !companion.alive);
    const fill = $('.void-clone-hp span', el);
    if (fill) fill.style.width = `${U.pct(companion.hp, companion.maxHp)}%`;
    const hp = $('.void-clone-main > small', el);
    if (hp) hp.textContent = `${U.num(Math.max(0, Math.round(companion.hp)))} / ${U.num(Math.round(companion.maxHp))}`;
    const detail = $('.void-clone-main p', el);
    if (detail && companion.isPet) detail.textContent = `剩余 ${companion.turnsRemaining} 轮 · ${companion.refitTwitchDecoy ? '无法攻击，优先承受单体伤害' : '追击并灼烧敌人'}`;
  }

  function updateHeroCard(hero, battle) {
    const el = $(`.hero-card[data-hero-uid="${hero.uid}"]`);
    if (!el) return;
    const active = battle.activeUid === hero.uid && battle.phase !== 'done';
    const reviving = !hero.alive && hero.reviveAt != null;
    // 只有状态真正变化时才改 DOM 属性/类名，避免一回合多次同步造成无意义的样式重算和闪动。
    const toggleCls = (node, cls, on) => { if (node && node.classList.contains(cls) !== Boolean(on)) node.classList.toggle(cls, Boolean(on)); };
    const setText = (node, text) => { if (node && node.textContent !== String(text)) node.textContent = String(text); };
    const setAttr = (node, name, value) => { if (node && node.getAttribute(name) !== String(value)) node.setAttribute(name, String(value)); };
    const setWidth = (node, width) => { const next = `${width}%`; if (node && node.style.width !== next) node.style.width = next; };
    toggleCls(el, 'is-down', !hero.alive);
    toggleCls(el, 'is-reviving', reviving);
    toggleCls(el, 'is-target', hero.side === 'enemy' && battle.focusUid === hero.uid);
    toggleCls(el, 'is-active-turn', active && hero.alive);
    // 艾尼维亚化为凤凰蛋：角色卡立绘同步切换为凤凰蛋形象（孵化/阵亡后换回原画）。
    const egg = isAniviaEgg(hero);
    toggleCls(el, 'is-egg', egg);
    const artImg = $('.hero-art img', el);
    if (artImg) {
      const src = egg ? ANIVIA_EGG_SPLASH : hero.champ.splash;
      setAttr(artImg, 'src', src);
      const pos = egg ? '50% 50%' : (hero.champ.splashPos || '50% 20%');
      if (artImg.style.objectPosition !== pos) artImg.style.objectPosition = pos;
      const alt = egg ? '凤凰蛋' : hero.name;
      if (artImg.alt !== alt) artImg.alt = alt;
    }
    const hpFill = $('.hp-fill', el);
    const hpTrack = $('.hp-track', el);
    const hpLossFill = $('.hp-loss-fill', el);
    const hpText = $('.hp-text', el);
    const hpPct = U.pct(hero.hp, hero.maxHp);
    toggleCls(el, 'is-inspected', hero.uid === ui.selectedBattleHeroUid);
    if (hpFill) {
      // 0% 是有效宽度（阵亡），不能用 `|| 100` 兜底，否则会误判成「从满血掉到 0」并重播掉血条。
      const previousPct = Number.parseFloat(hpFill.style.width);
      const knownPrevious = Number.isFinite(previousPct) ? previousPct : hpPct;
      if (hpTrack && hpLossFill && hero.alive && hpPct + 0.1 < knownPrevious && knownPrevious > 0.1) {
        hpLossFill.style.left = `${hpPct}%`;
        hpLossFill.style.width = `${knownPrevious - hpPct}%`;
        hpTrack.classList.remove('is-losing-health');
        void hpTrack.offsetWidth;
        hpTrack.classList.add('is-losing-health');
        setTimeout(() => hpTrack.classList.remove('is-losing-health'), 800);
      }
      setWidth(hpFill, hpPct);
    }
    setText(hpText, `${Math.max(0, Math.round(hero.hp))} / ${Math.round(hero.maxHp)}`);
    if (hpTrack) {
      setAttr(hpTrack, 'aria-valuenow', Math.max(0, Math.round(hero.hp)));
      setAttr(hpTrack, 'aria-valuemax', Math.round(hero.maxHp));
    }
    const manaFill = $('.mana-fill', el);
    const manaTrack = $('.mana-track', el);
    const manaText = $('.mana-text', el);
    const resource = C.resourceBar(hero);
    if (resource && manaTrack) {
      if (manaFill) setWidth(manaFill, U.pct(resource.value, resource.max));
      setText(manaText, Math.round(resource.value) + ' / ' + resource.max);
      setAttr(manaTrack, 'aria-valuenow', Math.round(resource.value));
      setAttr(manaTrack, 'aria-valuemax', resource.max);
    }
    const shieldFill = $('.shield-fill', el);
    if (shieldFill) setWidth(shieldFill, U.pct(hero.shield, hero.maxHp));
    const label = $('.hp-labels small', el);
    setText(label, hero.shield > 0 ? `护盾 ${Math.round(hero.shield)}` : '生命');
    const meta = $(`.battle-hero-meta[data-hero-info-uid="${hero.uid}"]`);
    const statuses = meta && $('.battle-hero-meta-statuses', meta);
    if (statuses) {
      const chips = statusChips(hero);
      if (statuses._chips !== chips) {
        statuses.innerHTML = chips || '<span class="battle-hero-meta-empty">无状态</span>';
        statuses._chips = chips;
      }
    }
    const flag = $('.target-flag', el);
    if (flag) {
      const hideFlag = !(hero.side === 'enemy' && battle.focusUid === hero.uid && hero.alive);
      if (flag.hidden !== hideFlag) flag.hidden = hideFlag;
    }
    const stamp = $('.down-stamp', el);
    if (stamp) {
      if (stamp.hidden !== hero.alive) stamp.hidden = hero.alive;
      const stampCls = `down-stamp ${reviving ? 'is-reviving' : ''} ${hero.flags.revivedThisBattle ? 'is-spent' : ''}`;
      if (stamp.className !== stampCls) stamp.className = stampCls;
      const stampText = reviving
        ? `复苏中 · 还需 ${Math.max(0, hero.reviveAt - battle.round)} 回合`
        : hero.flags.revivedThisBattle ? '倒下 · 本场已被复活过' : '倒下 · 队友可复活';
      setText(stamp, stampText);
    }
    const intentEl = meta && $('.hero-intent', meta);
    if (intentEl) {
      if (hero.side === 'enemy' && hero.alive && battle.phase !== 'done' && !hero.isClone && !hero.isPet) {
        const intent = intentFor(battle, hero);
        if (intentEl.hidden !== !intent) intentEl.hidden = !intent;
        if (intentEl.className !== 'hero-intent') intentEl.className = 'hero-intent';
        const intentHtml = intent
          ? `<img src="${intent.icon}" alt=""><p title="${esc(intent.text)}"><b>${esc(intent.skill)}</b><small>${esc(intent.target || '技能意图')}</small></p>${intent.value ? `<span class="intent-damage">${intent.value}</span>` : ''}`
          : '';
        if (intentEl._markup !== intentHtml) {
          intentEl.innerHTML = intentHtml;
          intentEl._markup = intentHtml;
        }
      } else {
        if (intentEl.hidden !== true) intentEl.hidden = true;
      }
    }
  }

  function intentFor(battle, hero) {
    if (!hero.hand.length) return null;
    let best = null;
    hero.hand.forEach((card) => {
      if (!C.canPlay(hero, card).ok) return;
      const target = C.pickTargets(battle, hero, card.target || 'enemy', null)[0];
      const est = C.estimateCard(battle, hero, card, target);
      const value = est.damage + est.shield * 0.5 + est.heal * 0.5;
      if (!best || value > best.value) best = { value, card, target, est };
    });
    if (!best) return null;
    return {
      icon: best.card.icon, skill: best.card.name,
      target: best.est.damage > 0 ? '→ ' + (best.target?.name || '你') : '',
      text: best.est.damage > 0 ? `【${best.card.name}】→ ${best.target ? best.target.name : '你'}` : `【${best.card.name}】`,
      value: best.est.damage > 0 ? Math.round(best.est.damage) : (best.est.shield > 0 ? `+${Math.round(best.est.shield)}` : ''),
    };
  }

  function setFocus(uid) {
    const battle = Arena.state.battle;
    if (!battle || battle.phase === 'done') return;
    const hero = battle.playerHero && C.enemiesOf(battle, battle.playerHero).find((entry) => entry.uid === uid);
    if (!hero) return;
    battle.focusUid = hero.alive ? uid : null;
    toast(`集火目标：${hero.name}`);
    renderBattle();
  }

  function selectBattleHero(uid) {
    const battle = Arena.state.battle;
    if (!battle) return;
    const companions = (battle.companions || []).concat(battle.clones || []);
    const hero = battle.allies.concat(battle.enemies, companions).find((entry) => entry.uid === uid);
    if (!hero) return;
    ui.selectedBattleHeroUid = hero.uid;
    if (battle.phase !== 'done' && hero.side === 'enemy' && !hero.isClone && !hero.isPet) {
      battle.focusUid = hero.alive ? hero.uid : null;
      if (hero.alive) toast(`集火目标：${hero.name}`);
    }
    renderBattle();
  }

  function renderBattleHeader(battle) {
    if (!dom.battleTeams) return;
    const t = Arena.state.tournament;
    const sourceRows = Array.isArray(battle.linkTeams) && battle.linkTeams.length
      ? battle.linkTeams
      : (t ? E.buildStandings(t) : []);
    if (!sourceRows.length) return;
    const rows = sourceRows.filter((row) => row.alive || row.id === battle.playerTeamId || row.id === battle.opponentTeamId);
    const markup = rows.map((row) => `
      <span class="battle-team ${row.isPlayer ? 'is-you' : ''} ${row.id === battle.opponentTeamId ? 'is-rival' : ''}" style="--team-color:${row.color}" title="${esc(row.name)}：队伍生命 ${row.hp}，${row.wins} 胜 ${row.losses} 负">
        <i>${row.glyph}</i><b>${esc(row.name)}</b><em>♥${row.hp}</em>
      </span>`).join('');
    if (dom.battleTeams._markup !== markup) {
      dom.battleTeams.innerHTML = markup;
      dom.battleTeams._markup = markup;
    }
  }

  function renderNeutral(battle) {
    const box = dom.neutralUnit;
    if (!box) return;
    const flower = battle.flower;
    if (!flower) { if (box.hidden !== true) box.hidden = true; return; }
    const cfg = ARENA().FLOWER;
    const ready = C.flowerReady(battle);
    const regrow = ready ? 0 : Math.max(0, (flower.regrowRound || battle.round) - battle.round);
    if (box.hidden !== false) box.hidden = false;
    const boxCls = `neutral-unit ${ready ? 'is-bloom' : 'is-wilted'}`;
    if (box.className !== boxCls) box.className = boxCls;
    const tip = ready ? '' : `<span class="neutral-tip">已被打空 · ${regrow} 个战斗回合后重新绽放</span>`;
    const markup = `
      <span class="neutral-icon">✿</span>
      <span class="neutral-body">
        <small>NEUTRAL · 中立单位</small>
        <b>${esc(cfg.name)}</b>
        <span class="neutral-pips">${Array.from({ length: flower.max }, (_, index) => `<i class="${index < flower.hp ? 'is-on' : ''}"></i>`).join('')}</span>
      </span>${tip}`;
    if (box._markup !== markup) {
      box.innerHTML = markup;
      box._markup = markup;
    }
  }

  function renderTurnState(battle) {
    if (dom.battleRoundNumber) {
      const roundText = String(battle.round).padStart(2, '0');
      if (dom.battleRoundNumber.textContent !== roundText) dom.battleRoundNumber.textContent = roundText;
    }
    const hero = C.activeHeroOf(battle);
    const player = battle.playerHero;
    let banner = '';
    let sub = '';
    let tone = '';
    if (battle.phase === 'done') {
      banner = battle.result === 'win' ? '战斗胜利' : battle.result === 'lose' ? '战斗失败' : '战斗结束';
      sub = battle.resultReason || '';
      tone = 'is-result';
    } else if (battle.spectator) {
      banner = '正在观战';
      sub = `${battle.playerTeamName} 与 ${battle.opponentName} 的对局自动进行中`;
      tone = 'is-ally';
    } else if (hero) {
      if (hero.uid === player?.uid) {
        banner = battle.busy ? (pendingBattleAction ? '操作确认中' : '正在结算') : '你的回合';
        sub = player.flags.reviveStarted ? '复活已开始 · 可继续行动'
          : player.flags.passActive ? `蓄力生效 · 本回合可出 ${C.turnCardLimit(player)} 张技能牌，奖励不叠加`
            : C.canPass(battle, player) ? '直接结束可蓄力 · 下次补到 6 张，可出 3 张'
              : '点击技能出牌，点击「留牌」带到下一回合。';
      } else if (hero.side === 'ally') {
        const owner = hero.owner && hero.owner.name ? hero.owner.name : hero.name;
        banner = `${owner} 的回合`;
        sub = `${hero.onlineHuman || hero.owner?.kind === 'friend' || hero.owner?.kind === 'online' ? '队友' : 'AI 队友'}正在行动…`;
        tone = 'is-ally';
      } else {
        banner = `${hero.name} 的回合`;
        sub = '对手正在行动…';
        tone = 'is-enemy';
      }
    }
    if (battle.choiceUntil && !battle.busy && !battle.result) {
      const seconds = Math.max(0, Math.ceil((battle.choiceUntil - Date.now()) / 1000));
      banner += ` · ${seconds}秒`;
    }
    if (dom.turnBanner) {
      if (dom.turnBanner.textContent !== banner) dom.turnBanner.textContent = banner;
      const bannerCls = `turn-banner ${tone}`;
      if (dom.turnBanner.className !== bannerCls) dom.turnBanner.className = bannerCls;
    }
    if (dom.turnSub && dom.turnSub.textContent !== sub) dom.turnSub.textContent = sub;
    if (dom.centerVs) {
      const vsHtml = `
        <div class="vs-side"><span>${esc(battle.playerTeamName)}</span><b>${battle.allies.filter((entry) => entry.alive).length}</b></div>
        <i>VS</i>
        <div class="vs-side is-enemy"><span>${esc(battle.opponentName)}</span><b>${battle.enemies.filter((entry) => entry.alive).length}</b></div>`;
      if (dom.centerVs._markup !== vsHtml) {
        dom.centerVs.innerHTML = vsHtml;
        dom.centerVs._markup = vsHtml;
      }
    }
  }

  function renderCombatLog(battle) {
    if (!dom.combatLog) return;
    // 战报只保留最近 3 个战斗回合的情况信息，前两回合的旧记录不再显示。
    const fromRound = Math.max(1, (battle.round || 1) - 2);
    const logs = battle.log.filter((entry) => (entry.round == null ? true : entry.round >= fromRound));
    const wasNearBottom = dom.combatLog.scrollHeight - dom.combatLog.scrollTop - dom.combatLog.clientHeight < 48;
    const rows = [];
    let lastRound = null;
    logs.forEach((entry) => {
      if (entry.round != null && entry.round !== lastRound) {
        lastRound = entry.round;
        rows.push(`<p class="log-round-sep">第 ${entry.round} 回合</p>`);
      }
      let text = esc(entry.text);
      // 点击/悬停其他英雄打出的技能：在战报里内联技能详情。
      if (entry.skill && entry.skill.name) {
        const target = `【${esc(entry.skill.name)}】`;
        if (text.includes(target)) {
          const attrs = [
            'class="log-skill"',
            'data-hover-tip="skill"',
            `data-skill-name="${esc(entry.skill.name)}"`,
            `data-skill-icon="${esc(entry.skill.icon || '')}"`,
            `data-skill-owner="${esc(entry.skill.champId || '')}"`,
            `data-skill-champ="${esc(entry.skill.champName || '')}"`,
            `data-skill-type="${esc(entry.skill.type || 'skill')}"`,
            `data-skill-key="${esc(entry.skill.key || '')}"`,
            `data-skill-desc="${esc(stripHtml(entry.skill.desc || ''))}"`,
          ].join(' ');
          text = text.replace(target, `<span ${attrs}>${target}</span>`);
        }
      }
      rows.push(`<p class="log-line is-${entry.tone}">${text}</p>`);
    });
    const markup = rows.join('');
    const previous = dom.combatLog._markup || '';
    if (previous !== markup) {
      // 大多数同步只是在战报末尾追加新行：增量追加，避免每次操作整块重建战报 DOM。
      if (previous && markup.startsWith(previous)) {
        dom.combatLog.insertAdjacentHTML('beforeend', markup.slice(previous.length));
      } else {
        dom.combatLog.innerHTML = markup;
      }
      dom.combatLog._markup = markup;
    }
    const last = logs[logs.length - 1];
    if (last) {
      const isNew = last.id !== ui.lastRenderedLogId;
      ui.lastRenderedLogId = last.id;
      // 用户向上滚动查看旧战报时不强制拉到底部；只有在底部附近时才自动跟随。
      if (isNew && wasNearBottom) dom.combatLog.scrollTop = dom.combatLog.scrollHeight;
    }
  }

  function renderHand(battle) {
    const player = battle.playerHero;
    if (!player || !dom.playerHand) {
      if (dom.playerHand) { dom.playerHand.innerHTML = ''; dom.playerHand._handKey = ''; }
      if (dom.handHero) dom.handHero.innerHTML = '';
      if (dom.handEmpty) {
        dom.handEmpty.hidden = !battle.spectator;
        dom.handEmpty.textContent = battle.spectator ? '自动观战 · 可在右侧切换对局' : '';
      }
      if (dom.btnBasicAttack) dom.btnBasicAttack.disabled = true;
      if (dom.btnHitFlower) dom.btnHitFlower.disabled = true;
      if (dom.btnEndTurn) dom.btnEndTurn.disabled = true;
      if (dom.reviveOptions) { dom.reviveOptions.hidden = true; dom.reviveOptions.innerHTML = ''; }
      return;
    }
    if (!player.alive) {
      if (dom.playerHand._handKey !== '' || dom.playerHand.children.length) {
        dom.playerHand.innerHTML = '';
        dom.playerHand._handKey = '';
      }
      if (dom.handEmpty) {
        if (dom.handEmpty.hidden !== false) dom.handEmpty.hidden = false;
        const left = player.reviveAt != null ? Math.max(0, player.reviveAt - battle.round) : null;
        const emptyHtml = left != null
          ? `复苏中 · 还需 ${left} 个战斗回合<br><small>发起者倒下则复活中断 · 此刻由队友继续战斗</small>`
          : `你已倒下 · 正在观战<br><small>存活队友可以在自己的回合发起复活，发起后仍可行动</small>`;
        if (dom.handEmpty._markup !== emptyHtml) {
          dom.handEmpty.innerHTML = emptyHtml;
          dom.handEmpty._markup = emptyHtml;
        }
      }
      renderHandStatus(battle, player);
      renderBattleButtons(battle, player);
      renderReviveOptions(battle, player);
      return;
    } else if (player.hand.length) {
      const typeLabel = { attack: '攻击', guard: '防御', control: '控制', ultimate: '终极', utility: '功能', summoner: '召唤师' };
      const focusTarget = battle.focusUid ? C.enemiesOf(battle, player).find((entry) => entry.uid === battle.focusUid && entry.alive) : null;
      const active = battle.activeUid === player.uid && battle.phase !== 'done' && !battle.busy && player.alive;
      // 卡牌骨架、随状态变化的文字/预估、以及「当前是否可操作」分开更新：
      // 其他端同步到来时只改真正变化的文字和按钮状态，不重建整副手牌 DOM，避免界面疯狂刷新。
      const keepSig = (player.flags.keepIds || []).join(',');
      const handKey = `${player.uid}|${keepSig}|${player.hand.map((card) => card.uid).join(',')}`;
      const cards = player.hand.map((card, index) => {
        const cost = C.skillCost(player, card);
        const description = C.cardDescription(player, card);
        const isSummoner = Boolean(card.summoner);
        const unaffordable = Boolean(cost.reason);
        const badge = cost.mana || cost.health || cost.power || (card.powerCost === 'all' ? '全' : '');
        const costType = cost.mana ? 'mana' : cost.health ? 'health' : 'power';
        const kept = player.flags.keepIds?.includes(card.uid) || false;
        const canKeep = C.canKeep(card);
        const previewTarget = ['ally', 'allyOther', 'self', 'lowestAlly', 'allAllies'].includes(card.target)
          ? C.pickTargets(battle, player, card.target)[0] : focusTarget || battle.focusUid;
        const preview = typeof C.previewCard === 'function' ? C.previewCard(battle, player, card, previewTarget) : null;
        const forecastText = preview && preview.compact && preview.compact.length ? preview.compact.slice(0, 2).join(' · ') : '';
        const forecastTitle = preview && preview.lines && preview.lines.length ? `预计：${preview.lines.join('；')}` : '';
        const left = C.ultimateRoundsLeft(card, battle.round);
        const keepButton = left ? `<span class="auto-ultimate" title="含本回合自动留存，期间不会重复抽到，不占手动留牌名额">${left === 1 ? '本回合到期' : '自动留 ' + left + ' 回合'}</span>` : canKeep ? `<button type="button" class="keep-card" data-keep-uid="${card.uid}" aria-pressed="${kept}" aria-label="${kept ? '取消保留' : '保留'}${esc(card.name)}" title="最多留 2 张到下一回合，打出后自动取消">${kept ? '已留 ✓' : '留牌'}</button>` : '';
        const baseMarkup = `
          <div class="hand-slot ${kept ? 'is-kept' : ''}" data-hand-card="${card.uid}">
          <button class="ability-card is-${card.type} ${isSummoner ? 'is-summoner' : ''}" type="button" data-card-uid="${card.uid}" data-slot-key="${index + 1}">
            <span class="card-art">
              ${badge ? `<span class="card-cost is-${costType}"><span>${badge}</span></span>` : ''}
              <span class="card-key">${card.key}</span>
              <img src="${card.icon}" alt="">
              <span class="card-type">${isSummoner ? '召唤师' : (typeLabel[card.type] || '技能')}</span>
            </span>
            <span class="card-body">
              <span class="card-name"><span class="card-name-text">${esc(card.name)}${card.summoner ? ' · ' + card.augmentLevel + '级' : ''}</span></span>
              <span class="card-desc"></span>
              <span class="card-forecast" hidden><i>预计</i><span class="card-forecast-text"></span></span>
            <span class="card-footer"><span class="card-champ">${esc(cost.label)}</span></span>
            </span>
          </button>
          ${keepButton}
          </div>`;
        return { card, cost, description, unaffordable, forecastText, forecastTitle, baseMarkup };
      });
      let slots = [...dom.playerHand.children];
      if (dom.playerHand._handKey !== handKey || slots.length !== cards.length) {
        dom.playerHand.innerHTML = cards.map((entry) => entry.baseMarkup).join('');
        dom.playerHand._handKey = handKey;
        slots = [...dom.playerHand.children];
        slots.forEach((slot, index) => { slot._baseMarkup = cards[index].baseMarkup; });
      } else {
        cards.forEach((entry, index) => {
          let slot = slots[index];
          if (!slot || slot._baseMarkup !== entry.baseMarkup) {
            if (slot) {
              slot.insertAdjacentHTML('afterend', entry.baseMarkup);
              const fresh = slot.nextElementSibling;
              slot.remove();
              slot = fresh;
              slots[index] = slot;
              slot._baseMarkup = entry.baseMarkup;
            }
          }
        });
      }
      cards.forEach((entry, index) => {
        const slot = slots[index];
        if (!slot) return;
        const { card, cost, description, unaffordable, forecastText, forecastTitle } = entry;
        const btn = slot.querySelector('.ability-card');
        const keepBtn = slot.querySelector('.keep-card');
        const descEl = slot.querySelector('.card-desc');
        const forecastEl = slot.querySelector('.card-forecast');
        const forecastTextEl = slot.querySelector('.card-forecast-text');
        const canPlayCheck = C.canPlay(player, card);
        const disabled = !active || !canPlayCheck.ok;
        if (btn) {
          if (btn.disabled !== disabled) btn.disabled = disabled;
          if (btn.classList.contains('is-playable') !== !disabled) btn.classList.toggle('is-playable', !disabled);
          if (btn.classList.contains('is-unaffordable') !== unaffordable) btn.classList.toggle('is-unaffordable', unaffordable);
          if (btn.classList.contains('has-forecast') !== Boolean(forecastText)) btn.classList.toggle('has-forecast', Boolean(forecastText));
          const title = [card.name + ' · ' + (cost.reason || cost.label), forecastTitle].filter(Boolean).join('\n');
          if (btn.title !== title) btn.title = title;
          const aria = `${card.name} · ${cost.label} · ${stripHtml(description)}`;
          if (btn.getAttribute('aria-label') !== aria) btn.setAttribute('aria-label', aria);
        }
        if (descEl && descEl._html !== description) {
          descEl.innerHTML = description;
          descEl._html = description;
        }
        if (forecastEl) {
          if (forecastEl.hidden !== !forecastText) forecastEl.hidden = !forecastText;
          if (forecastTitle && forecastEl.title !== forecastTitle) forecastEl.title = forecastTitle;
          if (forecastTextEl && forecastTextEl.textContent !== forecastText) forecastTextEl.textContent = forecastText;
        }
        if (keepBtn && keepBtn.disabled !== !active) keepBtn.disabled = !active;
      });
      if (dom.handEmpty && dom.handEmpty.hidden !== true) dom.handEmpty.hidden = true;
    } else {
      if (dom.playerHand._handKey !== '' || dom.playerHand.children.length) {
        dom.playerHand.innerHTML = '';
        dom.playerHand._handKey = '';
      }
      if (dom.handEmpty) {
        if (dom.handEmpty.hidden !== false) dom.handEmpty.hidden = false;
        const emptyHtml = '手牌已空<br><small>结束回合后补满 5 张</small>';
        if (dom.handEmpty._markup !== emptyHtml) {
          dom.handEmpty.innerHTML = emptyHtml;
          dom.handEmpty._markup = emptyHtml;
        }
      }
    }
    renderHandStatus(battle, player);
    renderBattleButtons(battle, player);
    renderReviveOptions(battle, player);
  }

  // 固定药剂栏：始终挂在手牌栏右侧；是否可用只取决于库存 / 满血 / 满蓝 / 战斗结束，
  // 不检查 activeUid，所以敌方和队友行动时也能即时饮用。
  function renderPotionRack(battle) {
    const rack = dom.potionRack;
    if (!rack) return;
    const player = battle.playerHero;
    if (!player) { if (rack.hidden !== true) rack.hidden = true; if (rack.firstChild) rack.innerHTML = ''; return; }
    if (rack.hidden !== false) rack.hidden = false;
    const potions = ARENA().POTIONS || {};
    const order = ARENA().POTION_ORDER || ['health', 'mana'];
    const potionMarkup = order.filter((id) => id !== 'mana' || player.maxMana > 0).map((id) => {
      const cfg = potions[id];
      if (!cfg) return '';
      const count = Number(player.potions && player.potions[id]) || 0;
      const fullResource = id === 'health' ? player.hp >= player.maxHp : player.mana >= player.maxMana;
      const active = battle.phase !== 'done' && !battle.result && player.alive && count > 0 && !fullResource;
      const reason = !player.alive ? '已倒下' : battle.result ? '战斗已结束' : count <= 0 ? '本回合未购买'
        : fullResource ? (id === 'health' ? '生命已满' : '法力已满') : '可随时饮用';
      const pips = Array.from({ length: cfg.max }, (_, idx) => `<i class="${idx < count ? 'is-full' : ''}"></i>`).join('');
      return `<button class="potion-btn is-${id}" type="button" data-use-potion="${id}" ${active ? '' : 'disabled'} title="${esc(`${cfg.name}：${cfg.desc} ${reason}（${count}/${cfg.max}）`)}" aria-label="${esc(`${cfg.name} ${count}/${cfg.max}：${reason}`)}">
        <img src="${cfg.icon}" alt="">
        <span class="potion-copy"><b>${esc(cfg.name)}</b><small>${count}/${cfg.max} · ${id === 'health' ? '+30% 生命' : '+35% 法力'}</small></span>
        <span class="potion-charges" aria-hidden="true">${pips}</span>
      </button>`;
    }).join('');
    if (rack._markup !== potionMarkup) {
      rack.innerHTML = potionMarkup;
      rack._markup = potionMarkup;
    }
  }

  // 战斗左下角的详细属性面板：直接读取最终面板（基础 + 装备 + 海克斯 + 属性铁砧）。
  function renderBattleHeroStats(player, selectedHero = player) {
    const box = dom.battleHeroStats;
    if (!box) return;
    if (!selectedHero) { box.innerHTML = ''; return; }
    const resource = C.resourceBar(selectedHero);
    const int = (value) => `${Math.round(Number(value) || 0)}`;
    const ratio = (value) => `${Math.round((Number(value) || 0) * 100)}%`;
    const resourceLabel = resource ? (resource.name === '法力' ? '法力' : resource.name) : '';
    const regenLabel = resource ? (resource.name === '法力' ? '回蓝' : `回${resource.name}`) : '';
    const cells = [
      ['ad', '攻击力', int(selectedHero.ad)],
      ['ap', '法强', int(selectedHero.ap)],
      ['armor', '护甲', int(selectedHero.armor)],
      ['mr', '魔抗', int(selectedHero.mr)],
      ['hit', '命中', ratio(selectedHero.hit)],
      ['dodge', '闪避', ratio(selectedHero.dodge)],
      ['crit', '暴击', ratio(selectedHero.crit)],
      ['critDmg', '暴伤', ratio(selectedHero.critDmg)],
      ['lifesteal', '吸血', ratio((Number(selectedHero.lifesteal) || 0) + (Number(selectedHero.omnivamp) || 0))],
      ['armorPenPct', '穿甲', ratio(selectedHero.armorPenPct)],
      ['magicPenPct', '法穿', ratio(selectedHero.magicPenPct)],
      ...(resource ? [['maxMana', resourceLabel, int(resource.max)]] : []),
      ['hpRegenPerRound', '回血', `+${int(selectedHero.hpRegenPerRound)}`],
      ...(resource ? [['manaRegenPerRound', regenLabel, '+' + int(resource.regen)]] : []),
    ];
    const heading = selectedHero.isPlayer ? '我的属性' : `${selectedHero.name} · 属性`;
    const statsMarkup = `
      <header class="battle-stats-head"><b>${esc(heading)}</b><span class="battle-stats-hp stat-val-hp">${int(selectedHero.hp)} / ${int(selectedHero.maxHp)} 生命</span></header>
      <div class="battle-stats-grid">${cells.map(([key, label, value]) => `<span class="battle-stat-cell"><small>${esc(label)}</small><b class="${statColorClass(key)}">${esc(value)}</b></span>`).join('')}</div>`;
    if (box._markup !== statsMarkup) {
      box.innerHTML = statsMarkup;
      box._markup = statsMarkup;
    }
  }

  function renderHandStatus(battle, player) {
    if (!player) return;
    const companions = (battle.companions || []).concat(battle.clones || []);
    const roster = battle.allies.concat(battle.enemies, companions);
    let selectedHero = roster.find((hero) => hero.uid === ui.selectedBattleHeroUid);
    if (!selectedHero) {
      selectedHero = player;
      ui.selectedBattleHeroUid = selectedHero.uid;
    }
    if (dom.handHero) {
      // 左下角头像跟随「当前查看属性的英雄」：点击任意英雄卡切换属性时，
      // 头像、名字和状态一起切换，避免误以为看的仍是自己的属性。
      const viewingOther = selectedHero.uid !== player.uid;
      if (dom.handHero.classList.contains('is-viewing-other') !== viewingOther) dom.handHero.classList.toggle('is-viewing-other', viewingOther);
      const heroTitle = viewingOther
        ? `正在查看 ${selectedHero.name} 的属性 · 点击头像切回自己的英雄`
        : '你的英雄 · 点击任意英雄卡可查看其属性';
      if (dom.handHero.title !== heroTitle) dom.handHero.title = heroTitle;
      const heroMiniEgg = isAniviaEgg(selectedHero);
      const heroMiniMarkup = `<img src="${avatarSrc(heroMiniEgg ? ANIVIA_EGG_PORTRAIT : selectedHero.champ.portrait)}" alt="${heroMiniEgg ? '凤凰蛋' : esc(selectedHero.name)}"><p><b>${esc(heroMiniEgg ? '凤凰蛋' : selectedHero.name)}</b><small>${esc(selectedHero.champ.roleName)} · LV.${selectedHero.level} · ${
        heroMiniEgg ? '涅槃中 · 孵化前无法行动'
          : selectedHero.alive ? '存活' : '倒下'
      }</small></p>${viewingOther ? '<em class="hand-hero-back">切回自己</em>' : ''}`;
      if (dom.handHero._markup !== heroMiniMarkup) {
        dom.handHero.innerHTML = heroMiniMarkup;
        dom.handHero._markup = heroMiniMarkup;
      }
    }
    renderBattleHeroStats(player, selectedHero);
    const resource = C.resourceBar(player);
    if (dom.energyPips) {
      const block = dom.energyPips.closest('.energy-block');
      block.hidden = !resource;
      if (resource) {
        const labelEl = block.querySelector('.energy-label');
        if (labelEl && labelEl.textContent !== resource.name) labelEl.textContent = resource.name;
        const pct = Math.max(0, Math.min(1, resource.value / resource.max));
        const fill = dom.energyPips.querySelector('#energy-fill') || dom.energyPips.querySelector('i');
        if (fill && fill.style.width !== `${pct * 100}%`) fill.style.width = `${pct * 100}%`;
        if (dom.energyPips.dataset.resource !== resource.name) dom.energyPips.dataset.resource = resource.name;
        if (dom.energyPips.getAttribute('aria-label') !== resource.name) dom.energyPips.setAttribute('aria-label', resource.name);
        const nowVal = String(Math.round(resource.value));
        if (dom.energyPips.getAttribute('aria-valuenow') !== nowVal) dom.energyPips.setAttribute('aria-valuenow', nowVal);
        const maxVal = String(resource.max);
        if (dom.energyPips.getAttribute('aria-valuemax') !== maxVal) dom.energyPips.setAttribute('aria-valuemax', maxVal);
        const energyTitle = resource.name + ' ' + Math.round(resource.value) + ' / ' + resource.max;
        if (dom.energyPips.title !== energyTitle) dom.energyPips.title = energyTitle;
        const energyText = Math.round(resource.value) + ' / ' + resource.max;
        if (dom.energyText && dom.energyText.textContent !== energyText) dom.energyText.textContent = energyText;
      }
    }
    const deckText = String(player.drawPile.length);
    if (dom.deckCount && dom.deckCount.textContent !== deckText) dom.deckCount.textContent = deckText;
    const discardText = String(player.discardPile.length);
    if (dom.discardCount && dom.discardCount.textContent !== discardText) dom.discardCount.textContent = discardText;
    if (dom.focusName) {
      const focus = battle.focusUid && player ? C.enemiesOf(battle, player).find((hero) => hero.uid === battle.focusUid) : null;
      const focusText = focus && focus.alive ? focus.name : '—';
      if (dom.focusName.textContent !== focusText) dom.focusName.textContent = focusText;
    }
    if (dom.handEmpty && dom.handEmpty.hidden !== true) dom.handEmpty.hidden = true;
    if (dom.handHint) {
      const cap = C.turnCardLimit(player);
      const remaining = Math.max(0, cap - (player.flags.cardsThisTurn || 0));
      const kept = player.flags.keepIds?.length || 0;
      const hint = player.flags.passActive ? '蓄力生效' : player.flags.reviveStarted ? '复活中' : '';
      const handHintText = !player.alive ? (player.reviveAt != null ? '队友正在复活你' : '倒下 · 等待队友复活')
        : ui.auto ? '托管中 · 点击「托管」可取消'
          : battle.activeUid !== player.uid ? (player.flags.passPending ? '已蓄力 · 等待下次施法回合' : '等待行动')
            : [hint, `技能 ${remaining}/${cap}`, `留牌 ${kept}/${D.RULES.keepLimit}`].filter(Boolean).join(' · ');
      if (dom.handHint.textContent !== handHintText) dom.handHint.textContent = handHintText;
    }
  }

  function basicAttackButtonState(hero) {
    const limit = Math.max(1, Number(typeof C.basicAttackLimit === 'function' ? C.basicAttackLimit(hero) : 1) || 1);
    const used = Math.max(0, Number(typeof C.basicAttacksUsed === 'function' ? C.basicAttacksUsed(hero) : (hero?.basicUsed ? 1 : 0)) || 0);
    return { limit, used, remaining: Math.max(0, limit - used) };
  }
  function syncBasicAttackLabel(hero) {
    if (!dom.btnBasicAttack) return;
    const state = basicAttackButtonState(hero);
    const label = state.limit > 1 ? `普通攻击×${state.remaining}` : '普通攻击';
    if (dom.basicLabel && dom.basicLabel.textContent !== label) dom.basicLabel.textContent = label;
    const aria = state.limit > 1 ? `${label}（已使用 ${state.used} / ${state.limit} 次）` : '普通攻击';
    if (dom.btnBasicAttack.getAttribute('aria-label') !== aria) dom.btnBasicAttack.setAttribute('aria-label', aria);
  }

  function renderBattleButtons(battle, player) {
    const canAct = player.alive && battle.activeUid === player.uid && battle.phase !== 'done' && !battle.busy;
    const basicCheck = C.canBasicAttack(player);
    syncBasicAttackLabel(player);
    const tint = (node, text) => { if (node && node.textContent !== String(text)) node.textContent = String(text); };
    if (dom.btnBasicAttack) dom.btnBasicAttack.disabled = !canAct || !basicCheck.ok;
    if (dom.btnBasicAttack && dom.btnBasicAttack.classList.contains('is-ready-action') !== (canAct && basicCheck.ok)) dom.btnBasicAttack.classList.toggle('is-ready-action', canAct && basicCheck.ok);
    if (dom.basicSub && dom.btnBasicAttack) {
      const raw = (C.basicAttackPanelPreview || C.basicAttackPreview)(player);
      const basicState = basicAttackButtonState(player);
      const subText = basicCheck.ok ? `${raw.total} 面板伤害`
        : (basicState.limit > 1 && basicState.remaining <= 0 ? '本回合次数已用完' : basicCheck.reason);
      tint(dom.basicSub, subText);
      const critLine = raw.crit != null
        ? `\n暴击伤害：攻击力 ${raw.physical} × 1.5 × 暴击伤害 ${raw.critDmg} = ${raw.crit}（暴击率 ${Math.round((raw.critRate || 0) * 100)}%）`
        : '';
      const title = `普通攻击 = 攻击力 ${raw.physical} × 1.0 = ${raw.total}${critLine}\n仅按攻击力计算；最终伤害再结算增减伤与目标抗性`;
      if (dom.btnBasicAttack.title !== title) dom.btnBasicAttack.title = title;
    }
    if (dom.btnHitFlower) {
      const hideHit = !battle.flower;
      if (dom.btnHitFlower.hidden !== hideHit) dom.btnHitFlower.hidden = hideHit;
      const canHit = canAct && C.canHitFlower(battle, player).ok;
      if (dom.btnHitFlower.disabled !== !canHit) dom.btnHitFlower.disabled = !canHit;
      if (dom.btnHitFlower.classList.contains('is-ready-action') !== (canHit && Boolean(battle.flower))) dom.btnHitFlower.classList.toggle('is-ready-action', canHit && Boolean(battle.flower));
    }
    if (dom.flowerSub) {
      const cfg = ARENA().FLOWER;
      const check = C.canHitFlower(battle, player);
      const flowerText = !battle.flower ? '本擂台无中立单位'
        : !C.flowerReady(battle) ? '花卉已被打空'
          : !check.ok ? check.reason : `回 ${Math.round(cfg.healPct * 100)}% 生命 · 护盾 ${Math.round(cfg.shieldPct * 100)}%`;
      tint(dom.flowerSub, flowerText);
    }
    if (dom.btnEndTurn) {
      if (dom.btnEndTurn.disabled !== !canAct) dom.btnEndTurn.disabled = !canAct;
      const pass = canAct && C.canPass(battle, player);
      const cap = C.turnCardLimit(player);
      const cardsLeft = Math.max(0, cap - (player.flags.cardsThisTurn || 0));
      const noActionLeft = canAct && !pass && cardsLeft === 0 && !basicCheck.ok;
      if (dom.btnEndTurn.classList.contains('is-pass-charge') !== pass) dom.btnEndTurn.classList.toggle('is-pass-charge', pass);
      if (dom.btnEndTurn.classList.contains('is-end-suggested') !== noActionLeft) dom.btnEndTurn.classList.toggle('is-end-suggested', noActionLeft);
      tint(dom.btnEndTurn.querySelector('span'), pass ? '结束并蓄力' : '结束回合');
      const endTitle = pass ? '本回合不行动，保留指定牌（没指定则最多留 5 张），下次补到 6 张，可出 3 张技能牌' : '结束当前回合，保留指定手牌';
      if (dom.btnEndTurn.title !== endTitle) dom.btnEndTurn.title = endTitle;
    }
  }

  function renderReviveOptions(battle, player) {
    const box = dom.reviveOptions;
    if (!box) return;
    if (!player || !player.alive || battle.phase === 'done') {
      if (box.hidden !== true) box.hidden = true;
      if (box._markup) { box.innerHTML = ''; box._markup = ''; }
      return;
    }
    const targets = C.reviveTargets(battle, player);
    if (!targets.length) {
      if (box.hidden !== true) box.hidden = true;
      if (box._markup) { box.innerHTML = ''; box._markup = ''; }
      return;
    }
    const markup = `<span class="revive-label">✚ 复活队友</span>` + targets.map((mate) => {
      const check = C.canRevive(battle, player, mate.uid);
      return `<button class="revive-btn" type="button" data-revive="${mate.uid}" ${!battle.busy && check.ok ? '' : 'disabled'} title="${esc(check.reason || `发起后仍可行动 · ${C.REVIVE_ROUNDS} 回合后 ${mate.name} 重新站起`)}">
        <img src="${avatarSrc(mate.champ.portrait)}" alt="">${esc(mate.name)}
      </button>`;
    }).join('');
    if (box.hidden !== false) box.hidden = false;
    if (box._markup !== markup) {
      box.innerHTML = markup;
      box._markup = markup;
    }
  }

  // 击杀播报的样式同时随脚本注入，避免只更新了 JS 而旧缓存 CSS 未加载时退化成大图 / 靠左排列。
  const KILL_BANNER_CSS = `
    .kill-feeds { position: absolute; top: 8px; left: 50%; transform: translateX(-50%); display: grid; justify-items: center; gap: 4px; z-index: 24; pointer-events: none; }
    .kill-banner { display: flex; align-items: center; gap: 10px; padding: 5px 14px; border: 1px solid rgba(230, 193, 90, 0.68); border-radius: 6px; background: linear-gradient(90deg, rgba(24, 12, 8, 0.96), rgba(7, 16, 27, 0.96) 45%, rgba(12, 20, 32, 0.96)); box-shadow: 0 4px 18px rgba(0, 0, 0, 0.55), 0 0 22px rgba(230, 193, 90, 0.18); color: #fff4dd; font-size: clamp(13px, 1vw, 17px); font-weight: 600; white-space: nowrap; animation: kill-notice 2.6s both; }
    .kill-unit { display: inline-flex; align-items: center; gap: 6px; }
    .kill-unit img { width: 26px !important; height: 26px !important; max-width: 26px; max-height: 26px; border: 1px solid currentColor; border-radius: 50%; object-fit: cover; }
    .kill-unit.route-ally { color: #8feded; }
    .kill-unit.route-enemy { color: #ffaaa1; }
    .kill-verdict { display: inline-flex; align-items: center; gap: 5px; padding: 2px 10px; border: 1px solid rgba(255, 214, 120, 0.45); border-radius: 3px; background: rgba(120, 30, 25, 0.45); color: #ffd979; font-family: var(--serif); font-size: 0.95em; letter-spacing: 0.14em; }
    .kill-verdict i { font-style: normal; }
    .battle-stage:has(.kill-banner) .city-banner { opacity: 0; }
    @keyframes kill-notice { 0% { opacity: 0; transform: translateY(-6px) scale(0.96); } 6% { opacity: 1; transform: none; } 82% { opacity: 1; } 100% { opacity: 0; transform: translateY(-4px); } }
    @media (prefers-reduced-motion: reduce) { .kill-banner { animation: none; } }
  `;

  function ensureKillBannerStyles() {
    if (document.getElementById('kill-banner-style')) return;
    const style = document.createElement('style');
    style.id = 'kill-banner-style';
    style.textContent = KILL_BANNER_CSS;
    document.head.appendChild(style);
  }

  // 顶部条幅只播报击杀结果：谁击杀了谁。普攻、技能与伤害数值交给战场特效和下方战报。
  function showKillBanner(layer, source, target) {
    if (!layer || !source || !target || source.uid === target.uid) return;
    ensureKillBannerStyles();
    let feeds = layer.querySelector('.kill-feeds');
    if (!feeds) {
      feeds = document.createElement('div');
      feeds.className = 'kill-feeds';
      layer.appendChild(feeds);
    }
    const row = document.createElement('div');
    row.className = 'kill-banner';
    row.dataset.sourceUid = source.uid;
    row.dataset.targetUid = target.uid;
    const unit = (hero) => `<span class="kill-unit route-${hero.side}"><img src="${esc(hero.champ?.portrait || hero.icon || '')}" alt="" width="26" height="26">${esc(hero.name)}</span>`;
    row.innerHTML = `${unit(source)}<strong class="kill-verdict"><i>⚔</i>击杀</strong>${unit(target)}`;
    feeds.prepend(row);
    while (feeds.children.length > 2) feeds.lastChild.remove();
    setTimeout(() => row.remove(), 2600);
  }

  function renderFloats(battle) {
    const layer = dom.battleFx;
    if (!layer) return;
    if (!battle.floats?.length) return;
    if (linkIsHost() && !battle.serverStage && !battle.spectator) Duel.captureFx(battle);
    const recent = battle.floats.splice(0, battle.floats.length);
    // 利刃华尔兹逐斩显示，其余同一动作的多段伤害合并显示。
    const visualByKey = new Map();
    const criticalDamageKeys = new Set(recent.filter((entry) => entry.type === 'damage' && entry.isCritical)
      .map((entry) => `${entry.hero}|${entry.source || ''}`));
    recent.forEach((item) => {
      // 控制、增益和减益效果已显示在英雄状态栏与战报中，避免同一击的状态词盖住伤害数字。
      if (item.type === 'status') return;
      const damageLike = item.type === 'damage' || item.type === 'dot';
      if (item.type === 'crit' && criticalDamageKeys.has(`${item.hero}|${item.source || ''}`)) return;
      const key = item.skill?.strike ? item.id : damageLike
        ? [item.type, item.hero, item.source || '', item.damageType || '', item.skill?.type, item.isCritical].join(':')
        : [item.type, item.hero, item.source || '', item.label || ''].join(':');
      const existing = visualByKey.get(key);
      if (!existing) {
        visualByKey.set(key, { ...item, _skillNames: item.skill?.name ? [item.skill.name] : [] });
        return;
      }
      if (damageLike) {
        existing.amount += item.amount;
        if (existing.healthLost != null && item.healthLost != null) existing.healthLost += item.healthLost;
        else delete existing.healthLost;
        existing.absorbed = (existing.absorbed || 0) + (item.absorbed || 0);
        existing.isCritical = existing.isCritical || item.isCritical;
        existing.isOnHit = existing.isOnHit || item.isOnHit;
        if (item.skill?.name && !existing._skillNames.includes(item.skill.name)) existing._skillNames.push(item.skill.name);
      } else if (['heal', 'shield', 'mana', 'fury'].includes(item.type)) {
        existing.amount += item.amount;
      }
    });
    const visuals = Array.from(visualByKey.values());
    const damageVisuals = visuals.filter((item) => item.type === 'damage' && item.skill?.type !== 'effect' && item.skill?.type !== 'environment');
    if (damageVisuals.length) {
      const crit = damageVisuals.some((item) => item.isCritical);
      if (!pendingBattleImpactSfx || crit) pendingBattleImpactSfx = crit ? 'crit' : 'hit';
      if (!battleImpactSfxFallbackTimer) {
        const playPendingImpactSound = () => {
          battleImpactSfxFallbackTimer = null;
          const sound = pendingBattleImpactSfx;
          pendingBattleImpactSfx = null;
          if (!sound) return;
          const now = performance.now();
          const minimumGap = sound === 'crit' ? 190 : 96;
          const waitMore = minimumGap - (now - lastBattleImpactAudioAt);
          if (waitMore > 0) {
            pendingBattleImpactSfx = sound;
            battleImpactSfxFallbackTimer = setTimeout(playPendingImpactSound, waitMore);
            return;
          }
          lastBattleImpactAudioAt = now;
          sfx(sound);
        };
        battleImpactSfxFallbackTimer = setTimeout(playPendingImpactSound, 175);
      }
    }
    const units = battle.allies.concat(battle.enemies, battle.companions || [], battle.clones || []);
    const unitByUid = new Map(units.map((unit) => [unit.uid, unit]));
    const flashedPairs = new Set();
    const floatRows = new Map();
    const pairOf = item => `${item.source}:${item.hero}`;
    // 下一次攻击到达时清掉上次同一目标的残留浮字，近期命中仍可在上方查看。
    const changed = new Set(visuals.map(item => item.hero));
    for (const old of layer.querySelectorAll('.float-number')) {
      if (!old.dataset.strike && changed.has(old.dataset.targetUid)) old.remove();
    }
    const stageRect = layer.getBoundingClientRect();
    const targetElements = new Map();
    const targetRects = new Map();
    const sourceRects = new Map();
    const impactClassesByTarget = new Map();
    const fragment = document.createDocumentFragment();
    let hasCriticalHit = false;
    const targetFor = (uid) => {
      if (!uid) return null;
      if (!targetElements.has(uid)) targetElements.set(uid, $(`.hero-card[data-hero-uid="${uid}"], .void-clone-card[data-companion-uid="${uid}"], .void-clone-card[data-clone-uid="${uid}"]`));
      return targetElements.get(uid);
    };
    // 怒气与受伤分开排布，优先给伤害数字留出空间。
    const priority = item => item.isCritical ? 0 : item.type === 'damage' && !item.isOnHit ? 1
      : item.type === 'fury' ? 2 : item.type === 'damage' ? 3 : 4;
    visuals.sort((a, b) => priority(a) - priority(b));
    visuals.forEach((item) => {
      const target = targetFor(item.hero);
      if (!target) return;
      if (item.type === 'kill') {
        const killer = unitByUid.get(item.source);
        const victim = unitByUid.get(item.hero);
        if (killer && victim) showKillBanner(layer, killer, victim);
        return;
      }
      if (item.type === 'damage' || item.type === 'dot') {
        const tone = `is-impact-${item.damageType || 'physical'}`;
        const impactClasses = ['is-impacting', 'is-hit-shaking', tone];
        if (item.isOnHit) impactClasses.push('is-on-hit-impact');
        if (item.isCritical) impactClasses.push('is-critical-impact');
        const previousCleanup = battleFxCleanupTimers.get(target);
        if (previousCleanup) clearTimeout(previousCleanup);
        battleFxCleanupTimers.delete(target);
        target.classList.remove('is-impacting', 'is-impact-physical', 'is-impact-magic', 'is-impact-true', 'is-on-hit-impact', 'is-critical-impact');
        impactClassesByTarget.set(target, impactClasses);
        if (item.isCritical) hasCriticalHit = true;
      }
      const rect = targetRects.get(target) || target.getBoundingClientRect();
      targetRects.set(target, rect);
      const strike = item.skill?.strike || 0;
      const row = floatRows.get(item.hero) || 0;
      floatRows.set(item.hero, row + 1);
      const el = document.createElement('span');
      el.className = `float-number is-${item.type} is-${item.damageType || ''}`;
      if (item.id) el.dataset.floatId = item.id;
      if (item.source) el.dataset.sourceUid = item.source;
      el.dataset.targetUid = item.hero || '';
      if (item.isOnHit) el.classList.add('is-on-hit');
      if (item.isCritical) el.classList.add('is-critical');
      el.style.left = `${rect.left - stageRect.left + rect.width * 0.5}px`;
      if (strike) {
        el.dataset.strike = strike;
        el.style.animationDelay = `${.1 + .13 * (strike - 1)}s`;
        el.style.left = `${rect.left - stageRect.left + rect.width * (row % 2 ? .72 : .28)}px`;
      }
      const offset = strike ? (Math.floor(row / 2) % 4 - 1) * Math.min(30, rect.height / 4) : row ? (row % 2 ? -1 : 1) * Math.ceil(row / 2) * 37 : 0;
      el.style.top = `${Math.max(14, rect.top - stageRect.top + rect.height * 0.44 + offset)}px`;
      const source = item.source && units.find((unit) => unit.uid === item.source);
      const isDamage = item.type === 'damage' || item.type === 'dot';
      const lost = item.healthLost ?? Math.max(0, Math.abs(item.amount) - (item.absorbed || 0));
      el.textContent = item.type === 'fury' ? `怒气 +${item.amount}`
        : item.type === 'heal' || item.type === 'shield' ? `+${item.amount}`
        : item.type === 'crit' || item.type === 'status' ? (item.label || '')
        : isDamage ? `${item.isCritical ? '暴击 ' : ''}${lost}` : `${item.amount}`;
      if (item.type === 'miss') {
        el.textContent = item.label || '未命中';
      }
      if (isDamage && item.skill) {
        const caption = document.createElement('small');
        const skillName = item._skillNames.length ? item._skillNames.join(' · ') : item.skill.name;
        caption.textContent = [
          strike ? `第 ${strike} 斩` : skillName || '战斗效果',
          item.isOnHit ? '攻击特效' : '',
          item.absorbed ? `护盾吸收 ${item.absorbed}` : '',
        ].filter(Boolean).join(' · ');
        if (!lost && item.absorbed) el.firstChild.textContent = item.isCritical ? '暴击 · 格挡' : '格挡';
        el.appendChild(caption);
        if (source && source.uid !== item.hero) {
          const pairKey = pairOf(item);
          const receiver = units.find(unit => unit.uid === item.hero);
          if (item.type !== 'dot' && !flashedPairs.has(pairKey)) {
            flashedPairs.add(pairKey);
          const sourceElement = targetFor(source.uid);
            if (sourceElement) {
              const sourceRect = sourceRects.get(sourceElement) || sourceElement.getBoundingClientRect();
              sourceRects.set(sourceElement, sourceRect);
              sourceElement.classList.add('is-attacking');
              setTimeout(() => sourceElement.classList.remove('is-attacking'), 300);
              const beam = document.createElement('i');
              beam.className = `battle-impact is-${item.damageType || 'physical'}`;
              if (item.skill?.type === 'basic') beam.classList.add('is-basic-attack');
              if (item.isOnHit) beam.classList.add('is-on-hit');
              if (item.isCritical) beam.classList.add('is-critical');
              const sourceX = sourceRect.left + sourceRect.width * 0.5 - stageRect.left;
              const sourceY = sourceRect.top + sourceRect.height * 0.5 - stageRect.top;
              const targetX = rect.left + rect.width / 2 - stageRect.left;
              const targetY = rect.top + rect.height / 2 - stageRect.top;
              beam.style.left = `${sourceX}px`;
              beam.style.top = `${sourceY}px`;
              const impactDistance = Math.hypot(targetX - sourceX, targetY - sourceY);
              beam.style.setProperty('--impact-distance', `${impactDistance}px`);
              beam.style.setProperty('--impact-angle', `${Math.atan2(targetY - sourceY, targetX - sourceX)}rad`);
              beam.setAttribute('aria-hidden', 'true');
              const trail = document.createElement('i');
              trail.className = `battle-impact-trail is-${item.damageType || 'physical'}${item.skill?.type === 'basic' ? ' is-basic-attack' : ''}${item.isOnHit ? ' is-on-hit' : ''}${item.isCritical ? ' is-critical' : ''}`;
              trail.style.left = `${sourceX}px`;
              trail.style.top = `${sourceY}px`;
              trail.style.width = `${impactDistance}px`;
              trail.style.setProperty('--impact-angle', `${Math.atan2(targetY - sourceY, targetX - sourceX)}rad`);
              trail.setAttribute('aria-hidden', 'true');
              const burst = document.createElement('i');
              burst.className = `battle-impact-burst is-${item.damageType || 'physical'}${item.isCritical ? ' is-critical' : ''}${item.isOnHit ? ' is-on-hit' : ''}`;
              burst.style.left = `${targetX}px`;
              burst.style.top = `${targetY}px`;
              burst.style.setProperty('--impact-angle', `${Math.atan2(targetY - sourceY, targetX - sourceX)}rad`);
              burst.style.animationDelay = '0.18s';
              burst.setAttribute('aria-hidden', 'true');
              fragment.appendChild(trail);
              fragment.appendChild(beam);
              fragment.appendChild(burst);
              setTimeout(() => { trail.remove(); beam.remove(); burst.remove(); }, 560);
            }
          }
        }
      }
      fragment.appendChild(el);
      // 浮字停留更久：伤害 / 攻击数字约 2.6 秒，治疗、护盾、怒气等约 2.7 秒。
      setTimeout(() => el.remove(), strike ? 2600 + strike * 130 : isDamage ? 2600 : 2700);
    });
    layer.appendChild(fragment);
    if (impactClassesByTarget.size) {
      const applyImpact = () => {
        impactClassesByTarget.forEach((classes, target) => {
          if (!target.isConnected) return;
          target.classList.add(...classes);
          const cleanupTimer = setTimeout(() => {
            target.classList.remove(...classes);
            battleFxCleanupTimers.delete(target);
          }, 510);
          battleFxCleanupTimers.set(target, cleanupTimer);
        });
      };
      if (typeof global.requestAnimationFrame === 'function') global.requestAnimationFrame(applyImpact);
      else setTimeout(applyImpact, 0);
    }
    if (hasCriticalHit && !ui.hoverTipOn) {
      const stage = document.querySelector('.battle-stage');
      if (stage) {
        if (battleStageShakeTimer) clearTimeout(battleStageShakeTimer);
        stage.classList.remove('is-shaking');
        const applyShake = () => {
          stage.classList.add('is-shaking');
          battleStageShakeTimer = setTimeout(() => {
            stage.classList.remove('is-shaking');
            battleStageShakeTimer = null;
          }, 360);
        };
        if (typeof global.requestAnimationFrame === 'function') global.requestAnimationFrame(applyShake);
        else setTimeout(applyShake, 0);
      }
    }
  }

  function afterPlayerAction() {
    const battle = Arena.state.battle;
    const t = Arena.state.tournament;
    if (battle?.playerHero) {
      battle.playerHero.timeoutStreak = 0;
      battle.playerHero.autoReason = '';
    }
    battle.choiceUntil = 0;
    renderBattle();
    if (t && (t.phase === 'over' || (t.lastResult && t.lastResult.surrendered))) return;
    if (battle && battle.result) later('battleEnd', showBattleResult, 500);
    else if (battle && !battle.busy && battle.activeUid === battle.playerHero?.uid
      && !C.hasAvailableAction(battle, battle.playerHero)) endPlayerTurn(false);
  }

  function openCardChoice(card) {
    const modes = card.choiceModes || [];
    if (!modes.length) return;
    openModal(`
      <div class="card-choice-modal">
        <p class="eyebrow">${esc(card.name)} · 选择卡牌</p>
        <h2>选择技能效果</h2>
        <div class="card-choice-options">
          ${modes.map((mode) => `
            <button class="card-choice-option" type="button" data-card-choice="${esc(mode.id)}">
              <b>${esc(mode.name)}</b><span>${C.cardDescription(Arena.state.battle.playerHero, card, mode.desc)}</span>
            </button>`).join('')}
        </div>
      </div>`);
    $$('[data-card-choice]', dom.modalRoot).forEach((button) => {
      button.addEventListener('click', () => {
        closeModal();
        playPlayerCard(card.uid, button.dataset.cardChoice);
      });
    });
  }

  function playPlayerCard(cardUid, choiceId, primaryUid) {
    const battle = Arena.state.battle;
    const player = battle && battle.playerHero;
    if (!battle || !player) return;
    if (battle.activeUid !== player.uid || battle.busy) return;
    const card = player.hand.find((entry) => entry.uid === cardUid);
    if (!card) { closeModal(); return; }
    if (card && card.choiceModes && card.choiceModes.length && !choiceId) {
      openCardChoice(card);
      return;
    }
    const mode = card?.choiceModes?.find(entry => entry.id === choiceId)?.target || card?.target;
    if (card && ['ally', 'allyOther'].includes(mode) && !primaryUid) {
      const friends = C.alliesOf(battle, player).filter(unit => !unit.isPet && !unit.isClone && (mode !== 'allyOther' || unit !== player));
      if (!friends.length) { toast('没有合法友军目标'); return; }
      openModal(`<div class="card-choice-modal"><p class="eyebrow">${esc(card.name)}</p><h2>选择友军目标</h2><div class="card-choice-options">${friends.map(unit => `<button class="card-choice-option" type="button" data-ally-target="${esc(unit.uid)}"><b>${esc(unit.name)}${unit === player ? '（自己）' : ''}</b><span>生命 ${Math.ceil(unit.hp)} / ${Math.ceil(unit.maxHp)}</span></button>`).join('')}</div></div>`);
      $$('[data-ally-target]', dom.modalRoot).forEach(button => button.addEventListener('click', () => {
        closeModal();
        playPlayerCard(cardUid, choiceId, button.dataset.allyTarget);
      }));
      return;
    }
    if (remoteBattle(battle)) {
      const check = typeof C.canPlay === 'function' ? C.canPlay(player, card) : { ok: true };
      if (check && check.ok === false) { toast(check.reason || '无法打出'); return; }
      sendBattleAction({
        kind: 'playCard', cardUid, choiceId, primaryUid: primaryUid || battle.focusUid || null,
      });
      return;
    }
    const result = C.playCard(battle, player, cardUid, primaryUid || battle.focusUid, choiceId);
    if (!result.ok) { toast(result.reason || '无法打出'); return; }
    sfx('card');
    afterPlayerAction();
  }

  function playerBasic() {
    const battle = Arena.state.battle;
    const player = battle && battle.playerHero;
    if (!battle || !player) return;
    if (battle.activeUid !== player.uid || battle.busy) return;
    if (remoteBattle(battle)) {
      const check = typeof C.canBasicAttack === 'function' ? C.canBasicAttack(player) : { ok: true };
      if (check && check.ok === false) { toast(check.reason || '无法攻击'); return; }
      sendBattleAction({ kind: 'basic', targetUid: battle.focusUid || null });
      return;
    }
    const result = C.basicAttack(battle, player, battle.focusUid);
    if (!result.ok) { toast(result.reason || '无法攻击'); return; }
    sfx('hit');
    afterPlayerAction();
  }

  function playerHitFlower() {
    const battle = Arena.state.battle;
    const player = battle && battle.playerHero;
    if (!battle || !player) return;
    if (battle.activeUid !== player.uid || battle.busy) return;
    if (remoteBattle(battle)) {
      const check = typeof C.canHitFlower === 'function' ? C.canHitFlower(battle, player) : { ok: true };
      if (check && check.ok === false) { toast(check.reason || '无法汲取花卉'); return; }
      sendBattleAction({ kind: 'flower' });
      return;
    }
    const result = C.basicAttack(battle, player, 'flower');
    if (!result.ok) { toast(result.reason || '无法汲取花卉'); return; }
    sfx('heal');
    afterPlayerAction();
  }

  function playerRevive(uid) {
    const battle = Arena.state.battle;
    const player = battle && battle.playerHero;
    if (!battle || !player) return;
    if (battle.activeUid !== player.uid || battle.busy) return;
    if (remoteBattle(battle)) {
      const check = typeof C.canRevive === 'function' ? C.canRevive(battle, player, uid) : { ok: true };
      if (check && check.ok === false) { toast(check.reason || '现在不能复活队友'); return; }
      sendBattleAction({ kind: 'revive', targetUid: uid });
      return;
    }
    const result = C.startRevive(battle, player, uid);
    if (!result.ok) { toast(result.reason || '现在不能复活队友'); return; }
    sfx('win');
    afterPlayerAction();
  }

  async function endPlayerTurn(manual = true) {
    const battle = Arena.state.battle;
    const player = battle && battle.playerHero;
    if (!battle || !player || battle.busy || battle.activeUid !== player.uid) return;
    if (remoteBattle(battle)) {
      sendBattleAction({ kind: 'endTurn', manual });
      return;
    }
    player.timeoutStreak = 0;
    player.autoReason = '';
    battle.busy = true;
    renderBattle();
    C.advanceTurn(battle, { manual });
    if (battle.result) { showBattleResult(); return; }
    resumeBattle();
  }

  function setAuto(on) {
    ui.auto = Boolean(on);
    if (dom.btnBattleAuto) {
      dom.btnBattleAuto.classList.toggle('is-on', ui.auto);
      dom.btnBattleAuto.textContent = ui.auto ? '托管中' : '托管';
    }
  }

  function toggleAuto() {
    const b = Arena.state.battle;
    if (!b || b.result || b.spectator) return;
    setAuto(!ui.auto);
    if (ui.auto && dom.modalRoot?.querySelector('.card-choice-modal')) closeModal();
    if (remoteBattle(b)) {
      const request = ui.autoPending = { id: b.id, on: ui.auto, seq: ++autoSeq };
      const sent = b.serverStage ? duelCommand('duel_auto', b, request) : linkSend('battle_auto', request);
      sent.then(reply => {
        if (ui.autoPending !== request || (reply && reply.accepted !== false)) return;
        ui.autoPending = null;
        setAuto(Arena.state.battle?.playerHero?.autoControlled);
        toast('托管设置未同步，请重试');
      });
      if (b.activeUid === b.playerHero?.uid && ui.auto) b.busy = true;
      renderBattle();
    } else if (ui.auto) resumeBattle();
    else renderBattle();
  }

  let autoSeq = 0;
  function updateBattleClock(battle) {
    const hero = C.activeHeroOf(battle);
    const guest = remoteBattle(battle);
    if (!hero || battle.busy || battle.spectator || battle.result ||
        (!guest && !(hero.isPlayer && !ui.auto) && !(linkIsRemoteHuman(hero) && !hero.autoControlled))) {
      battle.choiceUntil = 0;
      clearTimer('battleChoice');
      return;
    }
    if (!guest && (!battle.choiceUntil || battle.choiceUid !== hero.uid)) {
      battle.choiceUid = hero.uid;
      battle.choiceUntil = Date.now() + CHOICE_MS;
    }
    if (!battle.choiceUntil || ui.timers.has('battleChoice')) return;
    every('battleChoice', () => {
      const live = Arena.state.battle;
      if (!live?.choiceUntil || live.busy || live.result || ui.screen !== 'screen-battle') { clearTimer('battleChoice'); return; }
      renderTurnState(live);
      if (!remoteBattle(live) && Date.now() >= live.choiceUntil) autoBattleTurn(live);
    }, 250);
  }

  function autoBattleTurn(battle) {
    const hero = C.activeHeroOf(battle);
    if (!hero || battle !== Arena.state.battle || battle.busy || ui.battleRunning) return;
    clearTimer('battleChoice');
    if (dom.modalRoot?.querySelector('.card-choice-modal')) closeModal();
    hero.timeoutStreak = Math.max(0, Number(hero.timeoutStreak) || 0) + 1;
    if (hero.timeoutStreak >= 3 && !hero.autoControlled) {
      hero.autoControlled = true;
      hero.autoReason = 'timeout';
      if (hero === battle.playerHero) setAuto(true);
      toast(`${hero.name || '该玩家'}连续 3 次超时，已自动开启托管。`, 3200);
      if (linkIsHost() && !battle.serverStage) scheduleLinkBattleSync(true);
    }
    battle.busy = true;
    battle.choiceUntil = 0;
    Duel.randomTurn(battle, hero);
    if (!battle.result) C.advanceTurn(battle);
    if (battle.result) { renderBattle(); later('battleEnd', showBattleResult, 500); }
    else resumeBattle();
  }

  async function resumeBattle() {
    const battle = Arena.state.battle;
    if (!battle || remoteBattle(battle) || ui.battleRunning || battle.phase === 'done' || battle.result) return;
    ui.battleRunning = true;
    try {
      let guard = 0;
      while (battle.phase !== 'done' && guard < 400) {
        guard += 1;
        const live = Arena.state.tournament;
        if (Arena.state.battle !== battle || (live && (live.phase === 'over' || (live.lastResult && live.lastResult.surrendered)))) break;
        const hero = C.activeHeroOf(battle);
        if (!hero) break;
        const remoteHuman = linkIsRemoteHuman(hero) && !hero.autoControlled;
        battle.phase = hero.isPlayer && !ui.auto ? 'player' : hero.side === 'ally' ? 'ally' : 'enemy';
        if (!C.hasAvailableAction(battle, hero)) {
          battle.busy = true;
          renderBattle();
          await wait(320);
          C.advanceTurn(battle);
          continue;
        }
        if (hero.isPlayer && !ui.auto) {
          battle.busy = false;
          renderBattle();
          return;
        }
        if (remoteHuman) {
          // 客机操作由房主校验，超时后由同一份战斗时钟代选。
          battle.busy = false;
          renderBattle();
          return;
        }
        battle.busy = true;
        renderBattle();
        await wait(140);
        await runAIHero(battle, hero);
        if (battle.result) break;
        C.advanceTurn(battle);
        renderBattle();
        await wait(120);
      }
      if (battle.result) {
        battle.phase = 'done';
        renderBattle();
        await wait(500);
        showBattleResult();
      }
    } finally {
      ui.battleRunning = false;
    }
  }

  async function runAIHero(battle, hero) {
    let actions = 0;
    for (let guard = 0; hero.alive && !battle.result && guard < 7; guard += 1) {
      const action = AI.chooseAction(battle, hero);
      if (!action) break;
      if (action.kind === 'revive') {
        C.startRevive(battle, hero, action.targetUid);
        renderBattle();
        await wait(360);
        continue;
      }
      if (action.kind === 'flower') {
        if (!C.basicAttack(battle, hero, 'flower').ok) { hero.flags.flowerSkip = true; continue; }
      } else if (action.kind === 'basic') {
        if (!C.basicAttack(battle, hero, action.targetUid).ok) break;
        renderBattle();
        await wait(320);
        break;
      } else if (!C.playCard(battle, hero, action.cardUid, action.targetUid, action.choiceId).ok) {
        break;
      }
      actions += 1;
      renderBattle();
      await wait(actions > 2 ? 300 : 390);
    }
    // 还没用掉普攻的英雄，在回合结束前补一记普攻
    if (hero.alive && C.canBasicAttack(hero).ok && !hero.flags.skipTurn && !battle.result) {
      const target = C.pickTargets(battle, hero, 'enemy', null)[0];
      if (target) { C.basicAttack(battle, hero, target.uid); renderBattle(); await wait(200); }
    }
  }

  function showBattleResult() {
    const battle = Arena.state.battle;
    const t = Arena.state.tournament;
    if (!battle || battle.spectator || !battle.result || !t || ui.screen !== 'screen-battle') return;
    if (t.phase === 'over' || (t.lastResult && t.lastResult.surrendered)) return;
    clearTimer('battleResume');
    clearTimer('battleEnd');
    battle.phase = 'done';
    if (battle.serverStage) void duelCommand('duel_close', battle);
    const result = E.resolvePlayerBattle(t, battle);
    Arena.state.lastResult = result;
    continueAfterMainBattle(t, result);
  }

  function sendSpectatorWait() {
    if (linkIsHost()) void linkSend('link_wait', { title: '本场战斗已结束', sub: '正在等待其他小队完成战斗…' });
  }

  function continueAfterMainBattle(t, result) {
    if (!t || !t.pendingRoundResult) {
      showResultScreen(result);
      return;
    }
    clearTimer('parallelSpectator');
    const matches = t.spectatorMatches || [];
    const first = matches.find((match) => !match.bye && !match.resolved);
    if (!first) {
      const finished = E.finishSpectatorRound(t);
      showResultScreen(finished.ok ? finished.result : result);
      return;
    }
    sendSpectatorWait();
    ui.spectatorMatchId = first.id;
    const battle = E.startSpectatorBattle(t, first.id);
    if (!battle) {
      toast('无法载入这场观战对局。');
      return;
    }
    if (dom.battleSpectatorPanel) dom.battleSpectatorPanel.hidden = false;
    enterBattle(battle);
    renderSpectatorPanel(t);
    startSpectatorPlayback();
  }

  function renderSpectatorPanel(t) {
    if (!dom.battleSpectatorPanel || !t) return;
    const matches = t.spectatorMatches || [];
    const unresolved = matches.filter((match) => !match.resolved);
    const markup = matches.map((match) => {
      const winnerName = match.winner === match.a ? match.aName : match.bName;
      const status = match.bye ? '轮空'
        : match.resolved ? `胜者 · ${winnerName}`
          : match.id === ui.spectatorMatchId ? '正在观战' : '同步进行中';
      const facesOf = (teamId, fallbackName) => {
        const team = E.teamById(t, teamId);
        const heroes = team && Array.isArray(team.heroes) ? team.heroes.slice(0, 2) : [];
        const faces = heroes.map((hero) => {
          const champ = champOf(hero.champId);
          return champ && champ.portrait
            ? `<img class="spectator-face" src="${avatarSrc(champ.portrait)}" alt="${esc(champ.name)}" title="${esc(champ.name)}">`
            : `<i class="spectator-face-fallback">${esc((fallbackName || '?').slice(0, 1))}</i>`;
        }).join('');
        return faces || `<i class="spectator-face-fallback">${esc((fallbackName || '?').slice(0, 1))}</i>`;
      };
      const aFaces = facesOf(match.a, match.aName);
      const bFaces = facesOf(match.b, match.bName);
      return `<button class="spectator-match ${match.id === ui.spectatorMatchId ? 'is-active' : ''} ${match.resolved ? 'is-complete' : ''}" type="button" data-watch-match="${esc(match.id)}" title="点击观战：${esc(match.aName)} VS ${esc(match.bName)}" ${match.bye ? 'disabled' : ''}>
        <span class="spectator-vs-row">
          <span class="spectator-side is-a">${aFaces}</span>
          <i class="spectator-vs-badge">VS</i>
          <span class="spectator-side is-b">${bFaces}</span>
        </span>
        <span class="spectator-match-teams"><b>${esc(match.aName)}</b><i>VS</i><b>${esc(match.bName)}</b></span>
        <small>${status}</small>
      </button>`;
    }).join('');
    if (dom.battleSpectatorList && dom.battleSpectatorList.innerHTML !== markup) {
      dom.battleSpectatorList.innerHTML = markup;
    }
    if (dom.battleSpectatorStatus) {
      dom.battleSpectatorStatus.textContent = unresolved.length
        ? `本轮还有 ${unresolved.length} 场对局进行中。可随时切换观战队伍。`
        : '本轮其他对局均已结束，即将自动进入战局结算。';
    }
    if (dom.btnFinishSpectatorRound) {
      dom.btnFinishSpectatorRound.disabled = unresolved.length > 0;
      dom.btnFinishSpectatorRound.textContent = unresolved.length > 0 ? '等待本轮对局结束' : '正在结算…';
    }
  }

  function selectSpectatorMatch(matchId) {
    const t = Arena.state.tournament;
    if (!t) return;
    clearTimer('parallelSpectator');
    const match = (t.spectatorMatches || []).find((entry) => entry.id === matchId);
    if (!match || match.bye) return;
    ui.spectatorMatchId = match.id;
    const battle = E.startSpectatorBattle(t, match.id);
    if (!battle) return;
    ui.lastRenderedLogId = null;
    enterBattle(battle);
    renderSpectatorPanel(t);
    startSpectatorPlayback();
  }

  // 玩家战斗进行时，后台同步推进其他队伍的对局。
  // 玩家战斗结束时若其他对局已全部结束，引擎会直接结算；否则进入观战。
  function startParallelSpectatorClock(t) {
    if (!t || ui.timers.has('parallelSpectator')) return;
    every('parallelSpectator', () => {
      const current = Arena.state.tournament;
      const battle = Arena.state.battle;
      if (!current || current !== t || ui.screen !== 'screen-battle'
        || current.pendingRoundResult || !battle || battle.spectator) {
        clearTimer('parallelSpectator');
        return;
      }
      E.advanceSpectatorMatches(current, 2);
    }, linkIsHost() ? 400 : 900);
  }

  function startSpectatorPlayback() {
    if (ui.timers.has('spectatorPlayback')) return;
    every('spectatorPlayback', () => {
      const t = Arena.state.tournament;
      if (!t || !t.pendingRoundResult || ui.screen !== 'screen-battle') {
        clearTimer('spectatorPlayback');
        return;
      }
      const matches = t.spectatorMatches || [];
      matches.forEach((match) => {
        const battle = match.battle;
        if (match.resolved || match.bye || !battle) return;
        if (!battle.result) {
          const hero = C.activeHeroOf(battle);
          if (hero && hero.alive) E.runAIHeroTurn(battle, hero);
          if (!battle.result) C.advanceTurn(battle);
        }
        if (battle.result) {
          battle.phase = 'done';
          E.resolveSpectatorBattle(t, battle);
        }
      });
      const selected = matches.find((match) => match.id === ui.spectatorMatchId);
      if (selected && Arena.state.battle !== selected.battle) {
        E.startSpectatorBattle(t, selected.id);
      }
      if (Arena.state.battle && Arena.state.battle.spectator) renderBattle();
      renderSpectatorPanel(t);
      if (matches.every((match) => match.resolved || match.bye)) {
        clearTimer('spectatorPlayback');
        scheduleSpectatorAutoFinish(t);
      }
    }, 420);
  }

  // 观战对局全部结束后自动结算，不再要求玩家点击“完成观战并结算”。
  function scheduleSpectatorAutoFinish(t) {
    if (!t || ui.timers.has('spectatorAutoFinish')) return;
    later('spectatorAutoFinish', () => {
      const current = Arena.state.tournament;
      if (!current || current !== t || !current.pendingRoundResult || ui.screen !== 'screen-battle') return;
      const matches = current.spectatorMatches || [];
      if (!matches.every((match) => match.resolved || match.bye)) return;
      finishWatchedRound();
    }, 1500);
  }

  function finishWatchedRound() {
    const t = Arena.state.tournament;
    if (!t) return;
    clearTimer('spectatorAutoFinish');
    const result = E.finishSpectatorRound(t);
    if (!result.ok) { toast(result.reason || '本轮其他队伍对局尚未结束。'); return; }
    Arena.state.lastResult = result.result;
    showResultScreen(result.result);
  }

  /* ======================================================================
     RESULT — 回合结算 / 淘汰 / 夺冠
     ====================================================================== */
  function showResultScreen(result) {
    clearPrepTimers();
    clearTimer('loading');
    clearTimer('battleResume');
    clearTimer('battleEnd');
    clearTimer('spectatorPlayback');
    clearTimer('spectatorAutoFinish');
    clearTimer('parallelSpectator');
    if (linkBattleSyncTimer) { clearTimeout(linkBattleSyncTimer); linkBattleSyncTimer = null; }
    linkBattleSyncPending = false;
    if (dom.battleSpectatorPanel) dom.battleSpectatorPanel.hidden = true;
    pendingBattleAction = ui.autoPending = null;
    clearTimer('actionAck');
    clearTimer('battleChoice');
    clearTimer('duelOpen');
    clearTimer('surrenderVote');
    hideSurrenderVotePanel();
    const battleScreen = $('#screen-battle');
    if (battleScreen) battleScreen.classList.remove('is-spectating');
    showScreen('screen-result');
    const t = Arena.state.tournament;
    if (!result) return;
    if (linkIsHost()) sendLinkResultSync(result);
    // 结算页首次出现时写入本回合快照。recordRound 自带赛事 + 回合去重，
    // 因此断线重连、重复打开战报都不会重复累计 KDA。
    const report = Arena.recordRound(result);
    const A = ARENA();
    const over = Boolean(result.over) || (t && t.phase === 'over') || Boolean(result.champion);
    const champion = result.champion === true || (Boolean(result.champion) && result.champion === t?.playerTeamId);
    const rows = result.standings || result.linkStandings || (t ? E.buildStandings(t) : []);
    const mine = rows.find((row) => row.isPlayer) || {};
    const place = mine.rank ?? result.place;
    const reward = over && t?.id ? Arena.recordGame({ tournamentId: t.id, champion, placement: place }) : 0;
    const foe = result.opponent ? result.opponent.name : '对手';
    const screen = $('#screen-result');
    if (screen) {
      screen.classList.toggle('is-champion', champion);
      screen.classList.toggle('is-defeat', over && !champion);
    }
    let badge = '✦';
    let kicker = 'BATTLE COMPLETE';
    let title = '战斗胜利';
    let copy = '';
    if (champion) {
      badge = '♛'; kicker = 'SOUL CHAMPION'; title = '斗魂冠军';
      copy = `擂台上只剩下你们一支队伍。你们带着 ${result.player.hp} 点队伍生命赢下了这局斗魂竞技场。`;
    } else if (result.bye) {
      badge = '·'; title = '本轮轮空';
      copy = `第 ${result.round} 回合没有对手，队伍生命保持 ${result.player.hp}。其他队伍的对决结果见右侧战局。`;
    } else if (result.won) {
      copy = `你击败了【${foe}】：对手被扣除 ${A.lossFor(result.round)} 点队伍生命，你们毫发无损。三名英雄都会满状态进入下一场战斗。`;
    } else if (result.surrendered) {
      badge = '✧'; kicker = 'TEAM SURRENDER'; title = '投降表决通过';
      copy = `${result.battle?.reason || '队伍投票同意投降'}。你的队伍最终名次是第 ${place == null ? '—' : place} 名。`;
    } else if (over) {
      badge = '✧'; kicker = 'ELIMINATED'; title = '遗憾出局';
      copy = `队伍生命耗尽，最终名次第 ${place == null ? '—' : place} 名。换一套海克斯与出装，再来一局。`;
    } else {
      badge = '✧'; title = '战斗失败';
      copy = `你们输给了【${foe}】，被扣除 ${result.loss} 点队伍生命。只有队伍生命归零才会出局——还有翻盘的机会。`;
    }
    if (dom.resultKicker) dom.resultKicker.textContent = over ? (champion ? kicker : 'ELIMINATED') : kicker;
    if (dom.resultTitle) dom.resultTitle.textContent = title;
    if (dom.resultCopy) {
      dom.resultCopy.textContent = copy;
      if (reward > 0) dom.resultCopy.insertAdjacentHTML('beforeend', `<b class="result-essence">◆ 蓝色精粹 +${reward}</b>`);
      if (reward < 0) toast('未能保存结算奖励，请检查浏览器存储空间');
    }
    if (dom.resultBadge) dom.resultBadge.textContent = badge;
    if (dom.resultRoundLabel) dom.resultRoundLabel.textContent = over ? '最终排名' : `ROUND ${String(result.round).padStart(2, '0')}`;
    if (dom.resultStats) {
      const heroes = (result.battle?.heroes || []).filter(hero => hero.side === 'ally');
      const squad = report ? [report.self, ...report.teammates].filter(Boolean) : [];
      dom.resultStats.innerHTML = (heroes.length ? heroes : squad).map(hero => {
        const saved = squad.find(unit => unit.uid === hero.uid);
        const stats = saved?.matchStats || hero;
        const totals = over ? stats : hero;
        const mine = saved ? saved === report.self : hero.isPlayer;
        const status = hero.alive == null ? '' : hero.alive ? '存活' : hero.hp > 0 ? `${hero.hp} 生命` : '倒下';
        return `<div class="result-stat-row ${mine ? 'is-you' : ''}">
          <img src="${avatarSrc(champOf(hero.champId)?.portrait)}" alt="">
          <b>${esc(hero.name)}</b>
          <span class="result-kda" title="击杀 / 死亡 / 助攻"><i>KDA</i>${kdaText(stats)}</span>
          <span>${Number(totals.damage) || 0} 伤害</span><span>${Number(totals.taken) || 0} 承伤</span><span>${Number(totals.healing) || 0} 治疗</span><span>${Number(totals.shielding) || 0} 护盾</span>
          <em>${esc(status)}</em>
        </div>`;
      }).join('');
    }
    const linkHeroes = Array.isArray(result.linkHeroes) ? result.linkHeroes : null;
    const teamHeroes = linkHeroes || (t ? E.playerTeam(t).heroes.map((slot, index) => ({
      champId: slot.champId, name: (champOf(slot.champId) || {}).name || slot.champId, isPlayer: index === 0,
    })) : []);
    if (dom.resultDuo) {
      dom.resultDuo.innerHTML = teamHeroes.map((hero) => {
        const champ = champOf(hero.champId);
        return `<span class="result-hero ${hero.isPlayer ? 'is-you' : ''}"><img src="${avatarSrc(champ?.portrait)}" alt=""><b>${esc(hero.name || (champ ? champ.name : hero.champId))}${hero.isPlayer ? ' · 你' : ''}</b></span>`;
      }).join('');
    }
    if (dom.resultMatchSummary) {
      const goldEarned = result.goldFromKills || 0;
      const goldNote = goldEarned ? `战斗金币 +${goldEarned}` : '';
      const summary = [
        ['本场结果', result.bye ? '轮空' : result.won ? '胜利' : '失败'],
        ['队伍生命', `${result.player.hp} / ${A.HP_START}${result.loss ? `（−${result.loss}）` : ''}`],
        ['个人金币', `◆ ${U.num(result.player.gold)}${goldNote ? `（${goldNote}）` : ''}`],
      ];
      if (result.revives && result.revives.length) summary.push(['复活队友', `${result.revives.length} 次`]);
      if (result.arena) summary.push(['本场擂台', `${result.arena.name}${result.arena.neutral === 'flower' ? ' · 能量花卉' : ''}`]);
      dom.resultMatchSummary.innerHTML = summary.map(([label, value]) => `<div class="summary-row"><span>${esc(label)}</span><b>${value}</b></div>`).join('')
        + (result.others || []).map((entry) => {
          const aName = entry.aName || ((t ? E.teamById(t, entry.a) : null) || {}).name || '';
          const bName = entry.bName || (entry.b ? ((t ? E.teamById(t, entry.b) : null) || {}).name : '');
          const winnerName = entry.bye ? '轮空' : (entry.winner === entry.a ? aName : (entry.winner === entry.b ? bName : ''));
          return `<div class="summary-row is-minor"><span>${esc(aName)} VS ${esc(bName || '轮空')}</span><b>${winnerName ? `${esc(winnerName)} 胜` : '轮空'}</b></div>`;
        }).join('');
    }
    if (dom.resultStandings) dom.resultStandings.innerHTML = renderStandings(rows);
    if (dom.resultPrimary) {
      dom.resultPrimary.hidden = !over;
      dom.resultPrimary.disabled = false;
    }
    if (dom.resultHome) dom.resultHome.hidden = !over;
    $('#btn-result-history').hidden = !over;
    if (dom.resultFooterNote) dom.resultFooterNote.textContent = over ? '本局斗魂已结束' : `ROUND ${result.round} · 六队竞技场`;
    if (dom.resultArt) {
      const hero = champOf((teamHeroes.find(h => h.isPlayer) || teamHeroes[0])?.champId);
      if (hero) dom.resultArt.style.backgroundImage = `url('${hero.splash}')`;
    }
    sfx(champion || result.won ? 'win' : 'lose');
    clearTimer('roundAdvance');
    clearTimer('resultAuto');
    if (linkIsGuest()) {
      if (dom.resultAutoNote) {
        dom.resultAutoNote.hidden = false;
        dom.resultAutoNote.textContent = over ? '本局斗魂已结束' : '等待队长继续下一回合…';
      }
      if (dom.resultPrimary) dom.resultPrimary.disabled = false;
      return;
    }
    if (!over) {
      // 战斗胜利 / 失败后自动进入下一回合，并显示可见倒计时。
      let remain = 5;
      if (dom.resultAutoNote) {
        dom.resultAutoNote.hidden = false;
        const tick = () => {
          if (dom.resultAutoNote) dom.resultAutoNote.textContent = `${remain} 秒后自动进入下一回合战备`;
          if (remain > 0) sfx('countdown');
        };
        tick();
        every('resultAuto', () => {
          remain -= 1;
          if (remain <= 0) clearTimer('resultAuto');
          else tick();
        }, 1000);
      }
      later('roundAdvance', () => {
        if (ui.screen === 'screen-result' && Arena.state.tournament === t && t.round === result.round) resultPrimaryAction();
      }, 5000);
    } else if (dom.resultAutoNote) {
      dom.resultAutoNote.hidden = true;
    }
  }

  function renderStandings(standings) {
    return standings.map((row) => `
      <div class="standing-row ${row.isPlayer ? 'is-you' : ''} ${row.alive ? '' : 'is-out'}">
        <span class="standing-rank">${row.rank}</span>
        <i style="--team-color:${row.color}">${row.glyph}</i>
        <div><b>${esc(row.name)}</b><small>${row.wins} 胜 ${row.losses} 负 · ${row.alive ? `队伍生命 ${row.hp}` : row.surrendered ? `投降` : `0 HP · 出局`}</small></div>
        <em>${row.alive ? `#${row.rank}` : `第 ${row.place || row.rank} 名`}</em>
      </div>`).join('');
  }

  function resultPrimaryAction() {
    clearTimer('roundAdvance');
    clearTimer('resultAuto');
    if (dom.resultAutoNote) dom.resultAutoNote.hidden = true;
    const t = Arena.state.tournament;
    const result = Arena.state.lastResult;
    if (linkIsGuest()) {
      if (result && (result.over || result.champion)) {
        const L = linkApi();
        if (L && typeof L.leave === 'function') void L.leave();
        Arena.leaveRoom();
        Arena.resetRun();
        showHome();
      } else {
        void linkSend('result_continue', {});
        toast('已请求继续，等待队长进入下一回合…', 2200);
      }
      return;
    }
    if (!t || !result || (dom.resultPrimary && dom.resultPrimary.disabled)) return;
    if (dom.resultPrimary) dom.resultPrimary.disabled = true;
    if (result.over || t.phase === 'over') {
      if (linkIsHost()) {
        void linkSend('link_end', { over: true });
        const L = linkApi();
        if (L && typeof L.reset === 'function') L.reset();
        Arena.leaveRoom();
      }
      Arena.resetRun();
      showHome();
      return;
    }
    E.finishRoundForPlayer(t);
    if (t.phase === 'over') {
      const me = E.playerTeam(t);
      showResultScreen({ over: true, champion: false, won: false, round: t.round, loss: 0, battle: { heroes: [] }, player: { hp: me.hp, gold: me.gold }, others: [], standings: E.buildStandings(t), place: me.place });
      return;
    }
    showPrep();
  }

  function surrenderVotePanel() { return document.getElementById('surrender-vote-panel'); }

  function renderSurrenderVote(t) {
    const panel = surrenderVotePanel();
    if (!panel) return;
    const vote = t && t.surrenderVote;
    if (!vote || vote.resolved || (ui.screen !== 'screen-prep' && ui.screen !== 'screen-battle')) { if (panel.hidden !== true) panel.hidden = true; return; }
    if (panel.hidden !== false) panel.hidden = false;
    applySurrenderPanelPos();
    const remainMs = Math.max(0, vote.expiresAt - Date.now());
    const sec = Math.ceil(remainMs / 1000);
    const count = document.getElementById('surrender-vote-count');
    const bar = document.getElementById('surrender-vote-bar');
    const members = document.getElementById('surrender-vote-members');
    const note = document.getElementById('surrender-vote-note');
    const total = vote.votes.length;
    const threshold = vote.threshold || Math.ceil(total / 2);
    const mineSeat = vote.votes.find((member) => member.kind === 'player') || vote.votes[0];
    const mineLocked = Boolean(mineSeat && mineSeat.vote != null) || remainMs === 0;
    panel.querySelectorAll('[data-surrender-choice]').forEach((button) => {
      button.disabled = mineLocked;
      button.classList.toggle('is-locked', mineLocked);
    });
    if (count) count.textContent = String(sec);
    if (bar) bar.style.width = `${Math.max(0, Math.min(100, (remainMs / 10000) * 100))}%`;
    if (members) {
      members.innerHTML = vote.votes.map((member) => {
        const pending = member.vote == null;
        const cls = pending ? 'is-pending' : member.vote ? 'is-yes' : 'is-no';
        const label = pending ? '等待选择…' : member.vote ? '同意' : '不同意';
        const isPlayer = member.kind === 'player';
        const isHuman = isPlayer || member.kind === 'online' || member.kind === 'human';
        const tag = isPlayer ? '你' : isHuman ? '真人' : 'AI';
        const nameText = isPlayer ? '' : (member.name || (isHuman ? '真人队友' : 'AI 队友'));
        return `<div class="surrender-vote-member ${cls} ${isHuman ? 'is-player' : ''}">
          <span><i>${tag}</i>${esc(nameText)}</span>
          <b>${pending ? '待定' : label}</b>
        </div>`;
      }).join('');
    }
    if (note) note.textContent = mineLocked ? (mineSeat?.vote ? '你已同意投降，选择已锁定' : '你已选择继续战斗，选择已锁定')
      : `${total} 人队 · ${threshold} 票同意即通过 · 投票后无法更改`;
    const yesCount = vote.votes.filter((member) => member.vote === true).length;
    panel.classList.toggle('leaning-pass', yesCount >= threshold);
  }

  function hideSurrenderVotePanel() {
    const panel = surrenderVotePanel();
    if (panel) panel.hidden = true;
  }

  function finishSurrenderVote(res) {
    clearTimer('surrenderVote');
    hideSurrenderVotePanel();
    if (!res) return;
    if (res.passed && res.result) {
      // 投降通过后立即冻结正在进行的战斗，避免战斗定时器随后用普通战果覆盖投降结算。
      clearTimer('battleResume');
      clearTimer('battleEnd');
      clearTimer('loading');
      const b = Arena.state.battle;
      if (b?.serverStage && linkIsHost()) void duelCommand('duel_close', b);
      if (b) { b.phase = 'done'; b.busy = false; b.result = null; }
      const t = Arena.state.tournament;
      if (t) t.pendingRoundResult = null;
      Arena.state.lastResult = res.result;
      showResultScreen(res.result);
      return;
    }
    if (res.reason) toast(res.reason, 3000);
    if (ui.screen === 'screen-prep') refreshPrep();
    renderSurrenderButton(Arena.state.tournament);
  }

  function surrenderPanelEl() { return document.getElementById('surrender-vote-panel'); }

  function applySurrenderPanelPos() {
    const panel = surrenderPanelEl();
    if (!panel) return;
    if (!ui.surrenderPanelPos) {
      panel.classList.remove('is-dragged');
      panel.style.left = '';
      panel.style.top = '';
      panel.style.right = '';
      panel.style.bottom = '';
      return;
    }
    const rect = panel.getBoundingClientRect();
    const width = Math.max(200, rect.width || 318);
    const height = Math.max(80, rect.height || 260);
    const pos = {
      left: U.clamp(Number(ui.surrenderPanelPos.left) || 4, 4, Math.max(4, window.innerWidth - width - 4)),
      top: U.clamp(Number(ui.surrenderPanelPos.top) || 4, 4, Math.max(4, window.innerHeight - height - 4)),
    };
    ui.surrenderPanelPos = pos;
    panel.classList.add('is-dragged');
    panel.style.position = 'fixed';
    panel.style.left = `${pos.left}px`;
    panel.style.top = `${pos.top}px`;
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
  }

  function bindSurrenderPanelDrag() {
    const panel = surrenderPanelEl();
    if (!panel || panel.dataset.dragBound === '1') return;
    panel.dataset.dragBound = '1';
    const head = panel.querySelector('header');
    if (!head) return;
    let drag = null;
    head.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || event.target.closest('button')) return;
      const rect = panel.getBoundingClientRect();
      panel.classList.add('is-dragged');
      panel.style.position = 'fixed';
      panel.style.left = `${rect.left}px`;
      panel.style.top = `${rect.top}px`;
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
      drag = { pointerId: event.pointerId, dx: event.clientX - rect.left, dy: event.clientY - rect.top };
      panel.classList.add('is-dragging');
      try { head.setPointerCapture(event.pointerId); } catch (_) {}
      event.preventDefault();
    });
    head.addEventListener('pointermove', (event) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const rect = panel.getBoundingClientRect();
      const left = U.clamp(event.clientX - drag.dx, 4, Math.max(4, window.innerWidth - rect.width - 4));
      const top = U.clamp(event.clientY - drag.dy, 4, Math.max(4, window.innerHeight - rect.height - 4));
      panel.style.left = `${left}px`;
      panel.style.top = `${top}px`;
      ui.surrenderPanelPos = { left, top };
    });
    const endDrag = () => {
      if (!drag) return;
      const id = drag.pointerId;
      drag = null;
      panel.classList.remove('is-dragging');
      try { head.releasePointerCapture(id); } catch (_) {}
    };
    head.addEventListener('pointerup', endDrag);
    head.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', () => { if (ui.surrenderPanelPos) applySurrenderPanelPos(); });
  }

  function startSurrenderCountdown(t) {
    clearTimer('surrenderVote');
    const tick = () => {
      const vote = t && t.surrenderVote;
      if (!vote || vote.resolved) { clearTimer('surrenderVote'); hideSurrenderVotePanel(); return; }
      const remain = vote.expiresAt - Date.now();
      if (remain <= 0) {
        clearTimer('surrenderVote');
        if (linkIsGuest()) {
          const note = document.getElementById('surrender-vote-note');
          if (note) note.textContent = '投票时间到，等待房主结算…';
          return;
        }
        const res = E.finalizeSurrenderVote(t, true);
        finishSurrenderVote(res);
        broadcastSurrenderSync({ result: res && res.passed ? 'passed' : 'failed', reason: (res && res.reason) || '' });
        return;
      }
      renderSurrenderVote(t);
    };
    tick();
    every('surrenderVote', tick, 150);
  }

  function broadcastSurrenderSync(extra) {
    if (!linkIsHost()) return;
    const T = Arena.state.tournament;
    if (!T) return;
    const g = prepGuestSeatIndexInHost(T);
    if (g < 0) return;
    const vote = T.surrenderVote || null;
    let viewVote = null;
    if (vote) {
      try { viewVote = remapSurrenderVoteForSeat(prepClone(vote), g); } catch (error) { viewVote = null; }
    }
    void linkSend('surrender_sync', Object.assign({
      round: T.round, vote: viewVote, resolved: Boolean(vote && vote.resolved),
    }, extra || {}));
    if (T.phase === 'prep') broadcastHostPrepStateNow('surrender');
  }

  function hostStartGuestSurrender(from) {
    if (!linkIsHost()) return;
    const T = Arena.state.tournament;
    if (!T) return;
    const g = prepSeatIndexOfClient(T, from);
    if (g < 0) return;
    const started = E.startSurrenderVote(T, g);
    if (started.resumed && started.vote.votes.find(m => m.index === g)?.vote == null) {
      hostApplyGuestSurrenderVote({ id: started.vote.id, agrees: true }, from);
      return;
    }
    if (!started || !started.ok) {
      void linkSend('prep_notice', { ok: false, reason: (started && started.reason) || '现在还不能申请投降' });
      broadcastSurrenderSync({ started: false, reason: (started && started.reason) || '' });
      return;
    }
    startSurrenderCountdown(T);
    if (ui.screen === 'screen-battle') renderBattle();
    else { refreshPrep(); renderSurrenderButton(T); }
    broadcastSurrenderSync({ started: true });
  }

  function hostApplyGuestSurrenderVote(payload, from) {
    if (!linkIsHost()) return;
    const T = Arena.state.tournament;
    if (!T || !T.surrenderVote || T.surrenderVote.resolved) return;
    const g = prepSeatIndexOfClient(T, from);
    if (g < 0) return;
    if (payload.id !== T.surrenderVote.id) return;
    const res = E.castSurrenderVote(T, payload.agrees, g);
    if (res.locked) { broadcastSurrenderSync(); return; }
    if (res && res.pending) {
      if (ui.screen === 'screen-battle') renderBattle();
      else if (ui.screen === 'screen-prep') { prepApplyingRemote = true; try { refreshPrep(); } finally { prepApplyingRemote = false; } }
      renderSurrenderVote(T);
      renderSurrenderButton(T);
      broadcastSurrenderSync({ pending: true });
      return;
    }
    finishSurrenderVote(res);
    broadcastSurrenderSync({ result: res && res.passed ? 'passed' : 'failed', reason: (res && res.reason) || '' });
  }

  function applyGuestSurrenderSync(payload) {
    if (!linkIsGuest()) return;
    const T = Arena.state.tournament;
    if (!T) return;
    if (payload.round && Number(payload.round) !== Number(T.round)) return;
    ui.requestingSurrender = false;
    clearTimer('surrenderRequest');
    renderSurrenderButton(T);
    if (payload.started === false || payload.reject) {
      if (payload.reason) toast(payload.reason, 2800);
      return;
    }
    if (payload.vote) {
      const current = T.surrenderVote;
      if (current && current.startedAt > payload.vote.startedAt) return;
      if (current?.id === payload.vote.id && current.resolved && !payload.vote.resolved) return;
      T.surrenderVote = prepClone(payload.vote);
      preserveSurrenderChoice(T);
      if (payload.result === 'failed') E.playerTeam(T).surrenderBlockedRound = T.round;
      if (!payload.vote.resolved) {
        renderSurrenderButton(T);
        startSurrenderCountdown(T);
        renderSurrenderVote(T);
        if (ui.screen === 'screen-battle') renderBattle();
        else if (ui.screen === 'screen-prep') renderPrepChrome();
      } else {
        clearTimer('surrenderVote');
        hideSurrenderVotePanel();
        renderSurrenderButton(T);
        if (payload.result === 'failed' && payload.reason) toast(payload.reason, 3000);
        if (ui.screen === 'screen-battle') renderBattle();
        else if (ui.screen === 'screen-prep') renderPrepChrome();
      }
      return;
    }
    if (payload.result || payload.vote === null) {
      clearTimer('surrenderVote');
      hideSurrenderVotePanel();
      renderSurrenderButton(T);
      if (payload.reason) toast(payload.reason, 3000);
    }
  }

  function preserveSurrenderChoice(t) {
    const vote = t.surrenderVote;
    if (!vote || vote.resolved || vote.id !== ui.castSurrender?.id) return;
    const seat = vote.votes.find(m => m.index === 0);
    if (seat && seat.vote == null) seat.vote = ui.castSurrender.agrees;
  }

  function requestTeamSurrender() {
    const tournament = Arena.state.tournament;
    if (!tournament) return;
    if (linkIsGuest()) {
      if (tournament.surrenderVote && !tournament.surrenderVote.resolved) return;
      if (ui.requestingSurrender) return;
      ui.requestingSurrender = true;
      renderSurrenderButton(tournament);
      later('surrenderRequest', () => { ui.requestingSurrender = false; renderSurrenderButton(tournament); }, 4500);
      void linkSend('surrender_request', { round: tournament.round, tournamentId: tournament.id });
      return;
    }
    const started = typeof E.startSurrenderVote === 'function' ? E.startSurrenderVote(tournament) : null;
    if (!started || !started.ok) {
      toast((started && started.reason) || '现在还不能申请投降');
      refreshPrep();
      return;
    }
    if (started.vote.votes.every(m => m.vote != null)) {
      finishSurrenderVote(E.finalizeSurrenderVote(tournament));
      return;
    }
    startSurrenderCountdown(tournament);
    if (ui.screen === 'screen-battle') renderBattle();
    else refreshPrep();
    renderSurrenderButton(tournament);
    broadcastSurrenderSync({ started: true });
  }

  function handleSurrenderChoice(choice) {
    const tournament = Arena.state.tournament;
    if (!tournament || !tournament.surrenderVote || tournament.surrenderVote.resolved) return;
    const agrees = choice === 'yes';
    const mine = tournament.surrenderVote.votes.find((member) => member.kind === 'player') || tournament.surrenderVote.votes[0];
    if (mine && mine.vote != null) return;
    if (linkIsGuest()) {
      if (mine) mine.vote = agrees;
      ui.castSurrender = { id: tournament.surrenderVote.id, agrees };
      void linkSend('surrender_vote', ui.castSurrender);
      renderSurrenderVote(tournament);
      renderSurrenderButton(tournament);
      return;
    }
    const res = E.castSurrenderVote(tournament, agrees, 0);
    if (res.locked) return;
    if (res && res.pending) {
      renderSurrenderVote(tournament);
      renderSurrenderButton(tournament);
      if (ui.screen === 'screen-prep') { prepApplyingRemote = true; try { refreshPrep(); } finally { prepApplyingRemote = false; } }
      else if (ui.screen === 'screen-battle') renderBattle();
      broadcastSurrenderSync({ pending: true });
      return;
    }
    finishSurrenderVote(res);
    broadcastSurrenderSync({ result: res && res.passed ? 'passed' : 'failed', reason: (res && res.reason) || '' });
  }

  /* ======================================================================
     BINDINGS
     ====================================================================== */
  function bindStaticEvents() {
    // 素材加载兜底：图片失败时自动重试一次（本地服务器偶发断开/刷新时常见），
    // 仍失败则给对应卡片加 has-broken-img，用文字/首字母兜底，避免整块空白。
    let imgFailureCount = 0;
    let imgFailureNotified = false;
    document.addEventListener('error', (event) => {
      const img = event.target;
      if (!img || img.tagName !== 'IMG') return;
      const src = img.getAttribute('src') || '';
      if (src.startsWith('assets/thumbs/') && src.endsWith('.webp')) {
        img.src = src.replace('assets/thumbs/', 'assets/').replace(/\.webp$/, '.png');
        return;
      }
      if (img.dataset.retried !== '1' && src && !src.startsWith('data:')) {
        img.dataset.retried = '1';
        setTimeout(() => {
          if (!img.isConnected) return;
          img.src = `${src}${src.includes('?') ? '&' : '?'}retry=${Date.now()}`;
        }, 600);
        return;
      }
      img.classList.add('is-broken');
      const holder = img.closest('.queue-slot, .draft-cell, .hero-card, .friend-row, .loading-champ');
      if (holder) holder.classList.add('has-broken-img');
      imgFailureCount += 1;
      if (!imgFailureNotified && imgFailureCount >= 5) {
        imgFailureNotified = true;
        toast('部分素材加载失败：请确认通过「启动游戏.bat」启动，并按 Ctrl+F5 刷新页面。', 5000);
      }
    }, true);
    dom.loginForm && dom.loginForm.addEventListener('submit', submitLogin);
    dom.authTabs.forEach((button) => button.addEventListener('click', () => setAuthMode(button.dataset.authTab)));
    dom.btnGuest && dom.btnGuest.addEventListener('click', loginAsGuest);
    dom.btnLoginHelp && dom.btnLoginHelp.addEventListener('click', () => openModal(helpHtml()));
    dom.btnPasswordHint && dom.btnPasswordHint.addEventListener('click', () => toast(isDesktopClient()
      ? '网站与客户端账号共用，密码至少 8 个字符。'
      : '本地账号密码至少 8 个字符。'));
    dom.btnLoginProblem && dom.btnLoginProblem.addEventListener('click', () => toast(isDesktopClient()
      ? '客户端账号可直接登录网站，游戏对战存档保存在此客户端。'
      : '账号和存档保存在当前浏览器。换浏览器或清除站点数据后，需要重新注册。', 4200));
    dom.btnRegion && dom.btnRegion.addEventListener('click', () => {
      loginRegionIndex = (loginRegionIndex + 1) % LOGIN_REGIONS.length;
      const next = LOGIN_REGIONS[loginRegionIndex];
      const regionEl = $('#login-region');
      const pingEl = $('.login-region .ping');
      const artEl = $('.login-art');
      if (regionEl) regionEl.textContent = next.name;
      if (pingEl) pingEl.textContent = `${next.ping}ms`;
      if (artEl) artEl.style.backgroundImage = `url('assets/splash/${LOGIN_SPLASHES[loginRegionIndex % LOGIN_SPLASHES.length]}.jpg')`;
      sfx('click');
      toast(`已切换至 ${next.name}（本地模拟服务器 · ${next.ping}ms）`, 1800);
    });

    // 大厅 / 准备房间：点击「开始匹配」先进准备房间，再从房间开始匹配
    dom.btnFindMatch && dom.btnFindMatch.addEventListener('click', showRoom);
    dom.btnPartyFind && dom.btnPartyFind.addEventListener('click', showRoom);
    // 左侧导航栏的「对战」页签：与「开始匹配」相同，进入准备房间
    $$('[data-nav-play]').forEach((el) => el.addEventListener('click', showRoom));
    dom.btnModeGuide && dom.btnModeGuide.addEventListener('click', () => openModal(helpHtml()));
    dom.btnRoomLeave && dom.btnRoomLeave.addEventListener('click', () => {
      const L = linkApi();
      if (L && typeof L.leave === 'function' && (L.isHost?.() || L.isGuest?.())) {
        void L.leave();
      }
      if (typeof Arena.leaveRoom === 'function') Arena.leaveRoom();
      showHome();
    });
    dom.roomReady && dom.roomReady.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-room-ready]');
      if (!btn || !linkIsGuest()) return;
      const next = !Arena.room.guestReady;
      Arena.room.guestReady = next;
      void linkSend('room_action', { action: 'ready', ready: next });
      sfx('click');
      renderRoom();
    });
    dom.btnRoomStart && dom.btnRoomStart.addEventListener('click', startQueueFromRoom);
    dom.roomTeamName && dom.roomTeamName.addEventListener('change', () => {
      /* 队名不允许选择，进入对局后随机分配 */
    });
    dom.btnRoomHelp && dom.btnRoomHelp.addEventListener('click', () => openModal(helpHtml()));
    bindFriendScope('home');
    bindFriendScope('room');
    dom.btnQueueHelp && dom.btnQueueHelp.addEventListener('click', () => openModal(helpHtml()));
    dom.btnQueueCancel && dom.btnQueueCancel.addEventListener('click', () => { clearTimer('queue'); ui.queue = null; showRoom(); });
    dom.btnAccept && dom.btnAccept.addEventListener('click', acceptQueue);
    dom.btnDecline && dom.btnDecline.addEventListener('click', declineQueue);
    // 占位链接（品牌 / 页脚）不改变地址栏
    $$('a[data-noop]').forEach((link) => link.addEventListener('click', (event) => event.preventDefault()));

    dom.draftSearch && dom.draftSearch.addEventListener('input', () => {
      ui.draft.search = dom.draftSearch.value;
      renderDraft();
    });
    dom.btnLock && dom.btnLock.addEventListener('click', () => ui.draft.step === 'ban' ? lockBan(false) : lockChampion());
    dom.btnBanLock && dom.btnBanLock.addEventListener('click', () => lockBan(false));
    dom.btnBanSkip && dom.btnBanSkip.addEventListener('click', () => lockBan(true));
    dom.btnDraftHelp && dom.btnDraftHelp.addEventListener('click', () => openModal(helpHtml()));

    dom.btnSurrender && dom.btnSurrender.addEventListener('click', requestTeamSurrender);
    dom.btnSurrenderBattle && dom.btnSurrenderBattle.addEventListener('click', requestTeamSurrender);
    document.addEventListener('click', (event) => {
      const choiceBtn = event.target.closest && event.target.closest('[data-surrender-choice]');
      if (!choiceBtn) return;
      handleSurrenderChoice(choiceBtn.dataset.surrenderChoice);
    });
    $('#btn-finish-prep')?.addEventListener('click', prepNext);
    dom.btnPrepHelp && dom.btnPrepHelp.addEventListener('click', () => openModal(helpHtml()));
    // 战备阶段步骤条只做进度展示：未解锁的步骤按钮直接禁用，点击不产生任何提示或跳转。
    dom.prepSteps && dom.prepSteps.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-step]');
      if (!btn || btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;
      if (btn.classList.contains('is-active')) return;
      if (btn.dataset.step === ui.prepStep) return;
    });
    dom.prepStage && dom.prepStage.addEventListener('click', onPrepStageClick);
    dom.prepSquad && dom.prepSquad.addEventListener('click', onPrepSquadClick);
    dom.prepMatchup && dom.prepMatchup.addEventListener('click', onPrepMatchupClick);
    bindShopAppEvents();
    bindHoverTipEvents();

    // 战斗：点击手牌即可打出，点击敌方英雄卡设置集火目标（游戏只支持鼠标操作）。
    dom.playerHand && dom.playerHand.addEventListener('click', (event) => {
      const keep = event.target.closest('[data-keep-uid]');
      if (keep) {
        const battle = Arena.state.battle;
        if (keep.disabled || !battle?.playerHero || battle.busy) return;
        const uid = keep.dataset.keepUid;
        const enabled = keep.getAttribute('aria-pressed') !== 'true';
        if (remoteBattle(battle)) { sendBattleAction({ kind: 'keep', cardUid: uid, enabled }); return; }
        if (ui.online?.setKeep) { ui.online.setKeep(uid, enabled); return; }
        const result = C.setKeep(battle, battle.playerHero, uid, enabled);
        if (!result.ok) { toast(result.reason); return; }
        renderHand(battle);
        return;
      }
      const card = event.target.closest('.ability-card[data-card-uid]');
      if (!card || card.disabled) return;
      playPlayerCard(card.dataset.cardUid);
    });
    dom.potionRack && dom.potionRack.addEventListener('click', (event) => {
      const button = event.target.closest('[data-use-potion]');
      if (!button || button.disabled) return;
      const battle = Arena.state.battle;
      const player = battle && battle.playerHero;
      if (!battle || !player) return;
      if (remoteBattle(battle)) {
        const snapshot = (player.potions && Number(player.potions[button.dataset.usePotion])) || 0;
        if (snapshot <= 0) { toast('该药剂已用完'); return; }
        sendBattleAction({ kind: 'potion', potionId: button.dataset.usePotion });
        toast('已请求饮用【' + (button.dataset.usePotion === 'health' ? '生命药剂' : '法力药剂') + '】，等待同步…', 1500);
        return;
      }
      const result = C.usePotion(battle, player, button.dataset.usePotion);
      if (!result.ok) { toast(result.reason || '现在无法使用药剂'); return; }
      sfx(result.potion.id === 'health' ? 'heal' : 'click');
      toast(`饮用【${result.potion.name}】：回复 ${Math.round(result.amount)} 点${result.potion.id === 'health' ? '生命' : '法力'}。`, 1800);
      renderBattle();
    });
    dom.enemyColumn && dom.enemyColumn.addEventListener('dblclick', (event) => {
      const card = event.target.closest('.hero-card');
      if (card && card.dataset.heroUid) {
        setFocus(card.dataset.heroUid);
        playerBasic();
      }
    });
    dom.btnBasicAttack && dom.btnBasicAttack.addEventListener('click', playerBasic);
    dom.btnHitFlower && dom.btnHitFlower.addEventListener('click', playerHitFlower);
    dom.reviveOptions && dom.reviveOptions.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-revive]');
      if (btn && !btn.disabled) playerRevive(btn.dataset.revive);
    });
    dom.voidClones && dom.voidClones.addEventListener('click', (event) => {
      const companion = event.target.closest('[data-companion-uid]');
      if (companion) setFocus(companion.dataset.companionUid);
    });
    [dom.allyColumn, dom.enemyColumn].forEach((column) => column && column.addEventListener('click', (event) => {
      const card = event.target.closest('.hero-card');
      if (card) selectBattleHero(card.dataset.heroUid);
    }));
    // 左下角头像：正在查看其他英雄时，点一下即可切回自己的英雄属性。
    dom.handHero && dom.handHero.addEventListener('click', () => {
      const battle = Arena.state.battle;
      const player = battle && battle.playerHero;
      if (!battle || !player || ui.selectedBattleHeroUid === player.uid) return;
      selectBattleHero(player.uid);
    });
    dom.btnEndTurn && dom.btnEndTurn.addEventListener('click', () => endPlayerTurn());
    dom.btnBattleSpeed && dom.btnBattleSpeed.addEventListener('click', () => {
      ui.speed = ui.speed === 1 ? 2 : ui.speed === 2 ? 3 : 1;
      dom.btnBattleSpeed.textContent = `${ui.speed}×`;
    });
    dom.btnBattleAuto?.addEventListener('click', toggleAuto);
    dom.btnBattleHelp && dom.btnBattleHelp.addEventListener('click', () => openModal(helpHtml()));
    dom.battleSpectatorPanel && dom.battleSpectatorPanel.addEventListener('click', (event) => {
      const match = event.target.closest('[data-watch-match]');
      if (match) {
        selectSpectatorMatch(match.dataset.watchMatch);
        return;
      }
      if (event.target.closest('#btn-finish-spectator-round')) finishWatchedRound();
    });
    dom.resultPrimary && dom.resultPrimary.addEventListener('click', resultPrimaryAction);
    dom.btnResultHome && dom.btnResultHome.addEventListener('click', () => {
      if (Arena.state.tournament && E.checkTournamentOver(Arena.state.tournament)) { Arena.resetRun(); showHome(); }
    });
    dom.btnHomeSound && dom.btnHomeSound.addEventListener('click', () => {
      Arena.state.settings.sound = !Arena.state.settings.sound;
      Arena.saveProfile();
      dom.btnHomeSound.classList.toggle('is-muted', !Arena.state.settings.sound);
      if (Arena.state.settings.sound) sfx('click');
    });
    dom.btnProfile && dom.btnProfile.addEventListener('click', () => openProfileModal());
    $$('[data-open-profile]').forEach((el) => el.addEventListener('click', () => openProfileModal()));
    $$('[data-open-store]').forEach((el) => el.addEventListener('click', showStore));
    $$('[data-open-history]').forEach(el => el.addEventListener('click', showHistory));
    document.addEventListener('pointerdown', event => {
      if (event.button !== 0 || event.target.closest('.cosmetic-shop, .profile-looks')) return;
      const id = Arena.state.player.clickEffect;
      if (!id) return;
      const item = COSMETICS.find(c => c.type === 'clickEffect' && c.id === id);
      if (item) burst(item, event.clientX, event.clientY);
    }, { passive: true });
    $$('[data-soon]').forEach((el) => el.addEventListener('click', () => toast(`「${el.dataset.soon}」在本地原型中未开放`)));
    // 游戏操作只支持鼠标点击：不再绑定 1–7 出牌、A 普攻、F 汲取花卉、空格结束回合、
    // P 打开商店、回车接受对局等键盘映射。仅保留 Esc 关闭弹窗 / 返回上一页的通用习惯。
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (dom.modalRoot && !dom.modalRoot.hidden) { dom.modalRoot.querySelector('[data-modal-close]')?.click(); return; }
      if (!dom.shopApp.hidden) { event.preventDefault(); closeShopApp(); return; }
      if (ui.screen === 'screen-history') { event.preventDefault(); $('[data-history-back]')?.click(); return; }
      if (ui.screen === 'screen-store') { event.preventDefault(); showHome(); return; }
      hideHoverTip();
    });
  }

  function helpHtml() {
    return `
      <p class="eyebrow">HOW TO PLAY</p>
      <h2>斗魂竞技场 · 规则说明</h2>
      <div class="help-grid">
        <section><h3>赛制</h3><p>六支三人队，队伍生命 100。战败按回合扣血：第 1–4 回合 15，第 5–8 回合 20，第 9–12 回合 30，第 13–16 回合 35，第 17–20 回合 45，第 21 回合起 55。生命扣完才出局，最后存活队伍夺冠。</p></section>
        <section><h3>战备流程</h3><p>第 1 回合发 500 金币和海克斯。第 2 回合有主宾投票与棱彩装备。第 8 回合投票并进入锻造选择。每回合结束自动推进，顶部赛程条展示各回合内容。</p></section>
        <section><h3>海克斯</h3><p>系统随机决定白银、黄金或棱彩位阶，每次为你的英雄提供三个选项。其他英雄的强化分别由自己的玩家或 AI 管理。满栏时可升级已有强化，或移除一枚强化进行三选一替换：白银换黄金、黄金换棱彩、棱彩也可重新替换为新的棱彩。</p></section>
        <section><h3>主宾投票</h3><p>第 2、8 回合从当回合主宾候选中投票。每名存活参赛者可投一票，也可弃权。系统随机抽取一张已投出的票，其所投主宾成为本局主宾；票数越多，抽中概率越高。若无人投票，则从候选中随机选择。符文之地的城邦设定只作图鉴背景资料，不提供斗魂竞技场属性。</p></section>
        <section><h3>战斗与技能消耗</h3><p>每回合通常补到 5 张手牌，可打出 2 张技能牌、普攻一次。可以指定保留最多 2 张技能牌。若本回合没有行动，主动结束可蓄力，保留指定牌（未指定则最多保留 5 张），下次可施法时补到 6 张，可打出 3 张。蓄力不能叠加。从 6 级起，每回合刷新手牌时有 10% 的概率获得一张 R。没有可用行动时自动结束回合。技能按英雄消耗法力、能量、生命或专属资源。连续 5 回合因硬控或沉默无法施法，立即清除控制，接下来 3 回合免疫控制。你操控自己的英雄，联机队友独立出招。双方交替行动，先手方每个战斗回合轮换。</p></section>
        <section><h3>战备药剂</h3><p>每名英雄可携带 2 瓶生命药剂，使用法力的英雄还可携带 2 瓶法力药剂。药剂只能在补给商店用个人金币购买，商店底部会实时显示当前持有数量；库存不跨回合继承。进入战斗后，无论是否轮到自己的回合，都可以点手牌栏右侧的战斗药剂栏即时饮用：生命药剂回复 30% 最大生命，法力药剂回复 35% 最大法力，不消耗行动或出牌次数。</p></section>
        <section><h3>能量花卉</h3><p>部分擂台上有中立单位「能量花卉」。普通攻击打花可以回复 6% 最大生命、获得 8% 最大生命的护盾（回合结束清零）、回复 100 法力，并返还这次普攻。花卉共 3 格，打空后 3 个战斗回合重新绽放。</p></section>
        <section><h3>复活队友</h3><p>队友倒下后，每名存活队友每回合可发起一次复活，之后仍可出牌、普攻或进行其他操作。3 个战斗回合后队友以 40% 生命重新站起。每名英雄每场战斗只能被复活一次，发起者中途倒下则复活中断。</p></section>
        <section><h3>装备与制作</h3><p>每名英雄有 6 个装备栏位，棱彩装备也占一格并可出售。补给商店出售传奇装备（每件 2,500 金币）与 500 金币鞋子；随机传奇装备锻造器 2,250 金币。第 2 回合免费获得棱彩装备，第 8 回合可选择制作方案；选择「第五格海克斯」后等待五回合可获得一枚额外白银海克斯。</p></section>
        <section><h3>属性面板</h3><p>战斗中点击任意英雄卡，左下角属性面板会显示该英雄的当前属性；点击敌方英雄还会设置集火目标。点击己方英雄可随时切回查看该英雄属性。</p></section>
        <section><h3>斗魂典藏</h3><p>大厅左侧的「藏品」或顶部的「斗魂典藏」可打开图鉴。英雄页支持等级成长预览与四张技能牌动态数值；装备页只收录成装，提供定位、属性、战斗特效与适配英雄；海克斯页可按位阶检索。点击星标可收藏常看条目。</p></section>
        <section><h3>金币与击杀赏金</h3><p>金币由每名英雄个人保管。每次击杀由击杀者本人获得 250 金币；击杀赏金类海克斯另行记入触发英雄的钱包。</p></section>
        <section><h3>选择倒计时</h3><p>禁用、选人、主宾投票、海克斯、制作和装备待选项各限时 20 秒。超时后从可用选项中随机选择。打开商店不会暂停倒计时，未发起的购买不会自动扣款。战斗中超过 20 秒未出招，系统会随机完成当前回合，下回合仍由你操作。</p></section>
        <section><h3>联机队伍</h3><p>邀请被接受后队友才会入座。只能移到空位，点「离开房间」返回大厅。战备和战斗中金色亮框标记自己的英雄。队长和队员都能开关自己的托管。永恩路线由队内真人每人一票决定，票多者胜，平票随机。</p></section>
        <section><h3>投降与自动推进</h3><p>第 5 回合起可申请投降。三人队中两票同意即通过，人机默认同意。发起人自动投同意票，其他真人有 10 秒表态，未表态视为不同意。投票后按钮变灰，无法改票。结算后自动进入下一回合。</p></section>
      </div>`;
  }

  /* ======================================================================
     INIT
     ====================================================================== */
  function cache() {
    dom.app = $('#app');
    dom.toast = $('#toast');
    dom.hoverTip = $('#hover-tip');
    dom.modalRoot = $('#modal-root');
    dom.screenLogin = $('#screen-login');
    dom.loginForm = $('#login-form');
    dom.loginGate = $('#login-gate');
    dom.loginGateLogin = $('#login-gate-login');
    dom.loginGateRegister = $('#login-gate-register');
    dom.loginGateProfile = $('#login-gate-profile');
    dom.loginGateHome = $('#login-gate-home');
    dom.loginName = $('#login-name');
    dom.loginPassword = $('#login-password');
    dom.loginRemember = $('#login-remember');
    dom.loginTitle = $('#login-panel-title');
    dom.loginPanelSub = $('#login-panel-sub');
    dom.loginClientNote = $('#login-client-note');
    dom.loginLegal = $('#login-legal');
    dom.loginVersion = $('#login-version');
    dom.loginSubmitLabel = $('.login-submit-label');
    dom.authTabs = $$('[data-auth-tab]');
    dom.registerConfirmField = $('#register-confirm-field');
    dom.registerConfirm = $('#register-confirm');
    dom.btnGuest = $('#btn-guest');
    dom.btnLoginHelp = $('#btn-login-help');
    dom.btnPasswordHint = $('#btn-password-hint');
    dom.btnLoginProblem = $('#btn-login-problem');
    dom.btnRegion = $('#btn-region');
    dom.homeBest = $('#home-best');
    dom.homeWins = $('#home-wins');
    dom.homeGames = $('#home-games');
    dom.homePlayerName = $('#home-player-name');
    dom.homePlayerLevel = $('#home-player-level');
    dom.homePlayerAvatar = $('#home-player-avatar');
    dom.homeBlue = $('#home-blue');
    dom.homeOrange = $('#home-orange');
    dom.homeRosterFaces = $('#home-roster-faces');
    dom.homeRosterCount = $('#home-roster-count');
    dom.modeHero = $('#mode-hero');
    dom.modeHeroArt = $('#mode-hero-art');
    dom.modeHeroKicker = $('#mode-hero-kicker');
    dom.homeTitle = $('#home-title');
    dom.modeHeroEn = $('#mode-hero-en');
    dom.modeHeroDesc = $('#mode-hero-desc');
    dom.modeHeroTags = $('#mode-hero-tags');
    dom.modeHeroNote = $('#mode-hero-note');
    dom.modeOpenChip = $('#mode-open-chip');
    dom.modeGrid = $('#mode-grid');
    dom.friendOnlineChip = $('#friend-online-chip');
    dom.friendList = $('#friend-list');
    dom.friendSearch = $('#friend-search');
    dom.friendTabs = $('#friend-tabs');
    dom.partyStatusTitle = $('#party-status-title');
    dom.partyStatusSub = $('#party-status-sub');
    dom.partyMembers = $('#party-members');
    dom.roomArt = $('#room-art');
    dom.roomModeGlyph = $('#room-mode-glyph');
    dom.roomModeName = $('#room-mode-name');
    dom.roomModeMeta = $('#room-mode-meta');
    dom.btnRoomHelp = $('#btn-room-help');
    dom.roomTeams = $('#room-teams');
    dom.roomTeamsMeta = $('#room-teams-meta');
    dom.roomTeamName = $('#room-team-name');
    dom.roomPending = $('#room-pending');
    dom.btnRoomLeave = $('#btn-room-leave');
    dom.roomReady = $('#room-ready');
    dom.btnRoomStart = $('#btn-room-start');
    dom.roomFriendOnline = $('#room-friend-online');
    dom.roomFriendList = $('#room-friend-list');
    dom.roomFriendSearch = $('#room-friend-search');
    dom.roomFriendTabs = $('#room-friend-tabs');
    dom.btnFindMatch = $('#btn-find-match');
    dom.btnPartyFind = $('#btn-party-find');
    dom.btnModeGuide = $('#btn-mode-guide');
    dom.btnHomeSound = $('#btn-home-sound');
    dom.btnProfile = $('#btn-profile');
    dom.queueElapsed = $('#queue-elapsed');
    dom.queueRoster = $('#queue-roster');
    dom.queuePartySize = $('#queue-party-size');
    dom.queueProgress = $('#queue-progress');
    dom.queueCopy = $('#queue-copy');
    dom.queueFound = $('#queue-found');
    dom.acceptCount = $('#accept-count');
    dom.acceptReady = $('#accept-ready');
    dom.acceptRoster = $('#accept-roster');
    dom.btnAccept = $('#btn-accept');
    dom.btnDecline = $('#btn-decline');
    dom.btnQueueCancel = $('#btn-queue-cancel');
    dom.btnQueueHelp = $('#btn-queue-help');
    dom.draftTimer = $('#draft-timer');
    dom.banCenter = $('#draft-ban-center');
    dom.pickCenter = $('#draft-pick-center');
    dom.banGrid = $('#draft-ban-grid');
    dom.banCount = $('#draft-ban-count');
    dom.draftBanHint = $('#draft-ban-hint');
    dom.btnBanLock = $('#btn-ban-lock');
    dom.btnBanSkip = $('#btn-ban-skip');
    dom.draftGrid = $('#draft-grid');
    dom.draftCount = $('#draft-count');
    dom.draftPreview = $('#draft-preview');
    dom.draftOwnTeam = $('#draft-own-team');
    dom.draftOtherTeams = $('#draft-other-teams');
    dom.draftMiniTeams = $('#draft-mini-teams');
    dom.draftRoles = $('#draft-roles');
    dom.draftSearch = $('#draft-search');
    dom.draftHint = $('#draft-hint');
    dom.voidClones = $('#void-clones');
    dom.btnLock = $('#btn-lock-champion');
    dom.btnDraftHelp = $('#btn-draft-help');
    dom.loadingArt = $('#loading-art');
    dom.loadingProgress = $('#loading-progress');
    dom.loadingTeams = $('#loading-teams');
    dom.loadingTip = $('#loading-tip');
    dom.prepRound = $('#prep-round');
    dom.prepStandings = $('#prep-standings');
    dom.prepTitle = $('#prep-title');
    dom.prepKicker = $('#prep-kicker');
    dom.prepSub = $('#prep-sub');
    dom.prepMatchup = $('#prep-matchup');
    dom.prepSteps = $('#prep-steps');
    dom.prepStage = $('#prep-stage');
    dom.prepSelection = $('#prep-selection');
    dom.prepAutoCount = $('#prep-auto-count');
    dom.resultAutoNote = $('#result-auto-note');
    dom.btnSurrender = $('#btn-surrender');
    dom.btnSurrenderBattle = $('#btn-surrender-battle');
    dom.btnPrepHelp = $('#btn-prep-help');
    dom.prepArt = $('#prep-art');
    dom.prepRoundTag = $('#prep-round-tag');
    dom.prepTrack = $('#prep-track');
    dom.prepSquad = $('#prep-squad');
    dom.shopLauncher = $('#btn-shop-launcher');
    dom.shopLauncherGold = $('#shop-launcher-gold');
    dom.shopApp = $('#shop-app');
    dom.shopRound = $('#shop-round');
    dom.shopAppBody = $('#shop-app-body');
    dom.shopAppTabs = $('#shop-app-tabs');
    dom.shopGold = $('#shop-gold');
    dom.shopAppHint = $('#shop-app-hint');
    dom.btnShopLauncher = $('#btn-shop-launcher');
    dom.btnShopClose = $('#btn-shop-close');
    dom.battleArenaName = $('#battle-arena-name');
    dom.battleArt = $('#battle-art');
    dom.battleSpectatorPanel = $('#battle-spectator-panel');
    dom.battleSpectatorList = $('#battle-spectator-list');
    dom.battleSpectatorStatus = $('#battle-spectator-status');
    dom.btnFinishSpectatorRound = $('#btn-finish-spectator-round');
    dom.battleTeams = $('#battle-teams');
    dom.battleRoundNumber = $('#battle-round-number');
    dom.battleCity = $('#battle-city');
    dom.turnBanner = $('#turn-banner');
    dom.turnSub = $('#turn-sub');
    dom.centerVs = $('#center-vs');
    dom.combatLog = $('#combat-log');
    dom.battleFx = $('#battle-fx');
    dom.allyColumn = $('#ally-column');
    dom.enemyColumn = $('#enemy-column');
    dom.playerHand = $('#player-hand');
    dom.handEmpty = $('#hand-empty');
    dom.handHero = $('#hand-hero');
    dom.battleHeroStats = $('#battle-hero-stats');
    dom.energyPips = $('#energy-pips');
    dom.energyText = $('#energy-text');
    dom.potionRack = $('#potion-rack');
    dom.deckCount = $('#deck-count');
    dom.discardCount = $('#discard-count');
    dom.focusName = $('#focus-name');
    dom.basicSub = $('#basic-sub');
    dom.basicLabel = $('#basic-label');
    dom.btnHitFlower = $('#btn-hit-flower');
    dom.flowerSub = $('#flower-sub');
    dom.neutralUnit = $('#neutral-unit');
    dom.reviveOptions = $('#revive-options');
    dom.handHint = $('#hand-hint');
    dom.btnBasicAttack = $('#btn-basic-attack');
    dom.btnEndTurn = $('#btn-end-turn');
    dom.btnBattleSpeed = $('#btn-battle-speed');
    dom.btnBattleAuto = $('#btn-battle-auto');
    dom.btnBattleHelp = $('#btn-battle-help');
    dom.battleIntro = $('#battle-intro');
    dom.battleIntroKicker = $('#battle-intro-kicker');
    dom.battleIntroTitle = $('#battle-intro-title');
    dom.battleIntroDuel = $('#battle-intro-duel');
    dom.battleIntroArena = $('#battle-intro-arena');
    dom.resultTitle = $('#result-title');
    dom.resultCopy = $('#result-copy');
    dom.resultKicker = $('#result-kicker');
    dom.resultBadge = $('#result-badge');
    dom.resultStats = $('#result-stats');
    dom.resultDuo = $('#result-duo');
    dom.resultMatchSummary = $('#result-match-summary');
    dom.resultStandings = $('#result-standings');
    dom.resultPrimary = $('#btn-result-primary');
    dom.resultHome = $('#btn-result-home');
    dom.btnResultHome = dom.resultHome;
    dom.resultRoundLabel = $('#result-round-label');
    dom.resultFooterNote = $('#result-footer-note');
    dom.resultArt = $('#result-art');
  }

  function init() {
    cache();
    bindStaticEvents();
    bindSurrenderPanelDrag();
    setupLinkIntegration();
    global.addEventListener('beforeunload', preventLeavingActiveTournament);
    // 在线服务（ArenaPresence）变化 → 实时刷新右侧「服务器在线玩家」列表。
    if (global.ArenaPresence && typeof global.ArenaPresence.onChange === 'function') {
      global.ArenaPresence.onChange(() => {
        refreshPartyProfiles();
        if (ui.screen === 'screen-home' || ui.screen === 'screen-room') {
          renderFriendList('home');
          renderFriendList('room');
        }
      });
    }
    startAuthFlow();
    if (Arena.state.settings.sound === false && dom.btnHomeSound) dom.btnHomeSound.classList.add('is-muted');
    startSocialTicker();

    Arena.bus.on('mode:changed', () => { renderModes(); renderModeHero(); });
    Arena.bus.on('room:changed', () => {
      renderPartyBar();
      renderRoom();
      // 房间空位变化会影响好友行的「邀请 / 房间已满」状态
      renderFriendList('room');
      renderFriendList('home');
    });
    Arena.bus.on('friends:changed', () => {
      renderFriendList('home');
      renderFriendList('room');
      renderRoom();
    });
    Arena.bus.on('friend:responded', ({ id, state, note }) => {
      const friend = Arena.friendById(id);
      if (!friend) return;
      if (state === 'accepted') {
        sfx('gold');
        toast(`${friend.name}（人机）加入了房间${note ? `：“${note}”` : ''}`);
      } else {
        toast(`${friend.name}（人机）拒绝了邀请${note ? `：“${note}”` : ''}`, 3200);
      }
    });
  }

  global.ArenaUI = {
    init, showScreen, toast, ui,
    // 调试入口：仅供本地预览 / 自动化验收使用
    debug: {
      showHome, showRoom, showPrep, openShopApp, closeShopApp,
      startBattleFromPrep, refreshPrep, enterBattle, renderBattle, renderShopApp,
      showResultScreen,
      renderQueueRoster, startDraft, renderDraft, renderDraftTeams, lockBan, statusChips,
      renderSpectatorPanel,
      finishBattle() {
        const t = Arena.state.tournament;
        const battle = Arena.state.battle;
        if (!t || !battle) return null;
        if (!battle.result) E.autoBattle(battle);
        battle.phase = 'done';
        E.advanceSpectatorMatches(t, 400);
        const result = E.resolvePlayerBattle(t, battle);
        Arena.state.lastResult = result;
        showResultScreen(result);
        return result;
      },
    },
  };
})(window);

