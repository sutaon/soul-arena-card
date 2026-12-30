/* ==========================================================================
   斗魂牌局 · 斗魂典藏（Codex）
   独立的全屏图鉴：英雄成长 / 技能动态数值、装备属性与适配英雄、海克斯、
   城邦，以及规则与操作速查。只读取规则数据，不参与对局结算。
   ========================================================================== */
(function (global) {
  'use strict';

  const D = global.ArenaData;
  const A = global.Arena;
  const C = global.ArenaCombat;
  const E = global.ArenaEngine;
  const AI = global.ArenaAI;
  const U = A.util;
  const esc = U.escape;

  const TABS = [
    { id: 'champions', label: '英雄', en: 'CHAMPIONS', glyph: '⚔' },
    { id: 'items', label: '装备', en: 'ITEMS', glyph: '◈' },
    { id: 'augments', label: '海克斯', en: 'AUGMENTS', glyph: '✦' },
    { id: 'cities', label: '城邦设定', en: 'ARENA GUESTS', glyph: '♜' },
    { id: 'systems', label: '规则与机制', en: 'RULES & SYSTEMS', glyph: '⌬' },
  ];
  const TAB_IDS = TABS.map((tab) => tab.id);
  const ITEM_SCOPES = [
    { id: 'all', label: '全部' }, { id: 'arena', label: '传奇成装' },
    { id: 'prismatic', label: '棱彩' },
  ];
  const ROLE_OPTIONS = [
    { id: 'all', label: '全部' }, { id: 'fighter', label: '战士' }, { id: 'mage', label: '法师' },
    { id: 'assassin', label: '刺客' }, { id: 'marksman', label: '射手' },
    { id: 'tank', label: '坦克' }, { id: 'support', label: '辅助' },
  ];
  const TIER_ORDER = { silver: 0, gold: 1, prismatic: 2 };
  const TIER_LABEL = {
    silver: '白银', gold: '黄金', prismatic: '棱彩', legendary: '传奇', starter: '起始',
    boots: '鞋子', basic: '基础', epic: '史诗',
  };
  const ROLE_LABEL = D.ROLE_LABEL || {
    fighter: '战士', mage: '法师', assassin: '刺客', marksman: '射手', tank: '坦克', support: '辅助',
  };
  const TRIGGER_LABEL = {
    battleStart: '战斗开始', turnStart: '回合开始', beforeTurn: '行动前', afterTurn: '回合结束',
    roundEnd: '回合结束', basicAttack: '普通攻击', basicAttackHit: '普攻命中', cardPlayed: '打出技能牌',
    useCard: '打出技能牌', damageDealt: '造成伤害', damageTaken: '受到伤害', kill: '击杀',
    allyKill: '队友击杀', heal: '受到治疗', shield: '获得护盾', healDealt: '提供治疗',
    shieldGiven: '提供护盾', lowHp: '低生命触发', revive: '复活队友', roundStart: '回合开始',
  };
  const MOD_LABEL = {
    hp: '最大生命', mp: '法力', ad: '攻击力', ap: '法术强度', armor: '护甲', mr: '魔法抗性',
    hit: '命中率', dodge: '闪避率', crit: '暴击率', critDmg: '暴击伤害',
    lifesteal: '生命偷取', omnivamp: '全能吸血', lethality: '穿甲', armorPenPct: '护甲穿透',
    magicPenPct: '法术穿透', hpPct: '最大生命', adPct: '攻击力', apPct: '法术强度', armorPct: '护甲',
    mrPct: '魔法抗性', range: '攻击距离', hpRegen: '生命回复', mpRegen: '法力回复',
    healPower: '治疗强度', shieldPower: '护盾强度', goldPerRound: '每回合金币', goldPerKill: '击杀赏金',
    startGold: '起始金币', shopDiscount: '商店折扣', anvilDiscount: '锻造折扣', juiceDiscount: '饮品折扣',
    freeRerolls: '免费刷新', basicBleed: '普攻流血', basicBurn: '普攻灼烧', basicVuln: '普攻易伤',
    dmgAmp: '伤害增幅', dmgReduce: '伤害减免', dmgReducePct: '百分比减伤', physAmp: '物理伤害增幅',
    magicAmp: '魔法伤害增幅', trueAmp: '真实伤害增幅', eCostReduce: 'E 费用减免', qCostReduce: 'Q 费用减免',
    wCostReduce: 'W 费用减免', rCostReduce: 'R 费用减免', ultCostReduce: '终极技能费用减免',
    executeBelow: '斩杀生命线', extraAugment: '额外强化', extraCard: '额外卡牌', extraItemSlot: '额外装备栏',
    firstAttackBonus: '首击增伤', firstCardBonus: '首张牌增伤', firstUltFree: '首个终极技能免费',
    healOnKill: '击杀治疗', lowHpAmp: '低生命增伤', onKillDraw: '击杀抽牌', reviveOnce: '额外复活',
    revivePct: '复活生命比例', roundDamage: '回合伤害', roundDraw: '回合抽牌', roundMana: '每回合法力',
    roundHeal: '回合治疗', spellCrit: '技能暴击', startShield: '开场护盾', statusAmp: '状态效果增幅',
    statusOnHit: '命中状态效果', ultBonus: '终极技能增伤', basicBonus: '普攻额外伤害', maxMana: '法力上限',
    onKillMana: '击杀回蓝', qManaReduce: 'Q 法力消耗减免', wManaReduce: 'W 法力消耗减免',
    eManaReduce: 'E 法力消耗减免', ultManaReduce: '终极技能法力消耗减免',
    healOnAttack: '普攻治疗', thorns: '反伤', ultDraw: '终极技能抽牌', summonerCard: '召唤师技能牌',
    voidClone: '召唤复制人', lowHpShield: '低生命护盾', hpToAp: '生命转法强', apToHp: '法强转生命',
  };
  const MOD_PCT = new Set([
    'hit', 'dodge', 'crit', 'critDmg', 'lifesteal', 'omnivamp', 'armorPenPct', 'magicPenPct',
    'hpPct', 'adPct', 'apPct', 'armorPct', 'mrPct', 'healPower', 'shieldPower', 'shopDiscount',
    'anvilDiscount', 'juiceDiscount', 'dmgAmp', 'physAmp', 'magicAmp', 'trueAmp', 'dmgReducePct',
    'revivePct', 'executeBelow', 'firstAttackBonus', 'firstCardBonus', 'lowHpAmp', 'statusAmp',
  ]);
  const MOD_RATIO = new Set([
    'armorPenPct', 'magicPenPct', 'hpPct', 'adPct', 'apPct', 'armorPct', 'mrPct', 'healPower',
    'shieldPower', 'dmgAmp', 'physAmp', 'magicAmp', 'trueAmp', 'dmgReducePct', 'revivePct',
    'executeBelow', 'firstAttackBonus', 'firstCardBonus', 'lowHpAmp', 'statusAmp',
  ]);
  const SYSTEM_SECTIONS = [
    { id: 'statuses', title: '状态词典', en: 'STATUS GLOSSARY', glyph: '◎', summary: '晕眩、易伤、灼烧等战斗状态' },
    { id: 'rules', title: '对局规则', en: 'ARENA RULES', glyph: '♜', summary: '赛程、法力、伤害、复活与商店' },
    { id: 'controls', title: '操作速查', en: 'CONTROLS', glyph: '⌨', summary: '纯鼠标点击操作与自动推进' },
  ];

  const root = document.getElementById('codex-root');
  if (!root) return;

  const cache = { built: false };
  const state = {
    open: false, tab: 'champions', query: '', favoriteOnly: false, level: 8,
    championRole: 'all', itemScope: 'all', augTier: 'all',
    lastFocus: null,
  };
  const selected = { champions: 'ahri', items: null, augments: 'aug_6', cities: null, systems: 'statuses' };
  let favorites = emptyFavorites();
  let favoriteKey = '';
  let composing = false;

  function emptyFavorites() { return { champions: [], items: [], augments: [], cities: [] }; }
  function strip(value) { return String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function roleLabel(role) { return ROLE_LABEL[role] || role; }
  function tierName(tier) { return TIER_LABEL[tier] || tier || '装备'; }
  function toast(text, duration) {
    if (global.ArenaUI && typeof global.ArenaUI.toast === 'function') global.ArenaUI.toast(text, duration || 2200);
  }

  /* ----------------------------------------------------------------------
     数据目录（一次构建，供搜索 / 详情共用）
     ---------------------------------------------------------------------- */
  function buildCache() {
    if (cache.built) return;
    cache.built = true;
    cache.champions = (D.CHAMPION_ORDER || []).map((id) => D.CHAMPIONS[id]).filter(Boolean);
    cache.championById = {};
    cache.champions.forEach((champ) => { cache.championById[champ.id] = champ; });

    // 同名装备优先采用斗魂成装 / 棱彩版本；只保留当前对局可用的成装。
    const itemMap = new Map();
    (D.ITEMS || []).forEach((item) => itemMap.set(item.name, item));
    (D.ARENA_ITEMS || []).forEach((item) => itemMap.set(item.name, item));
    (D.ARENA.PRISMATIC_ITEMS || []).forEach((item) => itemMap.set(item.name, item));
    const prismaticIds = new Set((D.ARENA.PRISMATIC_ITEMS || []).map((item) => item.id));
    const arenaIds = new Set((D.ARENA_ITEMS || []).map((item) => item.id));
    cache.items = Array.from(itemMap.values())
      .filter((item) => prismaticIds.has(item.id) || (arenaIds.has(item.id) && item.tier === 'legendary'))
      .map((item) => Object.assign({}, item, { _scope: prismaticIds.has(item.id) ? 'prismatic' : 'arena' }));
    cache.itemById = {};
    cache.itemByName = {};
    cache.items.forEach((item) => {
      cache.itemById[item.id] = item;
      cache.itemByName[item.name] = item;
    });

    const allowed = D.ARENA.ARENA_AUGMENT_IDS;
    cache.augments = (D.AUGMENTS || []).filter((aug) => {
      if (!(aug.modes || []).includes('arena')) return false;
      if ((D.ARENA.AUGMENT_EXCLUDE || []).includes(aug.id)) return false;
      if (!aug.name || /^(404|undefined|null)\b|强化符文未找到/.test(String(aug.name))) return false;
      if (allowed && !allowed.has(aug.id) && !(aug.championIds && aug.championIds.length)
        && !aug.requiresGuest && !aug.requiresItem) return false;
      return ['silver', 'gold', 'prismatic'].includes(aug.tier);
    }).sort((a, b) => (TIER_ORDER[a.tier] - TIER_ORDER[b.tier]) || String(a.name).localeCompare(String(b.name), 'zh-Hans-CN'));
    cache.augmentById = {};
    cache.augments.forEach((aug) => { cache.augmentById[aug.id] = aug; });
    const candidates = new Set(Object.values(D.ARENA.GUESTS_BY_ROUND).flat());
    cache.cities = D.ARENA.GUESTS.filter(guest => candidates.has(guest.id));
    cache.cityById = {};
    cache.cities.forEach((city) => { cache.cityById[city.id] = city; });

    selected.champions = cache.championById.ahri ? 'ahri' : (cache.champions[0] && cache.champions[0].id) || null;
    selected.items = (cache.itemByName['无尽之刃'] || cache.items[0] || {}).id || null;
    selected.augments = cache.augmentById.aug_6 ? 'aug_6' : (cache.augments[0] && cache.augments[0].id) || null;
    selected.cities = cache.cities[0]?.id || null;
  }

  function favoritesStorageKey() {
    const account = A.state && A.state.player && A.state.player.accountId;
    return `soulArena.codex.favorites.v1.${account || 'guest'}`;
  }
  function syncFavorites() {
    const key = favoritesStorageKey();
    if (key === favoriteKey) return;
    favoriteKey = key;
    try {
      const raw = JSON.parse(global.localStorage.getItem(key) || 'null');
      favorites = emptyFavorites();
      if (raw && typeof raw === 'object') {
        Object.keys(favorites).forEach((kind) => {
          if (Array.isArray(raw[kind])) favorites[kind] = raw[kind].filter((id) => typeof id === 'string');
        });
      }
    } catch (error) { favorites = emptyFavorites(); }
  }
  function saveFavorites() {
    try { global.localStorage.setItem(favoriteKey || favoritesStorageKey(), JSON.stringify(favorites)); } catch (error) { /* ignore */ }
  }
  function isFavorite(kind, id) { return Boolean(id) && (favorites[kind] || []).includes(id); }
  function toggleFavorite(kind, id) {
    if (!favorites[kind]) return;
    const list = favorites[kind];
    const index = list.indexOf(id);
    if (index >= 0) list.splice(index, 1);
    else list.push(id);
    saveFavorites();
    const entry = kind === 'champions' ? cache.championById[id]
      : kind === 'items' ? cache.itemById[id]
        : kind === 'augments' ? cache.augmentById[id] : cache.cityById[id];
    toast(`${index >= 0 ? '已取消收藏' : '已加入收藏'}${entry ? `【${entry.name}】` : ''}`, 1700);
  }

  /* ----------------------------------------------------------------------
     通用格式化
     ---------------------------------------------------------------------- */
  function statModText(key, value) {
    const label = MOD_LABEL[key];
    if (!label) return null;
    if (typeof value === 'boolean') return value ? label : null;
    const number = Number(value);
    if (!Number.isFinite(number) || !number) return null;
    const display = MOD_RATIO.has(key) && Math.abs(number) <= 1.5 ? number * 100 : number;
    const rounded = Math.round(display * 10) / 10;
    return `${label} ${rounded > 0 ? '+' : ''}${rounded}${MOD_PCT.has(key) ? '%' : ''}`;
  }
  function modList(mods) {
    return Object.entries(mods || {})
      .map(([key, value]) => statModText(key, value))
      .filter(Boolean);
  }
  function triggerLabel(on) { return TRIGGER_LABEL[on] || on || '战斗触发'; }
  function triggerListHtml(triggers) {
    const list = (triggers || []).filter(Boolean);
    if (!list.length) return '<p class="codex-muted">没有独立挂载的战斗触发器；效果直接体现在面板属性、反伤等被动规则或出牌时。</p>';
    return `<ul class="codex-trigger-list">${list.map((trigger) => {
      const text = trigger.text || trigger.name || (trigger.effects || []).map((effect) => effect.type).join(' · ') || '战斗特效';
      return `<li><b>${esc(triggerLabel(trigger.on))}</b><span>${esc(text)}</span></li>`;
    }).join('')}</ul>`;
  }
  function skillValueText(hero, card) {
    const parts = [];
    const dmg = card.dmg ? C.cardBase(hero, card, 'dmg') : 0;
    if (dmg > 0) {
      const hits = card.thrust ? 2 : card.dmg.hits || 1;
      const total = card.thrust ? dmg + C.cardBase(hero, card, 'thrust') : dmg * hits;
      const label = card.dmg.type === 'physical' ? '物理伤害' : card.dmg.type === 'magic' ? '魔法伤害' : '真实伤害';
      parts.push(`${label} ${Math.round(total)}${hits > 1 ? `（${hits} 段）` : ''}`);
    }
    const shield = card.shield ? C.cardBase(hero, card, 'shield') : 0;
    if (shield > 0) parts.push(`护盾 ${Math.round(shield * (hero.shieldPower || 1))}`);
    const heal = card.heal ? C.cardBase(hero, card, 'heal') : 0;
    if (heal > 0) parts.push(`治疗 ${Math.round(heal * (hero.healPower || 1))}`);
    if (!parts.length) parts.push('功能 / 控制');
    return parts.join(' · ');
  }
  function cardTypeLabel(type) {
    return { attack: '攻击', guard: '防御', control: '控制', ultimate: '终极技能', utility: '功能', summoner: '召唤师' }[type] || '技能';
  }
  function itemScopeLabel(item) {
    if (item._scope === 'prismatic') return '棱彩装备';
    return '传奇成装';
  }
  function rolesOfItem(item) {
    try { return (E.itemRoles ? E.itemRoles(item) : []) || []; } catch (error) { return []; }
  }
  function isAllowedArenaAugment(aug) {
    if (aug.requiresGuest) return false;
    if (Array.isArray(aug.championIds) && aug.championIds.length) return false;
    return true;
  }

  /* ----------------------------------------------------------------------
     筛选与列表
     ---------------------------------------------------------------------- */
  const listQuery = (haystack) => String(haystack || '').toLowerCase();

  function championMatches(champ) {
    if (state.championRole !== 'all' && !(champ.roles || []).includes(state.championRole)) return false;
    if (state.favoriteOnly && !isFavorite('champions', champ.id)) return false;
    const query = state.query.trim().toLowerCase();
    if (!query) return true;
    const skills = ['Q', 'W', 'E', 'R'].map((key) => champ.cards && champ.cards[key]).filter(Boolean);
    const haystack = listQuery([
      champ.name, champ.title, champ.region, champ.roleName, (champ.tags || []).join(' '),
      champ.passive && champ.passive.name, champ.passive && strip(champ.passive.desc),
      skills.map((card) => `${card.name} ${strip(card.desc)}`).join(' '),
    ].join(' '));
    return haystack.includes(query);
  }
  function filteredChampions() {
    return cache.champions.filter(championMatches);
  }
  function filteredItems() {
    const query = state.query.trim().toLowerCase();
    return cache.items.filter((item) => {
      if (state.itemScope !== 'all' && item._scope !== state.itemScope) return false;
      if (state.favoriteOnly && !isFavorite('items', item.id)) return false;
      if (!query) return true;
      const roles = rolesOfItem(item).map(roleLabel).join(' ');
      const haystack = listQuery([
        item.name, item.plainName, roles, item.desc, item.passiveName,
        (item.tags || []).join(' '), (item.triggers || []).map((trigger) => trigger.text || '').join(' '),
      ].join(' '));
      return haystack.includes(query);
    });
  }
  function filteredAugments() {
    const query = state.query.trim().toLowerCase();
    return cache.augments.filter((aug) => {
      if (state.augTier !== 'all' && aug.tier !== state.augTier) return false;
      if (state.favoriteOnly && !isFavorite('augments', aug.id)) return false;
      if (!query) return true;
      const haystack = listQuery([
        aug.name, strip(aug.desc), (aug.tags || []).join(' '),
      ].join(' '));
      return haystack.includes(query);
    });
  }
  function filteredCities() {
    const query = state.query.trim().toLowerCase();
    return cache.cities.filter((city) => {
      if (state.favoriteOnly && !isFavorite('cities', city.id)) return false;
      if (!query) return true;
      return listQuery(`${city.name} ${city.subtitle} ${strip(city.desc)} ${city.flavor} ${city.vote || ''}`).includes(query);
    });
  }
  function filteredSystems() {
    const query = state.query.trim().toLowerCase();
    if (!query) return SYSTEM_SECTIONS.slice();
    return SYSTEM_SECTIONS.filter((section) => listQuery(`${section.title} ${section.en} ${section.summary}`).includes(query));
  }
  function filteredFor(tab) {
    if (tab === 'champions') return filteredChampions();
    if (tab === 'items') return filteredItems();
    if (tab === 'augments') return filteredAugments();
    if (tab === 'cities') return filteredCities();
    return filteredSystems();
  }
  function selectedEntry(tab) {
    const id = selected[tab];
    if (tab === 'champions') return cache.championById[id];
    if (tab === 'items') return cache.itemById[id];
    if (tab === 'augments') return cache.augmentById[id];
    if (tab === 'cities') return cache.cityById[id];
    return SYSTEM_SECTIONS.find((section) => section.id === id);
  }
  function ensureSelection(tab) {
    const list = filteredFor(tab);
    const current = selected[tab];
    if (!list.some((entry) => entry.id === current)) {
      selected[tab] = list[0] ? list[0].id : null;
    }
  }

  /* ----------------------------------------------------------------------
     壳层 / 标签 / 筛选
     ---------------------------------------------------------------------- */
  function tabCount(tab) {
    if (tab === 'champions') return cache.champions.length;
    if (tab === 'items') return cache.items.length;
    if (tab === 'augments') return cache.augments.length;
    if (tab === 'cities') return cache.cities.length;
    return SYSTEM_SECTIONS.length;
  }

  function renderShell() {
    root.innerHTML = `
      <div class="codex-shell" role="dialog" aria-modal="true" aria-label="斗魂典藏">
        <div class="codex-grid-bg" aria-hidden="true"></div>
        <header class="codex-head">
          <div class="codex-brand">
            <span class="codex-brand-mark">✦</span>
            <div><p class="eyebrow">SOUL ARENA · ARCHIVE</p><h1>斗魂典藏</h1></div>
          </div>
          <label class="codex-search">
            <span aria-hidden="true">⌕</span>
            <input id="codex-search" type="search" autocomplete="off" spellcheck="false" placeholder="搜索英雄、称号、技能…" aria-label="搜索斗魂典藏">
          </label>
          <div class="codex-head-stats" aria-hidden="true">
            <span><b>${cache.champions.length}</b> 位英雄</span>
            <span><b>${cache.items.length}</b> 件装备</span>
            <span><b>${cache.augments.length}</b> 枚海克斯</span>
          </div>
          <button class="ui-return" id="codex-close" type="button" aria-label="关闭斗魂典藏">关闭典藏</button>
        </header>
        <nav class="codex-tabs" aria-label="典藏分类">
          ${TABS.map((tab) => `<button class="codex-tab" type="button" role="tab" data-codex-tab="${tab.id}">
            <i>${tab.glyph}</i><span><b>${tab.label}</b><small>${tab.en} · ${tabCount(tab.id)}</small></span>
          </button>`).join('')}
        </nav>
        <div class="codex-body">
          <aside class="codex-browser" aria-label="典藏条目">
            <div class="codex-browser-head">
              <div><p class="eyebrow" id="codex-browser-kicker"></p><h2 id="codex-browser-title"></h2></div>
              <button class="codex-fav-filter" id="codex-fav-filter" type="button" aria-pressed="false">♡ 收藏</button>
            </div>
            <div class="codex-filters" id="codex-filters"></div>
            <div class="codex-count" id="codex-count" aria-live="polite"></div>
            <div class="codex-list" id="codex-list" role="listbox" aria-label="筛选结果"></div>
          </aside>
          <main class="codex-detail" id="codex-detail" tabindex="-1"></main>
        </div>
        <footer class="codex-foot">
          <span class="codex-foot-mid">鼠标点击左侧条目查看详情 · 点击上方分类切换 · 数据来自本地 16.23 客户端素材与规则引擎</span>
          <span id="codex-foot-position"></span>
        </footer>
      </div>`;
  }

  function filterButton(attr, value, label, active, extra) {
    return `<button class="codex-chip ${active ? 'is-active' : ''}" type="button" ${attr}="${esc(value)}">${esc(label)}${extra ? ` <small>${esc(extra)}</small>` : ''}</button>`;
  }

  function renderChrome() {
    $$('[data-codex-tab]', root).forEach((button) => {
      const active = button.dataset.codexTab === state.tab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    const search = $('#codex-search', root);
    if (search) {
      if (search.value !== state.query) search.value = state.query;
      search.placeholder = {
        champions: '搜索英雄、称号、技能、被动…',
        items: '搜索装备、定位、属性、特效…',
        augments: '搜索海克斯、效果、标签…',
        cities: '搜索主宾、机制与效果…',
        systems: '搜索机制与规则…',
      }[state.tab];
    }
    const meta = TABS.find((tab) => tab.id === state.tab) || TABS[0];
    const browserKicker = $('#codex-browser-kicker', root);
    const browserTitle = $('#codex-browser-title', root);
    if (browserKicker) browserKicker.textContent = meta.en;
    if (browserTitle) browserTitle.textContent = `浏览${meta.label}`;
    const favButton = $('#codex-fav-filter', root);
    if (favButton) {
      favButton.hidden = state.tab === 'systems';
      favButton.classList.toggle('is-active', state.favoriteOnly);
      favButton.setAttribute('aria-pressed', String(state.favoriteOnly));
      favButton.textContent = `♡ 仅看收藏${state.favoriteOnly ? ` ${filteredFor(state.tab).length}` : ''}`;
    }
    const filters = $('#codex-filters', root);
    if (filters) {
      let html = '';
      if (state.tab === 'champions') {
        html = `<div class="codex-chip-row">${ROLE_OPTIONS.map((option) => filterButton('data-codex-chip', `championRole:${option.id}`, option.label, state.championRole === option.id)).join('')}</div>`;
      } else if (state.tab === 'items') {
        html = `<div class="codex-chip-row">${ITEM_SCOPES.map((scope) => {
          const count = scope.id === 'all' ? cache.items.length : cache.items.filter((item) => item._scope === scope.id).length;
          return filterButton('data-codex-chip', `itemScope:${scope.id}`, scope.label, state.itemScope === scope.id, count);
        }).join('')}</div>`;
      } else if (state.tab === 'augments') {
        const tiers = [{ id: 'all', label: '全部位阶' }, { id: 'silver', label: '白银' }, { id: 'gold', label: '黄金' }, { id: 'prismatic', label: '棱彩' }];
        html = `<div class="codex-chip-row">${tiers.map((tier) => filterButton('data-codex-chip', `augTier:${tier.id}`, tier.label, state.augTier === tier.id)).join('')}</div>`;
      }
      filters.innerHTML = html;
      filters.hidden = !html;
    }
    renderCountAndList();
  }

  function renderCountAndList() {
    const list = filteredFor(state.tab);
    const total = tabCount(state.tab);
    const count = $('#codex-count', root);
    if (count) {
      const noun = { champions: '位英雄', items: '件装备', augments: '枚海克斯', cities: '位主宾', systems: '个章节' }[state.tab];
      const extra = state.favoriteOnly ? '收藏 · ' : '';
      count.innerHTML = `<span>${extra}显示 <b>${list.length}</b> / ${total} ${noun}</span>${state.query ? `<em>“${esc(state.query)}”</em>` : ''}`;
    }
    const box = $('#codex-list', root);
    if (box) box.innerHTML = list.length ? list.map((entry) => rowHtml(state.tab, entry)).join('') : emptyListHtml();
    const pos = $('#codex-foot-position', root);
    if (pos) {
      const index = Math.max(0, list.findIndex((entry) => entry.id === selected[state.tab]));
      pos.textContent = list.length ? `${index + 1} / ${list.length}` : '0 / 0';
    }
  }

  function emptyListHtml() {
    const label = { champions: '英雄', items: '装备', augments: '海克斯', cities: '主宾', systems: '章节' }[state.tab];
    return `<div class="codex-empty-list"><span>✦</span><b>没有匹配的${label}</b><p>${state.favoriteOnly ? '试试关闭「仅看收藏」，或换一个关键词。' : '换一个关键词，或放宽上方筛选条件。'}</p></div>`;
  }

  function revealSelected() {
    const box = $('#codex-list', root);
    const row = root.querySelector('.codex-row.is-selected');
    if (!box || !row) return;
    const boxRect = box.getBoundingClientRect();
    const rowRect = row.getBoundingClientRect();
    if (rowRect.top < boxRect.top + 4 || rowRect.bottom > boxRect.bottom - 4) {
      box.scrollTop += (rowRect.top - boxRect.top) - box.clientHeight / 2 + row.offsetHeight / 2;
    }
  }

  function favButtonHtml(kind, id) {
    const active = isFavorite(kind, id);
    return `<button class="codex-fav-btn ${active ? 'is-active' : ''}" type="button" data-codex-fav="${kind}:${esc(id)}" aria-label="${active ? '取消收藏' : '加入收藏'}" aria-pressed="${active}" title="${active ? '取消收藏' : '加入收藏'}">${active ? '♥' : '♡'}</button>`;
  }

  function rowHtml(tab, entry) {
    const active = selected[tab] === entry.id;
    let art = '';
    let copy = '';
    let meta = '';
    if (tab === 'champions') {
      art = `<img src="${entry.portrait}" alt="" loading="lazy">`;
      copy = `<b>${esc(entry.name)}</b><em>${esc(entry.title)}</em>`;
      meta = `${esc(entry.region || '符文之地')} · ${esc(entry.roleName || '')}`;
    } else if (tab === 'items') {
      art = `<img src="${entry.icon}" alt="" loading="lazy" data-hover-tip="item" data-item-id="${esc(entry.id)}">`;
      copy = `<b>${esc(entry.name)}</b><em>${esc(itemScopeLabel(entry))}</em>`;
      meta = `${rolesOfItem(entry).map(roleLabel).join(' / ') || '通用'} · ${entry._scope === 'prismatic' ? '第 2 回合系统发放' : `◆ ${U.num(E.basePrice(entry))}`}`;
    } else if (tab === 'augments') {
      art = `<img src="${entry.icon}" alt="" loading="lazy">`;
      copy = `<b>${esc(entry.name)}</b><em>${esc(tierName(entry.tier))}${entry.championIds ? ' · 英雄专属' : entry.requiresGuest ? ' · 主宾限定' : entry.requiresItem ? ' · 装备需求' : ''}</em>`;
      meta = `等级分档 ${E.maxAugmentLevel(entry.id)} 级 · ${(entry.tags || []).slice(0, 2).join(' · ') || '通用机制'}`;
    } else if (tab === 'cities') {
      art = `<img src="${entry.icon}" alt="" loading="lazy">`;
      copy = `<b>${esc(entry.name)}</b><em>${esc(entry.subtitle || '')}</em>`;
      meta = `第 ${entry.rounds.join('、')} 回合 · 主宾投票`;
    } else {
      art = `<span class="codex-row-glyph">${esc(entry.glyph)}</span>`;
      copy = `<b>${esc(entry.title)}</b><em>${esc(entry.en)}</em>`;
      meta = entry.summary;
    }
    const kind = tab;
    const fav = tab === 'systems' ? '' : favButtonHtml(kind, entry.id);
    return `<div class="codex-row ${active ? 'is-selected' : ''} is-${tab}" data-codex-row="${esc(entry.id)}">
      <button class="codex-row-main" type="button" role="option" aria-selected="${active}" data-codex-select="${esc(entry.id)}">
        <span class="codex-row-art tier-${esc(entry.tier || 'none')}">${art}</span>
        <span class="codex-row-copy"><span class="codex-row-title">${copy}</span><small>${esc(meta)}</small></span>
      </button>${fav}
    </div>`;
  }

  /* ----------------------------------------------------------------------
     详情：英雄 / 装备 / 海克斯 / 城邦 / 机制
     ---------------------------------------------------------------------- */
  function sectionHead(title, subtitle, extra) {
    return `<header class="codex-section-head"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div>${extra || ''}</header>`;
  }
  function favoriteBig(kind, id) {
    const active = isFavorite(kind, id);
    return `<button class="codex-fav-big ${active ? 'is-active' : ''}" type="button" data-codex-fav="${kind}:${esc(id)}" aria-pressed="${active}">${active ? '♥ 已收藏' : '♡ 收藏'}</button>`;
  }

  function renderDetail() {
    const box = $('#codex-detail', root);
    if (!box) return;
    const tab = state.tab;
    const entry = selectedEntry(tab);
    if (!entry) {
      box.innerHTML = `<div class="codex-empty-detail"><span>✦</span><h2>从左侧选择一项查看</h2><p>斗魂典藏收录了当前版本可用的全部英雄、装备、海克斯与城邦。</p></div>`;
      return;
    }
    if (tab === 'champions') box.innerHTML = championDetailHtml(entry);
    else if (tab === 'items') box.innerHTML = itemDetailHtml(entry);
    else if (tab === 'augments') box.innerHTML = augmentDetailHtml(entry);
    else if (tab === 'cities') box.innerHTML = cityDetailHtml(entry);
    else box.innerHTML = systemDetailHtml(entry);
  }

  function championDetailHtml(champ) {
    const level = state.level;
    let hero;
    try { hero = C.makeHero(champ.id, { level }); } catch (error) {
      hero = { maxHp: champ.stats.hp, ad: champ.stats.ad, ap: champ.stats.ap || 0, armor: champ.stats.armor, mr: champ.stats.mr,
        hit: 0, dodge: 0, crit: 0, critDmg: 1.75, lifesteal: 0, omnivamp: 0, magicPenPct: 0, armorPenPct: 0 };
    }
    const resource = C.resourceBar(hero);
    const stats = [
      ['生命', Math.round(hero.maxHp)], ...(resource ? [[resource.name + '上限', resource.max]] : []),
      ['每回合回血', `+${Math.round(hero.hpRegenPerRound || 0)}`],
      ...(resource?.regen ? [['每回合回复' + resource.name, '+' + resource.regen]] : []),
      ['攻击力', Math.round(hero.ad)], ['法术强度', Math.round(hero.ap)],
      ['护甲', Math.round(hero.armor)], ['魔法抗性', Math.round(hero.mr)],
      ['命中率', `${Math.round((hero.hit || 0) * 100)}%`], ['闪避率', `${Math.round((hero.dodge || 0) * 100)}%`],
      ['暴击率', `${Math.round((hero.crit || 0) * 100)}%`], ['暴击伤害', `${Math.round((hero.critDmg || 1.75) * 100)}%`],
      ['护甲穿透', `${Math.round((hero.armorPenPct || 0) * 100)}%`], ['法术穿透', `${Math.round((hero.magicPenPct || 0) * 100)}%`],
    ];
    const levelButtons = [3, 8, 12, 18].map((lv) => `<button class="codex-level-btn ${level === lv ? 'is-active' : ''}" type="button" data-codex-level="${lv}">Lv.${lv}</button>`).join('');
    const roles = (champ.roles || []).map((role) => `<span class="codex-role-pill role-${esc(role)}">${esc(roleLabel(role))}</span>`).join('');
    const tags = (champ.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join('');
    const difficulty = Math.max(1, Math.min(5, Number(champ.difficulty) || 1));
    const skillCards = ['Q', 'W', 'E', 'R'].map((key) => {
      const card = champ.cards[key];
      if (!card) return '';
      const cost = C.skillCost(hero, card);
      return `<article class="codex-skill-card is-${esc(card.type || 'attack')}">
        <header>
          <span class="codex-skill-icon"><img src="${card.icon}" alt=""><i>${key}</i></span>
          <span class="codex-skill-title"><b>${esc(card.name)}</b><small>${cardTypeLabel(card.type)} · ${esc(cost.label)}${key === 'R' && level < D.RULES.ultimateUnlockLevel ? ' · 6 级解锁' : ''}</small></span>
          <strong class="codex-skill-value">${esc(skillValueText(hero, card))}</strong>
        </header>
        <p>${C.cardDescription(hero, card)}</p>
      </article>`;
    }).join('');
    return `<article class="codex-champion-detail">
      <header class="codex-banner" style="--champ-color:${champ.color || '#c8aa6e'};--champ-color2:${champ.color2 || '#0a323c'}">
        <div class="codex-banner-art" style="background-image:url('${champ.splash}');background-position:${champ.splashPos || '50% 20%'}"></div>
        <div class="codex-banner-shade"></div>
        <div class="codex-banner-copy">
          <p class="eyebrow">${esc(champ.region || '符文之地')} · ${esc(champ.roleName || '')}</p>
          <h1>${esc(champ.name)}<small>${esc(champ.title || '')}</small></h1>
          <div class="codex-banner-tags">${roles}${tags}<span class="codex-difficulty">难度 <b>${'◆'.repeat(difficulty)}${'◇'.repeat(5 - difficulty)}</b></span></div>
          <p class="codex-blurb">${esc(strip(champ.blurb))}</p>
        </div>
        <div class="codex-banner-actions">${favoriteBig('champions', champ.id)}<span class="codex-banner-level">Lv.${level} · ${hero.name || champ.name}</span></div>
      </header>
      <div class="codex-detail-body">
        <section class="codex-panel">
          ${sectionHead('等级成长面板', '随着回合推进，英雄等级从 Lv.3 成长到 Lv.18；以下为当前等级的最终基础面板。',
            `<div class="codex-level-tabs" aria-label="预览等级">${levelButtons}</div>`)}
          <div class="codex-stat-grid">${stats.map(([label, value]) => `<span class="codex-stat"><small>${label}</small><b>${value}</b></span>`).join('')}</div>
        </section>
        <section class="codex-panel">
          ${sectionHead('技能组', `Q / W / E / R 四张技能牌 + 1 个被动；当前 Lv.${level} 的技能数值为面板预估，实战仍受目标抗性、状态与暴击影响。`)}
          <div class="codex-passive">
            <img src="${champ.passive.icon}" alt="">
            <div><p class="eyebrow">PASSIVE · 被动</p><h3>${esc(champ.passive.name)}</h3><div>${champ.passive.desc || ''}</div></div>
          </div>
          <div class="codex-skill-grid">${skillCards}</div>
        </section>
      </div>
    </article>`;
  }

  function itemDetailHtml(item) {
    const roles = rolesOfItem(item);
    const attributes = modList(item.mods).concat(
      Object.entries(item.stats || {}).map(([key, value]) => statModText(key, value)).filter(Boolean)
    );
    const uniqueAttrs = Array.from(new Set(attributes));
    const roleNames = roles.map(roleLabel);
    const price = Number(E.basePrice(item)) || 0;
    const priceText = item._scope === 'prismatic' ? '第 2 回合系统发放' : `◆ ${U.num(price)}`;
    const sale = E.itemSalePrice ? E.itemSalePrice(item) : item.sell;
    const synergy = cache.champions.map((champ) => {
      const overlap = (champ.roles || []).filter((role) => roles.includes(role)).length;
      const fit = AI && AI.scoreItemForHero ? Number(AI.scoreItemForHero({ champId: champ.id }, item)) || 0 : 0;
      return { champ, overlap, fit };
    }).sort((a, b) => b.overlap - a.overlap || b.fit - a.fit).slice(0, 4);
    return `<article class="codex-item-detail" style="--item-accent:${item.tier === 'prismatic' ? '#d59bff' : '#c8aa6e'}">
      <header class="codex-item-banner">
        <div class="codex-item-glow"></div>
        <div class="codex-item-icon" data-hover-tip="item" data-item-id="${esc(item.id)}"><img src="${item.icon}" alt=""></div>
        <div class="codex-item-title">
          <p class="eyebrow">${esc(itemScopeLabel(item))}${item.plainName && item.plainName !== item.name ? ` · ${esc(item.plainName)}` : ''}</p>
          <h1>${esc(item.name)}</h1>
          <div class="codex-banner-tags">${roleNames.map((role) => `<span>${esc(role)}</span>`).join('')}${(item.tags || []).slice(0, 4).map((tag) => `<span class="is-plain">${esc(tag)}</span>`).join('')}</div>
        </div>
        <div class="codex-banner-actions">${favoriteBig('items', item.id)}<button class="codex-inline-link" type="button" data-codex-goto="champions:${esc(selected.champions)}">在英雄页查看适配 →</button></div>
      </header>
      <div class="codex-detail-body">
        <div class="codex-item-meta-row">
          <span><small>装备价格</small><b>${priceText}</b></span>
          <span><small>出售返还</small><b>${sale == null ? '—' : `◆ ${U.num(sale)}`}</b></span>
          <span><small>竞技场定位</small><b>${esc(roleNames.join(' / ') || '通用')}</b></span>
          <span><small>来源</small><b>${esc(itemScopeLabel(item))}</b></span>
        </div>
        <section class="codex-panel">
          ${sectionHead('装备效果', '属性为最终面板加成；战斗触发在对应事件发生时自动结算。')}
          ${uniqueAttrs.length ? `<div class="codex-attr-grid">${uniqueAttrs.map((line) => `<span>${esc(line)}</span>`).join('')}</div>` : ''}
          <div class="codex-richtext">${item.desc || '<p class="codex-muted">这件装备只提供基础属性。</p>'}</div>
        </section>
        <section class="codex-panel">
          ${sectionHead('战斗触发器', '由装备特效自动触发，不占用你的出牌次数。')}
          ${triggerListHtml(item.triggers)}
        </section>
        <section class="codex-panel">
          ${sectionHead('适配英雄', '根据英雄定位与装备评分排序，可点击头像查看完整技能组。')}
          <div class="codex-adapt-grid">${synergy.map(({ champ, overlap, fit }) => `<button class="codex-adapt-card" type="button" data-codex-goto="champions:${esc(champ.id)}">
            <img src="${champ.portrait}" alt=""><span><b>${esc(champ.name)}</b><small>${esc(champ.roleName || '')}</small></span><em>${overlap ? `定位契合 ${overlap}` : '可搭配'} · 评分 ${Math.round(fit)}</em>
          </button>`).join('')}</div>
        </section>
      </div>
    </article>`;
  }

  function augmentGating(aug, requiredItem) {
    if (aug.requiresItem) {
      return {
        text: requiredItem ? `需装备【${requiredItem.name}】后生效` : '需装备对应成装后生效',
        tone: 'equipment',
      };
    }
    if (aug.requiresGuest) return { text: '指定主宾规则生效时进入本局海克斯池', tone: 'limited' };
    if (Array.isArray(aug.championIds) && aug.championIds.length) {
      return {
        text: `仅 ${aug.championIds.map((id) => (cache.championById[id] || {}).name || id).join('、')} 可选`,
        tone: 'exclusive',
      };
    }
    return { text: '斗魂竞技场通用池', tone: 'open' };
  }

  function augmentDetailHtml(aug) {
    const slot = A.state.tournament && E.playerTeam(A.state.tournament)?.heroes[0];
    const owned = slot?.augments.includes(aug.id);
    aug = D.ARENA.augmentAtLevel(aug.id, owned ? slot.augmentLevels[aug.id] : 1);
    const tierMeta = (D.ARENA.TIERS || {})[aug.tier] || { name: tierName(aug.tier), color: '#c8aa6e', color2: '#785a28', gem: '◆', en: String(aug.tier || '').toUpperCase() };
    const attributes = modList(aug.mods);
    const requiredSource = aug.requiresItem
      ? (D.ITEM_BY_ID[aug.requiresItem] || Object.values(D.ITEM_BY_ID || {}).find((item) => item && item.id === aug.requiresItem))
      : null;
    const requiredItem = requiredSource ? cache.itemByName[requiredSource.name] : null;
    const gating = augmentGating(aug, requiredItem);
    const requiredItemHtml = aug.requiresItem
      ? `<div class="codex-require-item">${requiredItem
        ? `<span>需求装备</span><button type="button" data-codex-goto="items:${esc(requiredItem.id)}"><img src="${requiredItem.icon}" alt=""><b>${esc(requiredItem.name)}</b><i>查看 →</i></button><small>未装备时这枚海克斯不提供属性与触发器。</small>`
        : '<span>需求装备</span><small>对应成装未在当前版本装备库中找到。</small>'}</div>`
      : '';
    return `<article class="codex-augment-detail" style="--tier-color:${tierMeta.color};--tier-color2:${tierMeta.color2}">
      <header class="codex-augment-banner">
        <div class="codex-augment-aura" aria-hidden="true"></div>
        <div class="codex-augment-icon"><img src="${aug.icon}" alt=""><span>${esc(tierMeta.gem || '✦')}</span></div>
        <div class="codex-augment-title">
          <p class="eyebrow">${esc(tierMeta.en || aug.tier || '')} · ${esc(tierMeta.name || tierName(aug.tier))}强化符文</p>
          <h1>${esc(aug.name)} <small>${owned ? '当前 ' + aug.level + ' 级 · ' : ''}${aug.maxLevel} 级分档</small></h1>
          <div class="codex-banner-tags">${(aug.tags || []).slice(0, 4).map((tag) => `<span class="is-plain">${esc(tag)}</span>`).join('')}</div>
        </div>
        <div class="codex-banner-actions">${favoriteBig('augments', aug.id)}<span class="codex-gating is-${gating.tone}">${esc(gating.text)}</span></div>
      </header>
      <div class="codex-detail-body">
        <section class="codex-panel codex-augment-effect">
          ${sectionHead('强化效果', '等级分档强化 · 首次获得为 1 级，后续升阶提升至对应等级')}
          ${Array.from({ length: aug.maxLevel }, (_, i) => {
            const data = D.ARENA.augmentAtLevel(aug.id, i + 1);
            const active = data.level === aug.level;
            return `<div class="codex-rank ${active ? 'is-current' : ''}"><strong>${data.level} 级${owned && active ? ' · 当前' : ''}</strong>
              <div class="codex-richtext">${data.desc}</div></div>`;
          }).join('')}
          ${requiredItemHtml}
          ${attributes.length ? `<div class="codex-attr-grid">${attributes.map((line) => `<span>${esc(line)}</span>`).join('')}</div>` : ''}
        </section>
        <section class="codex-panel">
          ${sectionHead('战斗触发器', '满足条件时自动结算，无需额外操作。')}
          ${triggerListHtml(aug.triggers)}
        </section>
      </div>
    </article>`;
  }

  function cityDetailHtml(guest) {
    const active = A.state.tournament?.cityIds?.includes(guest.id);
    return `<article class="codex-city-detail" style="--city-color:${guest.color};--city-color2:${guest.color2}">
      <header class="codex-city-banner">
        <div class="codex-city-art" style="background-image:url('${guest.art}')"></div>
        <div class="codex-city-shade"></div>
        <div class="codex-city-copy">
          <p class="eyebrow">ARENA GUEST · 第 ${guest.rounds.join('、')} 回合投票</p>
          <h1>${esc(guest.name)}<small>${esc(guest.subtitle)}</small></h1>
        </div>
        <div class="codex-banner-actions">${favoriteBig('cities', guest.id)}</div>
      </header>
      <div class="codex-detail-body">
        <section class="codex-panel">
          ${sectionHead('主宾规则', active ? '本局已选' : '')}
          <div class="codex-richtext">${esc(guest.effectDescription || guest.desc)}</div>
        </section>
      </div>
    </article>`;
  }

  function statusesHtml() {
    return `<div class="codex-status-grid">${(D.STATUS_KEYS || []).map((key) => {
      const status = D.STATUSES[key];
      return `<article class="codex-status-card" style="--status-color:${status.color}">
        <span class="codex-status-glyph">${esc(status.glyph)}</span><div><h3>${esc(status.name)}</h3><p>${esc(status.desc || '')}</p></div>
      </article>`;
    }).join('')}</div>`;
  }

  function rulesSystemHtml() {
    const rules = [
      ['六队三人赛', '六支三人队共 18 名英雄同场，队伍初始生命 100。玩家固定参与每轮匹配，其余队伍进行等量对局；奇数队伍时一队轮空。'],
      ['队伍生命与扣血', '战败按回合扣血：1–4 回合 15，5–8 回合 20，9–12 回合 30，13–16 回合 35，17–20 回合 45，21 回合起 55。队伍生命归零淘汰，最后存活队伍夺冠。'],
      ['回合与等级', '英雄等级依次为：第 1 回合 3 级、第 2 回合 5 级、第 3 回合 7 级、第 4 回合 9 级、第 5 回合 11 级，第 6–12 回合升至 18 级，第 13 回合起保持 18 级。第 1 回合每人获得 500 金币，第 4、6、9、11、13 回合每人获得 2,500 金币。金币不按每回合固定发放。'],
      ['回合选择', '海克斯开放回合为 1、3、5、7、10、12、14、15 以及第 16 回合起每回合。第 2 回合投主宾并选择棱彩装备；第 8 回合投主宾并进行制作选择。补给商店每回合开放。'],
      ['主宾投票', '每名存活参赛者可投一票或弃权。系统随机抽取一张已投出的票，其对应主宾生效，票数越多被抽中的概率越高。若无人投票，则从候选中随机选择。已展示过的第 2 回合候选不会进入第 8 回合候选。可在「城邦设定」查看本版本投票池中的主宾规则。'],
      ['手牌与资源', '通常每回合补到 5 张手牌，可打 2 张技能牌和 1 次普攻。从 6 级起，每回合刷新手牌时有 10% 的概率获得一张 R。R 自动保留 3 个战斗回合，含抽到的当回合，不占手动留牌名额。持有期间不重复抽取，到期后恢复概率判定。没有可用行动时自动结束回合。技能按英雄消耗法力、能量、生命或专属资源。召唤师技能不占技能牌上限。'],
      ['留牌与蓄力', '点击「留牌」指定最多 2 张技能牌，打出即取消保留。未行动时主动结束则蓄力，保留指定牌，没指定时最多保留 5 张。下次可施法时补到 6 张，可打 3 张技能牌。自动跳过无奖励，蓄力不叠加。'],
      ['满栏替换', '可以原地升级，或移除自己的一枚强化进行三选一替换：白银换黄金，黄金换棱彩，棱彩也可重新替换为新的棱彩。移除后不可撤销，候选不能重抽。'],
      ['自然回复', '1 个战斗回合为 10 秒。回合开始时回复生命，使用法力或能量的英雄按各自数值回复资源。法力加成只对使用法力的英雄生效。'],
      ['固定药剂栏', '每名英雄有 2 格生命药剂，使用法力的英雄另有 2 格法力药剂。每回合开场前在战备左栏用个人金币购买，库存不跨回合继承；进入战斗后无论是否轮到自己的回合都可点击手牌右侧的药剂栏即时饮用，不消耗行动。生命药剂回复 30% 最大生命，法力药剂回复 35% 最大法力。'],
      ['伤害公式', '技能伤害 =（基础值 + 攻击力×AD 系数 + 法强×AP 系数 + 生命×HP 系数等）× 1.8。物理伤害受护甲减免，魔法伤害受魔抗减免，真实伤害无视双抗和增减伤。统计只计算实际扣除的生命，护盾吸收单列。同一技能或强化的减伤只刷新时长，独立减伤依次计算，两种 50% 减伤合计减伤 75%。'],
      ['状态与灵魂之环', '连续 5 回合因硬控或沉默无法施法，立即清除控制，接下来 3 回合免控。晕眩、击飞、魅惑、恐惧使英雄跳过一次行动。易伤通常每层提高 30% 承伤。虚弱每层减少 25% 剩余输出，两层共减少 43.75%。第 6 个战斗回合起灵魂之环收缩，每回合造成递增真实伤害；单场最多 12 回合，按剩余生命判定。'],
      ['能量花卉与复活', '部分擂台有 3 格能量花卉：普攻汲取回复 6% 最大生命、获得 8% 最大生命护盾、回复 100 法力并返还普攻。每回合可发起一次复活，之后仍可继续行动。发起者存活 3 回合后，队友以 40% 生命站起。'],
      ['装备、金币与锻体', '每名英雄拥有独立钱包和 6 个装备栏；同一件装备不可重复。传奇装备直购每件 2500 金币，随机传奇装备锻造器 2250 金币，属性锻造器 750 金币三选一。每次击杀由击杀者本人获得 250 金币。'],
      ['棱彩碎片', '来财碎片立即发放 500 金币，每轮结束再发 500。关爱包裹按累计败场一次性发放，每场 500 金币。每次付费锻体有 20% 概率刷出属性增幅碎片，选中后获得碎片之刃，全部战斗属性提高 20%–100%，此后无法购买装备。'],
      ['棱彩装备与制作', '第 2 回合每名英雄从三件免费棱彩装备中选择一件（占装备格，可出售）。第 8 回合从额外海克斯栏、强化升级、棱彩属性铁砧中选择一项。'],
    ];
    return `<div class="codex-rules-grid">${rules.map(([title, text], index) => `<article class="codex-rule-card"><span>${String(index + 1).padStart(2, '0')}</span><div><h3>${title}</h3><p>${text}</p></div></article>`).join('')}</div>`;
  }

  function controlsSystemHtml() {
    const rows = [
      ['点击手牌', '打出对应技能牌；灰色卡牌表示资源不足、行动已用完或本回合技能牌已打满。游戏只支持鼠标点击，不提供数字键等键盘快捷键。'],
      ['点击固定药剂栏', '手牌栏右侧常驻生命 / 法力药剂；无论是否轮到你的回合，只要还有库存且资源未满，就可以即时饮用。'],
      ['点击英雄卡', '查看该英雄的当前战斗属性，左下角头像会同步显示正在查看的英雄；点击敌方英雄还会设置集火目标。'],
      ['点击「普通攻击」', '无消耗，每回合一次；也可以双击敌人头像设置集火并立刻打出一记普通攻击。'],
      ['点击「汲取花卉」', '部分擂台可用：回复生命、获得护盾、回复 100 法力并返还本回合普攻。'],
      ['点击「结束回合」', '没有行动时主动结束可蓄力。出牌、普攻、打花、喝药或发起复活后，仍可保留指定牌。'],
      ['托管', '让 AI 接管当前英雄的回合；再次点击取消。'],
      ['1× / 2× / 3×', '切换战斗动画速度。'],
      ['点击「斗魂典藏」', '在大厅左侧「藏品」、顶部入口或对局界面打开图鉴；Esc 可关闭当前弹窗 / 返回上一页。'],
    ];
    return `<div class="codex-controls-table">${rows.map(([key, desc]) => `<div class="codex-control-row"><kbd>${esc(key)}</kbd><span>${esc(desc)}</span></div>`).join('')}</div>`;
  }

  function systemDetailHtml(section) {
    let content = '';
    if (section.id === 'statuses') content = statusesHtml();
    else if (section.id === 'rules') content = rulesSystemHtml();
    else content = controlsSystemHtml();
    return `<article class="codex-system-detail is-${section.id}">
      <header class="codex-system-banner">
        <span class="codex-system-glyph">${esc(section.glyph)}</span>
        <div><p class="eyebrow">${esc(section.en)}</p><h1>${esc(section.title)}</h1><p>${esc(section.summary)}</p></div>
      </header>
      <div class="codex-detail-body">${content}</div>
    </article>`;
  }

  /* ----------------------------------------------------------------------
     交互
     ---------------------------------------------------------------------- */
  function switchTab(tab, id, resetFilters) {
    if (!TAB_IDS.includes(tab)) return;
    state.tab = tab;
    state.query = '';
    state.favoriteOnly = false;
    state.championRole = 'all';
    state.itemScope = 'all';
    state.augTier = 'all';
    if (resetFilters) {
      state.championRole = 'all'; state.itemScope = 'all'; state.augTier = 'all';
    }
    if (id) selected[tab] = id;
    ensureSelection(tab);
    renderChrome();
    renderDetail();
    const box = $('#codex-detail', root);
    if (box) box.scrollTop = 0;
    const list = $('#codex-list', root);
    if (list) list.scrollTop = 0;
    revealSelected();
  }
  function setSelected(tab, id, options) {
    if (!id) return;
    selected[tab] = id;
    if (tab === 'systems') state.tab = 'systems';
    renderCountAndList();
    renderDetail();
    const box = $('#codex-detail', root);
    if (box) box.scrollTop = 0;
    if (options && options.scroll) {
      const row = root.querySelector(`.codex-row[data-codex-row="${global.CSS && global.CSS.escape ? global.CSS.escape(id) : id}"]`);
      if (row) row.scrollIntoView({ block: 'nearest' });
    }
  }
  function updateSearch(value) {
    state.query = value;
    ensureSelection(state.tab);
    renderCountAndList();
    renderDetail();
  }
  function onClick(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('#codex-close')) { close(); return; }
    const tabBtn = target.closest('[data-codex-tab]');
    if (tabBtn) { switchTab(tabBtn.dataset.codexTab, null, false); return; }
    if (target.closest('#codex-fav-filter')) {
      state.favoriteOnly = !state.favoriteOnly;
      ensureSelection(state.tab);
      renderChrome();
      renderDetail();
      return;
    }
    const chip = target.closest('[data-codex-chip]');
    if (chip) {
      const [key, value] = chip.dataset.codexChip.split(':');
      if (['championRole', 'itemScope', 'augTier'].includes(key)) state[key] = value;
      ensureSelection(state.tab);
      renderChrome();
      renderDetail();
      return;
    }
    const fav = target.closest('[data-codex-fav]');
    if (fav) {
      const [kind, ...rest] = fav.dataset.codexFav.split(':');
      const id = rest.join(':');
      toggleFavorite(kind, id);
      if (state.favoriteOnly) {
        ensureSelection(state.tab);
        renderChrome();
      } else {
        renderCountAndList();
      }
      renderDetail();
      return;
    }
    const select = target.closest('[data-codex-select]');
    if (select) {
      const row = select.closest('[data-codex-row]');
      setSelected(state.tab, select.dataset.codexSelect, { scroll: Boolean(row) });
      return;
    }
    const level = target.closest('[data-codex-level]');
    if (level) {
      state.level = Number(level.dataset.codexLevel) || 8;
      renderDetail();
      const detail = $('#codex-detail', root);
      if (detail) detail.scrollTop = Math.min(detail.scrollTop, 250);
      return;
    }
    const goto = target.closest('[data-codex-goto]');
    if (goto) {
      const [tab, ...rest] = goto.dataset.codexGoto.split(':');
      switchTab(tab, rest.join(':'), true);
    }
  }
  function onInput(event) {
    if (event.target && event.target.id === 'codex-search') {
      if (composing) return;
      updateSearch(event.target.value);
    }
  }
  function onKeyDown(event) {
    if (!state.open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }

  function open(tab, id) {
    buildCache();
    syncFavorites();
    if (!TAB_IDS.includes(tab)) tab = 'champions';
    state.open = true;
    state.tab = tab;
    state.query = '';
    state.favoriteOnly = false;
    if (id && (tab === 'systems' ? SYSTEM_SECTIONS.some((entry) => entry.id === id) : filteredFor(tab).some((entry) => entry.id === id)
      || (tab === 'champions' && cache.championById[id]) || (tab === 'items' && cache.itemById[id])
      || (tab === 'augments' && cache.augmentById[id]) || (tab === 'cities' && cache.cityById[id]))) {
      selected[tab] = id;
    }
    state.lastFocus = document.activeElement;
    ensureSelection(tab);
    root.hidden = false;
    document.body.classList.add('codex-open');
    renderShell();
    renderChrome();
    renderDetail();
    revealSelected();
    const navCodex = document.getElementById('btn-nav-codex');
    if (navCodex) navCodex.classList.add('is-codex-active');
    const search = $('#codex-search', root);
    if (search) global.setTimeout(() => { if (state.open) search.focus({ preventScroll: true }); }, 30);
  }

  function close() {
    if (!state.open) return;
    state.open = false;
    root.hidden = true;
    root.innerHTML = '';
    document.body.classList.remove('codex-open');
    const navCodex = document.getElementById('btn-nav-codex');
    if (navCodex) navCodex.classList.remove('is-codex-active');
    if (state.lastFocus && typeof state.lastFocus.focus === 'function' && state.lastFocus.isConnected) {
      state.lastFocus.focus({ preventScroll: true });
    }
    state.lastFocus = null;
  }

  function init() {
    buildCache();
    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('compositionstart', () => { composing = true; });
    root.addEventListener('compositionend', (event) => {
      composing = false;
      if (event.target && event.target.id === 'codex-search') updateSearch(event.target.value);
    });
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('click', (event) => {
      const trigger = event.target instanceof Element ? event.target.closest('[data-codex-open]') : null;
      if (!trigger) return;
      event.preventDefault();
      open(trigger.dataset.codexOpen || 'champions', trigger.dataset.codexId || null);
    });
  }

  const $$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));
  const $ = (selector, scope) => (scope || document).querySelector(selector);

  global.CodexUI = {
    open, close, state, selected, favorites: () => favorites,
    _debug: { buildCache, filteredFor, toggleFavorite },
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
