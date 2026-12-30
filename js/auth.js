/* ========================================================================== 
   斗魂牌局 · 本地账号
   账号仅保存在当前浏览器配置中，不连接 Riot 或其他服务器。
   ========================================================================== */
(function (global) {
  'use strict';

  const ACCOUNT_KEY = 'soulArena.accounts.v1';
  const REMEMBER_KEY = 'soulArena.rememberedUser.v1';
  const TAB_SESSION_KEY = 'soulArena.tabUser.v1';
  const LAST_NAME_KEY = 'soulArena.lastLoginName.v1';
  const ITERATIONS = 120000;

  function isDesktopClient() {
    return Boolean(global.ArenaDesktop && global.ArenaDesktop.isClient === true);
  }

  function read(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function readAccounts() {
    const accounts = read(ACCOUNT_KEY, {});
    return accounts && typeof accounts === 'object' && !Array.isArray(accounts) ? accounts : {};
  }

  function writeAccounts(accounts) {
    try {
      global.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
      return true;
    } catch (error) {
      return false;
    }
  }

  // 召唤师名称规则：2–16 个字符，只能使用中文、英文字母和阿拉伯数字。
  // 空格、下划线、连字符、标点与其它特殊字符一律不允许。
  const NAME_PATTERN = /^[\p{Script=Han}A-Za-z0-9]+$/u;

  function cleanName(value) {
    return String(value == null ? '' : value).normalize('NFKC');
  }

  function nameKey(value) {
    return cleanName(value).trim().toLocaleLowerCase('zh-CN');
  }

  function validateName(value) {
    const raw = String(value == null ? '' : value);
    if (/\s/.test(raw)) return { ok: false, reason: '召唤师名称只能使用中文、英文字母和数字，不能包含空格。' };
    const name = raw.normalize('NFKC');
    if (name.length < 2 || name.length > 16) return { ok: false, reason: '召唤师名称需为 2–16 个字符。' };
    if (!NAME_PATTERN.test(name)) return { ok: false, reason: '召唤师名称只能使用中文、英文字母和数字，不能包含特殊字符。' };
    return { ok: true, name };
  }

  function accountsOf() {
    const accounts = readAccounts();
    return Object.values(accounts).filter((account) => account && account.id);
  }

  /** 按名称查找账号：同时兼容 key、显示名与登录名（历史改名数据也能登录）。 */
  function findAccountByName(value) {
    const key = nameKey(value);
    if (!key) return null;
    const accounts = readAccounts();
    if (accounts[key]) return accounts[key];
    return accountsOf().find((account) => nameKey(account.displayName) === key || nameKey(account.username) === key) || null;
  }

  function isNameTaken(value, excludeId) {
    const account = findAccountByName(value);
    return Boolean(account && account.id !== excludeId);
  }

  function listNames() {
    return accountsOf().map((account) => ({ accountId: account.id, name: account.displayName || account.username }));
  }

  function validatePassword(value) {
    const password = String(value || '');
    if (password.length < 8) return { ok: false, reason: '密码至少需要 8 个字符。' };
    if (password.length > 128) return { ok: false, reason: '密码不能超过 128 个字符。' };
    return { ok: true, password };
  }

  // 网站 Personal Member Hub 的注册规则。客户端注册必须复用这套规则，
  // 这样客户端创建的账号可以直接使用同一个昵称和密码登录网站。
  function validateSharedNickname(value) {
    const nickname = String(value == null ? '' : value).normalize('NFKC').trim();
    if (!/^[A-Za-z0-9]{2,40}$/.test(nickname)) {
      return { ok: false, reason: '昵称需要 2–40 位英文字母或数字，不能包含空格或特殊字符。' };
    }
    return { ok: true, name: nickname };
  }

  function validateSharedPassword(value) {
    const password = String(value == null ? '' : value);
    if (password.length < 8) return { ok: false, reason: '密码至少需要 8 个字符。' };
    return { ok: true, password };
  }

  async function sharedAccountRequest(action, payload) {
    if (typeof global.fetch !== 'function') {
      return { ok: false, reason: '客户端无法连接账号服务，请检查网络后重试。' };
    }
    try {
      const response = await global.fetch('/soul-arena-account.php', {
        method: 'POST',
        cache: 'no-store',
        credentials: 'same-origin',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, ...(payload || {}) }),
      });
      let data = null;
      try { data = await response.json(); } catch (error) { data = null; }
      if (!response.ok || !data || data.ok !== true) {
        return {
          ok: false,
          reason: (data && (data.reason || data.error)) || `账号服务返回错误（${response.status || '未知'}）。`,
        };
      }
      return data;
    } catch (error) {
      return { ok: false, reason: '账号服务暂时无法连接，请检查网络后重试。' };
    }
  }

  function bytesToBase64(bytes) {
    let binary = '';
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return global.btoa(binary);
  }

  function base64ToBytes(value) {
    const binary = global.atob(value);
    return Uint8Array.from(binary, (character) => character.charCodeAt(0));
  }

  function randomId() {
    if (global.crypto && global.crypto.randomUUID) return global.crypto.randomUUID();
    return `${Date.now().toString(36)}-${Array.from(global.crypto.getRandomValues(new Uint8Array(12)), (value) => value.toString(16).padStart(2, '0')).join('')}`;
  }

  async function passwordHash(password, salt) {
    if (!global.crypto || !global.crypto.subtle) throw new Error('当前浏览器不支持本地密码验证，请使用启动游戏.bat 打开。');
    const key = await global.crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(password),
      'PBKDF2',
      false,
      ['deriveBits'],
    );
    const bits = await global.crypto.subtle.deriveBits({
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt,
      iterations: ITERATIONS,
    }, key, 256);
    return new Uint8Array(bits);
  }

  function equalBytes(left, right) {
    if (left.length !== right.length) return false;
    let difference = 0;
    for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
    return difference === 0;
  }

  function publicAccount(account) {
    if (!account) return null;
    return {
      id: account.id,
      siteUserId: account.siteUserId ? String(account.siteUserId) : null,
      username: account.username,
      displayName: account.displayName,
      tag: account.tag,
      avatar: account.avatar,
      level: account.level,
      blue: account.blue,
      orange: account.orange,
      partnerId: account.partnerId,
    };
  }

  function accountById(id) {
    return Object.values(readAccounts()).find((account) => account.id === id) || null;
  }

  function sessionId() {
    try {
      const tabId = global.sessionStorage.getItem(TAB_SESSION_KEY);
      if (tabId) return tabId;
    } catch (error) {
      // Persistent sign-in is still available if session storage is blocked.
    }
    try {
      return global.localStorage.getItem(REMEMBER_KEY);
    } catch (error) {
      return null;
    }
  }

  function setSession(account, remember) {
    try {
      global.sessionStorage.removeItem(TAB_SESSION_KEY);
      if (!remember) global.sessionStorage.setItem(TAB_SESSION_KEY, account.id);
    } catch (error) {
      if (!remember) return false;
    }
    try {
      if (remember) global.localStorage.setItem(REMEMBER_KEY, account.id);
      else global.localStorage.removeItem(REMEMBER_KEY);
      global.localStorage.setItem(LAST_NAME_KEY, account.username);
      return true;
    } catch (error) {
      return false;
    }
  }

  async function register({ username, password, remember = true }) {
    if (isDesktopClient()) {
      const nicknameCheck = validateSharedNickname(username);
      if (!nicknameCheck.ok) return nicknameCheck;
      const passwordCheck = validateSharedPassword(password);
      if (!passwordCheck.ok) return passwordCheck;
      const remote = await sharedAccountRequest('register', {
        nickname: nicknameCheck.name,
        password: passwordCheck.password,
        password_confirm: passwordCheck.password,
        remember: remember !== false,
      });
      if (!remote.ok) return remote;
      const bound = await loginWithSiteAccount(remote.user);
      return bound.ok ? bound : { ok: false, reason: bound.reason || '客户端账号绑定失败。' };
    }
    const nameCheck = validateName(username);
    if (!nameCheck.ok) return nameCheck;
    const passwordCheck = validatePassword(password);
    if (!passwordCheck.ok) return passwordCheck;

    if (isNameTaken(nameCheck.name, null)) return { ok: false, reason: '这个召唤师名称已经被使用，请换一个名字。' };

    try {
      const salt = global.crypto.getRandomValues(new Uint8Array(16));
      const id = randomId();
      // 若本机在线服务已启动，向服务器注册名称占用，避免不同浏览器之间重名。
      if (global.ArenaPresence && typeof global.ArenaPresence.claimName === 'function') {
        try {
          const claimed = await global.ArenaPresence.claimName(id, nameCheck.name);
          if (claimed && claimed.reachable && !claimed.ok) {
            return { ok: false, reason: claimed.reason || '这个召唤师名称已被服务器中的其他玩家占用，请换一个名字。' };
          }
        } catch (error) { /* 离线时退回本地唯一性校验 */ }
      }
      const hash = await passwordHash(passwordCheck.password, salt);
      const account = {
        id,
        username: nameCheck.name,
        displayName: nameCheck.name,
        tag: 'CN1',
        avatar: 'assets/profiles/5212.png',
        level: 1,
        blue: 0,
        orange: 0,
        partnerId: 'nova',
        passwordSalt: bytesToBase64(salt),
        passwordHash: bytesToBase64(hash),
      };
      const accounts = readAccounts();
      const key = nameKey(nameCheck.name);
      accounts[key] = account;
      if (!writeAccounts(accounts)) return { ok: false, reason: '浏览器无法保存账号数据，请改用本地服务器启动游戏。' };
      if (!setSession(account, remember)) return { ok: false, reason: '账号已创建，但浏览器无法保存登录状态，请重新登录。' };
      return { ok: true, user: publicAccount(account) };
    } catch (error) {
      return { ok: false, reason: error.message || '账号创建失败。' };
    }
  }

  async function login({ username, password, remember = true }) {
    if (isDesktopClient()) {
      const nickname = String(username == null ? '' : username).normalize('NFKC').trim();
      if (!nickname) return { ok: false, reason: '请输入昵称。' };
      if (!password) return { ok: false, reason: '请输入密码。' };
      const remote = await sharedAccountRequest('login', {
        nickname,
        password: String(password),
        remember: remember !== false,
      });
      if (!remote.ok) return remote;
      const bound = await loginWithSiteAccount(remote.user);
      return bound.ok ? bound : { ok: false, reason: bound.reason || '客户端账号绑定失败。' };
    }
    const name = cleanName(username);
    const account = findAccountByName(name);
    if (!account) return { ok: false, reason: '没有找到这个本地账号。' };
    if (!password) return { ok: false, reason: '请输入密码。' };

    try {
      const actual = await passwordHash(password, base64ToBytes(account.passwordSalt));
      const expected = base64ToBytes(account.passwordHash);
      if (!equalBytes(actual, expected)) return { ok: false, reason: '密码不正确。' };
      if (!setSession(account, remember)) return { ok: false, reason: '浏览器无法保存登录状态，请检查本地存储设置。' };
      if (global.ArenaPresence && typeof global.ArenaPresence.claimName === 'function') {
        global.ArenaPresence.claimName(account.id, account.displayName || account.username).catch(() => {});
      }
      return { ok: true, user: publicAccount(account) };
    } catch (error) {
      return { ok: false, reason: error.message || '登录失败。' };
    }
  }

  function currentUser() {
    const id = sessionId();
    return publicAccount(id ? accountById(id) : null);
  }

  function updateProfile({ displayName, avatar }) {
    const current = currentUser();
    if (!current) return { ok: false, reason: '请先登录本地账号。' };

    const accounts = readAccounts();
    const accountEntry = Object.entries(accounts).find(([, account]) => account.id === current.id);
    if (!accountEntry) return { ok: false, reason: '账号数据已不存在，请重新登录。' };
    const [key, account] = accountEntry;

    // 名称修改必须走改名卡流程（renameAccount）；这里只允许保存未变化的名称。
    if (displayName !== undefined && displayName !== null && String(displayName) !== account.displayName) {
      return { ok: false, reason: '修改召唤师名称需要使用改名卡。' };
    }
    // 头像只保留召唤师图标（assets/profiles/*.png）；旧账号已有的英雄头像仍可原样保留。
    if (avatar !== undefined && avatar !== null) {
      const nextAvatar = String(avatar);
      if (nextAvatar !== account.avatar && !/^assets\/profiles\/[\w.-]+\.png$/.test(nextAvatar)) {
        return { ok: false, reason: '头像只能从召唤师图标中选择。' };
      }
      account.avatar = nextAvatar;
    }
    accounts[key] = account;
    if (!writeAccounts(accounts)) return { ok: false, reason: '浏览器无法保存资料更改。' };
    return { ok: true, user: publicAccount(account) };
  }

  /**
   * 可选站点账号联动：
   * 站点昵称只允许 2–40 位英文或数字，进入游戏时映射为 16 位以内的召唤师名称；
   * 游戏内账号与站点用户 ID 绑定，进度仍保存在本浏览器的该账号下。
   */
  function siteDisplayName(nickname) {
    const raw = cleanName(nickname || '').trim();
    return raw.slice(0, 40);
  }

  /** 找到或创建与站点用户绑定的游戏账号（不切换会话）；同名旧本地账号会被接管以保留进度。 */
  function ensureSiteAccount(siteUser) {
    if (!siteUser || siteUser.id == null) return null;
    const siteId = String(siteUser.id).trim();
    const nickname = cleanName(siteUser.nickname || '').trim();
    const display = siteDisplayName(nickname);
    if (!siteId || !display) return null;
    const valid = validateSharedNickname(display);
    if (!valid.ok) return null;
    const finalName = valid.name;

    const accounts = readAccounts();
    let key = Object.keys(accounts).find((item) => {
      const candidate = accounts[item];
      return candidate && String(candidate.siteUserId || '') === siteId;
    }) || null;
    let account = key ? accounts[key] : null;

    if (!account) {
      // 接管同名旧本地账号（未绑定站点），保留头像、改名卡与本地进度。
      const legacyKey = Object.keys(accounts).find((item) => {
        const candidate = accounts[item];
        return candidate && !candidate.siteUserId
          && nameKey(candidate.displayName || candidate.username || '') === nameKey(finalName);
      });
      if (legacyKey) {
        key = legacyKey;
        account = accounts[legacyKey];
      }
    }

    if (!account) {
      key = nameKey(finalName);
      if (accounts[key]) key = `site:${siteId}`;
      account = {
        id: `wp-${siteId}`,
        username: finalName,
        displayName: finalName,
        tag: 'CN1',
        avatar: 'assets/profiles/5212.png',
        level: 1,
        blue: 0,
        orange: 0,
        partnerId: 'nova',
      };
      accounts[key] = account;
    }

    account.siteUserId = siteId;
    account.siteLogin = siteUser.login || '';

    if (!account.siteName) {
      account.siteName = nickname;
      if (!account.displayName) account.displayName = finalName;
      if (!account.username) account.username = finalName;
    } else if (account.siteName !== nickname) {
      // 站点昵称变更：若没有在游戏内用改名卡改过名，则跟随站点昵称。
      if (account.displayName === account.siteName && finalName !== account.displayName) {
        delete accounts[key];
        account.username = finalName;
        account.displayName = finalName;
        let nextKey = nameKey(finalName);
        if (accounts[nextKey]) nextKey = `site:${siteId}`;
        accounts[nextKey] = account;
        key = nextKey;
      }
      account.siteName = nickname;
    }

    if (!writeAccounts(accounts)) return null;
    return account;
  }

  async function loginWithSiteAccount(siteUser) {
    const account = ensureSiteAccount(siteUser);
    if (!account) return { ok: false, reason: '站点账号信息不完整，无法进入斗魂牌局。' };
    if (!setSession(account, true)) return { ok: false, reason: '浏览器无法保存登录状态，请检查本地存储设置。' };
    if (global.ArenaPresence && typeof global.ArenaPresence.claimName === 'function') {
      global.ArenaPresence.claimName(account.id, account.displayName || account.username).catch(() => {});
    }
    return { ok: true, user: publicAccount(account) };
  }

  /**
   * 名称可用性检查：先按本地规则校验，再查本地账号，最后向本机在线服务查询
   * 「服务器中是否重名」。服务器不可用时退回本地校验（source: 'local'）。
   */
  async function checkName(value, excludeId = null) {
    const valid = validateName(value);
    if (!valid.ok) return { ok: false, available: false, reason: valid.reason };
    if (isNameTaken(valid.name, excludeId)) {
      return { ok: true, available: false, name: valid.name, source: 'local', reason: '这个召唤师名称已经被使用，请换一个名字。' };
    }
    if (global.ArenaPresence && typeof global.ArenaPresence.checkName === 'function') {
      try {
        const remote = await global.ArenaPresence.checkName(valid.name, excludeId);
        if (remote && remote.reachable) {
          if (!remote.available) {
            return {
              ok: true, available: false, name: valid.name, source: 'server',
              reason: remote.reason || '这个召唤师名称已被服务器中的其他玩家占用，请换一个名字。',
            };
          }
          return { ok: true, available: true, name: valid.name, source: 'server' };
        }
      } catch (error) { /* 在线服务不可用时退回本地唯一性校验 */ }
    }
    return { ok: true, available: true, name: valid.name, source: 'local' };
  }

  /**
   * 使用改名卡改名：调用方确认「改名卡足够」后调用；成功后账号以新名称重新建索引，
   * 旧名称随即释放，可用新名称登录。
   */
  async function renameAccount(newName) {
    const current = currentUser();
    if (!current) return { ok: false, reason: '请先登录本地账号。' };
    const nameCheck = validateName(newName);
    if (!nameCheck.ok) return nameCheck;
    if (nameCheck.name === current.displayName) return { ok: false, reason: '新名称与当前名称相同，无需改名。' };
    if (isNameTaken(nameCheck.name, current.id)) {
      return { ok: false, reason: '这个召唤师名称已经被使用，请换一个名字。' };
    }
    let serverChecked = false;
    if (global.ArenaPresence && typeof global.ArenaPresence.claimName === 'function') {
      try {
        const claimed = await global.ArenaPresence.claimName(current.id, nameCheck.name);
        if (claimed && claimed.reachable) {
          serverChecked = true;
          if (!claimed.ok) {
            return { ok: false, reason: claimed.reason || '这个召唤师名称已被服务器中的其他玩家占用，请换一个名字。' };
          }
        }
      } catch (error) { /* 文件版使用本地名称校验 */ }
    }
    if (!serverChecked && /^https?:$/.test(global.location?.protocol)) {
      return { ok: false, reason: '名称服务暂时无法连接，请重试。改名卡未扣除。' };
    }

    const accounts = readAccounts();
    const accountEntry = Object.entries(accounts).find(([, account]) => account.id === current.id);
    if (!accountEntry) return { ok: false, reason: '账号数据已不存在，请重新登录。' };
    const [oldKey, account] = accountEntry;
    delete accounts[oldKey];
    account.username = nameCheck.name;
    account.displayName = nameCheck.name;
    accounts[nameKey(nameCheck.name)] = account;
    if (!writeAccounts(accounts)) return { ok: false, reason: '浏览器无法保存名称更改。' };
    return { ok: true, user: publicAccount(account), serverChecked };
  }

  function logout() {
    try { global.localStorage.removeItem(REMEMBER_KEY); } catch (error) { /* ignore */ }
    try { global.sessionStorage.removeItem(TAB_SESSION_KEY); } catch (error) { /* ignore */ }
  }

  function lastLoginName() {
    try { return global.localStorage.getItem(LAST_NAME_KEY) || ''; } catch (error) { return ''; }
  }

  global.ArenaAuth = {
    register, login, currentUser, updateProfile, logout, lastLoginName, validateName,
    validateSharedNickname, checkName, renameAccount, isNameTaken, findAccountByName, listNames,
    ensureSiteAccount, loginWithSiteAccount, siteDisplayName,
  };
})(window);
