/* ==========================================================================
   斗魂牌局 · 可选站点账号接入
   开源版默认关闭（ENDPOINT 为空），直接使用游戏内置的本地账号流程。
   如需接入自有站点账号，把 ENDPOINT 指向站点提供的登录态接口，
   并按实际站点修改下面的入口地址：
   - 已登录：直接以站点账号身份进入大厅
   - 未登录：登录面板切换为站点账号入口（登录 / 注册 / 个人资料设置）
   - 站点接口不可用：退回游戏内置的本地账号流程
   ========================================================================== */
(function (global) {
  'use strict';

  // 留空 = 不启用站点账号接入；接入时填写接口路径，例如 '/soul-arena-account.php'
  const ENDPOINT = '';
  const HOME_FALLBACK = '/';
  const LOGIN_FALLBACK = '/login/';
  const REGISTER_FALLBACK = '/register/';
  const PROFILE_FALLBACK = '/profile/';

  const state = {
    checked: false,
    available: false,
    loggedIn: false,
    user: null,
    links: { home: HOME_FALLBACK, login: LOGIN_FALLBACK, register: REGISTER_FALLBACK, profile: PROFILE_FALLBACK },
    logout: '',
  };

  function isDesktopClient() {
    return Boolean(global.ArenaDesktop && global.ArenaDesktop.isClient === true);
  }

  function snapshot() {
    return {
      checked: state.checked,
      available: state.available,
      loggedIn: state.loggedIn,
      user: state.user,
      client: isDesktopClient(),
      links: Object.assign({}, state.links),
      logout: state.logout,
    };
  }

  function normalizeUrl(value, fallback) {
    if (typeof value !== 'string' || !value.trim()) return fallback;
    try {
      const url = new global.URL(value, global.location.href);
      if (url.protocol !== 'https:' && url.protocol !== 'http:') return fallback;
      return url.href;
    } catch (error) {
      return fallback;
    }
  }

  function normalizeUser(raw) {
    if (!raw || raw.id == null) return null;
    const id = String(raw.id).trim();
    const nickname = typeof raw.nickname === 'string' ? raw.nickname.normalize('NFKC').trim() : '';
    if (!id || !nickname) return null;
    return {
      id,
      uid: raw.uid != null ? String(raw.uid) : id,
      login: typeof raw.login === 'string' ? raw.login : '',
      nickname,
      avatar: typeof raw.avatar === 'string' ? raw.avatar : '',
    };
  }

  function resetLinks() {
    return { home: HOME_FALLBACK, login: LOGIN_FALLBACK, register: REGISTER_FALLBACK, profile: PROFILE_FALLBACK };
  }

  function fetchWithTimeout(url, options, timeout) {
    return new Promise((resolve, reject) => {
      let timer = null;
      let controller = null;
      try {
        if (typeof global.AbortController === 'function') controller = new global.AbortController();
      } catch (error) {
        controller = null;
      }
      timer = global.setTimeout(() => {
        try { if (controller) controller.abort(); } catch (error) { /* ignore */ }
        reject(new Error('timeout'));
      }, timeout);
      const request = Object.assign({ cache: 'no-store', credentials: 'same-origin' }, options || {});
      if (controller) request.signal = controller.signal;
      global.fetch(url, request).then(
        (response) => { global.clearTimeout(timer); resolve(response); },
        (error) => { global.clearTimeout(timer); reject(error); },
      );
    });
  }

  /** 读取站点登录态；站点接口不可用（本地启动、接口 404 等）时 available=false。 */
  async function check() {
    state.checked = false;
    state.available = false;
    state.loggedIn = false;
    state.user = null;
    state.logout = '';
    state.links = resetLinks();

    // 未配置站点接口时直接使用本地账号流程。
    if (!ENDPOINT) {
      state.checked = true;
      return snapshot();
    }

    // 桌面客户端使用独立的本地账号系统，不读取或跳转站点登录态。
    if (isDesktopClient()) {
      state.checked = true;
      return snapshot();
    }

    let httpPage = false;
    try { httpPage = /^https?:$/.test(global.location.protocol); } catch (error) { httpPage = false; }
    if (!httpPage || typeof global.fetch !== 'function') {
      state.checked = true;
      return snapshot();
    }

    try {
      const response = await fetchWithTimeout(ENDPOINT, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      }, 4500);
      if (!response || !response.ok) throw new Error(`HTTP ${response ? response.status : '?'}`);
      const data = await response.json();
      if (!data || data.ok !== true) throw new Error('bad payload');

      const links = data.links || {};
      state.links = {
        home: normalizeUrl(links.home, HOME_FALLBACK),
        login: normalizeUrl(links.login, LOGIN_FALLBACK),
        register: normalizeUrl(links.register, REGISTER_FALLBACK),
        profile: normalizeUrl(links.profile, PROFILE_FALLBACK),
      };
      state.available = true;
      state.checked = true;

      if (data.loggedIn === true && data.user) {
        const user = normalizeUser(data.user);
        if (user) {
          state.loggedIn = true;
          state.user = user;
          state.logout = normalizeUrl(data.logout, '');
        }
      }
    } catch (error) {
      state.checked = true;
      state.available = false;
      state.loggedIn = false;
      state.user = null;
      state.logout = '';
      state.links = resetLinks();
    }
    return snapshot();
  }

  function links() {
    return Object.assign({}, state.links);
  }

  function isSiteAccount(user) {
    return Boolean(user && user.siteUserId);
  }

  function logoutUrl() {
    return state.logout || '';
  }

  global.ArenaSiteAuth = {
    state,
    check,
    snapshot,
    links,
    isSiteAccount,
    logoutUrl,
  };
})(window);
