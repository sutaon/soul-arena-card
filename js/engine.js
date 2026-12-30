/* ==========================================================================
   斗魂牌局 · 斗魂竞技场 — 赛事引擎
   战备（城邦投票 / 海克斯 / 棱彩装备 / 装备补给）→ 3v3 战斗 → 结算
   规则：队伍生命 100，战败按回合数扣血；阵亡英雄需要 3 回合复苏，团灭则全员复苏。
   赛程与数值集中在 data-arena.js 的 ArenaData.ARENA。
   ========================================================================== */
(function (global) {
  'use strict';

  const Arena = global.Arena;
  const D = global.ArenaData;
  const U = Arena.util;
  const R = D.RULES;
  const A = D.ARENA;
  const Combat = global.ArenaCombat;

  const CHAMPIONS = () => D.CHAMPIONS || {};
  const AUGMENTS = () => D.AUGMENTS || [];
  const AUGMENT_BY_ID = () => D.AUGMENT_BY_ID || {};
  const ITEMS = () => D.ITEMS || [];
  const ITEM_BY_ID = () => D.ITEM_BY_ID || {};
  const CITIES = () => D.CITY_STATES || [];
  const CITY_BY_ID = () => D.CITY_STATE_BY_ID || {};
  const GUEST_BY_ID = () => A.GUEST_BY_ID || {};
  const arenaDecisionOf = (id) => GUEST_BY_ID()[id] || CITY_BY_ID()[id] || null;
  const PRISMATICS = () => D.PRISMATIC_ITEMS || [];
  const AI = () => global.ArenaAI;
  const clamp = U.clamp;
  const rint = (n) => Math.max(0, Math.round(n));
  const TEAM_SIZE = R.heroesPerTeam || 3;
  // 属性！ / 属性叠属性！ / 属性叠属性叠属性！：选择后应弹出三选一属性碎片。
  const STAT_ANVIL_AUGMENT_IDS = new Set(['aug_226', 'aug_227', 'aug_228']);

  const state = () => Arena.state;

  function log(t, text, tone) {
    t.log.push({ id: U.uid('tl'), round: t.round, text, tone: tone || 'info' });
    if (t.log.length > 300) t.log.shift();
  }

  /* ======================================================================
     1. 队伍与英雄
     ====================================================================== */
  function heroLevel(t) {
    const round = Math.max(1, Math.round(Number(t.round) || 1));
    return A.ROUND_LEVELS[Math.min(round, A.ROUND_LEVELS.length) - 1] || R.maxLevel;
  }

  function playerTeam(t) {
    return t.teams.find((team) => team.isPlayer) || t.teams[0];
  }

  function teamById(t, id) {
    return t.teams.find((team) => team.id === id) || null;
  }

  function aliveTeams(t) {
    return t.teams.filter((team) => team.alive);
  }

  function ensureHeroProgress(hero) {
    if (!Array.isArray(hero.items)) hero.items = [];
    if (!Number.isFinite(hero.gold)) hero.gold = 0;
    if (!Array.isArray(hero.augments)) hero.augments = [];
    if (!hero.augmentLevels) hero.augmentLevels = {};
    if (!hero.taskState || typeof hero.taskState !== 'object') hero.taskState = {};
    if (!Array.isArray(hero.pendingTaskItems)) hero.pendingTaskItems = [];
    if (!Number.isFinite(hero.heartsteelLayers)) hero.heartsteelLayers = 0;
    hero.itemSlots = heroItemCapacity(hero);
    if (hero.prismatic && !hero.items.includes(hero.prismatic)) hero.items.unshift(hero.prismatic);
    while (hero.items.length > heroItemCapacity(hero)) {
      let removeIndex = hero.items.length - 1;
      if (hero.prismatic) {
        for (let i = hero.items.length - 1; i >= 0; i -= 1) {
          if (hero.items[i] !== hero.prismatic) {
            removeIndex = i;
            break;
          }
        }
      }
      const [removedId] = hero.items.splice(removeIndex, 1);
      const removedItem = ITEM_BY_ID()[removedId];
      if (removedItem) hero.gold += itemSalePrice(removedItem);
    }
    if (!Array.isArray(hero.juices)) hero.juices = [];
    if (!hero.potions || typeof hero.potions !== 'object') hero.potions = { health: 0, mana: 0 };
    (A.POTION_ORDER || ['health', 'mana']).forEach((id) => {
      const cfg = (A.POTIONS && A.POTIONS[id]) || { max: 2 };
      hero.potions[id] = clamp(Math.round(Number(hero.potions[id]) || 0), 0, cfg.max || 2);
    });
    if (!Array.isArray(hero.sacrificeQuests)) hero.sacrificeQuests = [];
    if (!Number.isFinite(hero.augmentSlots)) hero.augmentSlots = 4;
    // 主宾法则给英雄的永久属性加成（彗 / 费德提克的随机附带效果），以及洛克破碎强化的状态。
    if (!hero.guestMods || typeof hero.guestMods !== 'object') hero.guestMods = {};
    if (!Array.isArray(hero.brokenAugments)) hero.brokenAugments = [];
  }

  // ===== 任务型海克斯通用框架 ==============================================
  // 任务海克斯的进度存放在 hero.taskState[augId]；奖励的属性模组/触发器分别存为
  // rewardMods / rewardTriggers，由战斗层 mergedMods / collectTriggers 读取，
  // 因而是纯数据、可存档、可同步到联机核心的结构。
  function normalizeItemId(id) {
    const s = String(id == null ? '' : id);
    return /^22\d{4}$/.test(s) ? s.slice(2) : s;
  }

  function sameItemIdLoose(a, b) {
    return String(a) === String(b) || normalizeItemId(a) === normalizeItemId(b);
  }

  // 商店排除表同时兼容基础 ID（4403）与竞技场副本 ID（224407 等 22 前缀形式）。
  function isShopExcluded(itemId) {
    return (A.SHOP_EXCLUDE || []).some((id) => sameItemIdLoose(id, itemId));
  }

  function heroOwnsItem(hero, itemId) {
    return Array.isArray(hero.items) && hero.items.some((id) => sameItemIdLoose(id, itemId));
  }

  function extraItemSlotsFromAugments(hero) {
    const byId = AUGMENT_BY_ID();
    return (hero.augments || []).reduce((sum, id) => {
      const aug = byId[id];
      const mods = (aug && aug.mods) || {};
      return sum + Math.max(0, Math.round(Number(mods.extraItemSlot) || 0));
    }, 0);
  }

  function heroItemCapacity(hero) {
    return R.itemSlots + extraItemSlotsFromAugments(hero || {});
  }

  function itemNameOf(itemId) {
    const item = ITEM_BY_ID()[itemId] || ITEM_BY_ID()[normalizeItemId(itemId)];
    return item ? item.name : String(itemId);
  }

  function taskStateOf(hero, augId) {
    if (!hero.taskState || typeof hero.taskState !== 'object') hero.taskState = {};
    if (!hero.taskState[augId]) {
      hero.taskState[augId] = { progress: 0, completed: false, rewardMods: null, rewardTriggers: null };
    }
    const st = hero.taskState[augId];
    if (!Number.isFinite(st.progress)) st.progress = 0;
    if (typeof st.completed !== 'boolean') st.completed = false;
    return st;
  }

  function firstLegendaryItemId(hero) {
    for (const id of hero.items || []) {
      const base = normalizeItemId(id);
      // 金铲铲与任务信物·困惑属于特殊任务装备，不参与「尊我为王」的加冕。
      if (base === '4403' || base === '4015') continue;
      const item = ITEM_BY_ID()[id] || ITEM_BY_ID()[base];
      if (item && item.tier === 'legendary') return id;
    }
    return null;
  }

  function deliverTaskItem(t, team, hero, itemId, options = {}) {
    ensureHeroProgress(hero);
    const item = ITEM_BY_ID()[itemId] || ITEM_BY_ID()[normalizeItemId(itemId)];
    const name = item ? item.name : '任务装备';
    if (heroOwnsItem(hero, itemId)) {
      const gold = item ? Math.max(1, Math.round(itemSalePrice(item))) : 0;
      if (gold) hero.gold += gold;
      if (team) syncTeamGold(team);
      const text = `${champNameOf(hero)} 已拥有【${name}】，任务奖励折算为 ${gold} 金币`;
      if (t && t.log) log(t, text, 'augment');
      return { ok: true, duplicate: true };
    }
    if ((hero.items || []).length < heroItemCapacity(hero)) {
      hero.items.push(itemId);
      const text = `${champNameOf(hero)} 获得任务装备【${name}】`;
      if (t && t.log) log(t, text, 'augment');
      return { ok: true, equipped: true };
    }
    hero.pendingTaskItems.push(itemId);
    const text = `${champNameOf(hero)} 的装备栏已满，【${name}】已暂存，售出装备后将自动装备`;
    if (t && t.log) log(t, text, 'augment');
    return { ok: true, pending: true };
  }

  function flushPendingTaskItems(t, team, hero) {
    if (!hero || !Array.isArray(hero.pendingTaskItems) || !hero.pendingTaskItems.length) return;
    ensureHeroProgress(hero);
    const remain = [];
    hero.pendingTaskItems.forEach((itemId) => {
      if (heroOwnsItem(hero, itemId)) {
        const item = ITEM_BY_ID()[itemId] || ITEM_BY_ID()[normalizeItemId(itemId)];
        const gold = item ? Math.max(1, Math.round(itemSalePrice(item))) : 0;
        if (gold) hero.gold += gold;
        if (t && t.log) log(t, `${champNameOf(hero)} 已拥有【${itemNameOf(itemId)}】，暂存奖励折算为 ${gold} 金币`, 'augment');
        return;
      }
      if (hero.items.length < heroItemCapacity(hero)) {
        hero.items.push(itemId);
        if (t && t.log) log(t, `${champNameOf(hero)} 的暂存任务装备【${itemNameOf(itemId)}】已自动装备`, 'augment');
      } else {
        remain.push(itemId);
      }
    });
    hero.pendingTaskItems = remain;
    if (team) syncTeamGold(team);
  }

  function completeTask(t, team, hero, augId, def, st, context = {}) {
    if (!def || st.completed) return;
    st.completed = true;
    st.completedRound = (t && t.round) || 0;
    const reward = def.reward || {};
    st.rewardMods = Object.assign({}, reward.mods || {});
    st.rewardTriggers = reward.triggers ? JSON.parse(JSON.stringify(reward.triggers)) : null;
    if (reward.gold) {
      hero.gold += reward.gold;
      if (team) syncTeamGold(team);
    }
    if (reward.item) {
      st.rewardItemId = reward.item;
      deliverTaskItem(t, team, hero, reward.item, { taskReward: true });
    }
    if (reward.prismaticAugment) {
      const owned = new Set(hero.augments || []);
      const pool = (D.AUGMENTS || []).filter((aug) => aug.tier === 'prismatic'
        && (aug.modes || []).includes('arena') && !owned.has(aug.id) && augmentAllowedFor(aug, t));
      const pick = U.pick(pool);
      if (pick && grantAugment(t, team, pick.id, 0, hero, { ignoreCapacity: true })) {
        st.grantedAugment = pick.id;
      } else {
        hero.gold += 200;
        if (team) syncTeamGold(team);
      }
    }
    if (reward.masterwork) st.masterwork = true;
    if (reward.itemBoost) {
      const boostId = firstLegendaryItemId(hero);
      if (boostId) st.itemBoostId = boostId;
    }
    if (reward.heartsteelDouble) {
      hero.heartsteelLayers = Math.max(0, hero.heartsteelLayers || 0) * 2;
    }
    if (def.metric === 'heartsteel') {
      const layers = Math.max(0, hero.heartsteelLayers || 0);
      st.rewardMods = Object.assign({}, st.rewardMods || {}, { hpRegenPct: Math.min(0.15, layers * 0.002) });
    }
    const text = `【任务完成】${champNameOf(hero)} 完成「${def.name}」：${def.rewardDesc || ''}`;
    if (t && t.log) log(t, text, 'augment');
    if (context && Array.isArray(context.events)) {
      context.events.push({
        type: 'task', teamId: team ? team.id : null, heroSlot: hero.slot,
        augmentId: augId, text,
      });
    }
  }

  // 每次商店购买 / 出售 / 选海克斯 / 回合开始后调用：结算“持有指定装备”类任务并刷新进度。
  function syncHeroTasks(t, team, hero, context = {}) {
    if (!hero || !Array.isArray(hero.augments) || !hero.augments.length) return;
    const defs = D.TASK_AUGMENTS || {};
    if (!hero.augments.some((id) => defs[id])) return;
    if (hero._taskBusy) return;
    hero._taskBusy = true;
    try {
      ensureHeroProgress(hero);
      hero.augments.slice().forEach((augId) => {
        const def = defs[augId];
        if (!def) return;
        const st = taskStateOf(hero, augId);
        if (st.completed) {
          if (def.metric === 'heartsteel') {
            const layers = Math.max(0, hero.heartsteelLayers || 0);
            st.rewardMods = Object.assign({}, st.rewardMods || {}, { hpRegenPct: Math.min(0.15, layers * 0.002) });
          }
          return;
        }
        if (def.metric === 'items') {
          const required = def.requiresItems || [];
          const owned = required.filter((id) => heroOwnsItem(hero, id));
          st.progress = owned.length;
          st.target = required.length;
          st.detail = required.map((id) => `${heroOwnsItem(hero, id) ? '✓' : '✗'}${itemNameOf(id)}`).join(' ');
          if (required.length && owned.length === required.length) {
            completeTask(t, team, hero, augId, def, st, context);
          }
        } else if (def.metric === 'heartsteel') {
          const required = def.requiresItems || [];
          const owns = required.every((id) => heroOwnsItem(hero, id));
          const layers = Math.max(0, Math.floor(hero.heartsteelLayers || 0));
          st.target = def.target;
          st.progress = Math.min(def.target, layers);
          st.detail = `${owns ? '✓' : '✗'}${itemNameOf(required[0] || '3084')} · ${Math.min(layers, def.target)}/${def.target} 层`;
          if (owns && layers >= def.target) completeTask(t, team, hero, augId, def, st, context);
        } else if (['takedowns', 'healShield', 'anvilPurchases', 'skillHits'].includes(def.metric)) {
          st.target = def.target;
          st.progress = Math.min(def.target, Number(st.progress) || 0);
          if (st.progress >= def.target) completeTask(t, team, hero, augId, def, st, context);
        }
      });
    } finally {
      hero._taskBusy = false;
    }
    flushPendingTaskItems(t, team, hero);
  }

  function recordTaskEvent(t, team, hero, metric, amount, context = {}) {
    if (!hero || !Array.isArray(hero.augments) || !hero.augments.length || !(amount > 0)) return;
    const defs = D.TASK_AUGMENTS || {};
    hero.augments.slice().forEach((augId) => {
      const def = defs[augId];
      if (!def || def.metric !== metric) return;
      const st = taskStateOf(hero, augId);
      if (st.completed) return;
      st.progress = Math.min(def.target, (Number(st.progress) || 0) + amount);
      if (st.progress >= def.target) completeTask(t, team, hero, augId, def, st, context);
    });
  }

  // 战斗结束后结算：参与击杀、治疗/护盾、技能命中、帽子人、尊我为王、心之钢层数等。
  function settleTaskBattle(t, team, hero, unit, battle, won, events) {
    if (!hero || !unit) return;
    ensureHeroProgress(hero);
    const defs = D.TASK_AUGMENTS || {};
    const cs = unit.combatTaskStats || {};
    const bucket = battle && battle.stats ? battle.stats[unit.side === 'ally' ? 'allies' : 'enemies'] : null;
    const unitStat = bucket && bucket[unit.uid] ? bucket[unit.uid] : null;
    const kills = unitStat ? Number(unitStat.kills) || 0 : 0;
    // 心之钢：持有者每次击杀 +10 层（每层 +2.5 最大生命，跨回合保留）。
    if (heroOwnsItem(hero, '3084') && kills > 0) {
      hero.heartsteelLayers = Math.max(0, hero.heartsteelLayers || 0) + kills * 10;
    }
    if (!Array.isArray(hero.augments) || !hero.augments.length) return;
    const context = { source: 'battle', won, battle, events };
    hero.augments.slice().forEach((augId) => {
      const def = defs[augId];
      if (!def) return;
      const st = taskStateOf(hero, augId);
      if (st.completed) return;
      if (def.metric === 'takedowns') {
        st.progress = Math.min(def.target, (Number(st.progress) || 0) + (Number(cs.takedowns) || 0));
      } else if (def.metric === 'healShield') {
        st.progress = Math.min(def.target, Math.round((Number(st.progress) || 0) + (Number(cs.healShield) || 0)));
      } else if (def.metric === 'skillHits') {
        st.progress = Math.min(def.target, (Number(st.progress) || 0) + (Number(cs.skillHits) || 0));
      } else if (def.metric === 'hats') {
        const hats = Math.min(3, Number(cs.skillCasts) || 0);
        st.lastBattleHats = hats;
        if (unit.alive && hats >= 3) {
          st.progress = 3;
          completeTask(t, team, hero, augId, def, st, context);
        } else if (unit.alive) {
          st.progress = Math.max(Number(st.progress) || 0, hats);
        }
      } else if (def.metric === 'legendaryWin') {
        if (won) {
          const itemId = firstLegendaryItemId(hero);
          if (itemId) {
            st.progress = 1;
            st.progressItemId = itemId;
            completeTask(t, team, hero, augId, def, st, context);
          }
        }
      }
    });
    syncHeroTasks(t, team, hero, context);
  }

  // 面板/测试用：返回指定英雄当前所有任务型海克斯的进度摘要。
  function taskStatus(hero) {
    if (!hero) return [];
    const defs = D.TASK_AUGMENTS || {};
    return (hero.augments || []).filter((id) => defs[id]).map((id) => {
      const def = defs[id];
      const st = (hero.taskState && hero.taskState[id]) || { progress: 0, completed: false };
      return {
        id, name: def.name, metric: def.metric, target: def.target,
        progress: st.progress || 0, completed: Boolean(st.completed),
        detail: st.detail || '', reward: def.rewardDesc || '',
      };
    });
  }

  function ensurePersonalProgress(team) {
    team.heroes.forEach(ensureHeroProgress);
    const leader = team.heroes[0];
    const recordedGold = team.heroes.reduce((total, hero) => total + Math.max(0, Number(hero.gold) || 0), 0);
    if (leader && Number(team.gold) > recordedGold) leader.gold += Number(team.gold) - recordedGold;
    if (leader && Array.isArray(team.augments)) {
      team.augments.forEach((id) => {
        if (!leader.augments.includes(id)) leader.augments.push(id);
        leader.augmentLevels[id] = (team.augmentLevels || {})[id] || leader.augmentLevels[id] || 1;
      });
    }
    const forge = team.forge;
    if (leader && forge && !forge.migratedPersonal) {
      const sharedForgeMods = forge.mods || {};
      if (Object.keys(sharedForgeMods).length) {
        leader.forgeMods = Object.assign({}, sharedForgeMods, leader.forgeMods || {});
        if (!forge.byHero) forge.byHero = {};
        forge.byHero[0] = Object.assign({}, sharedForgeMods, forge.byHero[0] || {});
      }
      forge.migratedPersonal = true;
    }
    team.augments = [];
    team.augmentLevels = {};
    syncTeamGold(team);
  }

  function syncTeamGold(team) {
    team.gold = team.heroes.reduce((total, hero) => total + (Number(hero.gold) || 0), 0);
  }

  // 真人席位：玩家队 0 号位（房主）与所有联机真人队友（owner.kind === 'online'）。
  // 座位镜像视角下 t.humanSeats 会同步映射，保证每个客户端都把「自己」视为 0 号位。
  function humanSeatsOf(t, team) {
    const target = team || (t && playerTeam(t));
    if (!target) return [];
    if (t && Array.isArray(t.humanSeats)) {
      const seats = t.humanSeats.filter((index) => Number.isInteger(index) && target.heroes[index]);
      return seats.length ? seats : [0];
    }
    if (!target.isPlayer) return [];
    const seats = [0];
    target.heroes.forEach((hero, index) => {
      if (index > 0 && hero && hero.owner && hero.owner.kind === 'online') seats.push(index);
    });
    return seats;
  }

  function isHumanSeat(t, team, index) {
    return humanSeatsOf(t, team).includes(Number(index));
  }

  function champNameOf(slot) {
    const champ = CHAMPIONS()[slot.champId];
    return champ ? champ.name : slot.champId;
  }

  function pickChampionForRole(used, role) {
    const pool = D.CHAMPION_ORDER.map((id) => CHAMPIONS()[id]).filter((champ) => champ && !used.has(champ.id));
    const fit = pool.filter((champ) => (champ.roles || []).includes(role));
    const champ = U.pick(fit.length ? fit : pool) || pool[0];
    if (!champ) return D.CHAMPION_ORDER[0];
    used.add(champ.id);
    return champ.id;
  }

  function createTeam(meta, used, roster = []) {
    // 先保留所有有效的已选英雄，避免随机补位占用其他人的选择。
    const reserved = roster.slice(0, TEAM_SIZE).map((id) => {
      if (!CHAMPIONS()[id] || used.has(id)) return null;
      used.add(id);
      return id;
    });
    const roles = meta.preferRoles && meta.preferRoles.length ? meta.preferRoles.slice() : ['fighter', 'mage', 'support'];
    const heroes = [];
    for (let i = 0; i < TEAM_SIZE; i += 1) {
      heroes.push({
        champId: reserved[i] || pickChampionForRole(used, roles[i % roles.length]), slot: i,
        items: [], prismatic: null, juices: [], potions: { health: 0, mana: 0 }, forgeMods: {}, owner: null, profile: null,
        gold: 0, augments: [], augmentLevels: {}, augmentSlots: 4, sacrificeQuests: [],
        bonusAugmentRound: null, bonusAugment: null, augmentOfferRound: null, shopRound: null,
      });
    }
    return {
      id: meta.id, name: meta.name, tag: meta.tag || '', glyph: meta.glyph, color: meta.color, color2: meta.color2 || '',
      style: meta.style || '', isPlayer: Boolean(meta.isPlayer), boss: Boolean(meta.boss),
      power: meta.power || 1, aggression: meta.aggression == null ? 0.6 : meta.aggression,
      preferRoles: roles, hp: A.HP_START, alive: true, wins: 0, losses: 0, eliminatedRound: null,
      augments: [], augmentLevels: {}, augmentSlots: 4, bonusAugmentRound: null, bonusAugment: null,
      opponentsFaced: [], byeCount: 0, gold: 0, heroes, members: meta.members || [], partnerId: meta.partnerId || null,
    };
  }

  function ownerOfMember(member, slotIndex) {
    if (!member) return null;
    return {
      kind: member.kind, name: member.name || 'AI 队友', avatar: member.avatar || '',
      callsign: member.callsign || '', isLeader: slotIndex === 0,
      clientId: member.clientId || '',
    };
  }

  function createTournament(options = {}) {
    options = options && typeof options === 'object' ? options : {};
    const used = new Set();
    const bannedIds = Array.isArray(options.bannedIds) ? options.bannedIds : [];
    const allyChampIds = Array.isArray(options.allyChampIds) ? options.allyChampIds : [];
    bannedIds.forEach((id) => { if (CHAMPIONS()[id]) used.add(id); });
    const members = Array.isArray(options.members) ? options.members.filter(Boolean) : [];
    const playerChamp = CHAMPIONS()[options.champId] && !used.has(options.champId)
      ? options.champId
      : D.CHAMPION_ORDER.find((champId) => !used.has(champId));
    if (!playerChamp) throw new Error('禁用列表中没有可供选择的英雄');

    const me = state().player;
    // 队名：显式传入且命中模板时沿用旧行为；未传或不在模板里时从模板中随机抽一个。
    const requestedTemplate = D.TEAM_TEMPLATES.find((template) => template.name === options.teamName);
    const selectedTemplate = requestedTemplate || U.pick(D.TEAM_TEMPLATES) || D.TEAM_TEMPLATES[0];
    const player = createTeam({
      ...selectedTemplate,
      id: 'player', name: selectedTemplate.name,
      tag: me.tag, glyph: selectedTemplate.glyph, color: selectedTemplate.color,
      isPlayer: true, members, partnerId: options.partnerId, preferRoles: ['fighter', 'mage', 'support'],
    }, used, [playerChamp, ...allyChampIds]);
    player.heroes.forEach((slot, index) => {
      const member = members[index] || null;
      slot.owner = ownerOfMember(member, index);
      slot.profile = member && member.profile ? member.profile : null;
    });

    // AI 对手阵容：
    // - options.opponentChampIds 最多 5 组、每组 3 个英雄 id，按「其余模板的原始顺序」
    //   依次指定五支 AI 战队（与选人禁用阶段展示的对手顺序一致）。
    // - 非法 / 已被禁用 / 已被占用的英雄会被安全忽略，缺失槽位回退到 createTeam 的随机补位；
    //   显式传入时对手队不再打乱顺序，保证界面展示的阵容与战队一一对应。
    const opponentRosters = Array.isArray(options.opponentChampIds) && options.opponentChampIds.length
      ? options.opponentChampIds
      : null;
    const rivalTemplates = D.TEAM_TEMPLATES.filter((template) => template.id !== selectedTemplate.id);
    const orderedTemplates = opponentRosters ? rivalTemplates : U.shuffle(rivalTemplates);
    const rivals = orderedTemplates.map((template, teamIndex) => {
      const wanted = opponentRosters && opponentRosters[teamIndex];
      return createTeam(template, used, Array.isArray(wanted) ? wanted : []);
    });
    const teams = [player].concat(rivals);

    const humanSeats = [0];
    player.heroes.forEach((slot, index) => {
      if (index > 0 && slot.owner && slot.owner.kind === 'online') humanSeats.push(index);
    });
    const t = {
      id: U.uid('tour'), round: 1, phase: 'prep', teams, playerTeamId: player.id,
      humanSeats, humanFinished: Object.fromEntries(humanSeats.map((index) => [index, false])),
      partnerId: options.partnerId || null,
      cityIds: [], cityHistory: [], cityVote: null,
      augment: null, bonusAugment: null, craft: null, prismatic: null, shop: null,
      matchups: [], spectatorMatches: null, pendingRoundResult: null,
      playerMatch: null, arenaMapId: null, lastArenaMapId: null,
      history: [], lastResult: null, place: null, log: [], plan: null, roundEvents: [],
      startedAt: Date.now(), lastResolvedRound: 0, lastAdvancedRound: 0,
    };
    state().tournament = t;
    state().battle = null;
    state().lastResult = null;
    if (global.Arena && typeof global.Arena.startMatchRecord === 'function') {
      global.Arena.startMatchRecord(t.id);
    }
    startRound(t);
    return t;
  }

  /* ======================================================================
     2. 回合开始：复苏 → 官方赛程发钱 / 主宾 / 海克斯 / 铁砧 → 匹配
     ====================================================================== */
  function startRound(t) {
    const plan = A.roundPlan(t.round);
    t.plan = plan;
    t.phase = 'prep';
    t.cityVote = null;
    t.augment = null;
    t.bonusAugment = null;
    t.augmentOffers = {};
    t.craft = null;
    t.prismatic = null;
    t.shop = null;
    t.matchups = [];
      t.spectatorMatches = null;
      t.pendingRoundResult = null;
    t.playerMatch = null;
    t.arenaMapId = null;
    t.battle = null;
    t.lastResult = null;
    state().lastResult = null;
    t.roundEvents = [];
    const me = playerTeam(t);
    t.humanSeats = humanSeatsOf(t, me);
    t.humanFinished = Object.fromEntries(t.humanSeats.map((index) => [index, false]));

    t.teams.filter((team) => team.alive).forEach(ensurePersonalProgress);

    // 经济和强化按英雄（对应一名玩家）分别结算。
    const roundTier = plan.augment ? weightedTier(A.tierWeights(t.round)) : null;
    t.teams.filter((team) => team.alive).forEach((team) => team.heroes.forEach((hero, index) => {
      if (!Number.isFinite(hero.gold)) hero.gold = 0;
      ensureHeroProgress(hero);
      hero.juices = [];
      if (hero.potionRound !== t.round) {
        hero.potions = { health: 0, mana: 0 };
        hero.potionRound = t.round;
      }
      if (plan.gold) hero.gold += plan.gold;
      const economy = teamEconomy(t, team, index);
      hero.gold += economy.goldPerRound;
      const envelope = hero.augments.map((id) => AUGMENT_BY_ID()[id]).find((augment) => augment && augment.goldEnvelope);
      if (envelope) {
        const [minimum, maximum] = envelope.goldEnvelope;
        hero.gold += minimum + Math.floor(Math.random() * (maximum - minimum + 1));
      }
    }));
    t.teams.forEach(syncTeamGold);
    if (plan.gold) t.roundEvents.push({ type: 'gold', amount: plan.gold, text: `本回合每位英雄各获得 ${plan.gold} 金币` });

    // 第 2、8 回合由 18 名参赛者投票选择竞技场主宾。
    if (plan.vote) {
      // A guest shown as a candidate in round 2 is removed from the round 8 pool,
      // even when it did not win the first vote.
      const activeGuests = new Set([
        ...(t.cityIds || []),
        ...(t.cityHistory || []).flatMap((entry) => entry.choices || []),
      ]);
      const pool = A.GUESTS_BY_ROUND[t.round] || [];
      const available = pool.filter((guestId) => !activeGuests.has(guestId));
      const choices = U.shuffle(available).slice(0, R.guestChoices || R.cityChoices || 3);
      const humanSeats = t.humanSeats;
      const voters = U.shuffle(t.teams.filter((team) => team.alive)
        .flatMap((team) => team.heroes.map((hero, heroIndex) => ({ team, hero, heroIndex })))
        .filter(({ team, heroIndex }) => !team.isPlayer || !humanSeats.includes(heroIndex)));
      t.cityVote = {
        choices, votes: {}, mine: null,
        mineByHero: Object.fromEntries(humanSeats.map((index) => [index, null])),
        humanSeats: humanSeats.slice(),
        revealed: 0, done: false, winner: null, tally: null, weighted: null,
        totalVoters: voters.length + humanSeats.length,
        queue: voters.map(({ team, hero, heroIndex }) => ({
          teamId: team.id, heroIndex, voterId: `${team.id}:${heroIndex}`,
          cityId: chooseCityForTeam(t, team, choices, hero),
        })),
      };
    }

    // 海克斯：位阶由系统全局随机，再从该位阶里三选一。
    // 强化栏已满时同时准备升级和替换入口，避免把玩家卡在战备阶段。
    if (plan.augment) {
      t.teams.filter((team) => team.alive).forEach((team) => team.heroes.forEach((hero, index) => {
        const offer = makeAugmentOffer(t, hero, roundTier);
        t.augmentOffers[`${team.id}:${index}`] = offer;
        if (team.isPlayer && isHumanSeat(t, team, index)) {
          if (index === 0) t.augment = offer;
        } else pickTeamAugment(t, team, hero, offer, false);
      }));
    }

    // 延迟奖励：第 8 回合制作方案解锁的「第五格海克斯」，以及献祭任务到期的额外强化。
    // 同一名英雄每回合最多产出一个额外 offer；多个待领的按到期顺序留到下一回合。
    t.teams.filter((team) => team.alive).forEach((team) => team.heroes.forEach((hero, index) => {
      ensureHeroProgress(hero);
      hero.bonusAugment = null;
      const offer = makePendingBonusOffer(t, hero);
      if (!offer) return;
      hero.bonusAugment = offer;
      if (team.isPlayer && isHumanSeat(t, team, index)) {
        if (index === 0) t.bonusAugment = offer;
        return;
      }
      pickTeamAugment(t, team, hero, offer, false);
      hero.bonusAugment = null;
      hero.bonusAugmentRound = null;
    }));

    const extraBonus = Boolean(t.bonusAugment && !t.bonusAugment.picked)
      || humanSeatsOf(t, me).some((index) => {
        const hero = me.heroes[index];
        return index > 0 && hero && hero.bonusAugment && !hero.bonusAugment.picked;
      });
    if (extraBonus && !plan.steps.includes('augment')) {
      const battleStep = plan.steps.findIndex((key) => key === 'match' || key === 'next');
      plan.steps.splice(battleStep < 0 ? plan.steps.length : battleStep, 0, 'augment');
      const bonusOffer = t.bonusAugment || me.heroes.find((hero, index) => index > 0 && hero.bonusAugment)?.bonusAugment;
      const tierMeta = A.TIERS[(bonusOffer && bonusOffer.tier) || 'silver'] || {};
      plan.title.push(`额外${tierMeta.name || ''}海克斯`);
    }

    if (plan.craft) {
      t.craft = {
        options: ['fifth-augment', 'augment-levels', 'prismatic-stat'],
        selected: null, picked: null, offers: [], removeId: null, upgradeIds: [],
      };
      t.teams.filter((team) => team.alive).forEach((team) => team.heroes.forEach((hero, index) => {
        if (team.isPlayer && isHumanSeat(t, team, index)) {
          if (index === 0) return;
          hero.craftState = {
            options: ['fifth-augment', 'augment-levels', 'prismatic-stat'],
            selected: null, picked: null, offers: [], removeId: null, upgradeIds: [],
          };
          return;
        }
        chooseAiCraft(t, team, hero);
      }));
    }

    // 第 2 回合发放棱彩装备铁砧。AI 自行挑选，玩家获得三选一。
    if (plan.prismatic) {
      t.teams.filter((team) => team.alive).forEach((team) => team.heroes.forEach((slot, index) => {
        ensureHeroProgress(slot);
        if (slot.prismatic) return;
        const offers = drawPrismaticOffers();
        if (team.isPlayer && isHumanSeat(t, team, index)) {
          const offer = { offers, rerolled: [false, false, false], picked: null, done: false };
          if (index === 0) t.prismatic = offer;
          else slot.prismaticState = offer;
          return;
        }
        if (slot.items.length >= heroItemCapacity(slot)) return;
        slot.prismatic = bestPrismaticForHero(slot, offers);
        if (slot.prismatic && !slot.items.includes(slot.prismatic)) slot.items.push(slot.prismatic);
      }));
    }

    // 所有轮次开放个人商店，英雄拥有自己的装备货架和重抽次数。
    // 补给商店现在由界面面板随时打开（不是战备流程步骤），但 t.shop 仍每回合创建。
    if (plan.shop) {
      t.shop = {
        mode: plan.shop, items: [], rerolls: 0, freeUsed: 0, bought: 0, offers: {},
        randomOffers: null,
        forge: { pending: null },
      };
      t.teams.filter((team) => team.alive).forEach((team) => team.heroes.forEach((hero, index) => {
        hero.shopRerolled = false;
        hero.shopExtraRerolls = Math.max(0, Math.floor(teamEconomy(t, team, index).freeRerolls));
        hero.shopBought = 0;
        hero.shopOffers = drawShopItems(t.round === 1 ? 'start' : 'completed', hero);
      }));
      t.shop.items = me.heroes[0].shopOffers.slice();
      // 真人对友同样拥有独立货架与锻体队列（随座位镜像同步回传）。
      humanSeatsOf(t, me).forEach((index) => {
        if (index === 0) return;
        const hero = me.heroes[index];
        if (!hero) return;
        hero.shopState = {
          mode: plan.shop, items: hero.shopOffers.slice(), rerolls: 0, freeUsed: 0, bought: 0, offers: {},
          randomOffers: null, forge: { pending: null },
        };
      });
      if (!plan.vote) aiBuyItems(t);
    }
    // 奥恩 · 炉乡之神：每两回合开放一次棱彩装备商店（首件 2750，之后每件 +500）。
    if (plan.shop && hasGuest(t, 'guest_ornn') && t.round % 2 === 0) {
      if (!t.shop) t.shop = { mode: plan.shop, items: [], rerolls: 0, freeUsed: 0, bought: 0, offers: {}, randomOffers: null, forge: { pending: null } };
      t.shop.ornn = { offers: drawPrismaticOffers(), bought: 0 };
      humanSeatsOf(t, me).forEach((index) => {
        if (index === 0) return;
        const hero = me.heroes[index];
        if (hero && hero.shopState) hero.shopState.ornn = JSON.parse(JSON.stringify(t.shop.ornn));
      });
    }

    // 匹配与擂台
    if (plan.battle) {
      t.matchups = makeMatchups(t);
      const pair = t.matchups.find((entry) => entry.a === me.id || entry.b === me.id) || null;
      t.playerMatch = pair ? { opponentId: pair.a === me.id ? pair.b : pair.a } : null;
      t.arenaMapId = pickArenaMap(t);
    }
    // 任务型海克斯：回合开始时刷新持有装备类任务、清理暂存装备并同步装备栏上限。
    t.teams.filter((team) => team.alive).forEach((team) => team.heroes.forEach((hero) => {
      ensureHeroProgress(hero);
      flushPendingTaskItems(t, team, hero);
      syncHeroTasks(t, team, hero, { source: 'roundStart' });
    }));
    return plan;
  }

  function makeMatchups(t) {
    const teams = U.shuffle(aliveTeams(t));
    let bestPairs = [];
    let bestScore = Infinity;

    function search(remaining, pairs, byeCount, score) {
      if (!remaining.length) {
        if (score < bestScore) { bestScore = score; bestPairs = pairs; }
        return;
      }
      const first = remaining[0];
      if (remaining.length % 2 === 1 && byeCount === 0) {
        search(remaining.slice(1), pairs.concat({ a: first.id, b: null }), byeCount + 1,
          score + (first.byeCount || 0) * 100);
      }
      for (let index = 1; index < remaining.length; index += 1) {
        const other = remaining[index];
        const faced = first.opponentsFaced || [];
        const previous = faced.includes(other.id);
        const repeats = faced.filter((id) => id === other.id).length;
        const next = remaining.filter((team) => team !== first && team !== other);
        search(next, pairs.concat({ a: first.id, b: other.id }), byeCount,
          score + (previous ? 1000 + repeats * 10 : 0));
      }
    }

    search(teams, [], 0, 0);
    return bestPairs;
  }

  function pickArenaMap(t) {
    const maps = A.ARENA_MAPS || [];
    if (!maps.length) return null;
    const pool = maps.filter((map) => map.id !== t.lastArenaMapId);
    const map = U.pick(pool.length ? pool : maps);
    return map ? map.id : null;
  }

  function arenaOf(t, mapId) {
    const id = mapId || t.arenaMapId;
    const map = (A.ARENA_MAPS || []).find((entry) => entry.id === id) || null;
    if (!map) return null;
    return Object.assign({}, map, { city: CITY_BY_ID()[map.cityId] || null });
  }

  /* ======================================================================
     3. 主宾投票
     ====================================================================== */
  function chooseCityForTeam(t, team, choices, hero) {
    void t;
    void team;
    void hero;
    return U.pick(choices) || choices[0];
  }

  function castCityVote(t, cityId, heroIndex = 0) {
    const vote = t.cityVote;
    if (!vote || vote.done) return { ok: false, reason: '本回合没有主宾投票' };
    const team = playerTeam(t);
    const seats = humanSeatsOf(t, team);
    const seat = Number.isInteger(Number(heroIndex)) ? Number(heroIndex) : 0;
    if (!seats.includes(seat)) return { ok: false, reason: '当前席位不能参与主宾投票' };
    if (!vote.mineByHero) vote.mineByHero = {};
    if (!cityId) {
      // 弃权：记录已表决但不计票。
      vote.mineByHero[seat] = '';
      if (seat === 0) vote.mine = '';
      return { ok: true, abstain: true, city: null, guest: null };
    }
    if (!vote.choices.includes(cityId)) return { ok: false, reason: '这位主宾不在投票选项里' };
    vote.mineByHero[seat] = cityId;
    if (seat === 0) vote.mine = cityId;
    return { ok: true, city: arenaDecisionOf(cityId), guest: arenaDecisionOf(cityId) };
  }

  // 真人席位是否都已经投票或弃权（联机时所有真人各自投票后才统一结算）。
  function cityVoteAllVoted(t) {
    const vote = t && t.cityVote;
    if (!vote) return false;
    const seats = Array.isArray(vote.humanSeats) && vote.humanSeats.length
      ? vote.humanSeats
      : humanSeatsOf(t, playerTeam(t));
    return seats.every((index) => {
      const value = vote.mineByHero && Object.prototype.hasOwnProperty.call(vote.mineByHero, index)
        ? vote.mineByHero[index]
        : (index === 0 ? vote.mine : null);
      return value !== null && value !== undefined;
    });
  }

  // 依次公开其他参赛者的投票，界面用它展示全场票数。
  function revealCityVote(t) {
    const vote = t.cityVote;
    if (!vote || vote.done) return null;
    const next = vote.queue[vote.revealed];
    if (!next) return null;
    vote.revealed += 1;
    vote.votes[next.voterId] = next.cityId;
    return next;
  }

  function cityTally(t) {
    const vote = t.cityVote;
    const tally = {};
    if (!vote) return tally;
    vote.choices.forEach((id) => { tally[id] = 0; });
    Object.values(vote.votes).forEach((id) => { tally[id] = (tally[id] || 0) + 1; });
    const team = playerTeam(t);
    const seats = humanSeatsOf(t, team);
    seats.forEach((index) => {
      if (vote.done || !team.alive) return;
      const voterId = `${team.id}:${index}`;
      const choice = vote.mineByHero && Object.prototype.hasOwnProperty.call(vote.mineByHero, index)
        ? vote.mineByHero[index]
        : (index === 0 ? vote.mine : null);
      if (choice && vote.choices.includes(choice) && !vote.votes[voterId]) tally[choice] += 1;
    });
    return tally;
  }

  function confirmCityVote(t) {
    const vote = t.cityVote;
    if (!vote || vote.done) return { ok: false, reason: '本回合没有主宾投票' };
    while (revealCityVote(t)) { /* 公开剩余投票 */ }
    const team = playerTeam(t);
    const votes = Object.assign({}, vote.votes);
    humanSeatsOf(t, team).forEach((index) => {
      const choice = vote.mineByHero && Object.prototype.hasOwnProperty.call(vote.mineByHero, index)
        ? vote.mineByHero[index]
        : (index === 0 ? vote.mine : null);
      if (choice && vote.choices.includes(choice)) votes[`${team.id}:${index}`] = choice;
    });
    vote.votes = votes;
    const tally = cityTally(t);
    const total = Object.values(tally).reduce((sum, n) => sum + n, 0);
    const weighted = {};
    vote.choices.forEach((id) => { weighted[id] = total ? tally[id] / total : 1 / vote.choices.length; });
    // 全场主宾仍按票抽取。永恩生效后，各队单独按多数票决定路线。
    const ballots = Object.values(votes).filter((id) => vote.choices.includes(id));
    const winner = U.pick(ballots) || U.pick(vote.choices) || vote.choices[0];
    vote.done = true;
    vote.winner = winner;
    vote.tally = tally;
    vote.weighted = weighted;
    vote.votes = votes;
    t.cityIds.push(winner);
    t.cityHistory.push({ round: t.round, guestId: winner, cityId: winner, choices: vote.choices.slice(), votes, tally });
    const city = arenaDecisionOf(winner);
    if (t.shop) aiBuyItems(t);
    log(t, `第 ${t.round} 回合主宾投票：【${city ? city.name : winner}】胜出（${tally[winner]} / ${total} 票）`);
    applyGuestVote(t, winner);
    return { ok: true, city, guest: city, winner, tally, weighted, total, votedByMe: vote.mine === winner, votes };
  }

  function votedFor(t, team, cityId) {
    if (!t || !team || !Array.isArray(t.cityHistory)) return false;
    return t.cityHistory.some((entry) => entry.cityId === cityId
      && Object.entries(entry.votes || {}).some(([voterId, guestId]) => voterId.startsWith(`${team.id}:`) && guestId === cityId));
  }

  // 2026-12-20 · 城邦法则：第 N 回合按 12 城邦轮换，对双方所有英雄生效。
  function activeCityState(t) {
    const round = (t && (t.round || 1)) || 1;
    if (typeof A.cityStateForRound === 'function') return A.cityStateForRound(round);
    return CITIES()[(Math.max(1, round) - 1) % Math.max(1, CITIES().length)] || null;
  }

  function cityEffects(city) {
    return (city && city.mods) || {};
  }

  function cityModsFor(t) {
    const city = activeCityState(t);
    return city && city.mods ? { ...city.mods } : {};
  }

  function cityTriggersFor(t) {
    const city = activeCityState(t);
    return (city && Array.isArray(city.triggers)) ? city.triggers.slice() : [];
  }

  /* ======================================================================
     3.5 主宾法则：投票胜出的主宾在牌局里真实生效
     每条效果都与主宾面板的描述一一对应；原本依赖走位 / 地形的竞技场主宾，
     在卡牌牌局里改写成等价的「伤害、护盾、击杀进度、海克斯」规则。
     ====================================================================== */
  function hasGuest(t, guestId) {
    return Boolean(t && Array.isArray(t.cityIds) && t.cityIds.includes(guestId));
  }

  function guestBook(t) {
    if (!t.guestState || typeof t.guestState !== 'object') t.guestState = {};
    return t.guestState;
  }

  function teamBook(team) {
    if (!team.guestState || typeof team.guestState !== 'object') team.guestState = {};
    return team.guestState;
  }

  function guestHeroStat(hero, key, amount) {
    ensureHeroProgress(hero);
    hero.guestMods[key] = (Number(hero.guestMods[key]) || 0) + amount;
  }

  const FIDDLE_BONUSES = [
    { name: '稻草人的馈赠', desc: '获得 200 金币', apply(t, team, hero) { hero.gold += 200; syncTeamGold(team); } },
    { name: '利刃稻草', desc: '攻击力永久 +8', apply(t, team, hero) { guestHeroStat(hero, 'ad', 8); } },
    { name: '妖火余烬', desc: '法术强度永久 +12', apply(t, team, hero) { guestHeroStat(hero, 'ap', 12); } },
    { name: '饱满棉絮', desc: '最大生命永久 +80', apply(t, team, hero) { guestHeroStat(hero, 'hp', 80); } },
    { name: '破旧斗篷', desc: '护甲与魔抗永久 +6', apply(t, team, hero) { guestHeroStat(hero, 'armor', 6); guestHeroStat(hero, 'mr', 6); } },
    { name: '尖锐别针', desc: '暴击率永久 +4%', apply(t, team, hero) { guestHeroStat(hero, 'crit', 4); } },
    { name: '惊悚身法', desc: '闪避率永久 +3%', apply(t, team, hero) { guestHeroStat(hero, 'dodge', 3); } },
    { name: '怨灵凝视', desc: '命中率永久 +4%', apply(t, team, hero) { guestHeroStat(hero, 'hit', 4); } },
  ];

  const HWEI_BONUSES = [
    { name: '炽烈画布', desc: '攻击力永久 +5', apply(t, team, hero) { guestHeroStat(hero, 'ad', 5); } },
    { name: '深蓝画布', desc: '法术强度永久 +8', apply(t, team, hero) { guestHeroStat(hero, 'ap', 8); } },
    { name: '碧绿画布', desc: '最大生命永久 +60', apply(t, team, hero) { guestHeroStat(hero, 'hp', 60); } },
    { name: '赭石画布', desc: '护甲与魔抗永久 +4', apply(t, team, hero) { guestHeroStat(hero, 'armor', 4); guestHeroStat(hero, 'mr', 4); } },
    { name: '锐意画布', desc: '暴击率永久 +3%', apply(t, team, hero) { guestHeroStat(hero, 'crit', 3); } },
    { name: '流风画布', desc: '闪避率永久 +2%', apply(t, team, hero) { guestHeroStat(hero, 'dodge', 2); } },
    { name: '灵犀画布', desc: '命中率永久 +3%', apply(t, team, hero) { guestHeroStat(hero, 'hit', 3); } },
  ];

  // 给本回合的海克斯 offer 挂上主宾附加项（费德提克 / 彗 / 洛克 / 卡特琳娜 / 萨科 / 伊芙琳）。
  function decorateGuestOffer(t, offer, hero) {
    if (!offer || !t) return offer;
    const currentRound = Math.max(1, Number(t.round) || 1);
    if (hasGuest(t, 'guest_fiddlesticks') && !offer.fiddleBonus) offer.fiddleBonus = U.pick(FIDDLE_BONUSES);
    if (hasGuest(t, 'guest_hwei') && !offer.hweiBonus) offer.hweiBonus = U.pick(HWEI_BONUSES);
    if (hasGuest(t, 'guest_shaco')) offer.mixedTiers = true;
    if (hasGuest(t, 'guest_evelynn')) {
      offer.evelynnExtra = true;
      if (!Number.isFinite(offer.evelynnPicks)) offer.evelynnPicks = 0;
    }
    const nextTier = (tier) => AUGMENT_TIERS[Math.min(AUGMENT_TIERS.length - 1, Math.max(0, AUGMENT_TIERS.indexOf(tier)) + 1)];
    if (hasGuest(t, 'guest_locke') && !offer.brokenOffer && offer.mode === 'open' && (offer.offers || []).length) {
      const pool = augmentPool(nextTier(offer.tier), t, hero)
        .filter((aug) => !offer.offers.includes(aug.id) && !(hero && hero.augments.includes(aug.id)));
      const pick = U.pick(pool);
      if (pick) offer.brokenOffer = { id: pick.id, name: pick.name, tier: pick.tier };
    }
    if (hasGuest(t, 'guest_katarina') && currentRound > 4 && !offer.greedOffer
      && offer.mode === 'open' && (offer.offers || []).length) {
      const pool = augmentPool(nextTier(offer.tier), t, hero)
        .filter((aug) => !offer.offers.includes(aug.id) && !(hero && hero.augments.includes(aug.id)));
      const pick = U.pick(pool);
      if (pick) offer.greedOffer = { id: pick.id, name: pick.name, tier: pick.tier };
    }
    return offer;
  }

  // 每次选定海克斯后结算的「附带效果」。
  function applyAugmentExtras(t, team, hero, offer) {
    if (!offer || offer.extrasApplied) return;
    offer.extrasApplied = true;
    ensureHeroProgress(hero);
    if (hasGuest(t, 'guest_fiddlesticks')) {
      // 联机投递后只剩名称和描述，按原选项从本地规则表取回结算函数。
      const bonus = FIDDLE_BONUSES.find(entry => entry.name === offer.fiddleBonus?.name) || U.pick(FIDDLE_BONUSES);
      offer.fiddleBonus = bonus;
      bonus.apply(t, team, hero);
      log(t, `费德提克附带的随机效果【${bonus.name}】：${champNameOf(hero)} ${bonus.desc}`);
    }
    if (hasGuest(t, 'guest_hwei')) {
      const bonus = HWEI_BONUSES.find(entry => entry.name === offer.hweiBonus?.name) || U.pick(HWEI_BONUSES);
      offer.hweiBonus = bonus;
      bonus.apply(t, team, hero);
      log(t, `彗附带的随机属性【${bonus.name}】：${champNameOf(hero)} ${bonus.desc}`);
    }
    // 伊芙琳的两次三选一分别在两次选定后逐个结算，不再一次直接赠送额外海克斯。
  }

  function evelynnSecondPickPending(offer) {
    return Boolean(offer && offer.mode === 'open' && offer.evelynnExtra
      && (offer.evelynnPicks || 0) === 1 && !offer.picked);
  }

  // 伊芙琳：第一次选定后不结束本轮海克斯，重新滚出三枚同阶选项作为第二次选择。
  function queueEvelynnSecondOffer(t, hero, offer, firstPickId) {
    offer.evelynnPicks = 1;
    offer.evelynnFirstPick = firstPickId;
    offer.picked = null;
    offer.offers = rollAugmentOffers(t, hero, offer.tier);
    offer.rerolled = new Array(4).fill(false);
    offer.greedOffer = null;
    offer.brokenOffer = null;
  }

  function crownTeamId(t) {
    const alive = aliveTeams(t);
    if (!alive.length) return null;
    return alive.slice().sort((a, b) => (a.hp - b.hp) || String(a.id).localeCompare(String(b.id)))[0].id;
  }

  // 主宾带来的战斗属性：通过已有的 cityMods 通道注入，所有属性键都是战斗核心支持的。
  function guestCombatMods(t, team) {
    const mods = {};
    if (!t || !team) return mods;
    const add = (key, value) => { if (Number.isFinite(value)) mods[key] = (mods[key] || 0) + value; };
    const tb = teamBook(team);
    const book = guestBook(t);
    if (hasGuest(t, 'guest_jarvaniv') && crownTeamId(t) === team.id) {
      add('dmgAmp', 15);
      add('dmgReducePct', 15);
    }
    if (hasGuest(t, 'guest_yone')) {
      if ((tb.yonePath || 'demon') === 'hunter') add('dmgAmp', Math.min(5, tb.hunterWins || 0) * 4);
      else add('dmgAmp', Math.max(0, Math.min(8, (Number(t.round) || 1) - (Number(tb.yoneRound) || Number(t.round) || 1))) * 2);
    }
    if (hasGuest(t, 'guest_vayne')) {
      const tool = tb.vayneTool || 'bolt';
      if (tool === 'pierce') { add('armorPenPct', 15); add('magicPenPct', 15); }
      else if (tool === 'bounty') add('goldPerKill', 150);
      else add('dmgAmp', 12);
    }
    if (hasGuest(t, 'guest_kindred') && (tb.kindredPath || 'wolf') === 'wolf') {
      add('lowHpAmp', 25);
      add('lowHpBelow', 0.35);
    }
    if (hasGuest(t, 'guest_nocturne')) {
      add('dodge', 12); add('hit', 10); add('armorPenPct', 10); add('magicPenPct', 10);
    }
    if (hasGuest(t, 'guest_atakhan') && book.atakhan && book.atakhan.amp && book.atakhan.amp[team.id]) {
      add('dmgAmp', book.atakhan.amp[team.id]);
    }
    return mods;
  }

  function grantTeamForgeShard(team, tier, heroIndex) {
    const ids = rollForgeShards(1, [], tier);
    const shard = A.FORGE_BY_ID[ids[0]];
    if (!shard) return null;
    const index = heroIndex == null ? U.rand(0, Math.max(0, team.heroes.length - 1)) : heroIndex;
    return applyForgeShard(team, shard, index);
  }

  // 投票结果落地的瞬间触发的主宾效果（伊芙琳、盖伦、波比、凯尔等）。
  function applyGuestVote(t, guestId) {
    if (!t || !String(guestId || '').startsWith('guest_') || !hasGuest(t, guestId)) return;
    const alive = t.teams.filter((team) => team.alive);
    const book = guestBook(t);
    if (guestId === 'guest_evelynn') {
      alive.forEach((team) => { team.hp = Math.min(team.hp, 75); });
      log(t, '伊芙琳的「轻轻一抛」：所有存活队伍的生命值被设为 75。', 'event');
    }
    if (guestId === 'guest_garen') {
      const healed = [];
      alive.forEach((team) => {
        if (team.hp <= 50) {
          team.hp = Math.min(R.HP_START || 100, team.hp + 20);
          healed.push(`${team.name} +20`);
        }
      });
      log(t, `盖伦的「坚忍不拔」：${healed.length ? healed.join('、') : '没有生命不高于 50 的队伍'}`, 'event');
    }
    if (guestId === 'guest_poppy') {
      alive.forEach((team) => {
        team.heroes.forEach((slot) => {
          if (!slot || slot.items.length >= heroItemCapacity(slot)) return;
          const pick = bestPrismaticForHero(slot, drawPrismaticOffers());
          if (pick && !slot.items.includes(pick)) slot.items.push(pick);
        });
      });
      book.poppy = { granted: true };
      log(t, '波比的「正义持有者」：所有存活队伍立刻获得一件棱彩装备；本局不再额外发放棱彩装备铁砧。', 'event');
    }
    if (guestId === 'guest_kayle') {
      alive.forEach((team) => { teamBook(team).kayle = { active: true, sinceRound: t.round }; });
      log(t, '凯尔的「神圣飞升」：所有存活队伍获得一次免于战败扣血的护佑。', 'event');
    }
    if (guestId === 'guest_atakhan') {
      if (!book.atakhan) book.atakhan = { kills: {}, claimed: {}, amp: {} };
      log(t, '阿塔坎的「绝对杀戮」：队伍累计击杀达到 3 / 6 / 9 / 12 / 15 时依次触发奖励。', 'event');
    }
    const assignAiChoice = (key, values) => {
      alive.forEach((team) => {
        const tb = teamBook(team);
        if (!tb[key] && !team.isPlayer) tb[key] = U.pick(values);
      });
    };
    if (guestId === 'guest_yone') {
      assignAiChoice('yonePath', ['demon', 'hunter']);
      alive.forEach((team) => { const tb = teamBook(team); if (tb.yoneRound == null) tb.yoneRound = t.round; });
    }
    if (guestId === 'guest_vayne') assignAiChoice('vayneTool', ['bolt', 'pierce', 'bounty']);
    if (guestId === 'guest_kindred') {
      assignAiChoice('kindredPath', ['wolf', 'lamb']);
      alive.forEach((team) => { const tb = teamBook(team); if (tb.kindredPath === 'lamb') tb.lambUsed = false; });
    }
    if (guestId === 'guest_taric') {
      assignAiChoice('taricMode', ['guard', 'shield']);
      alive.forEach((team) => { const tb = teamBook(team); if (tb.taricRound == null) tb.taricRound = t.round; });
    }
    if (guestId === 'guest_lux') alive.forEach((team) => { if (teamBook(team).luxCharge == null) teamBook(team).luxCharge = 0; });
    if (guestId === 'guest_ivern') alive.forEach((team) => { if (teamBook(team).bushes == null) teamBook(team).bushes = 0; });
    if (guestId === 'guest_tahmkench') alive.forEach((team) => { if (teamBook(team).tahmRound == null) teamBook(team).tahmRound = -99; });
    if (guestId === 'guest_ornn') book.ornn = book.ornn || { bought: {} };
    if (guestId === 'guest_swain') book.swain = book.swain || { done: false };
  }

  function guestChoiceDefs() {
    return [
      { key: 'yonePath', guest: 'guest_yone', title: '永恩 · 内心恶魔', desc: '选择路线', options: [
        { value: 'demon', label: '恶魔路线', detail: '每过 1 回合全队伤害 +2%（最多 +16%）' },
        { value: 'hunter', label: '猎手路线', detail: '每赢下 1 场战斗全队伤害 +4%（最多 +20%）' },
      ] },
      { key: 'vayneTool', guest: 'guest_vayne', title: '薇恩 · 猎手工具', desc: '选择专用工具', options: [
        { value: 'bolt', label: '猎手弩箭', detail: '全队伤害 +12%' },
        { value: 'pierce', label: '穿甲重矢', detail: '全队护甲与法术穿透 +15%' },
        { value: 'bounty', label: '悬赏令', detail: '每次击杀额外获得 150 金币' },
      ] },
      { key: 'kindredPath', guest: 'guest_kindred', title: '千珏 · 死亡与重生', desc: '选择路线', options: [
        { value: 'wolf', label: '狼灵', detail: '对生命低于 35% 的敌人伤害 +25%' },
        { value: 'lamb', label: '羊灵', detail: '首次队伍生命归零时复活并回复至 15 点' },
      ] },
      { key: 'taricMode', guest: 'guest_taric', title: '塔里克 · 无畏先锋', desc: '选择庇护', options: [
        { value: 'guard', label: '无敌壁垒', detail: '每 3 回合获得 1 层（最多 2 层）：抵挡一次致命伤害并回复至 25% 生命' },
        { value: 'shield', label: '守护圣盾', detail: '每场战斗开始时全队获得 12% 最大生命护盾' },
      ] },
    ];
  }

  function pendingGuestChoices(t) {
    const team = playerTeam(t);
    const book = teamBook(team);
    return guestChoiceDefs().filter((def) => hasGuest(t, def.guest) && !book[def.key]);
  }

  function chooseGuestChoice(t, key, value, heroIndex = 0) {
    const def = guestChoiceDefs().find((entry) => entry.key === key);
    if (!def || !hasGuest(t, def.guest)) return { ok: false, reason: '该主宾当前未生效' };
    if (!def.options.some((opt) => opt.value === value)) return { ok: false, reason: '没有这个选项' };
    const team = playerTeam(t);
    const book = teamBook(team);
    if (book[key]) return { ok: false, reason: '你已选择过该主宾路线' };
    if (key === 'yonePath') {
      const seats = humanSeatsOf(t, team);
      const seat = heroIndex;
      if (!seats.includes(seat)) return { ok: false, reason: '当前席位不能参与永恩投票' };
      book.yoneVotes = book.yoneVotes || {};
      if (book.yoneVotes[seat] != null) return { ok: false, reason: '你已经投过永恩路线票' };
      book.yoneVotes[seat] = value;
      const voted = seats.filter((index) => book.yoneVotes[index] != null);
      if (voted.length < seats.length) return { ok: true, pending: true, key, value, votes: { ...book.yoneVotes }, total: seats.length };
      const tally = {};
      def.options.forEach((option) => { tally[option.value] = 0; });
      seats.forEach((index) => { if (tally[book.yoneVotes[index]] != null) tally[book.yoneVotes[index]] += 1; });
      const max = Math.max(...Object.values(tally));
      const leaders = def.options.map((option) => option.value).filter((id) => tally[id] === max);
      book[key] = U.pick(leaders) || def.options[0].value;
      book.yoneVoteTally = tally;
      book.yoneRound ??= t.round;
      const winnerLabel = def.options.find((option) => option.value === book[key])?.label || book[key];
      log(t, '永恩队内投票：' + winnerLabel + '（' + tally[book[key]] + '/' + seats.length + '）');
      return { ok: true, key, value: book[key], winner: book[key], tally, total: seats.length };
    }
    book[key] = value;
    if (key === 'taricMode' && book.taricRound == null) book.taricRound = t.round;
    if (key === 'kindredPath') book.lambUsed = false;
    const label = def.options.find((opt) => opt.value === value).label;
    log(t, `你选择了${def.title}【${label}】`);
    return { ok: true, key, value };
  }

  function guestTahmAvailable(t) {
    if (!hasGuest(t, 'guest_tahmkench') || !t || t.phase !== 'prep') return false;
    const team = playerTeam(t);
    const tb = teamBook(team);
    return team.hp > 8 && (Number(t.round) || 1) - (Number(tb.tahmRound) || -99) >= 3;
  }

  // 塔姆的黑暗交易：支付 8 点队伍生命，换取金币或属性锻造器。
  function tahmDeal(t, choice) {
    if (!guestTahmAvailable(t)) return { ok: false, reason: '每三回合只能接受一次恶魔交易（且队伍生命需高于 8）' };
    if (choice !== 'gold' && choice !== 'power') return { ok: false, reason: '请选择金币或战力' };
    const team = playerTeam(t);
    team.hp = Math.max(1, team.hp - 8);
    teamBook(team).tahmRound = t.round;
    let rewardText = '';
    if (choice === 'gold') {
      team.heroes.forEach((hero) => { ensureHeroProgress(hero); hero.gold += 500; });
      syncTeamGold(team);
      rewardText = '每位英雄获得 500 金币';
    } else {
      const tiers = ['silver', 'gold', 'prismatic'];
      team.heroes.forEach((hero, index) => {
        const shard = grantTeamForgeShard(team, U.pick(tiers), index);
        void shard;
      });
      rewardText = '每位英雄获得一件随机属性锻造器';
    }
    log(t, `塔姆的「黑暗交易」：你支付 8 点队伍生命，${rewardText}。`, 'event');
    return { ok: true, choice, hp: team.hp };
  }

  function ornnShopInfo(t) {
    if (!hasGuest(t, 'guest_ornn') || !t || !t.shop || !t.shop.ornn) return null;
    const team = playerTeam(t);
    const book = guestBook(t);
    const count = (book.ornn && book.ornn.bought && book.ornn.bought[team.id]) || 0;
    return { offers: t.shop.ornn.offers.slice(), price: 2750 + 500 * count, count };
  }

  function buyOrnnPrismatic(t, itemId, heroIndex = 0) {
    const info = ornnShopInfo(t);
    if (!info) return { ok: false, reason: '本回合奥恩的棱彩商店未开放' };
    if (!info.offers.includes(itemId)) return { ok: false, reason: '这件棱彩装备不在奥恩的熔炉里' };
    const team = playerTeam(t);
    const seat = Number.isInteger(Number(heroIndex)) ? Number(heroIndex) : 0;
    const hero = team.heroes[seat] || team.heroes[0];
    ensureHeroProgress(hero);
    if (hero.items.length >= heroItemCapacity(hero)) return { ok: false, reason: '装备栏已满，请先出售一件装备' };
    if (hero.items.includes(itemId)) return { ok: false, reason: '已经拥有这件装备' };
    if (hero.gold < info.price) return { ok: false, reason: `还差 ${info.price - hero.gold} 金币` };
    hero.gold -= info.price;
    hero.items.push(itemId);
    const book = guestBook(t);
    if (!book.ornn) book.ornn = { bought: {} };
    if (!book.ornn.bought) book.ornn.bought = {};
    book.ornn.bought[team.id] = (book.ornn.bought[team.id] || 0) + 1;
    t.shop.ornn.offers = drawPrismaticOffers(t.shop.ornn.offers);
    syncTeamGold(team);
    const item = ITEM_BY_ID()[itemId];
    log(t, `奥恩的熔炉：${champNameOf(hero)} 花费 ${info.price} 金币购买棱彩装备【${item ? item.name : itemId}】`);
    return { ok: true, item, cost: info.price, nextPrice: info.price + 500 };
  }

  // 洛克：破碎强化在战后累计败场 / 胜场。
  function settleBrokenAugments(t, team, won, events) {
    team.heroes.forEach((hero, index) => {
      ensureHeroProgress(hero);
      if (!hero.brokenAugments.length) return;
      hero.brokenAugments.forEach((entry) => {
        if (won) entry.wins = (entry.wins || 0) + 1;
        else entry.losses = (entry.losses || 0) + 1;
      });
      const remaining = [];
      hero.brokenAugments.forEach((entry) => {
        const aug = AUGMENT_BY_ID()[entry.id];
        const name = aug ? aug.name : entry.id;
        if ((entry.losses || 0) >= 2) {
          hero.augments = hero.augments.filter((id) => id !== entry.id);
          delete hero.augmentLevels[entry.id];
          const shard = grantTeamForgeShard(team, 'gold', index);
          events.push({ type: 'guest', teamId: team.id, text: `洛克的破碎强化【${name}】在两次战败后碎裂，化为属性锻造器【${shard && shard.shard ? shard.shard.name : ''}】` });
        } else if ((entry.wins || 0) >= 3) {
          const level = hero.augmentLevels[entry.id] || 1;
          if (level < maxAugmentLevel(entry.id)) setAugmentLevel(hero, entry.id, level + 1);
          events.push({ type: 'guest', teamId: team.id, text: `洛克的破碎强化【${name}】赢下三场后恢复完整${level < maxAugmentLevel(entry.id) ? `并升至 ${level + 1} 级` : ''}` });
        } else {
          remaining.push(entry);
        }
      });
      hero.brokenAugments = remaining;
    });
  }

  // 阿塔坎：累计全队击杀，逐档发放 3 / 6 / 9 / 12 / 15 奖励。
  function atakhanProgress(t, team, amount, events) {
    if (!hasGuest(t, 'guest_atakhan') || amount <= 0) return;
    const book = guestBook(t);
    if (!book.atakhan) book.atakhan = { kills: {}, claimed: {}, amp: {} };
    const at = book.atakhan;
    if (!at.kills) at.kills = {};
    if (!at.claimed) at.claimed = {};
    if (!at.amp) at.amp = {};
    const key = team.id;
    at.kills[key] = (at.kills[key] || 0) + amount;
    if (!Array.isArray(at.claimed[key])) at.claimed[key] = [];
    [3, 6, 9, 12, 15].forEach((threshold, index) => {
      if (at.kills[key] < threshold || at.claimed[key].includes(index)) return;
      at.claimed[key].push(index);
      const label = `累计击杀 ${threshold}`;
      if (index === 0) {
        const shard = grantTeamForgeShard(team, 'silver', 0);
        team.heroes.slice(1).forEach((_, hi) => grantTeamForgeShard(team, 'silver', hi + 1));
        events.push({ type: 'guest', teamId: team.id, text: `${team.name}（阿塔坎 · ${label}）：全队获得白银属性锻造器【${shard && shard.shard ? shard.shard.name : ''}】` });
      } else if (index === 1) {
        const shard = grantTeamForgeShard(team, 'prismatic', 0);
        team.heroes.slice(1).forEach((_, hi) => grantTeamForgeShard(team, 'prismatic', hi + 1));
        events.push({ type: 'guest', teamId: team.id, text: `${team.name}（阿塔坎 · ${label}）：全队获得棱彩属性锻造器【${shard && shard.shard ? shard.shard.name : ''}】` });
      } else if (index === 2) {
        team.heroes.forEach((hero) => {
          ensureHeroProgress(hero);
          const up = hero.augments.find((id) => (hero.augmentLevels[id] || 1) < maxAugmentLevel(id));
          if (up) setAugmentLevel(hero, up, (hero.augmentLevels[up] || 1) + 1);
          else hero.gold += 300;
        });
        syncTeamGold(team);
        events.push({ type: 'guest', teamId: team.id, text: `${team.name}（阿塔坎 · ${label}）：海克斯等级 +1` });
      } else if (index === 3) {
        team.heroes.forEach((hero) => { ensureHeroProgress(hero); hero.gold += 500; });
        syncTeamGold(team);
        events.push({ type: 'guest', teamId: team.id, text: `${team.name}（阿塔坎 · ${label}）：每位英雄获得 500 金币` });
      } else {
        at.amp[key] = 15;
        events.push({ type: 'guest', teamId: team.id, text: `${team.name}（阿塔坎 · ${label}）：全队伤害提高 15%` });
      }
    });
  }

  function settleSwainPostElimination(t, events) {
    if (!hasGuest(t, 'guest_swain')) return;
    const book = guestBook(t);
    if (!book.swain) book.swain = { done: false };
    if (book.swain.done) return;
    const alive = t.teams.filter((team) => team.alive);
    if (alive.length > 3) return;
    book.swain.done = true;
    let shardName = '';
    alive.forEach((team) => {
      team.heroes.forEach((hero, index) => {
        const applied = grantTeamForgeShard(team, 'prismatic', index);
        if (applied && applied.shard) shardName = applied.shard.name;
      });
    });
    events.push({ type: 'guest', text: `斯维因的「恶魔升华」：半数队伍已淘汰，所有存活队伍获得棱彩属性锻造器${shardName ? `【${shardName}】` : ''}` });
  }

  /* ======================================================================
     4. 海克斯
     ====================================================================== */
  /* 海克斯池：只保留斗魂竞技场（modes 含 arena）的白银 / 黄金 / 棱彩强化。
     - ARENA.AUGMENT_EXCLUDE 剔除误标成 arena 的其他模式强化（如「没法力，没问题」）。
     - 尚无通用目标跟踪与奖励结算的任务海克斯由数据层暂时排除。
     - 主宾不提供自创城邦属性或海克斯入池门槛。
     - event 位阶不进入普通池，只在显式请求 event 时返回。 */
  const AUGMENT_TIERS = ['silver', 'gold', 'prismatic'];

  function activeCityIds(t) {
    return new Set((t && t.cityIds) || []);
  }

  function augmentAllowedFor(aug, t) {
    if (!aug || !(aug.modes || []).includes('arena')) return false;
    if (!AUGMENT_TIERS.includes(aug.tier)) return false;
    // 过滤没有正确解析出名称的客户端占位条目（例如「404 强化符文未找到」）。
    if (!aug.name || /^(404|undefined|null)\b|强化符文未找到/.test(String(aug.name))) return false;
    // 官方 Arena 白名单：本地客户端数据把大量海克斯大乱斗强化错标成了 arena，
    // 只允许 CommunityDragon 斗魂竞技场列表中的 ID 进入池子。
    // 官方竞技场白名单用于过滤误标成「斗魂竞技场」的大乱斗强化。
    // 仅限指定英雄的专属强化（例如希瓦娜的「大龙能量」）不受通用白名单影响，
    // 否则它们既不会出现在通用池，也永远无法被对应英雄抽到。
    if (A.ARENA_AUGMENT_IDS && !A.ARENA_AUGMENT_IDS.has(aug.id)
      && !(Array.isArray(aug.championIds) && aug.championIds.length)
      && !aug.requiresItem) return false;
    if ((A.AUGMENT_EXCLUDE || []).includes(aug.id)) return false;
    if (aug.requiresGuest && !activeCityIds(t).has(aug.requiresGuest)) return false;
    return true;
  }

  // tier 传 null / 'any' 时返回全部允许位阶（池子不足时的兜底与满栏升级候选）
  function isSummonerAugment(aug) {
    return Boolean(aug && aug.mods && aug.mods.summonerCard);
  }

  // 召唤师技能类海克斯会替换召唤师技能，一局只能获得一次；
  // 该限制只对已经拿过这类海克斯的英雄生效，其他英雄不受影响。
  function heroSummonerAugmentLocked(hero) {
    if (!hero) return false;
    if (hero.summonerAugmentUsed) return true;
    return (hero.augments || []).some((id) => isSummonerAugment(AUGMENT_BY_ID()[id]));
  }

  function augmentPool(tier, t, hero) {
    let pool = AUGMENTS().filter((aug) => (
      augmentAllowedFor(aug, t)
      && (!aug.championIds || (hero && aug.championIds.includes(hero.champId)))
    ));
    if (heroSummonerAugmentLocked(hero)) pool = pool.filter((aug) => !isSummonerAugment(aug));
    return !tier || tier === 'any' ? pool : pool.filter((aug) => aug.tier === tier);
  }

  // 绝对混乱：每一个位置都独立随机一个位阶（白银/黄金/棱彩等概率），再从该位阶抽一枚海克斯。
  function pickMixedAugment(t, hero, excludeIds, excludeNames) {
    const blockedIds = new Set([...(excludeIds || []), ...((hero && hero.augments) || [])]);
    const blockedNames = new Set([...(excludeNames || []),
      ...((hero && hero.augments) || []).map((id) => (AUGMENT_BY_ID()[id] || {}).name).filter(Boolean)]);
    for (const tier of U.shuffle(AUGMENT_TIERS.slice())) {
      const pool = augmentPool(tier, t, hero)
        .filter((aug) => !blockedIds.has(aug.id) && !blockedNames.has(aug.name));
      if (pool.length) return U.pick(pool);
    }
    const fallback = augmentPool(null, t, hero)
      .filter((aug) => !blockedIds.has(aug.id) && !blockedNames.has(aug.name));
    return fallback.length ? U.pick(fallback) : null;
  }

  function rollAugmentOffers(t, hero, tier) {
    ensureHeroProgress(hero);
    const owned = new Set(hero.augments);
    const ownedNames = new Set(hero.augments.map((id) => (AUGMENT_BY_ID()[id] || {}).name));
    const fresh = (list) => list.filter((aug) => !owned.has(aug.id) && !ownedNames.has(aug.name));
    const count = 3;
    // 萨科「绝对混乱」：三张牌各自独立随机位阶，可以出现不同位阶或相同位阶。
    if (hasGuest(t, 'guest_shaco')) {
      const picked = [];
      const pickedIds = new Set();
      const pickedNames = new Set();
      while (picked.length < count) {
        const aug = pickMixedAugment(t, hero, Array.from(pickedIds), pickedNames);
        if (!aug) break;
        picked.push(aug.id);
        pickedIds.add(aug.id);
        pickedNames.add(aug.name);
      }
      if (picked.length) return picked;
    }
    const picked = U.shuffle(fresh(augmentPool(tier, t, hero))).slice(0, count).map((aug) => aug.id);
    if (tier !== 'prismatic' && picked.length < count) {
      const rest = U.shuffle(fresh(augmentPool(null, t, hero)).filter((aug) => !picked.includes(aug.id)))
        .slice(0, count - picked.length).map((aug) => aug.id);
      picked.push(...rest);
    }
    return picked;
  }

  function augmentTierValue(augmentId) {
    const tier = (AUGMENT_BY_ID()[augmentId] || {}).tier;
    return tier === 'prismatic' ? 2 : tier === 'gold' ? 1 : 0;
  }

  function makeAugmentOffer(t, hero, tier) {
    ensureHeroProgress(hero);
    const slotLimit = Math.min(R.maxAugments, hero.augmentSlots || 4);
    const atCapacity = hero.augments.length >= slotLimit;
    const levelOffers = hero.augments.filter((id) => (hero.augmentLevels[id] || 1) < maxAugmentLevel(id));
    const offer = {
      tier,
      offers: atCapacity ? [] : rollAugmentOffers(t, hero, tier),
      rerolled: new Array(4).fill(false),
      levelOffers,
      mode: atCapacity ? 'full' : 'open',
      picked: null,
      rolled: true,
    };
    decorateGuestOffer(t, offer, hero);
    if (!atCapacity) return offer;

    offer.replaceable = hero.augments.slice();
    if (!offer.replaceable.length && !levelOffers.length) {
      offer.mode = 'anvil';
      offer.anvil = { offers: rollForgeShards(3) };
    }
    return offer;
  }

  // 白银换黄金，黄金换棱彩，棱彩也可重选棱彩。先验证整组候选，再删除已选强化，锁定的三选一不能反复刷新。
  function replaceOwned(t, hero, offer, removeId) {
    if (!offer || offer.mode !== 'full' || offer.picked || offer.replacedId) {
      return { ok: false, reason: '本轮无法再次替换' };
    }
    const idx = hero.augments.indexOf(removeId);
    const old = AUGMENT_BY_ID()[removeId];
    const tierIdx = AUGMENT_TIERS.indexOf(old?.tier);
    const tier = tierIdx >= 0 ? AUGMENT_TIERS[Math.min(AUGMENT_TIERS.length - 1, tierIdx + 1)] : null;
    if (idx < 0 || !old || !tier || !offer.replaceable?.includes(removeId)) {
      return { ok: false, reason: '请选择自己拥有的海克斯进行替换' };
    }
    const names = new Set(hero.augments.map(id => AUGMENT_BY_ID()[id].name));
    const offers = [];
    for (const aug of U.shuffle(augmentPool(tier, t, hero))) {
      if (names.has(aug.name)) continue;
      names.add(aug.name);
      offers.push(aug.id);
      if (offers.length === 3) break;
    }
    if (offers.length !== 3) return { ok: false, reason: '高阶候选不足，原强化已保留' };
    if (isSummonerAugment(old)) hero.summonerAugmentUsed = true;
    hero.augments.splice(idx, 1);
    delete hero.augmentLevels[removeId];
    if (hero.sacrificeQuests) hero.sacrificeQuests = hero.sacrificeQuests.filter(q => q.augmentId !== removeId || q.claimed);
    hero.itemSlots = heroItemCapacity(hero);
    Object.assign(offer, { mode: 'replacement', tier, replacedId: removeId, offers, levelOffers: [], replaceable: [] });
    return { ok: true, replaced: old, offers: offers.slice() };
  }

  function beginAugmentReplacement(t, removeId) {
    const hero = playerTeam(t).heroes[0];
    const result = replaceOwned(t, hero, t.augment, removeId);
    if (result.ok) {
      const targetTier = A.TIERS[t.augment?.tier]?.name || '新';
      log(t, `${champNameOf(hero)} 移除【${result.replaced.name}】，从三枚${targetTier}强化中选择。`);
    }
    return result;
  }

  function pickAugmentLevel(t, augmentId, source) {
    const offer = source === 'bonus' ? t.bonusAugment : t.augment;
    const hero = playerTeam(t).heroes[0];
    ensureHeroProgress(hero);
    if (!offer || offer.picked) return { ok: false, reason: '本回合的强化已经选择完毕' };
    if (source === 'bonus' || offer.mode !== 'full' || !offer.levelOffers.includes(augmentId)) {
      return { ok: false, reason: '这枚强化目前不能升级' };
    }
    const level = (hero.augmentLevels[augmentId] || 1) + 1;
    if (level > maxAugmentLevel(augmentId)) return { ok: false, reason: '这枚强化已经达到等级上限' };
    setAugmentLevel(hero, augmentId, level);
    offer.picked = `level:${augmentId}`;
    applyAugmentExtras(t, playerTeam(t), hero, offer);
    aiPickAugments(t);
    const augment = A.augmentAtLevel(augmentId, level);
    log(t, `${hero.name || champNameOf(hero)} 将【${augment.name}】升级至 Lv.${level}`);
    return { ok: true, augment, level };
  }

  function pickAugmentAnvil(t, shardId, heroIndex) {
    const offer = t && t.augment;
    if (!offer || offer.mode !== 'anvil' || offer.picked) return { ok: false, reason: '本回合没有空余强化栏位' };
    const shard = A.FORGE_BY_ID[shardId];
    if (!shard || !(offer.anvil && offer.anvil.offers.includes(shardId))) {
      return { ok: false, reason: '这块锻体碎片不在铁砧选项里' };
    }
    if (Number(heroIndex) !== 0) return { ok: false, reason: '锻体只可以由你选择自己的英雄' };
    const applied = applyForgeShard(playerTeam(t), shard, 0);
    offer.picked = `anvil:${shardId}`;
    aiPickAugments(t);
    log(t, `${playerTeam(t).name} 领取免费的属性锻造器【${shard.name}】`);
    logForgeAmp(t, playerTeam(t), applied);
    return { ok: true, ...applied };
  }

  function drawPrismaticOffers(exclude) {
    const blocked = new Set(exclude || []);
    return U.shuffle(PRISMATICS().filter((item) => !blocked.has(item.id))).slice(0, 3).map((item) => item.id);
  }

  function bestPrismaticForHero(hero, offers) {
    const scorer = AI();
    return offers.map((id) => ({
      id,
      score: scorer && scorer.scoreItemForHero
        ? scorer.scoreItemForHero(hero, ITEM_BY_ID()[id])
        : 0,
    })).sort((a, b) => b.score - a.score)[0]?.id || offers[0] || null;
  }

  function choosePrismaticItem(t, itemId) {
    const offer = t && t.prismatic;
    const team = t && playerTeam(t);
    const hero = team && team.heroes[0];
    if (!offer || offer.done) return { ok: false, reason: '本回合没有待选的棱彩装备' };
    if (!A.PRISMATIC_BY_ID[itemId] || !offer.offers.includes(itemId)) return { ok: false, reason: '这件装备不在棱彩铁砧选项里' };
    if (hero.items.length >= heroItemCapacity(hero)) return { ok: false, reason: '装备栏已满，请先在商店出售一件装备' };
    if (hero.items.includes(itemId)) return { ok: false, reason: '已经拥有这件装备' };
    hero.prismatic = itemId;
    hero.items.push(itemId);
    offer.picked = itemId;
    offer.done = true;
    log(t, `${champNameOf(hero)} 从棱彩装备铁砧选出【${ITEM_BY_ID()[itemId].name}】`);
    syncHeroTasks(t, team, hero, { source: 'prismatic' });
    return { ok: true, item: ITEM_BY_ID()[itemId] };
  }

  function rerollPrismaticOption(t, index) {
    const offer = t && t.prismatic;
    if (!offer || offer.done) return { ok: false, reason: '本回合没有待选的棱彩装备' };
    const i = Math.round(Number(index));
    if (i < 0 || i >= offer.offers.length) return { ok: false, reason: '没有这个棱彩选项' };
    if (!Array.isArray(offer.rerolled)) offer.rerolled = [false, false, false];
    if (offer.rerolled[i]) return { ok: false, reason: '这件装备选项已经重抽过' };
    const next = drawPrismaticOffers(offer.offers);
    if (!next.length) return { ok: false, reason: '没有可供重抽的棱彩装备' };
    offer.offers[i] = next[0];
    offer.rerolled[i] = true;
    return { ok: true, offers: offer.offers.slice() };
  }

  // 位阶由系统在回合开始时随机决定（六队同一位阶），这里只保留旧入口做兼容
  function chooseAugmentTier(t, tier) {
    const aug = t.augment;
    if (!aug) return { ok: false, reason: '本回合没有海克斯' };
    if (!A.TIERS[tier]) return { ok: false, reason: '没有这个位阶' };
    return { ok: aug.tier === tier, tier: aug.tier, offers: aug.offers.slice(), rolled: true };
  }

  function rerollAugment(t, index, source) {
    const aug = source === 'bonus' ? t.bonusAugment : t.augment;
    if (!aug || !aug.tier) return { ok: false, reason: '先选择位阶' };
    if (aug.picked) return { ok: false, reason: '已经选好了海克斯' };
    if (aug.mode && aug.mode !== 'open') return { ok: false, reason: '本次选项不能重抽' };
    const i = Number(index);
    if (!(i >= 0 && i < 3)) return { ok: false, reason: '没有这个海克斯' };
    if (aug.rerolled[i]) return { ok: false, reason: '这张海克斯已经替换过了' };
    const team = playerTeam(t);
    const current = aug.offers[i];
    const others = new Set(aug.offers.filter((id) => id !== current));
    const hero = team.heroes[0];
    const owned = new Set(hero.augments.concat(Array.from(others)));
    const ownedNames = new Set(hero.augments.concat(aug.offers).map((id) => (AUGMENT_BY_ID()[id] || {}).name));
    let next;
    if (aug.mixedTiers || hasGuest(t, 'guest_shaco')) {
      const offerNames = new Set(aug.offers.map((id) => (AUGMENT_BY_ID()[id] || {}).name).filter(Boolean));
      next = pickMixedAugment(t, hero, aug.offers, offerNames);
      if (!next) return { ok: false, reason: '没有可替换的海克斯了' };
    } else {
      const pool = augmentPool(aug.tier, t, hero).filter((entry) => !owned.has(entry.id) && !ownedNames.has(entry.name));
      if (!pool.length) return { ok: false, reason: '这个位阶已经没有可替换的海克斯' };
      next = U.pick(pool);
    }
    aug.offers[i] = next.id;
    aug.rerolled[i] = true;
    return { ok: true, augment: next, index: i };
  }

  // 本地牌局将每次海克斯选择应用到整队的卡牌战斗规则。
  // options.ignoreCapacity：额外奖励（献祭 / 第五格海克斯）允许突破普通强化栏上限，
  // 否则强化栏已满时玩家无法领取延迟奖励，会卡死战备流程。
  function grantAugment(t, team, augId, depth, heroIndex = 0, options = {}) {
    const hero = typeof heroIndex === 'object' ? heroIndex : team.heroes[Number(heroIndex)];
    if (!hero) return false;
    ensureHeroProgress(hero);
    if (!options.ignoreCapacity
      && hero.augments.length >= Math.min(R.maxAugments, hero.augmentSlots || 4)) return false;
    const aug = AUGMENT_BY_ID()[augId];
    if (!aug) return false;
    if (!augmentAllowedFor(aug, t)
      || (aug.championIds && !aug.championIds.includes(hero.champId))) return false;
    if (hero.augments.includes(augId)) return false;
    // 召唤师技能类海克斯一局只能获得一次：已拿过就拒绝再次授予（AI / 直接授予同样适用）。
    if (isSummonerAugment(aug) && heroSummonerAugmentLocked(hero)) return false;
    hero.augments.push(augId);
    if (isSummonerAugment(aug)) hero.summonerAugmentUsed = true;
    const mods = aug.mods || {};
    hero.augmentLevels[augId] = 1;
    if (mods.startGold) hero.gold += mods.startGold;
    if (aug.liquidateEquipment && hero.items.length) {
      hero.gold += hero.items.reduce((sum, itemId) => (
        sum + itemSalePrice(ITEM_BY_ID()[itemId])
      ), 0);
      hero.items = [];
      hero.prismatic = null;
    }
    if (t.shop && Number(mods.freeRerolls) > 0) {
      hero.shopExtraRerolls = (Number(hero.shopExtraRerolls) || 0) + Math.floor(mods.freeRerolls);
    }
    // 献祭系列：登记延迟奖励任务，之后的回合开始按队列发放额外海克斯三选一。
    if (aug.sacrifice) registerSacrificeQuest(t, hero, aug);
    const taskDef = (D.TASK_AUGMENTS || {})[augId];
    if (taskDef && Array.isArray(taskDef.grantItems)) {
      taskDef.grantItems.forEach((itemId) => deliverTaskItem(t, team, hero, itemId, { source: 'augment' }));
    }
    if (mods.extraItemSlot) hero.itemSlots = heroItemCapacity(hero);
    if ((mods.extraAugment || aug.fillsAugmentSlots) && (depth || 0) < 2) {
      const rewardTier = aug.rewardTier || aug.tier;
      const emptySlots = Math.max(0, Math.min(R.maxAugments, hero.augmentSlots || 4) - hero.augments.length);
      const count = aug.fillsAugmentSlots ? emptySlots : Math.floor(mods.extraAugment || 0);
      hero.augmentSlots = Math.min(R.maxAugments, (hero.augmentSlots || 4) + count);
      for (let n = 0; n < count; n += 1) {
        const ownedNames = new Set(hero.augments.map((id) => (AUGMENT_BY_ID()[id] || {}).name));
        const pool = augmentPool(rewardTier, t, hero)
          .filter((entry) => !hero.augments.includes(entry.id) && !ownedNames.has(entry.name));
        const extra = U.pick(pool);
        if (extra) grantAugment(t, team, extra.id, (depth || 0) + 1, hero, { ignoreCapacity: true });
      }
    }
    syncHeroTasks(t, team, hero, { source: 'augment', augId });
    return true;
  }

  /* ------------------------------------------------------------------------
     献祭任务：选中献祭海克斯时登记「N 个战斗回合后领取额外强化」。
     hero.sacrificeQuests = [{ augmentId, name, tier, rounds, startRound, dueRound, claimed, claimedRound }]
     每名英雄每回合最多领取一个额外 offer，多个任务按到期顺序排队。
     ---------------------------------------------------------------------- */
  function registerSacrificeQuest(t, hero, aug) {
    const sacrifice = aug.sacrifice;
    if (!sacrifice || !sacrifice.tier) return;
    ensureHeroProgress(hero);
    if (hero.sacrificeQuests.some((quest) => quest.augmentId === aug.id)) return;
    const rounds = Math.max(1, Math.round(Number(sacrifice.rounds) || 1));
    const startRound = Math.max(1, Math.round(Number(t && t.round) || 1));
    hero.sacrificeQuests.push({
      augmentId: aug.id,
      name: aug.name,
      tier: A.TIERS[sacrifice.tier] ? sacrifice.tier : 'silver',
      rounds,
      startRound,
      dueRound: startRound + rounds,
      claimed: false,
      claimedRound: null,
    });
  }

  function nextDueSacrificeQuest(t, hero) {
    const quests = Array.isArray(hero.sacrificeQuests) ? hero.sacrificeQuests : [];
    return quests
      .filter((quest) => !quest.claimed && Number(quest.dueRound) <= Math.max(1, Number(t && t.round) || 1))
      .sort((first, second) => first.dueRound - second.dueRound)[0] || null;
  }

  // 回合开始时生成本回合的额外海克斯 offer（制作方案的白银 / 献祭任务的对应位阶）。
  function makePendingBonusOffer(t, hero) {
    ensureHeroProgress(hero);
    // 1) 第 8 回合制作方案：五回合后开启第五格海克斯，固定发放一个白银强化。
    if (hero.bonusAugmentRound === t.round) {
      const offer = makeBonusAugmentOffer(t, hero, 'silver');
      offer.bonusSource = 'craft';
      offer.sourceLabel = '制作奖励：第五格海克斯';
      hero.bonusAugmentRound = null;
      return offer;
    }
    // 2) 献祭任务：到期后按任务位阶发放额外强化三选一。
    const quest = nextDueSacrificeQuest(t, hero);
    if (!quest) return null;
    quest.claimed = true;
    quest.claimedRound = t.round;
    const offer = makeBonusAugmentOffer(t, hero, quest.tier);
    offer.bonusSource = 'sacrifice';
    offer.sacrifice = {
      augmentId: quest.augmentId, name: quest.name, tier: quest.tier,
      rounds: quest.rounds, startRound: quest.startRound, dueRound: quest.dueRound,
    };
    const tierName = (A.TIERS[quest.tier] || {}).name || '';
    offer.sourceLabel = `献祭${tierName}：${quest.rounds} 回合奖励`;
    return offer;
  }

  // 额外强化 offer：固定为「开放三选一」，不受强化栏上限限制（真正的额外奖励）。
  // 这样强化栏已满时玩家仍然可以领取延迟奖励，不会卡在战备阶段。
  function makeBonusAugmentOffer(t, hero, tier) {
    ensureHeroProgress(hero);
    const offer = {
      tier,
      offers: rollAugmentOffers(t, hero, tier),
      rerolled: new Array(4).fill(false),
      levelOffers: [],
      mode: 'open',
      picked: null,
      rolled: true,
      ignoresCapacity: true,
    };
    return decorateGuestOffer(t, offer, hero);
  }

  function pickTeamAugment(t, team, hero, offer, shouldLog = true) {
    ensureHeroProgress(hero);
    const scorer = AI();
    if (offer.mode === 'anvil') {
      const offers = rollForgeShards(3);
      let selected = { score: -Infinity, shardId: offers[0] };
      offers.forEach((shardId) => {
        const shard = A.FORGE_BY_ID[shardId];
        const score = scorer && scorer.scoreItemForHero
          ? scorer.scoreItemForHero(hero, { tier: 'legendary', mods: shard.mods, tags: [] }) : 0;
        if (score > selected.score) selected = { score, shardId };
      });
      const applied = applyForgeShard(team, A.FORGE_BY_ID[selected.shardId], hero.slot);
      offer.picked = `anvil:${selected.shardId}`;
      if (shouldLog) log(t, `${champNameOf(hero)} 获得免费的属性锻造器【${A.FORGE_BY_ID[selected.shardId].name}】`);
      if (shouldLog) logForgeAmp(t, team, applied);
      return applied ? offer.picked : null;
    }

    if (offer.mode === 'full') {
      const score = (id) => scorer?.scoreAugmentForTeam({ heroes: [hero] }, AUGMENT_BY_ID()[id]) || 0;
      const upgradable = offer.replaceable.filter((id) => augmentTierValue(id) < AUGMENT_TIERS.length - 1);
      const removeId = upgradable.sort((a, b) => augmentTierValue(a) - augmentTierValue(b) || score(a) - score(b))[0];
      if (!removeId || !replaceOwned(t, hero, offer, removeId).ok) {
        const id = offer.levelOffers.slice().sort((a, b) => score(b) - score(a))[0];
        if (id) {
          setAugmentLevel(hero, id, (hero.augmentLevels[id] || 1) + 1);
          offer.picked = `level:${id}`;
          return offer.picked;
        }
        const prismRemove = offer.replaceable.slice().sort((a, b) => score(a) - score(b))[0];
        if (!prismRemove || !replaceOwned(t, hero, offer, prismRemove).ok) {
          offer.mode = 'anvil';
          return pickTeamAugment(t, team, hero, offer, shouldLog);
        }
      }
    }

    let lastPick = null;
    let picksDone = 0;
    while (picksDone < 2) {
      const selectable = offer.offers.filter((id) => !(heroSummonerAugmentLocked(hero) && isSummonerAugment(AUGMENT_BY_ID()[id])));
      let best = selectable[0];
      let bestScore = -Infinity;
      selectable.forEach((id) => {
        const aug = AUGMENT_BY_ID()[id];
        if (!aug) return;
        const score = scorer && scorer.scoreAugmentForTeam ? scorer.scoreAugmentForTeam({ heroes: [hero] }, aug) : Math.random();
        if (score > bestScore) { best = id; bestScore = score; }
      });
      if (!best) { offer.picked = 'skip'; return lastPick; }
      if (!grantAugment(t, team, best, picksDone, hero, { ignoreCapacity: !!(offer.ignoresCapacity || offer.replacedId || picksDone > 0) })) {
        offer.picked = 'skip';
        return lastPick;
      }
      lastPick = best;
      picksDone += 1;
      if (shouldLog) log(t, `${champNameOf(hero)} 获得海克斯【${(AUGMENT_BY_ID()[best] || {}).name || best}】`);
      if (offer.mode === 'open' && offer.evelynnExtra && picksDone < 2) {
        offer.offers = rollAugmentOffers(t, hero, offer.tier);
        offer.rerolled = new Array(4).fill(false);
        applyAugmentExtras(t, team, hero, offer);
        continue;
      }
      break;
    }
    offer.picked = lastPick;
    applyAugmentExtras(t, team, hero, offer);
    return lastPick;
  }

  function pickAugment(t, augId, replaceId, heroIndex = 0) {
    if (Number(heroIndex) !== 0) return { ok: false, reason: '海克斯只可以由你自己选择' };
    const aug = t.augment;
    if (!aug || !aug.tier) return { ok: false, reason: '先选择位阶' };
    if (aug.picked) return { ok: false, reason: '已经选好了海克斯' };
    if (!aug.offers.includes(augId)) return { ok: false, reason: '这个海克斯不在选项里' };
    const team = playerTeam(t);
    const hero = team.heroes[0];
    ensureHeroProgress(hero);
    if (isSummonerAugment(AUGMENT_BY_ID()[augId]) && heroSummonerAugmentLocked(hero)) {
      return { ok: false, reason: '召唤师技能类海克斯每名英雄每局只能获得一次' };
    }
    if (aug.mode === 'anvil') return { ok: false, reason: '请先选择免费的属性锻造器' };
    if (aug.mode === 'full') return { ok: false, reason: '请先选择要移除的海克斯' };
    const replaced = aug.mode === 'replacement' && AUGMENT_BY_ID()[aug.replacedId];
    const expectedTierValue = replaced ? Math.min(AUGMENT_TIERS.length - 1, augmentTierValue(aug.replacedId) + 1) : -1;
    if (aug.mode === 'replacement' && (!replaced || augmentTierValue(augId) !== expectedTierValue)) {
      return { ok: false, reason: '请选择本次提供的替换强化' };
    }
    const evelynnFirst = aug.mode === 'open' && aug.evelynnExtra && (aug.evelynnPicks || 0) === 0;
    const evelynnAgain = aug.mode === 'open' && aug.evelynnExtra && (aug.evelynnPicks || 0) === 1;
    if (!grantAugment(t, team, augId, 0, hero, { ignoreCapacity: !!replaced || evelynnAgain })) {
      return { ok: false, reason: '海克斯栏已满或这个强化已经拥有' };
    }
    const forgeQueued = queueAugmentForgeChoice(t, hero, augId);
    applyAugmentExtras(t, team, hero, aug);
    const data = AUGMENT_BY_ID()[augId];
    if (evelynnFirst) {
      queueEvelynnSecondOffer(t, hero, aug, augId);
      aiPickAugments(t);
      log(t, `伊芙琳的赠礼：${champNameOf(hero)} 第 1/2 次选择获得海克斯【${data ? data.name : augId}】`);
      return { ok: true, augment: data, replaced, evelynnSecond: true, forgeChoice: forgeQueued };
    }
    aug.picked = augId;
    if (aug.evelynnExtra && aug.mode === 'open') aug.evelynnPicks = 2;
    aiPickAugments(t);
    log(t, `${champNameOf(hero)} 获得海克斯【${data ? data.name : augId}】`);
    return { ok: true, augment: data, replaced, forgeChoice: forgeQueued };
  }

  function pickBonusAugment(t, augId) {
    const offer = t && t.bonusAugment;
    const team = t && playerTeam(t);
    const hero = team && team.heroes[0];
    if (!offer) return { ok: false, reason: '本回合没有额外海克斯' };
    if (t.augment && !t.augment.picked && ['full', 'replacement'].includes(t.augment.mode)) {
      return { ok: false, reason: '请先完成满栏强化选择' };
    }
    if (offer.picked) return { ok: false, reason: '额外海克斯已经选好了' };
    if (!offer.offers.includes(augId)) return { ok: false, reason: '这个海克斯不在额外选项里' };
    if (isSummonerAugment(AUGMENT_BY_ID()[augId]) && heroSummonerAugmentLocked(hero)) {
      return { ok: false, reason: '召唤师技能类海克斯每名英雄每局只能获得一次' };
    }
    if (!grantAugment(t, team, augId, 0, hero, { ignoreCapacity: true })) return { ok: false, reason: '这个强化无法领取' };
    const forgeQueued = queueAugmentForgeChoice(t, hero, augId);
    const evelynnFirst = offer.mode === 'open' && offer.evelynnExtra && (offer.evelynnPicks || 0) === 0;
    if (evelynnFirst) {
      applyAugmentExtras(t, team, hero, offer);
      queueEvelynnSecondOffer(t, hero, offer, augId);
      const tierMeta = A.TIERS[offer.tier] || {};
      log(t, `伊芙琳的赠礼：${champNameOf(hero)} 第 1/2 次选择解锁额外${tierMeta.name || ''}海克斯【${(AUGMENT_BY_ID()[augId] || {}).name || augId}】`);
      return { ok: true, augment: AUGMENT_BY_ID()[augId], tier: offer.tier, evelynnSecond: true, forgeChoice: forgeQueued };
    }
    offer.picked = augId;
    if (offer.evelynnExtra && offer.mode === 'open') offer.evelynnPicks = 2;
    applyAugmentExtras(t, team, hero, offer);
    hero.bonusAugment = null;
    hero.bonusAugmentRound = null;
    const tierMeta = A.TIERS[offer.tier] || {};
    log(t, `${champNameOf(hero)} 解锁额外${tierMeta.name || ''}海克斯【${(AUGMENT_BY_ID()[augId] || {}).name || augId}】`);
    return { ok: true, augment: AUGMENT_BY_ID()[augId], tier: offer.tier, forgeChoice: forgeQueued };
  }

  // 卡特琳娜 · 贪欲之舞：选择高一阶强化，自动牺牲当前最低位阶的一枚已有强化。
  function pickGreedAugment(t) {
    const offer = t && t.augment;
    const team = playerTeam(t);
    const hero = team && team.heroes[0];
    if (!offer || offer.picked) return { ok: false, reason: '本回合的强化已经选择完毕' };
    if (!offer.greedOffer) return { ok: false, reason: '本回合没有贪欲之舞强化' };
    if (!hero) return { ok: false, reason: '没有可用的英雄' };
    ensureHeroProgress(hero);
    const greed = offer.greedOffer;
    const aug = AUGMENT_BY_ID()[greed.id];
    if (!aug) return { ok: false, reason: '强化不存在' };
    const owned = hero.augments.slice().sort((a, b) => augmentTierValue(a) - augmentTierValue(b));
    if (!owned.length) return { ok: false, reason: '需要至少一枚已有强化作为祭品' };
    const sacrificeId = owned[0];
    const sacrifice = AUGMENT_BY_ID()[sacrificeId] || {};
    hero.augments.splice(hero.augments.indexOf(sacrificeId), 1);
    delete hero.augmentLevels[sacrificeId];
    if (Array.isArray(hero.brokenAugments)) hero.brokenAugments = hero.brokenAugments.filter((entry) => entry.id !== sacrificeId);
    if (!grantAugment(t, team, greed.id, 0, hero, { ignoreCapacity: true })) {
      hero.augments.push(sacrificeId);
      return { ok: false, reason: '这个强化无法领取' };
    }
    offer.picked = `greed:${greed.id}`;
    const forgeQueued = queueAugmentForgeChoice(t, hero, greed.id);
    applyAugmentExtras(t, team, hero, offer);
    aiPickAugments(t);
    log(t, `贪欲之舞：${champNameOf(hero)} 牺牲【${sacrifice.name || sacrificeId}】，换得高一阶强化【${aug.name}】`);
    return { ok: true, augment: aug, sacrificed: sacrifice, forgeChoice: forgeQueued };
  }

  // 洛克 · 灵魂解放：接受一枚高一阶的破碎强化，两次战败后会碎裂成属性锻造器。
  function pickBrokenAugment(t) {
    const offer = t && t.augment;
    const team = playerTeam(t);
    const hero = team && team.heroes[0];
    if (!offer || offer.picked) return { ok: false, reason: '本回合的强化已经选择完毕' };
    if (!offer.brokenOffer) return { ok: false, reason: '本回合没有破碎强化' };
    if (!hero) return { ok: false, reason: '没有可用的英雄' };
    ensureHeroProgress(hero);
    const broken = offer.brokenOffer;
    const aug = AUGMENT_BY_ID()[broken.id];
    if (!aug) return { ok: false, reason: '强化不存在' };
    if (!grantAugment(t, team, broken.id, 0, hero, { ignoreCapacity: true })) {
      return { ok: false, reason: '这个强化无法领取' };
    }
    hero.brokenAugments.push({ id: broken.id, tier: broken.tier, losses: 0, wins: 0 });
    offer.picked = `broken:${broken.id}`;
    applyAugmentExtras(t, team, hero, offer);
    aiPickAugments(t);
    log(t, `灵魂解放：${champNameOf(hero)} 获得破碎的${(A.TIERS[broken.tier] || {}).name || ''}强化【${aug.name}】——两败碎裂为锻造器，三胜恢复完整`);
    return { ok: true, augment: aug, broken: true };
  }

  function weightedTier(weights) {
    const keys = Object.keys(weights);
    const total = keys.reduce((sum, key) => sum + Math.max(0, weights[key]), 0);
    let roll = Math.random() * total;
    for (let i = 0; i < keys.length; i += 1) {
      roll -= Math.max(0, weights[keys[i]]);
      if (roll < 0) return keys[i];
    }
    return keys[keys.length - 1];
  }

  function aiPickAugments(t) {
    t.teams.filter((team) => team.alive).forEach((team) => team.heroes.forEach((hero, index) => {
      if (team.isPlayer && isHumanSeat(t, team, index)) return;
      const key = `${team.id}:${index}`;
      let offer = t.augmentOffers && t.augmentOffers[key];
      if (!offer && t.plan && t.plan.augment) {
        offer = makeAugmentOffer(t, hero, weightedTier(A.tierWeights(t.round)));
        t.augmentOffers[key] = offer;
      }
      if (offer && !offer.picked && (offer.offers.length || offer.mode === 'anvil' || offer.mode === 'full')) pickTeamAugment(t, team, hero, offer, false);
      const bonus = hero.bonusAugment;
      if (bonus && !bonus.picked) pickTeamAugment(t, team, hero, bonus, false);
    }));
    t.teams.forEach(syncTeamGold);
  }

  /* ======================================================================
     5. 棱彩装备由系统自动发放，玩家可在装备栏出售。
     ====================================================================== */

  /* ======================================================================
     6. 商店与经济
     ====================================================================== */
  function teamEconomy(t, team, heroIndex = 0) {
    const hero = team && team.heroes[Number(heroIndex)];
    const eco = {
      goldPerRound: 0, goldOnLoss: 0, shopDiscount: 0, anvilDiscount: 0,
      juiceDiscount: 0, freeRerolls: 0, goldPerKill: 0, legendaryDiscount: 0,
    };
    if (!hero) return eco;
    const add = (mods) => {
      if (!mods) return;
      Object.keys(eco).forEach((key) => { if (typeof mods[key] === 'number') eco[key] += mods[key]; });
    };
    hero.augments.forEach(id => add(A.augmentAtLevel(id, hero.augmentLevels?.[id])?.mods));
    if (hero.forgeMods) add(hero.forgeMods);
    (t && t.cityIds || []).forEach((cityId) => {
      add(cityEffects(arenaDecisionOf(cityId), votedFor(t, team, cityId)));
    });
    add(cityEffects(activeCityState(t)));
    // 尼菈 · 欢欣愉悦：传奇装备降价 500，连胜时多一次商店刷新。
    if (hasGuest(t, 'guest_nilah')) {
      eco.legendaryDiscount += 500;
      if ((team.winStreak || 0) >= 1) eco.freeRerolls += 1;
    }
    eco.shopDiscount = clamp(eco.shopDiscount, 0, 60);
    return eco;
  }

  function shopPool(mode) {
    if (!['items', 'completed', 'start'].includes(mode)) return [];
    const items = D.ARENA_ITEMS || ITEMS();
    return items.filter((item) => (
      item.tier === 'legendary'
      && !isShopExcluded(item.id)
    ));
  }

  function drawShopItems(mode, hero) {
    let pool = shopPool(mode);
    if (hero) {
      const roles = new Set((CHAMPIONS()[hero.champId] || {}).roles || []);
      const itemRoles = ['fighter', 'assassin', 'marksman', 'mage', 'tank', 'support'];
      const compatible = pool.filter((item) => {
        const tags = (item.tags || []).concat(item.storeCategories || []).map((tag) => String(tag).toLowerCase());
        const required = itemRoles.filter((role) => tags.some((tag) => tag.includes(role)));
        return !required.length || required.some((role) => roles.has(role));
      });
      if (compatible.length >= R.shopSlots) pool = compatible;
    }
    return U.shuffle(pool).slice(0, R.shopSlots).map((item) => item.id);
  }

  function basePrice(item) {
    if (!item) return 0;
    if (item.tier === 'starter' || item.tier === 'boots') return item.cost || A.STARTER_PRICE;
    // 直接购买按竞技场地图逐件标价。随机传奇铁砧
    // 单独收费 2250，由 openRandomShopOffers 处理，不能覆盖单件售价。
    return Number.isFinite(Number(item.cost)) ? Number(item.cost) : 0;
  }

  function itemSalePrice(item) {
    return item && item.tier === 'prismatic' ? A.PRISMATIC_SELL_PRICE : basePrice(item);
  }

  function shopPrice(team, price, t, heroIndex = 0) {
    const eco = teamEconomy(t || state().tournament, team, heroIndex);
    return Math.max(100, rint(Number(price) * (1 - eco.shopDiscount / 100)));
  }

  function anvilPrice(team, price, t, heroIndex = 0) {
    const eco = teamEconomy(t || state().tournament, team, heroIndex);
    const discount = clamp(eco.shopDiscount + eco.anvilDiscount, 0, 80);
    return Math.max(100, rint(Number(price) * (1 - discount / 100)));
  }

  function juicePrice(team, price, t, heroIndex = 0) {
    const eco = teamEconomy(t || state().tournament, team, heroIndex);
    const discount = clamp(eco.shopDiscount + eco.juiceDiscount, 0, 80);
    return Math.max(100, rint(Number(price) * (1 - discount / 100)));
  }

  function potionPrice(team, potion, t, heroIndex = 0) {
    const eco = teamEconomy(t || state().tournament, team, heroIndex);
    return Math.max(1, rint(Number(potion.cost) * (1 - clamp(eco.shopDiscount, 0, 80) / 100)));
  }

  function itemCostFor(team, item, t, heroIndex = 0) {
    const current = t || state().tournament;
    const price = shopPrice(team, basePrice(item), current, heroIndex);
    const eco = teamEconomy(current, team, heroIndex);
    const discount = item && item.tier === 'legendary' ? Math.max(0, Number(eco.legendaryDiscount) || 0) : 0;
    return Math.max(100, price - discount);
  }

  function purchaseLimit(t) {
    void t;
    return Infinity;
  }

  function rerollCost(t) {
    void t;
    return 0;
  }

  function rerollShop(t) {
    const shop = t.shop;
    const team = playerTeam(t);
    if (!shop) return { ok: false, reason: '本回合商店未开放' };
    const hero = team.heroes[0];
    if (!hero || hero.items.length >= heroItemCapacity(hero)) return { ok: false, reason: '自己的装备栏已满' };
    const extraRerolls = Math.max(0, Number(hero.shopExtraRerolls) || 0);
    if (hero.shopRerolled && !extraRerolls) return { ok: false, reason: '这座装备铁砧已经重抽过' };
    hero.shopOffers = drawShopItems(t.round === 1 ? 'start' : 'completed', hero);
    if (hero.shopRerolled) hero.shopExtraRerolls = extraRerolls - 1;
    else hero.shopRerolled = true;
    shop.rerolls += 1;
    shop.items = hero.shopOffers.slice();
    return { ok: true, cost: 0, free: true, items: shop.items.slice() };
  }

  const bladeLock = { ok: false, reason: '已获得碎片之刃，无法购买装备' };

  function buyItem(t, itemId, heroIndex) {
    const shop = t.shop;
    const team = playerTeam(t);
    if (!shop) return { ok: false, reason: '本回合商店未开放' };
    if (Number(heroIndex) !== 0) return { ok: false, reason: '只能为你控制的英雄购买装备' };
    if (playerTeam(t).heroes[0].forgeBlade) return bladeLock;
    const index = Number(heroIndex);
    const slot = team.heroes[index];
    if (!slot) return { ok: false, reason: '没有这名英雄' };
    if (slot.items.length >= heroItemCapacity(slot)) return { ok: false, reason: `${champNameOf(slot)} 的装备栏已满` };
    if (slot.items.includes(itemId)) return { ok: false, reason: '同一件装备不能重复装备' };
    const item = ITEM_BY_ID()[itemId];
    if (!item) return { ok: false, reason: '没有这件装备' };
    if (item.tier !== 'legendary' || !Array.isArray(slot.shopOffers) || !slot.shopOffers.includes(itemId)) return { ok: false, reason: '这件装备不在你这座铁砧的选项中' };
    const cost = itemCostFor(team, item, t, index);
    if (cost > slot.gold) return { ok: false, reason: `还差 ${cost - slot.gold} 金币` };
    slot.gold -= cost;
    slot.items.push(itemId);
    slot.shopOffers = drawShopItems(t.round === 1 ? 'start' : 'completed', slot);
    slot.shopRerolled = false;
    slot.shopBought = (slot.shopBought || 0) + 1;
    shop.bought += 1;
    if (index === 0) shop.items = slot.shopOffers.slice();
    syncTeamGold(team);
    syncHeroTasks(t, team, slot, { source: 'buy', itemId });
    return { ok: true, item, cost, heroIndex: index };
  }

  function sellRefund(item) {
    return Math.max(0, rint(item?.sell ?? (item?.tier === 'prismatic' ? itemSalePrice(item) : basePrice(item) * 0.5)));
  }

  function sellItem(t, heroIndex, itemIndex) {
    if (!t || !t.shop) return { ok: false, reason: '只能在个人商店出售装备' };
    const team = playerTeam(t);
    if (Number(heroIndex) !== 0) return { ok: false, reason: '只能出售自己英雄的装备' };
    const slot = team.heroes[Number(heroIndex)];
    if (!slot || !Array.isArray(slot.items)) return { ok: false, reason: '没有这名英雄' };
    const slotIndex = Number(itemIndex);
    if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex >= slot.items.length) {
      return { ok: false, reason: '这个装备栏是空的' };
    }
    const itemId = slot.items[slotIndex];
    if (!itemId) return { ok: false, reason: '这个装备栏是空的' };
    const item = ITEM_BY_ID()[itemId];
    const refund = sellRefund(item);
    const wasPrismatic = slot.prismatic === itemId;
    slot.items = slot.items.filter((id, i) => i !== slotIndex);
    if (wasPrismatic) slot.prismatic = null;
    slot.shopRound = null;
    slot.gold += refund;
    syncTeamGold(team);
    flushPendingTaskItems(t, team, slot);
    syncHeroTasks(t, team, slot, { source: 'sell', itemId });
    return { ok: true, item, itemId, refund, slotIndex, wasPrismatic };
  }

  // 撤回最近一次装备出售：把装备放回原槽位并扣回返还的金币（防止误出售）。
  function undoSellItem(t, heroIndex, sale) {
    if (!t || !t.shop) return { ok: false, reason: '只能在个人商店撤回出售' };
    if (Number(heroIndex) !== 0) return { ok: false, reason: '只能撤回自己英雄的装备出售' };
    const team = playerTeam(t);
    const slot = team.heroes[Number(heroIndex)];
    if (!slot || !Array.isArray(slot.items)) return { ok: false, reason: '没有这名英雄' };
    if (!sale || !sale.itemId) return { ok: false, reason: '没有可撤回的出售记录' };
    const item = ITEM_BY_ID()[sale.itemId];
    if (!item) return { ok: false, reason: '找不到要撤回的装备' };
    if (slot.items.includes(sale.itemId)) return { ok: false, reason: '你已经重新拥有同名装备，无需撤回' };
    const cap = slot.itemSlots || heroItemCapacity(slot);
    if (slot.items.length >= cap) return { ok: false, reason: '装备栏已满，无法撤回该出售' };
    const refund = Math.max(0, Number(sale.refund) || 0);
    if (slot.gold < refund) return { ok: false, reason: `金币不足，无法撤回该出售（需要 ${refund} 金币）` };
    const rawIndex = Number(sale.slotIndex);
    const index = Number.isFinite(rawIndex)
      ? Math.max(0, Math.min(Math.trunc(rawIndex), slot.items.length))
      : slot.items.length;
    slot.items.splice(index, 0, sale.itemId);
    if (sale.wasPrismatic && !slot.prismatic) slot.prismatic = sale.itemId;
    slot.gold -= refund;
    syncTeamGold(team);
    syncHeroTasks(t, team, slot, { source: 'undoSell', itemId: sale.itemId });
    return { ok: true, item, itemId: sale.itemId, refund, slotIndex: index };
  }

  /* ------------------------------------------------------------------------
     补给商店（独立面板）：目录购买 / 随机三选一
     - shopCatalog：斗魂竞技场商店全部可购买的传奇装备（排除 SHOP_EXCLUDE），
       按实际售价 / 名称排序，条目 {id,item,cost,baseCost}。
     - randomOffers：t.shop.randomOffers = { offers:[id,id,id], rerolled:false, bought:0 }，
       每回合免费重抽一次；买走一件后自动补三件，保持三选一体验。
     所有购买接口只允许操作玩家自己的英雄 0（heroIndex !== 0 一律拒绝）。
     ---------------------------------------------------------------------- */
  /* ------------------------------------------------------------------------
     商店定位分类：按英雄定位给每件装备打标签（可多选），供补给商店的页签筛选。
     - 全部传奇装备都能分到至少一个定位；
     - 规则基于客户端 tag / storeCategories（大写转小写后匹配），
       并对「无尽之刃→射手」「兰顿之兆→坦克」「饮血剑→战士/射手」
       「灭世者的死亡之帽→法师」「帝国指令→辅助」等常见装备做了权重校准。
     - item.roles 已显式给出的数据（例如棱彩装备）优先沿用。
     ---------------------------------------------------------------------- */
  const SHOP_ROLES = [
    { id: 'all', label: '全部' },
    { id: 'fighter', label: '战士' },
    { id: 'mage', label: '法师' },
    { id: 'assassin', label: '刺客' },
    { id: 'marksman', label: '射手' },
    { id: 'tank', label: '坦克' },
    { id: 'support', label: '辅助' },
  ];
  const SHOP_ROLE_IDS = SHOP_ROLES.map((role) => role.id).filter((id) => id !== 'all');

  // 每件定位从 tag 上累计分数，达到阈值即纳入该定位。
  const ITEM_ROLE_WEIGHTS = {
    mage: { spelldamage: 3, magicpenetration: 3, mana: 1.5, cooldownreduction: 0.5 },
    marksman: { criticalstrike: 3, hit: 2.5, damage: 1, lifesteal: 1.5, dodge: 0.5 },
    assassin: { armorpenetration: 3, lethality: 3, stealth: 3, dodge: 1, criticalstrike: 0.5, damage: 0.5 },
    fighter: { lifesteal: 2.5, spellvamp: 2, onhit: 1.5, health: 1, damage: 2, hit: 0.5 },
    tank: { armor: 3, spellblock: 3, magicresist: 3, tenacity: 2, healthregen: 2.5, health: 2, slow: 1, active: 0.5 },
    support: { aura: 3, manaregen: 3, cooldownreduction: 0.5 },
  };
  const ITEM_ROLE_THRESHOLD = 2.5;

  // 客户端 data-items.js 的部分条目使用简写 tag（ad/ap/hp/crit/mr），
  // 统一展开成 data-arena-items.js 的完整 tag 后再判定定位。
  const ITEM_TAG_ALIASES = {
    crit: 'criticalstrike', ad: 'damage', ap: 'spelldamage', hp: 'health',
    mr: 'magicresist',
    spellvamp: 'spellvamp', armorpen: 'armorpenetration', magicpen: 'magicpenetration',
  };

  function itemRoleTags(item) {
    const tags = new Set();
    ((item && item.tags) || []).concat((item && item.storeCategories) || []).forEach((tag) => {
      if (!tag) return;
      const key = String(tag).toLowerCase();
      tags.add(ITEM_TAG_ALIASES[key] || key);
    });
    const mods = (item && item.mods) || {};
    if (Number(mods.hit)) tags.add('hit');
    if (Number(mods.dodge)) tags.add('dodge');
    return tags;
  }

  // 返回某件装备适配的英雄定位数组（至少 1 个）。role 词汇与 data-core 的 ROLE_LABEL 一致。
  function itemRoles(item) {
    if (!item) return [];
    // 数据里已经显式标注定位的装备（例如棱彩装备）直接沿用，避免规则误判。
    if (Array.isArray(item.roles) && item.roles.length) {
      const explicit = item.roles.filter((role) => SHOP_ROLE_IDS.includes(role));
      if (explicit.length) return explicit;
    }
    const tags = itemRoleTags(item);
    const mods = item.mods || {};
    const score = {};
    SHOP_ROLE_IDS.forEach((role) => {
      let value = 0;
      const weights = ITEM_ROLE_WEIGHTS[role] || {};
      Object.keys(weights).forEach((tag) => { if (tags.has(tag)) value += weights[tag]; });
      if (role === 'support') {
        if (Number(mods.healPower)) value += 2.5;
        if (Number(mods.shieldPower)) value += 2.5;
      }
      score[role] = value;
    });
    let roles = SHOP_ROLE_IDS.filter((role) => score[role] >= ITEM_ROLE_THRESHOLD);
    if (!roles.length) {
      // 兜底：按分数最高的定位归类；没有任何可识别 tag 时根据 mods 判断。
      const best = SHOP_ROLE_IDS.slice().sort((first, second) => score[second] - score[first])[0];
      if (best && score[best] > 0) roles = [best];
    }
    if (!roles.length) {
      if (Number(mods.crit) || Number(mods.hit) || Number(mods.critDmg)) roles = ['marksman'];
      else if (Number(mods.ap)) roles = ['mage'];
      else if (Number(mods.ad)) roles = ['fighter'];
      else if (Number(mods.hp) || Number(mods.armor) || Number(mods.mr)) roles = ['tank'];
      else roles = ['fighter'];
    }
    return roles;
  }

  function catalogItems() {
    return (D.ARENA_ITEMS || ITEMS()).filter((item) => (
      item.tier === 'legendary' && !isShopExcluded(item.id)
    ));
  }

  // 补给商店目录：传奇装备 + 500 金币起始鞋。随机锻造器与 AI 货架仍只抽传奇装备。
  function supplyCatalogItems() {
    const boots = (D.ARENA_ITEMS || []).filter((item) => (
      item.tier === 'starter' && Number(item.cost) === 500 && /鞋|靴/.test(item.name || '')
    ));
    return catalogItems().concat(boots);
  }

  function shopCatalog(t) {
    if (!t || !Array.isArray(t.teams)) return [];
    const team = playerTeam(t);
    if (!team || !Array.isArray(team.heroes) || !team.heroes.length) return [];
    const list = supplyCatalogItems().map((item) => ({
      id: item.id,
      item,
      cost: itemCostFor(team, item, t, 0),
      baseCost: basePrice(item),
      roles: item.tier === 'starter' ? [] : itemRoles(item),
    }));
    list.sort((first, second) => (
      first.cost - second.cost
      || String(first.item.name || '').localeCompare(String(second.item.name || ''), 'zh-Hans-CN')
    ));
    return list;
  }

  // 按英雄定位筛选补给商店目录：role='all'（或缺省）返回全部。
  function shopCatalogByRole(t, role) {
    const list = shopCatalog(t);
    if (!role || role === 'all') return list;
    return list.filter((entry) => (entry.roles || []).includes(role));
  }

  // 指定定位的传奇装备池；role 为空时返回全部传奇装备。
  function randomOfferRolePool(role) {
    const all = catalogItems();
    if (!role || role === 'all') return all;
    return all.filter((item) => itemRoles(item).includes(role));
  }

  // 随机传奇装备候选：普通铁砧三选一；持有【多功能工具】时升级为五选一。
  // role 指定后只从该定位的装备里抽取。
  function drawRandomShopOffers(t, excludeIds, role) {
    const team = playerTeam(t);
    const hero = team && team.heroes[0];
    const offerCount = hero && (hero.augments || []).includes('aug_331') ? 5 : R.shopSlots;
    const owned = new Set((hero && hero.items) || []);
    const excluded = new Set(excludeIds || []);
    const base = randomOfferRolePool(role);
    let pool = base.filter((item) => !owned.has(item.id) && !excluded.has(item.id));
    if (pool.length < offerCount) pool = base.filter((item) => !excluded.has(item.id));
    if (!pool.length) pool = base;
    return U.shuffle(pool).slice(0, Math.min(offerCount, pool.length)).map((item) => item.id);
  }

  // 读取（必要时初始化）本回合的随机铁砧；已存在时不重复随机，保证界面刷新稳定。
  function shopRandomOffers(t) {
    if (!t || !t.shop) return { ok: false, reason: '本回合商店未开放', offers: [], rerolled: [] };
    const stored = t.shop.randomOffers;
    if (stored && Array.isArray(stored.offers) && stored.offers.length) {
      // 兼容旧存档里 rerolled 为布尔值的情况，统一成「每件装备一次」的数组。
      if (!Array.isArray(stored.rerolled)) {
        stored.rerolled = stored.offers.map(() => Boolean(stored.rerolled));
      }
      return stored;
    }
    const initialOffers = drawRandomShopOffers(t);
    t.shop.randomOffers = {
      offers: initialOffers,
      rerolled: initialOffers.map(() => false),
      bought: 0,
      pending: false,
      cost: 0,
      role: null,
    };
    return t.shop.randomOffers;
  }

  // 购买随机装备锻造器：先由玩家选择定位，再从该定位随机给出三选一（多功能工具为五选一）。
  function openRandomShopOffers(t, role) {
    if (!t || !t.shop) return { ok: false, reason: '本回合商店未开放' };
    const team = playerTeam(t);
    const hero = team.heroes[0];
    if (hero.forgeBlade) return bladeLock;
    const normalizedRole = role && role !== 'all' ? String(role) : null;
    if (normalizedRole && !SHOP_ROLE_IDS.includes(normalizedRole)) {
      return { ok: false, reason: '请选择战士、法师、刺客、射手、坦克或辅助定位' };
    }
    const offer = shopRandomOffers(t);
    // 已购买但尚未选择：直接恢复上次的三件装备，不重复扣金币。
    if (offer.pending && Array.isArray(offer.offers) && offer.offers.length && (offer.role || null) === normalizedRole) {
      return { ok: true, cost: 0, resumed: true, offers: offer.offers.slice(), rerolled: offer.rerolled.slice(), role: normalizedRole };
    }
    if (hero.items.length >= heroItemCapacity(hero)) return { ok: false, reason: '装备栏已满，先出售一件装备' };
    const cost = anvilPrice(team, A.LEGENDARY_ANVIL_PRICE || A.COMPLETED_PRICE, t, 0);
    if (hero.gold < cost) return { ok: false, reason: `还差 ${cost - hero.gold} 金币` };
    const drawn = drawRandomShopOffers(t, [], normalizedRole);
    if (!drawn.length) return { ok: false, reason: '当前定位下没有可用的传奇装备' };
    // 关键：金币在选择装备时才扣除，避免关闭弹窗后「扣钱但没装备」。
    offer.pending = true;
    offer.cost = cost;
    offer.role = normalizedRole;
    offer.offers = drawn;
    offer.rerolled = drawn.map(() => false);
    return { ok: true, cost, offers: offer.offers.slice(), rerolled: offer.rerolled.slice(), role: normalizedRole };
  }

  function chooseRandomShopOffer(t, itemId) {
    if (!t || !t.shop) return { ok: false, reason: '本回合商店未开放' };
    const team = playerTeam(t);
    const hero = team.heroes[0];
    if (hero.forgeBlade) return bladeLock;
    const offer = t.shop.randomOffers;
    if (!offer || !offer.pending || !offer.offers.includes(itemId)) {
      return { ok: false, reason: '先购买锻造器，再从它给出的装备中选择' };
    }
    const item = ITEM_BY_ID()[itemId];
    if (!item || item.tier !== 'legendary') return { ok: false, reason: '没有这件传奇装备' };
    if (hero.items.includes(itemId)) return { ok: false, reason: '同一件装备不能重复装备' };
    if (hero.items.length >= heroItemCapacity(hero)) return { ok: false, reason: '装备栏已满，无法装备这件物品' };
    const cost = Number(offer.cost) || 0;
    if (hero.gold < cost) return { ok: false, reason: `还差 ${cost - hero.gold} 金币` };
    hero.gold -= cost;
    hero.items.push(itemId);
    offer.pending = false;
    offer.chosen = itemId;
    offer.bought = (offer.bought || 0) + 1;
    offer.cost = 0;
    t.shop.bought += 1;
    hero.shopBought = (hero.shopBought || 0) + 1;
    syncTeamGold(team);
    recordTaskEvent(t, team, hero, 'anvilPurchases', 1);
    syncHeroTasks(t, team, hero, { source: 'shop', itemId });
    return { ok: true, item, cost, heroIndex: 0 };
  }

  function cancelRandomShopOffers(t) {
    if (!t || !t.shop || !t.shop.randomOffers) return { ok: false, reason: '没有待选择的随机装备' };
    const offer = t.shop.randomOffers;
    if (!offer.pending) return { ok: false, reason: '没有待选择的随机装备' };
    offer.pending = false;
    offer.cost = 0;
    offer.offers = [];
    offer.rerolled = [];
    return { ok: true };
  }

  // 每件随机装备都可以单独替换一次（类似海克斯三选一的单体重抽）。
  function rerollShopRandomOffer(t, index) {
    if (!t || !t.shop) return { ok: false, reason: '本回合商店未开放' };
    const offer = t.shop.randomOffers;
    if (!offer || !offer.pending || !Array.isArray(offer.offers) || !offer.offers.length) {
      return { ok: false, reason: '先打开随机装备锻造器' };
    }
    if (!Array.isArray(offer.rerolled)) offer.rerolled = offer.offers.map(() => false);
    const slot = Number(index);
    if (!Number.isInteger(slot) || slot < 0 || slot >= offer.offers.length) {
      return { ok: false, reason: '替换位置无效' };
    }
    if (offer.rerolled[slot]) return { ok: false, reason: '这件装备已经替换过' };
    const team = playerTeam(t);
    const hero = team.heroes[0];
    const owned = new Set((hero && hero.items) || []);
    const excluded = new Set(offer.offers);
    const base = randomOfferRolePool(offer.role);
    let pool = base.filter((item) => !owned.has(item.id) && !excluded.has(item.id));
    if (!pool.length) pool = base.filter((item) => !excluded.has(item.id));
    if (!pool.length) return { ok: false, reason: '没有可替换的装备' };
    const replacement = U.pick(pool);
    offer.offers[slot] = replacement.id;
    offer.rerolled[slot] = true;
    return { ok: true, offers: offer.offers.slice(), rerolled: offer.rerolled.slice(), index: slot, item: replacement };
  }

  // 兼容旧调用：依次替换所有还没替换过的位置。
  function rerollShopRandomOffers(t) {
    const offer = t.shop && t.shop.randomOffers;
    if (!offer || !offer.pending) return { ok: false, reason: '购买随机装备锻造器后才能替换选项' };
    let changed = 0;
    (offer.offers || []).forEach((id, index) => {
      if (!offer.rerolled[index]) {
        const result = rerollShopRandomOffer(t, index);
        if (result.ok) changed += 1;
      }
    });
    if (!changed) return { ok: false, reason: '三件装备都已替换过' };
    return { ok: true, offers: offer.offers.slice(), rerolled: offer.rerolled.slice() };
  }

  function isBootsItem(item) {
    return Boolean(item && item.tier === 'starter' && Number(item.cost) === 500 && /鞋|靴/.test(item.name || ''));
  }
  function heroHasBoots(hero) {
    return Boolean(hero && Array.isArray(hero.items) && hero.items.some((id) => isBootsItem(ITEM_BY_ID()[id])));
  }

  function buyCatalogItem(t, itemId, heroIndex = 0) {
    if (!t || !t.shop) return { ok: false, reason: '本回合商店未开放' };
    if (Number(heroIndex) !== 0) return { ok: false, reason: '只能为你控制的英雄购买装备' };
    if (playerTeam(t).heroes[0].forgeBlade) return bladeLock;
    const team = playerTeam(t);
    const hero = team.heroes[0];
    const item = ITEM_BY_ID()[itemId];
    if (!item) return { ok: false, reason: '没有这件装备' };
    if (!supplyCatalogItems().some((entry) => entry.id === itemId)) return { ok: false, reason: '这件装备不在补给商店目录里' };
    if (hero.items.includes(itemId)) return { ok: false, reason: '同一件装备不能重复装备' };
    if (isBootsItem(item) && heroHasBoots(hero)) return { ok: false, reason: '只能装备一双鞋子，请先出售当前鞋子再更换' };
    if (hero.items.length >= heroItemCapacity(hero)) return { ok: false, reason: `${champNameOf(hero)} 的装备栏已满` };
    const cost = itemCostFor(team, item, t, 0);
    if (cost > hero.gold) return { ok: false, reason: `还差 ${cost - hero.gold} 金币` };
    hero.gold -= cost;
    hero.items.push(itemId);
    hero.shopBought = (hero.shopBought || 0) + 1;
    t.shop.bought += 1;
    syncTeamGold(team);
    syncHeroTasks(t, team, hero, { source: 'buy', itemId });
    return { ok: true, item, cost, heroIndex: 0 };
  }

  function buyRandomOffer(t, itemId, heroIndex = 0) {
    if (!t || !t.shop) return { ok: false, reason: '本回合商店未开放' };
    if (Number(heroIndex) !== 0) return { ok: false, reason: '只能为你控制的英雄购买装备' };
    if (playerTeam(t).heroes[0].forgeBlade) return bladeLock;
    const team = playerTeam(t);
    const hero = team.heroes[0];
    const offer = t.shop.randomOffers;
    if (!offer || !Array.isArray(offer.offers) || !offer.offers.length) {
      return { ok: false, reason: '先打开随机铁砧' };
    }
    if (!offer.offers.includes(itemId)) return { ok: false, reason: '这件装备不在随机三选一里' };
    const item = ITEM_BY_ID()[itemId];
    if (!item || item.tier !== 'legendary') return { ok: false, reason: '没有这件传奇装备' };
    if (hero.items.includes(itemId)) return { ok: false, reason: '同一件装备不能重复装备' };
    if (hero.items.length >= heroItemCapacity(hero)) return { ok: false, reason: `${champNameOf(hero)} 的装备栏已满` };
    const cost = itemCostFor(team, item, t, 0);
    if (cost > hero.gold) return { ok: false, reason: `还差 ${cost - hero.gold} 金币` };
    hero.gold -= cost;
    hero.items.push(itemId);
    hero.shopBought = (hero.shopBought || 0) + 1;
    t.shop.bought += 1;
    offer.bought = (offer.bought || 0) + 1;
    // 买走一件后立刻补三件，保持「三选一」体验；本回合已用掉的重抽次数不返还。
    offer.offers = drawRandomShopOffers(t);
    syncTeamGold(team);
    syncHeroTasks(t, team, hero, { source: 'buy', itemId });
    return {
      ok: true, item, cost, heroIndex: 0,
      offers: offer.offers.slice(), rerolled: Boolean(offer.rerolled),
    };
  }

  function buyJuice(t, juiceId, choice, heroIndex = 0) {
    const team = playerTeam(t);
    const hero = team.heroes[Number(heroIndex)];
    const juice = A.JUICE_BY_ID[juiceId];
    if (!t.shop) return { ok: false, reason: '本回合商店未开放' };
    if (Number(heroIndex) !== 0 || !hero) return { ok: false, reason: '只能为自己的英雄购买饮品' };
    if (!juice) return { ok: false, reason: '没有这款饮品' };
    if (juice.choices && !juice.choices[choice]) return { ok: false, reason: '先选择饮品提供的属性路线' };
    if (!juice.choices && choice) return { ok: false, reason: '这款饮品没有可选属性路线' };
    if (hero.juices.some((entry) => entry.id === juiceId)) return { ok: false, reason: '这款饮品本回合已经购买' };
    const cost = juicePrice(team, juice.cost, t, 0);
    if (hero.gold < cost) return { ok: false, reason: `还差 ${cost - hero.gold} 金币` };
    hero.gold -= cost;
    hero.juices.push({ id: juiceId, choice: choice || null });
    hero.shopBought = (hero.shopBought || 0) + 1;
    t.shop.bought += 1;
    syncTeamGold(team);
    return { ok: true, juice, choice: choice || null, cost };
  }

  /* 每回合战备阶段购买固定药剂栏库存；只能买给自己，开局进入战斗后即锁定。
     库存不跨回合继承（startRound 时清空），因此每回合都要用金币重新购买。 */
  function buyPotion(t, potionId, heroIndex = 0) {
    if (!t || t.phase !== 'prep' || t.battle) return { ok: false, reason: '只能在本回合开战前购买药剂' };
    const index = Number(heroIndex);
    const team = playerTeam(t);
    const hero = team.heroes[index];
    const cfg = A.POTIONS && A.POTIONS[potionId];
    if (index !== 0 || !hero) return { ok: false, reason: '只能为自己的英雄购买药剂' };
    if (!cfg) return { ok: false, reason: '没有这种药剂' };
    if (potionId === 'mana' && CHAMPIONS()[hero.champId].resource !== '法力') {
      return { ok: false, reason: '该英雄不使用法力药剂' };
    }
    ensureHeroProgress(hero);
    if ((hero.potions[potionId] || 0) >= cfg.max) return { ok: false, reason: `${cfg.name}栏已满` };
    const cost = potionPrice(team, cfg, t, index);
    if (hero.gold < cost) return { ok: false, reason: `还差 ${cost - hero.gold} 金币` };
    hero.gold -= cost;
    hero.potions[potionId] += 1;
    hero.shopBought = (hero.shopBought || 0) + 1;
    if (t.shop) t.shop.bought = (t.shop.bought || 0) + 1;
    syncTeamGold(team);
    log(t, `${champNameOf(hero)} 花费 ${cost} 金币购买【${cfg.name}】`, 'info');
    return { ok: true, potion: cfg, cost, count: hero.potions[potionId] };
  }

  function buyForgeAnvil(t, heroIndex = 0) {
    const team = playerTeam(t);
    const index = Number(heroIndex);
    const hero = team.heroes[index];
    if (!t.shop) return { ok: false, reason: '本回合商店未开放' };
    if (index !== 0 || !hero) return { ok: false, reason: '只能为自己的英雄购买锻体属性' };
    if (t.shop.forge && t.shop.forge.pending) return { ok: false, reason: '先领取已购买的属性锻造器' };
    const cost = anvilPrice(team, A.STAT_ANVIL_PRICE, t, Number(heroIndex));
    if (hero.gold < cost) return { ok: false, reason: `还差 ${cost - hero.gold} 金币` };
    hero.gold -= cost;
    // 一块属性锻造器固定给 3 个属性选项，一次只能选一个；金币足够时可以连续购买多块。
    const pending = paidForgeOffers(hero);
    t.shop.forge = { pending };
    syncTeamGold(team);
    return { ok: true, cost, offers: pending.offers.slice(), ampPct: pending.ampPct, heroIndex: index };
  }

  function chooseForgeShard(t, shardId, heroIndex = 0) {
    const team = playerTeam(t);
    const pending = t.shop && t.shop.forge && t.shop.forge.pending;
    if (Number(heroIndex) !== 0) return { ok: false, reason: '只能为自己的英雄选择属性' };
    if (!pending || pending.heroIndex !== 0 || !pending.offers.includes(shardId)) {
      return { ok: false, reason: '这块属性不在你已购买的锻造器中' };
    }
    const shard = forgeOption(pending, shardId, team);
    if (!shard || (shard.id === 'fp_amp' && team.heroes[0].forgeBlade)) return { ok: false, reason: '没有这块属性' };
    const applied = applyForgeShard(team, shard, 0);
    if (applied.amp && t.shop.randomOffers?.pending) cancelRandomShopOffers(t);
    const forge = t.shop.forge;
    forge.pending = Array.isArray(forge.augmentQueue) && forge.augmentQueue.length
      ? forge.augmentQueue.shift()
      : null;
    log(t, `${champNameOf(team.heroes[0])} 获得属性锻造器【${shard.name}】`);
    logForgeAmp(t, team, applied);
    return { ok: true, ...applied };
  }

  function paidForgeOffers(hero) {
    const offers = rollForgeShards(3);
    let ampPct = 0;
    if (!hero.forgeBlade && U.chance(A.FORGE_BLADE.chance)) {
      offers[U.rand(0, offers.length - 1)] = 'fp_amp';
      ampPct = U.rand(20, 100);
    }
    return { offers, ampPct, tier: A.FORGE_BY_ID[offers[0]].tier, heroIndex: 0 };
  }

  // 属性类海克斯（属性！/ 属性叠属性等）选择后免费弹出属性碎片三选一。
  function queueAugmentForgeChoice(t, hero, augId) {
    if (!t || !hero || !STAT_ANVIL_AUGMENT_IDS.has(augId)) return false;
    if (!t.shop) t.shop = { forge: { pending: null } };
    if (!t.shop.forge) t.shop.forge = { pending: null };
    const forge = t.shop.forge;
    const pending = {
      ...paidForgeOffers(hero),
      source: 'augment',
      fromAugment: augId,
      free: true,
      heroIndex: 0,
    };
    if (forge.pending) {
      if (!Array.isArray(forge.augmentQueue)) forge.augmentQueue = [];
      forge.augmentQueue.push(pending);
    } else {
      forge.pending = pending;
    }
    return true;
  }

  // 全局碎片模板不可变。每个锻造器独立保存掷出的百分比，所有展示和结算都读同一份。
  function forgeOption(pending, id, team) {
    const shard = A.FORGE_BY_ID[id];
    if (!shard) return null;
    if (id === 'fp_amp') {
      const pct = pending?.ampPct;
      if (!Number.isInteger(pct) || pct < 20 || pct > 100) return null;
      return { ...shard, ampPct: pct, desc: '获得碎片之刃，全部战斗属性永久提高 <b>' + pct + '%</b>，此后不能购买装备。' };
    }
    if (shard.goldPerLoss && team) {
      return { ...shard, desc: shard.desc + ' 当前可领 <b>' + team.losses * shard.goldPerLoss + '</b> 金币。' };
    }
    return shard;
  }


  function rollForgeShards(count, exclude, tierOverride) {
    const pool = A.FORGE_SHARDS || [];
    const weights = {};
    Object.keys(A.FORGE_TIERS || {}).forEach((key) => { weights[key] = A.FORGE_TIERS[key].weight; });
    const out = [];
    const used = new Set(exclude || []);
    for (let i = 0; i < count; i += 1) {
      // 同一次三选一里不重复；池子不够时才放宽
      const tier = tierOverride || weightedTier(weights);
      let list = pool.filter((shard) => shard.tier === tier && !used.has(shard.id));
      if (!list.length) list = pool.filter((shard) => !used.has(shard.id));
      if (!list.length) list = pool;
      const shard = U.pick(list);
      if (shard) {
        out.push(shard.id);
        used.add(shard.id);
      }
    }
    return out;
  }

  function ensureForge(team) {
    if (!team.forge) {
      team.forge = { count: 0, mods: {}, byHero: {}, history: [], migratedPersonal: true };
    } else if (!team.forge.byHero) {
      team.forge.byHero = {};
    }
    if (!Array.isArray(team.forge.history)) team.forge.history = [];
    return team.forge;
  }

  function applyForgeShard(team, shard, heroIndex) {
    const index = Number.isInteger(Number(heroIndex))
      && Number(heroIndex) >= 0 && Number(heroIndex) < team.heroes.length
      ? Number(heroIndex)
      : 0;
    const forge = ensureForge(team);
    const slot = team.heroes[index];
    if (!slot.forgeMods) slot.forgeMods = {};
    if (shard.id === 'fp_amp' && (slot.forgeBlade || !(shard.ampPct >= 20 && shard.ampPct <= 100))) return null;
    slot.forgeCount = (slot.forgeCount || 0) + 1;
    if (!forge.byHero[index]) forge.byHero[index] = {};
    Object.keys(shard.mods || {}).forEach((key) => {
      slot.forgeMods[key] = (slot.forgeMods[key] || 0) + shard.mods[key];
      forge.byHero[index][key] = (forge.byHero[index][key] || 0) + shard.mods[key];
    });
    Object.keys(shard.mods || {}).forEach((key) => { forge.mods[key] = (forge.mods[key] || 0) + shard.mods[key]; });
    forge.count += 1;

    let amp = null;
    if (shard.id === 'fp_amp') {
      amp = { stat: 'all', pct: shard.ampPct / 100, at: slot.forgeCount, shardId: shard.id };
      slot.forgeAmps = [amp];
      slot.forgeAmpAt = slot.forgeCount;
      slot.forgeBlade = true;
    }
    const gold = (shard.mods.roundEndGold || 0) + (shard.goldPerLoss || 0) * (team.losses || 0);
    if (gold) {
      slot.gold += gold;
      syncTeamGold(team);
    }
    const history = { id: shard.id, name: shard.name, tier: shard.tier, heroIndex: index, mods: { ...shard.mods } };
    if (amp) history.amp = { ...amp };
    forge.history.push(history);
    if (gold) history.gold = gold;
    return { heroIndex: index, shard, amp, gold };
  }

  function logForgeAmp(t, team, applied) {
    if (!t || !applied || !applied.amp) return;
    const hero = team && team.heroes ? team.heroes[applied.heroIndex] : null;
    const name = hero ? champNameOf(hero) : '英雄';
    const label = '全属性';
    log(t, `${name} 在第 ${applied.amp.at} 次锻体时触发锻体增幅，装备栏出现【碎片之刃】：${label} +${Math.round(applied.amp.pct * 100)}%`);
  }

  function maxAugmentLevel(augmentId) {
    return Math.max(1, Number(A.AUGMENT_MAX_LEVELS[augmentId]) || 1);
  }

  // 升级按差额补发一次性奖励，重算面板、切换页面或进入下一场战斗不会重复发放。
  function setAugmentLevel(hero, id, level) {
    const previous = A.augmentAtLevel(id, hero.augmentLevels[id]);
    const next = A.augmentAtLevel(id, level);
    const extra = (next.mods.startGold || 0) - (previous.mods.startGold || 0);
    if (extra > 0) hero.gold = (hero.gold || 0) + extra;
    hero.augmentLevels[id] = next.level;
  }

  function removeAugmentForLevels(hero, removeId, upgradeIds) {
    if (!hero.augmentLevels) hero.augmentLevels = {};
    if (!hero.augments.includes(removeId)) return { ok: false, reason: '请选择一枚已拥有的海克斯' };
    const remaining = hero.augments.filter((id) => id !== removeId);
    const upgradeable = remaining.flatMap((id) => Array.from({
      length: Math.max(0, maxAugmentLevel(id) - (hero.augmentLevels[id] || 1)),
    }, () => id));
    const upgradeCount = Math.min(2, upgradeable.length);
    if (upgradeCount < 2) return { ok: false, reason: '放弃这枚强化后，其他强化需要有两级可供升级' };
    const selections = Array.isArray(upgradeIds)
      ? upgradeIds
      : upgradeIds != null ? [upgradeIds] : [];
    if (selections.length && selections.length !== upgradeCount) {
      return { ok: false, reason: `请选择另外两级强化` };
    }
    const levels = [];
    const available = upgradeable.slice();
    selections.forEach((id) => {
      const index = available.indexOf(id);
      if (index < 0) return;
      available.splice(index, 1);
      levels.push({ id, level: (hero.augmentLevels[id] || 1) + levels.filter((entry) => entry.id === id).length + 1 });
    });
    if (selections.length && levels.length !== upgradeCount) {
      return { ok: false, reason: '所选强化超出等级上限' };
    }
    while (levels.length < upgradeCount) {
      const targetId = U.pick(available);
      available.splice(available.indexOf(targetId), 1);
      levels.push({ id: targetId, level: (hero.augmentLevels[targetId] || 1) + levels.filter((entry) => entry.id === targetId).length + 1 });
    }
    hero.augments.splice(hero.augments.indexOf(removeId), 1);
    delete hero.augmentLevels[removeId];
    levels.forEach(({ id, level }) => setAugmentLevel(hero, id, level));
    return { ok: true, levels };
  }

  function canDiscardAugmentForLevels(hero, removeId) {
    if (!hero || !hero.augments.includes(removeId)) return false;
    const remaining = hero.augments.filter((id) => id !== removeId);
    const availableLevels = remaining.reduce((total, id) => (
      total + Math.max(0, maxAugmentLevel(id) - ((hero.augmentLevels || {})[id] || 1))
    ), 0);
    return availableLevels >= 2;
  }

  function chooseAiCraft(t, team, hero) {
    const choices = ['fifth-augment'];
    const removable = hero.augments.filter((id) => canDiscardAugmentForLevels(hero, id));
    if (removable.length) choices.push('augment-levels');
    choices.push('prismatic-stat');
    const choice = U.pick(choices);

    if (choice === 'fifth-augment') {
      hero.augmentSlots = Math.min(R.maxAugments, (hero.augmentSlots || 4) + 1);
      hero.bonusAugmentRound = t.round + 5;
      return;
    }

    if (choice === 'augment-levels') {
      removeAugmentForLevels(hero, U.pick(removable), []);
      return;
    }

    const scorer = AI();
    const offers = rollForgeShards(3, [], 'prismatic');
    const best = offers.map((id) => A.FORGE_BY_ID[id]).filter(Boolean)
      .sort((first, second) => (
        (scorer && scorer.scoreItemForHero
          ? scorer.scoreItemForHero(hero, { tier: 'legendary', mods: second.mods }) : 0)
        - (scorer && scorer.scoreItemForHero
          ? scorer.scoreItemForHero(hero, { tier: 'legendary', mods: first.mods }) : 0)
      ))[0];
    if (best) applyForgeShard(team, best, hero.slot);
  }

  function chooseCraftPlan(t, option, removeId, upgradeIds) {
    const craft = t && t.craft;
    const team = t && playerTeam(t);
    const hero = team && team.heroes[0];
    if (!craft) return { ok: false, reason: '本回合没有制作阶段' };
    if (craft.picked) return { ok: false, reason: '已经完成本回合制作' };
    if (craft.selected && !(craft.selected === 'augment-levels' && option === craft.selected && removeId != null)) {
      return { ok: false, reason: '制作方案已经锁定，请完成当前选择' };
    }
    if (!craft.options.includes(option)) return { ok: false, reason: '这个方案不在本回合选项里' };
    if (option === 'fifth-augment') {
      const beforeSlots = hero.augmentSlots || 4;
      hero.augmentSlots = Math.min(R.maxAugments, beforeSlots + 1);
      hero.bonusAugmentRound = t.round + 5;
      craft.selected = option;
      craft.picked = option;
      log(t, beforeSlots < R.maxAugments
        ? `${champNameOf(hero)} 解锁海克斯栏位，将于第 ${hero.bonusAugmentRound} 回合获得额外白银强化`
        : `${champNameOf(hero)} 已拥有第五格海克斯，将于第 ${hero.bonusAugmentRound} 回合获得额外白银强化`);
      return { ok: true, choice: option, augmentSlots: hero.augmentSlots };
    }
    if (option === 'augment-levels') {
      if (removeId == null) {
        if (!hero.augments.some((id) => canDiscardAugmentForLevels(hero, id))) {
          return { ok: false, reason: '放弃一枚强化后，需要还能升级两级强化' };
        }
        craft.selected = option;
        return { ok: true, choice: option, needsRemoval: true };
      }
      const result = removeAugmentForLevels(hero, removeId, upgradeIds);
      if (!result.ok) return result;
      craft.selected = option;
      craft.picked = { option, removeId, levels: result.levels };
      log(t, `${champNameOf(hero)} 放弃【${(AUGMENT_BY_ID()[removeId] || {}).name || removeId}】，随机提升其他强化两级`);
      return { ok: true, choice: option, removeId, levels: result.levels };
    }
    if (option === 'prismatic-stat') {
      craft.selected = option;
      craft.offers = rollForgeShards(3, [], 'prismatic');
      return { ok: true, choice: option, offers: craft.offers.slice() };
    }
    return { ok: false, reason: '未知的制作方案' };
  }

  function chooseCraftShard(t, shardId, heroIndex) {
    const craft = t && t.craft;
    const team = t && playerTeam(t);
    if (!craft || craft.selected !== 'prismatic-stat') return { ok: false, reason: '先选择棱彩属性铁砧' };
    if (craft.picked) return { ok: false, reason: '已经完成本回合制作' };
    if (!craft.offers.includes(shardId)) return { ok: false, reason: '这块属性不在锻造器的选项里' };
    const shard = A.FORGE_BY_ID[shardId];
    if (!shard) return { ok: false, reason: '没有这块锻体碎片' };
    if (Number(heroIndex) !== 0) return { ok: false, reason: '锻体只可以由你选择自己的英雄' };
    const applied = applyForgeShard(team, shard, 0);
    craft.picked = { option: craft.selected, shardId, heroIndex: applied.heroIndex };
    log(t, `${team.name} 的 ${champNameOf(team.heroes[applied.heroIndex])} 在制作回合免费获得【${shard.name}】`);
    logForgeAmp(t, team, applied);
    return { ok: true, shard, heroIndex: applied.heroIndex };
  }

  function teamForgeMods(slot) {
    return slot && slot.forgeMods ? { ...slot.forgeMods } : null;
  }

  // 便捷读取：某名英雄累计的锻体层数与永久属性（供界面展示叠层）。
  // 返回 { heroIndex, count, mods }。
  function forgeSummary(team, heroIndex = 0) {
    const index = Math.max(0, Math.round(Number(heroIndex) || 0));
    const hero = team && Array.isArray(team.heroes) ? team.heroes[index] : null;
    return {
      heroIndex: index,
      count: hero ? (Number(hero.forgeCount) || 0) : 0,
      mods: hero && hero.forgeMods ? { ...hero.forgeMods } : {},
    };
  }

  function teamForgeAmps(team, heroIndex) {
    const index = Math.max(0, Math.round(Number(heroIndex) || 0));
    const hero = team && Array.isArray(team.heroes) ? team.heroes[index] : null;
    return hero && Array.isArray(hero.forgeAmps) ? hero.forgeAmps.map((amp) => ({ ...amp })) : [];
  }

  /* ======================================================================
     7. 战斗构建
     ====================================================================== */
  function buildTeamHeroes(t, team, side) {
    const baseCityMods = cityModsFor(t, team);
    const guestMods = guestCombatMods(t, team);
    const cityMods = { ...baseCityMods };
    Object.keys(guestMods).forEach((key) => {
      cityMods[key] = (Number(cityMods[key]) || 0) + Number(guestMods[key]);
    });
    const cityTriggers = cityTriggersFor(t, team);
    const teamGuest = teamBook(team);
    const level = heroLevel(t);
    const heroes = [];
    team.heroes.forEach((slot, index) => {
      ensureHeroProgress(slot);
      const baseForgeMods = teamForgeMods(slot) || {};
      const forgeMods = { ...baseForgeMods };
      // 彗 / 费德提克等主宾赋予英雄的永久属性。
      Object.keys(slot.guestMods || {}).forEach((key) => {
        const value = Number(slot.guestMods[key]);
        if (Number.isFinite(value) && value) forgeMods[key] = (Number(forgeMods[key]) || 0) + value;
      });
      // 心之钢：跨回合保留的层数按每层 +2.5 最大生命结算（30 层 = +75 生命）。
      if (heroOwnsItem(slot, '3084') && (slot.heartsteelLayers || 0) > 0) {
        forgeMods.hp = (Number(forgeMods.hp) || 0) + Math.floor(slot.heartsteelLayers * 2.5);
      }
      const forgeAmps = teamForgeAmps(team, index);
      const hero = Combat.makeHero(slot.champId, {
        level,
        items: slot.items,
        prismatic: slot.prismatic,
        juices: slot.juices,
        potions: slot.potions,
        augments: slot.augments,
        augmentLevels: slot.augmentLevels,
        taskState: slot.taskState,
        cityMods,
        forgeMods,
        forgeAmps,
        forgeCount: Number(slot.forgeCount) || 0,
        forgeAmpAt: Number(slot.forgeAmpAt) || 0,
        forgeBlade: Boolean(slot.forgeBlade || (slot.forgeAmps && slot.forgeAmps.length)),
        debugStats: slot.debugStats || null,
        feast: slot.feast,
        side: side || (team.isPlayer ? 'ally' : 'enemy'),
        teamId: team.id,
        slot: index,
        isPlayer: team.isPlayer && index === 0,
        owner: team.isPlayer ? slot.owner : {
          kind: 'ai', name: team.name,
          avatar: (D.BOT_PROFILES[index % D.BOT_PROFILES.length] || {}).avatar || '',
        },
        profile: slot.profile || null,
        uid: `${team.id}-${index}`,
      });
      hero.cityTriggers = cityTriggers;
      if (team.isPlayer) {
        // 联机队友：标记为在线真人，战斗循环会在其回合等待客机操作而不是交给 AI。
        hero.onlineHuman = Boolean(slot.owner && slot.owner.kind === 'online' && slot.owner.clientId);
        hero.clientId = (slot.owner && slot.owner.clientId) || '';
      }
      Combat.recomputeStats(hero, { full: true });
      // 主宾带来的开战护盾 / 保命次数（依赖重算后的最大生命值）。
      let guestShield = 0;
      if (hasGuest(t, 'guest_lux')) guestShield += Math.round(hero.maxHp * 0.05 * Math.min(5, teamGuest.luxCharge || 0));
      if (hasGuest(t, 'guest_ivern')) guestShield += Math.round(hero.maxHp * 0.05 * Math.min(5, teamGuest.bushes || 0));
      if (hasGuest(t, 'guest_taric') && (teamGuest.taricMode || 'guard') === 'shield') guestShield += Math.round(hero.maxHp * 0.12);
      if (hasGuest(t, 'guest_senna')) guestShield += Math.round(hero.maxHp * 0.08);
      if (guestShield) hero.mods.startShield = (Number(hero.mods.startShield) || 0) + guestShield;
      if (hasGuest(t, 'guest_thresh')) hero.flags.guestLantern = 1;
      if (hasGuest(t, 'guest_senna')) hero.flags.guestSenna = 1;
      if (hasGuest(t, 'guest_taric') && (teamGuest.taricMode || 'guard') === 'guard') {
        const since = Number(teamGuest.taricRound) || Number(t.round) || 1;
        hero.flags.guestGuard = clamp(Math.floor((Math.max(1, Number(t.round) || 1) - since) / 3), 0, 2);
      }
      heroes.push(hero);
    });
    return heroes;
  }

  // 面板展示用：算出队伍三名英雄的最终面板（含装备 / 海克斯 / 城邦 / 锻体）
  function teamHeroStats(t, team) {
    return buildTeamHeroes(t, team).map((hero) => ({
      name: hero.name, champId: hero.champId, slot: hero.slot, level: hero.level,
      maxHp: Math.round(hero.maxHp), ad: Math.round(hero.ad), ap: Math.round(hero.ap),
      resource: Combat.resourceBar(hero),
      maxMana: Math.round(hero.maxMana || 0), hpRegenPerRound: Math.round(hero.hpRegenPerRound || 0),
      manaRegenPerRound: Math.round(hero.manaRegenPerRound || 0),
      armor: Math.round(hero.armor), mr: Math.round(hero.mr), hit: Math.round((hero.hit || 0) * 100),
      dodge: Math.round((hero.dodge || 0) * 100),
      crit: Math.round((hero.crit || 0) * 100),
      critDmg: Math.round((hero.critDmg || 1.75) * 100), lifesteal: Math.round((hero.lifesteal || 0) * 100),
      omnivamp: Math.round((hero.omnivamp || 0) * 100), armorPen: Math.round((hero.armorPenPct || 0) * 100),
      magicPen: Math.round((hero.magicPenPct || 0) * 100), range: Math.round(hero.range || 0),
    }));
  }

  function beginFight(t, teamA, teamB) {
    const allies = buildTeamHeroes(t, teamA, 'ally');
    const enemies = buildTeamHeroes(t, teamB, 'enemy');
    allies.forEach((hero) => { hero.side = 'ally'; });
    enemies.forEach((hero) => { hero.side = 'enemy'; });
    const map = arenaOf(t);
    const battle = Combat.beginBattle(allies, enemies, {
      cityId: t.cityIds[0] || null, round: t.round, flower: Boolean(map && map.neutral === 'flower'),
      guests: t.cityIds.slice(),
    });
    [teamA, teamB].forEach((team) => team.heroes.forEach((slot) => { slot.juices = []; }));
    battle.playerTeamId = teamA.id;
    battle.opponentTeamId = teamB.id;
    battle.playerTeamName = teamA.name;
    battle.opponentName = teamB.name;
    battle.arena = map;
    battle.cityIds = t.cityIds.slice();
    battle.cityState = activeCityState(t);
    const mine = allies.find((hero) => hero.isPlayer) || null;
    battle.playerHeroUid = mine ? mine.uid : null;
    battle.spectator = !mine;
    return battle;
  }

  function startPlayerBattle(t) {
    const me = playerTeam(t);
    let opponentId = t.playerMatch ? t.playerMatch.opponentId : null;
    let opponent = opponentId ? teamById(t, opponentId) : null;
    if (!opponent) {
      const pair = t.matchups.find((entry) => entry.a === me.id || entry.b === me.id);
      if (pair) opponent = teamById(t, pair.a === me.id ? pair.b : pair.a);
    }
    if (!opponent || !opponent.alive) return null;
    t.lastArenaMapId = t.arenaMapId;
    const cityState = activeCityState(t);
    if (cityState) log(t, `第 ${t.round} 回合城邦法则【${cityState.name}】：${String(cityState.desc).replace(/<[^>]+>/g, '')}`);
    const battle = beginFight(t, me, opponent);
    t.battle = battle;
    state().battle = battle;
    prepareSpectatorMatches(t, me.id);
    return battle;
  }

  /* ======================================================================
     8. 战斗推进（AI）
     ====================================================================== */
  function runAIHeroTurn(battle, hero) {
    const actions = [];
    let guard = 0;
    while (hero.alive && !battle.result && guard < 8) {
      guard += 1;
      const action = AI().chooseAction(battle, hero);
      if (!action) break;
      if (action.kind === 'flower') {
        const res = Combat.basicAttack(battle, hero, 'flower');
        if (!res.ok) { hero.flags.flowerSkip = true; continue; }
        actions.push({ kind: 'flower', ok: true, result: res });
      } else if (action.kind === 'revive') {
        const result = Combat.startRevive(battle, hero, action.targetUid);
        actions.push({ kind: 'revive', ok: result.ok });
        if (!result.ok) break;
      } else if (action.kind === 'basic') {
        const res = Combat.basicAttack(battle, hero, action.targetUid);
        actions.push({ kind: 'basic', ok: res.ok });
        break;
      } else {
        const res = Combat.playCard(battle, hero, action.cardUid, action.targetUid, action.choiceId);
        if (!res.ok) break;
        actions.push({ kind: 'card', ok: true });
      }
    }
    return actions;
  }

  function autoBattle(battle) {
    let guard = 0;
    if (!battle.allies.length) battle.result = 'lose';
    if (!battle.enemies.length) battle.result = 'win';
    while (!battle.result && battle.phase !== 'done' && guard < 900) {
      guard += 1;
      const hero = Combat.activeHeroOf(battle);
      if (!hero) break;
      if (hero.alive) runAIHeroTurn(battle, hero);
      Combat.advanceTurn(battle);
    }
    if (!battle.result) {
      const ally = battle.allies.reduce((sum, h) => sum + Math.max(0, h.hp), 0);
      const enemy = battle.enemies.reduce((sum, h) => sum + Math.max(0, h.hp), 0);
      battle.result = ally >= enemy ? 'win' : 'lose';
      battle.resultReason = '回合上限，按剩余生命判定';
    }
    battle.phase = 'done';
    return battle;
  }

  /* ======================================================================
     9. 结算
     ====================================================================== */
  // 战报可能多次生成。只在战斗结算时记分，其他小队之间的对决也计入各自的战绩。
  function addMatchStats(t, heroes, teamA, teamB) {
    for (const hero of heroes) {
      const team = hero.side === 'ally' ? teamA : teamB;
      const slot = team?.heroes[hero.slot];
      if (!slot || slot.statsRound === t.round) continue;
      slot.statsRound = t.round;
      const totals = slot.matchStats || (slot.matchStats = {});
      for (const field of ['kills', 'deaths', 'assists', 'damage', 'taken', 'healing', 'shielding']) {
        totals[field] = (totals[field] || 0) + (hero[field] || 0);
      }
    }
  }

  // 把战斗结果写回队伍：胜负、扣血、出局（阵亡只存在于单场战斗内，下场战斗全员再战）
  function applyOutcome(t, battle, teamA, teamB, events) {
    if (battle.stats) addMatchStats(t, Combat.battleSummary(battle).heroes, teamA, teamB);
    for (const unit of (battle.allies || []).concat(battle.enemies || [])) {
      const team = [teamA, teamB].find(entry => entry.id === unit.teamId);
      const slot = team?.heroes[unit.slot];
      if (slot && unit.champId === 'chogath') slot.feast = { ...unit.feast };
    }
    const won = battle.result === 'win';
    const winner = won ? teamA : teamB;
    const loser = won ? teamB : teamA;
    const streakBefore = loser.winStreak || 0;
    winner.wins += 1;
    loser.losses += 1;
    winner.winStreak = (winner.winStreak || 0) + 1;
    loser.winStreak = 0;
    const loss = A.lossFor(t.round);
    teamA.opponentsFaced.push(teamB.id);
    teamB.opponentsFaced.push(teamA.id);
    // 凯尔 · 神圣飞升：护佑挡下一次战败扣血，持续越久破碎奖励越高。
    let lossApplied = loss;
    if (hasGuest(t, 'guest_kayle')) {
      const kayle = teamBook(loser).kayle;
      if (kayle && kayle.active) {
        kayle.active = false;
        lossApplied = 0;
        const held = Math.max(0, (Number(t.round) || 1) - (Number(kayle.sinceRound) || Number(t.round) || 1));
        const rewards = [];
        if (held >= 2) {
          loser.heroes.forEach((hero) => { ensureHeroProgress(hero); hero.gold += 500; });
          syncTeamGold(loser);
          rewards.push('每位英雄 500 金币');
        }
        if (held >= 6) {
          loser.heroes.forEach((hero, hi) => { void hero; grantTeamForgeShard(loser, 'gold', hi); });
          rewards.push('全队黄金属性锻造器');
        }
        if (held >= 10) {
          loser.heroes.forEach((hero) => {
            ensureHeroProgress(hero);
            const up = hero.augments.find((id) => (hero.augmentLevels[id] || 1) < maxAugmentLevel(id));
            if (up) setAugmentLevel(hero, up, Math.min(maxAugmentLevel(up), (hero.augmentLevels[up] || 1) + 2));
            else hero.gold += 500;
          });
          syncTeamGold(loser);
          rewards.push('随机海克斯 +2 级');
        }
        events.push({ type: 'guest', teamId: loser.id, text: `凯尔的护佑替 ${loser.name} 挡下战败扣血（守护 ${held} 回合）${rewards.length ? `，破碎奖励：${rewards.join('、')}` : ''}` });
      }
    }
    const beforeLoss = loser.hp;
    loser.hp = Math.max(0, loser.hp - lossApplied);
    // 千珏 · 羊灵：首次队伍生命归零时复活并回复至 15 点。
    if (hasGuest(t, 'guest_kindred') && loser.hp <= 0) {
      const tb = teamBook(loser);
      if ((tb.kindredPath || 'wolf') === 'lamb' && !tb.lambUsed) {
        tb.lambUsed = true;
        loser.hp = 15;
        events.push({ type: 'guest', teamId: loser.id, text: `千珏的羊灵庇护：${loser.name} 拒绝淘汰，队伍生命回复至 15 点` });
      }
    }
    loser.heroes.forEach((hero, heroIndex) => {
      const amount = Math.max(0, Math.round(teamEconomy(t, loser, heroIndex).goldOnLoss || 0));
      if (!amount) return;
      hero.gold += amount;
      events.push({ type: 'gold', teamId: loser.id, amount, text: `${hero.owner && hero.owner.name ? hero.owner.name : champNameOf(hero)} 因本回合战败获得 ${amount} 金币` });
    });
    syncTeamGold(loser);
    if (loser.hp <= 0 && loser.alive) {
      loser.alive = false;
      loser.eliminatedRound = t.round;
      loser.hpBeforeElimination = beforeLoss;
      events.push({ type: 'eliminate', teamId: loser.id, text: `${loser.name} 的队伍生命耗尽，被淘汰` });
    }
    // 主宾战后结算：阿塔坎击杀进度、洛克破碎强化、斯维因淘汰奖励、永恩 / 拉克丝 / 艾翁成长。
    if (!battle._guestOutcomeApplied) {
      battle._guestOutcomeApplied = true;
      const sideKills = (list) => (list || []).filter((unit) => unit && !unit.alive && !unit.isPet && !unit.isClone).length;
      const streakBonus = streakBefore >= 2 ? 2 : 0;
      if (hasGuest(t, 'guest_atakhan')) {
        atakhanProgress(t, teamA, sideKills(battle.enemies) + (teamA === winner ? streakBonus : 0), events);
        atakhanProgress(t, teamB, sideKills(battle.allies) + (teamB === winner ? streakBonus : 0), events);
      }
      settleBrokenAugments(t, winner, true, events);
      settleBrokenAugments(t, loser, false, events);
      if (hasGuest(t, 'guest_yone') && teamBook(winner).yonePath === 'hunter') {
        teamBook(winner).hunterWins = (teamBook(winner).hunterWins || 0) + 1;
      }
      if (hasGuest(t, 'guest_lux')) {
        teamBook(loser).luxCharge = Math.min(5, (teamBook(loser).luxCharge || 0) + 1);
        teamBook(winner).luxCharge = 0;
      }
      if (hasGuest(t, 'guest_ivern')) {
        teamBook(loser).bushes = Math.min(5, (teamBook(loser).bushes || 0) + 1);
      }
      settleSwainPostElimination(t, events);
    }
    // 任务型海克斯：战斗结束后按本场数据结算进度与奖励（每场战斗只结算一次）。
    if (!battle._taskProgressApplied) {
      battle._taskProgressApplied = true;
      (battle.allies || []).concat(battle.enemies || []).forEach((unit) => {
        const unitTeam = [teamA, teamB].find((entry) => entry.id === unit.teamId);
        const unitSlot = unitTeam && unitTeam.heroes[unit.slot];
        if (!unitTeam || !unitSlot) return;
        settleTaskBattle(t, unitTeam, unitSlot, unit, battle, unitTeam === winner, events);
      });
    }
    if (won) {
      const scavenger = winner.heroes.find((hero) => hero.augments.includes('aug_381'));
      if (scavenger) {
        const scavengerAugment = AUGMENT_BY_ID()['aug_381'] || {};
        const fallbackGold = Math.max(0, Math.round(Number(scavengerAugment.scavengerGold) || 1000));
        const candidates = loser.heroes.flatMap((sourceHero) => {
          ensureHeroProgress(sourceHero);
          const ownedNames = new Set(winner.heroes.flatMap((hero) => hero.augments)
            .map((id) => (AUGMENT_BY_ID()[id] || {}).name));
          return sourceHero.augments
            .map((id) => ({ id, sourceHero, augment: AUGMENT_BY_ID()[id] }))
            .filter(({ id, augment }) => augmentAllowedFor(augment, t)
              && !winner.heroes.some((hero) => hero.augments.includes(id))
              && !ownedNames.has(augment.name));
        });
        const eligible = U.shuffle(candidates).flatMap((candidate) => winner.heroes
          .filter((hero) => !hero.augments.includes(candidate.id)
            && !(candidate.augment.championIds && !candidate.augment.championIds.includes(hero.champId)))
          .map((hero) => ({ ...candidate, hero })));
        const stolen = U.pick(eligible);
        if (stolen) {
          const level = stolen.sourceHero.augmentLevels[stolen.id] || 1;
          stolen.sourceHero.augments.splice(stolen.sourceHero.augments.indexOf(stolen.id), 1);
          delete stolen.sourceHero.augmentLevels[stolen.id];
          stolen.sourceHero.sacrificeQuests = stolen.sourceHero.sacrificeQuests
            .filter((quest) => quest.augmentId !== stolen.id);
          ensureHeroProgress(stolen.hero);
          stolen.hero.augments.push(stolen.id);
          stolen.hero.augmentLevels[stolen.id] = level;
          stolen.hero.augmentSlots = Math.min(R.maxAugments,
            Math.max(stolen.hero.augmentSlots || 4, stolen.hero.augments.length));
          events.push({
            type: 'scavenger', teamId: winner.id, augmentId: stolen.id,
            text: `${winner.name} 战胜 ${loser.name}，拾取了海克斯【${stolen.augment.name}】`,
          });
        } else {
          scavenger.gold += fallbackGold;
          syncTeamGold(winner);
          events.push({ type: 'gold', teamId: winner.id, amount: fallbackGold, text: `${scavenger.name || champNameOf(scavenger)}【拾荒者】未找到可夺取的海克斯，获得 ${fallbackGold} 金币` });
        }
      }
    }
    creditBattleGold(battle, teamA, teamB, events);
    creditForgeIncome(t, teamA, events);
    creditForgeIncome(t, teamB, events);
    if (teamA.isPlayer || teamB.isPlayer) {
      const playerIsA = teamA.isPlayer;
      const playerWon = playerIsA ? won : !won;
      const playerTeamRef = playerIsA ? teamA : teamB;
      const opponentTeam = playerIsA ? teamB : teamA;
      t.history.push({
        round: t.round, won: playerWon, opponentId: opponentTeam.id, playerOpponentId: opponentTeam.id,
        loss: playerWon ? 0 : loss, hp: playerTeamRef.hp,
      });
    }
    return { won, winner, loser, loss };
  }

  // 以赛事回合为单位结算，含轮空。重看战报、观战和重复结算均不重复发放。
  function creditForgeIncome(t, team, events) {
    for (const hero of team.heroes) {
      const amount = hero.forgeMods?.roundEndGold || 0;
      if (!amount || hero.lastForgeIncomeRound === t.round) continue;
      hero.lastForgeIncomeRound = t.round;
      hero.gold += amount;
      events.push({ type: 'gold', teamId: team.id, amount, text: champNameOf(hero) + ' 的来财碎片发放 ' + amount + ' 金币' });
    }
    syncTeamGold(team);
  }

  // 战斗赏金记回各个击杀英雄的个人钱包。
  function creditBattleGold(battle, teamA, teamB, events) {
    const earned = battle.goldEarnedByHero || {};
    let ally = 0;
    let enemy = 0;
    [teamA, teamB].forEach((team) => {
      const amounts = earned[team.id] || {};
      let total = 0;
      Object.entries(amounts).forEach(([index, amount]) => {
        const hero = team.heroes[Number(index)];
        if (!hero) return;
        hero.gold = (Number(hero.gold) || 0) + rint(amount);
        total += rint(amount);
      });
      syncTeamGold(team);
      if (team === teamA) ally = total;
      else enemy = total;
      if (total > 0 && events) events.push({ type: 'gold', teamId: team.id, amount: total, text: `${team.name} 的英雄获得 ${total} 金币战斗赏金` });
    });
    return { ally, enemy };
  }

  function spectatorPairId(pair) {
    return pair.b ? [pair.a, pair.b].sort().join(':') : `${pair.a}:bye`;
  }

  function prepareSpectatorMatches(t, skipId) {
    if (Array.isArray(t.spectatorMatches)) return t.spectatorMatches;
    t.spectatorMatches = t.matchups
      .filter((pair) => pair.a !== skipId && pair.b !== skipId)
      .map((pair) => {
        const first = teamById(t, pair.a);
        if (!pair.b) {
          if (first) {
            first.byeCount = (first.byeCount || 0) + 1;
            creditForgeIncome(t, first, []);
          }
          return {
            id: spectatorPairId(pair), a: pair.a, b: null,
            aName: first ? first.name : pair.a, bName: '轮空',
            winner: pair.a, bye: true, resolved: true, rounds: 0, battle: null,
          };
        }
        const second = teamById(t, pair.b);
        if (!first || !second || !first.alive || !second.alive) return null;
        const battle = beginFight(t, first, second);
        battle.spectator = true;
        return {
          id: spectatorPairId(pair), a: pair.a, b: pair.b,
          aName: first.name, bName: second.name,
          winner: null, bye: false, resolved: false, rounds: 0, battle,
        };
      }).filter(Boolean);
    return t.spectatorMatches;
  }

  function simulateOtherMatches(t, skipId) {
    return prepareSpectatorMatches(t, skipId);
  }

  // 玩家对局进行时，其他队伍的对局同步推进；每一步让每场未结束的观战对局走一个英雄回合。
  // 若玩家战斗结束时其他对局已全部完成，resolvePlayerBattle 会直接结算；否则进入观战。
  function advanceSpectatorMatches(t, steps = 1) {
    const matches = t && Array.isArray(t.spectatorMatches) ? t.spectatorMatches : [];
    matches.forEach((match) => {
      if (!match || match.resolved || match.bye || !match.battle) return;
      const battle = match.battle;
      let guard = 0;
      while (guard < steps && !battle.result) {
        const hero = Combat.activeHeroOf(battle);
        if (!hero) break;
        if (hero.alive) runAIHeroTurn(battle, hero);
        if (!battle.result) Combat.advanceTurn(battle);
        guard += 1;
      }
      if (battle.result) {
        battle.phase = 'done';
        resolveSpectatorBattle(t, battle);
      }
    });
    return matches;
  }

  function startSpectatorBattle(t, matchId) {
    const matches = t && Array.isArray(t.spectatorMatches) ? t.spectatorMatches : [];
    const match = matches.find((entry) => entry.id === matchId);
    if (!match || match.bye || !match.battle) return null;
    match.battle.spectator = true;
    match.battle.playerHero = null;
    state().battle = match.battle;
    return match.battle;
  }

  function resolveSpectatorBattle(t, battle) {
    if (!t || !battle) return { ok: false, reason: '观战对局不存在' };
    const match = (t.spectatorMatches || []).find((entry) => entry.battle === battle);
    if (!match) return { ok: false, reason: '没有找到这场观战对局' };
    if (match.resolved) return { ok: true, match };
    if (!battle.result) return { ok: false, reason: '观战对局尚未结束' };
    const first = teamById(t, match.a);
    const second = teamById(t, match.b);
    const outcome = applyOutcome(t, battle, first, second, []);
    match.winner = outcome.winner.id;
    match.rounds = battle.round;
    match.resolved = true;
    return { ok: true, match };
  }

  function finishSpectatorRound(t) {
    if (!t || !t.pendingRoundResult) return { ok: false, reason: '本回合尚未进入观战结算' };
    const matches = t.spectatorMatches || [];
    if (matches.some((match) => !match.resolved)) {
      return { ok: false, reason: '先完成其他队伍的对局' };
    }
    finalizeRound(t);
    const pending = t.pendingRoundResult;
    const others = matches.map(({ a, b, aName, bName, winner, rounds, bye }) => (
      { a, b, aName, bName, winner, rounds, bye }
    ));
    const result = buildResult(t, pending.battle, pending.events, {
      won: pending.won, bye: pending.bye, opponent: pending.opponent, others,
    });
    if (pending.goldFromKills != null) result.goldFromKills = pending.goldFromKills;
    const playerRow = result.standings.find((row) => row.isPlayer);
    if (Arena.awardRoundPrestige) {
      result.prestige = Arena.awardRoundPrestige(t.id, t.round, playerRow ? playerRow.rank : 6);
    }
    t.lastResolvedRound = t.round;
    t.lastResult = result;
    t.pendingRoundResult = null;
    state().lastResult = result;
    return { ok: true, result };
  }

  function loadoutSnapshot(team, side) {
    return (team?.heroes || []).map((slot, index) => ({
      side, index, slot: index, uid: `${team.id}-${index}`,
      champId: slot.champId, name: champNameOf(slot),
      items: (slot.items || []).slice(), prismatic: slot.prismatic || null,
      augments: (slot.augments || []).slice(), augmentLevels: { ...slot.augmentLevels },
      forgeBlade: Boolean(slot.forgeBlade || slot.forgeAmps?.length),
      matchStats: { ...slot.matchStats },
    }));
  }

  function buildResult(t, battle, events, extra) {
    const me = playerTeam(t);
    const opponent = extra.opponent;
    const over = checkTournamentOver(t);
    const standings = buildStandings(t);
    return {
      tournamentId: t.id,
      won: extra.won, bye: Boolean(extra.bye), draw: false,
      round: t.round, loss: extra.won ? 0 : A.lossFor(t.round),
      battle: battle ? Combat.battleSummary(battle) : { result: null, reason: '', round: 0, gold: 0, heroes: [] },
      arena: battle ? battle.arena : null,
      events,
      // 只统计真正完成的复活（reviveDone）；发起与中断的记录不计数
      revives: battle ? battle.log.filter((entry) => entry.tone === 'revive' && entry.tag === 'reviveDone').map((entry) => entry.text) : [],
      opponent: {
        id: opponent.id, name: opponent.name, glyph: opponent.glyph, color: opponent.color,
        hp: opponent.hp, maxHp: A.HP_START, alive: opponent.alive, wins: opponent.wins, losses: opponent.losses,
      },
      historySnapshot: {
        allies: loadoutSnapshot(me, 'ally'),
        enemies: loadoutSnapshot(opponent, 'enemy'),
      },
      player: {
        hp: me.hp, maxHp: A.HP_START, alive: me.alive, gold: me.heroes[0].gold, teamGold: me.gold,
        wins: me.wins, losses: me.losses, teamName: me.name,
      },
      others: extra.others || [],
      standings,
      over,
      place: t.place,
      champion: t.champion || null,
      championName: t.championName || '',
      nextPlan: over ? null : A.roundPlan(t.round + 1),
    };
  }

  function resolvePlayerBattle(t, battle) {
    const me = playerTeam(t);
    if (t.lastResolvedRound === t.round && t.lastResult) return t.lastResult;
    if (t.pendingRoundResult) return t.pendingRoundResult.preview;
    const opponent = teamById(t, battle.opponentTeamId) || t.teams.find((team) => team !== me);
    const events = [];
    const outcome = applyOutcome(t, battle, me, opponent, events);
    const goldFromKills = rint(((battle.goldEarnedByHero || {})[me.id] || {})[0] || 0);
    const others = simulateOtherMatches(t, me.id);
    const preview = buildResult(t, battle, events, { won: outcome.won, opponent, others });
    preview.goldFromKills = goldFromKills;
    t.pendingRoundResult = {
      battle, events, won: outcome.won, opponent, goldFromKills, preview, bye: false,
    };
    if (!others.some((match) => !match.resolved)) return finishSpectatorRound(t).result;
    return preview;
  }

  function resolveBye(t) {
    const me = playerTeam(t);
    if (t.lastResolvedRound === t.round && t.lastResult) return t.lastResult;
    if (t.pendingRoundResult) return t.pendingRoundResult.preview;
    me.byeCount = (me.byeCount || 0) + 1;
    const opponent = { id: 'bye', name: '轮空', glyph: '·', color: '#7a8a99', hp: 0, maxHp: A.HP_START, alive: true, wins: 0, losses: 0 };
    const events = [];
    creditForgeIncome(t, me, events);
    t.history.push({ round: t.round, won: null, opponentId: null, playerOpponentId: null, loss: 0, hp: me.hp, bye: true });
    const others = simulateOtherMatches(t, me.id);
    const preview = buildResult(t, null, events, { won: null, bye: true, opponent, others });
    preview.won = null;
    t.pendingRoundResult = {
      battle: null, events, won: null, opponent, goldFromKills: null, preview, bye: true,
    };
    if (!others.some((match) => !match.resolved)) return finishSpectatorRound(t).result;
    return preview;
  }

  // 同时出局也要为每支小队分配独立的名次。
  function updatePlaces(t) {
    for (const row of buildStandings(t)) {
      const team = teamById(t, row.id);
      if (!row.alive || t.phase === 'over') team.place = row.rank;
      if (row.isPlayer && team.place != null) t.place = row.rank;
    }
  }

  function finalizeRound(t) {
    const alive = aliveTeams(t);
    const me = playerTeam(t);
    if (alive.length <= 1) {
      const champ = alive[0] || null;
      t.champion = champ ? champ.id : null;
      t.championName = champ ? champ.name : '无';
      if (champ) {
        champ.place = 1;
        if (champ.isPlayer) t.place = 1;
      }
      t.phase = 'over';
    }
    if (!me.alive) t.phase = 'over';
    updatePlaces(t);
  }

  function checkTournamentOver(t) {
    return t.phase === 'over' || aliveTeams(t).length <= 1 || !playerTeam(t).alive;
  }

  function finishRoundForPlayer(t) {
    if (t && t.pendingRoundResult) return null;
    if (!t || t.phase === 'over' || t.lastResolvedRound !== t.round || t.lastAdvancedRound === t.round) return null;
    t.lastAdvancedRound = t.round;
    t.round += 1;
    return startRound(t);
  }

  function requestSurrender(t) {
    if (!t || t.phase === 'over') return { ok: false, reason: '这场斗魂已经结束' };
    if (t.round <= 4) return { ok: false, reason: '前四回合不能投降' };
    const team = playerTeam(t);
    const votes = team.heroes.map((hero, index) => {
      const agrees = index === 0 || team.hp <= A.HP_START * 0.4 || team.losses > team.wins;
      return {
        name: hero.owner && hero.owner.name ? hero.owner.name : (index === 0 ? '你' : 'AI 队友'),
        agrees,
      };
    });
    if (!votes.every((vote) => vote.agrees)) {
      return { ok: false, reason: '队友没有全票同意，队伍将继续比赛', votes };
    }
    return { ok: true, result: applySurrenderOutcome(t, team, '队伍一致同意投降'), votes };
  }

  function applySurrenderOutcome(t, team, reasonText) {
    const battle = t.battle;
    const opponent = battle && teamById(t, battle.opponentTeamId);
    const summary = battle?.stats ? Combat.battleSummary(battle) : { result: null, round: 0, gold: 0, heroes: [] };
    summary.reason = reasonText || '队伍投票同意投降';
    addMatchStats(t, summary.heroes, team, opponent);
    team.alive = false;
    team.surrendered = true;
    team.eliminatedRound = t.round;
    team.hpBeforeElimination = team.hp;
    t.phase = 'over';
    updatePlaces(t);
    const standings = buildStandings(t);
    const result = {
      tournamentId: t.id, historySnapshot: { allies: loadoutSnapshot(team, 'ally'), enemies: loadoutSnapshot(opponent, 'enemy') },
      over: true, surrendered: true, won: false, bye: false, draw: false,
      round: t.round, loss: 0, place: team.place, standings, events: [], others: [],
      battle: summary,
      player: {
        hp: team.hp, maxHp: A.HP_START, alive: false, gold: team.heroes[0].gold, teamGold: team.gold,
        wins: team.wins, losses: team.losses, teamName: team.name,
      },
      opponent: opponent ? { id: opponent.id, name: opponent.name } : null, arena: battle?.arena || null, champion: null, championName: '',
    };
    if (Arena.awardRoundPrestige) {
      const meRow = standings.find((row) => row.isPlayer);
      result.prestige = Arena.awardRoundPrestige(t.id, t.round, meRow ? meRow.rank : 6);
    }
    t.lastResult = result;
    state().lastResult = result;
    return result;
  }

  function surrenderBlocked(t) {
    if (!t) return false;
    const team = playerTeam(t);
    return Boolean(team && Number.isFinite(Number(team.surrenderBlockedRound)) && t.round <= Number(team.surrenderBlockedRound));
  }

  // 新投降表决：3 人队每人一票，同意票达到一半及以上（≥2）通过；
  // 倒计时 10 秒，未选择视为不同意；未通过后本回合冷却，下一回合恢复可申请。
  function startSurrenderVote(t, initiator = 0) {
    if (!t || t.phase === 'over') return { ok: false, reason: '这场斗魂已经结束' };
    if (t.round <= 4) return { ok: false, reason: '前四回合不能投降' };
    if (surrenderBlocked(t)) return { ok: false, reason: '投降申请未通过，下一回合才能再次申请', cooldown: true };
    if (t.surrenderVote && !t.surrenderVote.resolved) return { ok: true, vote: t.surrenderVote, resumed: true };
    const team = playerTeam(t);
    const seats = humanSeatsOf(t, team);
    if (!seats.includes(initiator)) return { ok: false, reason: '无效的发起席位' };
    // 发起人自动投同意，其余真人独立表态。保留人机默认同意的规则。
    const votes = team.heroes.map((hero, index) => {
      const human = seats.includes(index);
      return {
        index,
        kind: index === 0 ? 'player' : human ? 'online' : 'ai',
        name: index === 0 ? '你' : (hero.owner && hero.owner.name ? hero.owner.name : 'AI 队友'),
        vote: human && index !== initiator ? null : true,
      };
    });
    const vote = {
      initiator, id: `sv_${Date.now()}`, startedAt: Date.now(), expiresAt: Date.now() + 10000,
      votes, threshold: Math.ceil(team.heroes.length / 2), resolved: false, result: null,
    };
    t.surrenderVote = vote;
    return { ok: true, vote };
  }

  function finalizeSurrenderVote(t, expired = false) {
    const vote = t && t.surrenderVote;
    if (!vote) return { ok: false, reason: '当前没有进行中的投降表决' };
    if (vote.resolved && vote.result) return vote.result;
    vote.votes.forEach((member) => { if (member.vote == null) member.vote = false; });
    const team = playerTeam(t);
    const total = vote.votes.length;
    const yes = vote.votes.filter((member) => member.vote === true).length;
    const passed = yes * 2 >= total;
    vote.resolved = true;
    vote.expired = Boolean(expired);
    vote.yes = yes;
    vote.total = total;
    vote.passed = passed;
    if (passed) {
      const result = applySurrenderOutcome(t, team, `队伍投票同意投降（${yes}/${total}）`);
      vote.result = { ok: true, passed: true, votes: vote.votes, yes, total, result };
    } else {
      team.surrenderBlockedRound = t.round;
      vote.result = {
        ok: false, passed: false, votes: vote.votes, yes, total, cooldown: true,
        reason: `投降表决未通过（${yes}/${total} 同意），下一回合才能再次申请`,
      };
    }
    return vote.result;
  }

  function castSurrenderVote(t, agrees, heroIndex = 0) {
    const vote = t && t.surrenderVote;
    if (!vote || vote.resolved) return { ok: false, reason: '当前没有进行中的投降表决' };
    if (Date.now() >= vote.expiresAt) return finalizeSurrenderVote(t, true);
    const mine = vote.votes.find(member => member.index === heroIndex);
    if (!mine || mine.vote != null || typeof agrees !== 'boolean') {
      return { ok: false, locked: true, reason: '本次表决已锁定' };
    }
    mine.vote = agrees;
    // 联机时所有真人席位都表态后才结算；只投了一部分时保持表决进行中，等待其他真人和倒计时。
    const team = playerTeam(t);
    const humanSeats = humanSeatsOf(t, team);
    if (humanSeats.length > 1) {
      const allVoted = humanSeats.every((index) => {
        const member = vote.votes.find((entry) => entry.index === index);
        return member && member.vote != null;
      });
      if (!allVoted) return { ok: true, pending: true, vote, votes: vote.votes };
    }
    return finalizeSurrenderVote(t, false);
  }

  function confirmRound(t) {
    const plan = t.plan || A.roundPlan(t.round);
    if (plan.vote && t.cityVote && !t.cityVote.done) {
      const result = confirmCityVote(t);
      if (!result.ok) return result;
    }
    if (plan.augment && t.augment && !t.augment.picked) {
      return { ok: false, reason: '先选择一个海克斯强化', step: 'augment' };
    }
    if (plan.prismatic && t.prismatic && !t.prismatic.done) {
      return { ok: false, reason: '先选择一件棱彩装备', step: 'prismatic' };
    }
    if (t.bonusAugment && !t.bonusAugment.picked) {
      return { ok: false, reason: '先选择额外海克斯强化', step: 'augment' };
    }
    if (plan.craft && t.craft && !t.craft.picked) {
      return { ok: false, reason: '先完成制作阶段的碎片选择', step: 'craft' };
    }
    if (t.shop && t.shop.forge && t.shop.forge.pending) {
      return { ok: false, reason: '先领取已购买的属性锻造器', step: 'shop' };
    }
    if (t.shop && t.shop.randomOffers && t.shop.randomOffers.pending) {
      return { ok: false, reason: '先完成随机装备锻造器的三选一', step: 'shop' };
    }
    return { ok: true, plan };
  }

  function buildStandings(t) {
    const over = checkTournamentOver(t);
    const rows = t.teams.map(team => ({
      rank: 0, id: team.id, name: team.name, glyph: team.glyph, color: team.color, isPlayer: team.isPlayer,
      hp: team.alive ? team.hp : 0, maxHp: A.HP_START, wins: team.wins, losses: team.losses, alive: team.alive,
      hpBeforeElimination: team.hpBeforeElimination || 0, surrendered: Boolean(team.surrendered),
      eliminatedRound: team.eliminatedRound, place: team.place == null ? null : team.place,
      heroes: over
        ? loadoutSnapshot(team, team.isPlayer ? 'ally' : 'enemy')
        : team.heroes.map((slot, slotIndex) => ({ name: champNameOf(slot), champId: slot.champId, index: slotIndex })),
    }));
    rows.sort((a, b) => {
      if (a.alive !== b.alive) return a.alive ? -1 : 1;
      if (!a.alive && a.eliminatedRound !== b.eliminatedRound) return b.eliminatedRound - a.eliminatedRound;
      if (a.hp !== b.hp) return b.hp - a.hp;
      if (!a.alive && a.hpBeforeElimination !== b.hpBeforeElimination) return b.hpBeforeElimination - a.hpBeforeElimination;
      if (a.wins !== b.wins) return b.wins - a.wins;
      return 0; // 稳定排序保留队伍初始顺序。
    });
    rows.forEach((row, index) => {
      row.rank = index + 1;
      if (!row.alive || t.phase === 'over') row.place = row.rank;
    });
    return rows;
  }

  // 玩家出局后：把剩余对局快速跑完，决出冠军与最终名次
  function autoPrepForAll(t) {
    if (t.cityVote && !t.cityVote.done) confirmCityVote(t);
    if (t.prismatic && !t.prismatic.done) {
      const hero = playerTeam(t).heroes[0];
      const itemId = bestPrismaticForHero(hero, t.prismatic.offers);
      if (itemId) choosePrismaticItem(t, itemId);
    }
    if (t.augment && !t.augment.picked) {
      const aug = t.augment;
      if (!aug.tier) chooseAugmentTier(t, weightedTier(A.tierWeights(t.round)));
      pickTeamAugment(t, playerTeam(t), playerTeam(t).heroes[0], aug, false);
    }
    if (t.bonusAugment && !t.bonusAugment.picked) {
      const aug = t.bonusAugment;
      pickTeamAugment(t, playerTeam(t), playerTeam(t).heroes[0], aug, false);
    }
    if (t.craft && !t.craft.picked) {
      const me = playerTeam(t);
      const choice = t.craft.options.includes('prismatic-stat') ? 'prismatic-stat' : t.craft.options[0];
      const result = chooseCraftPlan(t, choice, me.heroes[0].augments[0]);
      if (result.ok && choice === 'prismatic-stat') chooseCraftShard(t, t.craft.offers[0], 0);
    }
    aiPickAugments(t);
    aiBuyItems(t);
  }

  function aiBuyItems(t) {
    const scorer = AI();
    if (!t.shop) return;
    if (t.shop.aiPurchasesDone) return;
    t.shop.aiPurchasesDone = true;
    t.teams.filter((team) => team.alive).forEach((team) => {
      team.heroes.forEach((hero, index) => {
        if (team.isPlayer && isHumanSeat(t, team, index)) return;
        ensureHeroProgress(hero);
        while (!hero.forgeBlade && hero.items.length < heroItemCapacity(hero)) {
          if (!Array.isArray(hero.shopOffers) || !hero.shopOffers.length) {
            hero.shopOffers = drawShopItems(t.round === 1 ? 'start' : 'completed', hero);
          }
          const ranked = hero.shopOffers.filter((id) => !hero.items.includes(id))
            .map((id) => ITEM_BY_ID()[id])
            .filter((item) => item && itemCostFor(team, item, t, index) <= hero.gold)
            .map((item) => ({ item, score: scorer ? scorer.scoreItemForHero(hero, item) : 1 }))
            .sort((a, b) => b.score - a.score);
          const selected = ranked[0];
          if (!selected) break;
          hero.gold -= itemCostFor(team, selected.item, t, index);
          hero.items.push(selected.item.id);
          hero.shopBought = (hero.shopBought || 0) + 1;
          hero.shopOffers = drawShopItems(t.round === 1 ? 'start' : 'completed', hero);
          if (team.isPlayer) t.shop.bought += 1;
        }
        if (!Array.isArray(hero.juices)) hero.juices = [];
        while (hero.juices.length < A.JUICES.length) {
          const owned = new Set(hero.juices.map((juice) => juice.id));
          const choices = A.JUICES.filter((juice) => !owned.has(juice.id)).flatMap((juice) => {
            if (!juice.choices) return [{ juice, choice: null, mods: juice.mods }];
            return Object.entries(juice.choices).map(([choice, entry]) => ({
              juice, choice, mods: entry.mods,
            }));
          });
          const selected = choices.map((entry) => ({
            ...entry,
            cost: shopPrice(team, entry.juice.cost, t, index),
            score: scorer
              ? scorer.scoreItemForHero(hero, { tier: 'consumable', mods: entry.mods, tags: [], name: entry.juice.name })
              : 1,
          })).filter((entry) => entry.cost <= hero.gold)
            .sort((a, b) => b.score - a.score)[0];
          if (!selected) break;
          hero.gold -= selected.cost;
          hero.juices.push({ id: selected.juice.id, choice: selected.choice });
          hero.shopBought = (hero.shopBought || 0) + 1;
        }
        let forgeGuard = 0;
        const forgeCost = shopPrice(team, A.STAT_ANVIL_PRICE, t, index);
        while (hero.gold >= forgeCost && forgeGuard < 10) {
          forgeGuard += 1;
          const pending = paidForgeOffers(hero);
          const best = pending.offers.map((id) => forgeOption(pending, id, team))
            .filter(Boolean)
            .sort((first, second) => (second.ampPct || 0) - (first.ampPct || 0) || (
              (scorer ? scorer.scoreItemForHero(hero, { tier: 'legendary', mods: second.mods }) : 0)
              - (scorer ? scorer.scoreItemForHero(hero, { tier: 'legendary', mods: first.mods }) : 0)
            ))[0];
          if (!best) break;
          hero.gold -= forgeCost;
          applyForgeShard(team, best, index);
        }
      });
      syncTeamGold(team);
    });
  }

  function simulateToEnd(t) {
    let guard = 0;
    while (aliveTeams(t).length > 1 && guard < 40) {
      guard += 1;
      t.round += 1;
      startRound(t);
      autoPrepForAll(t);
      t.matchups.forEach((pair) => {
        const a = pair.a ? teamById(t, pair.a) : null;
        if (!a || !a.alive || !pair.b) return;
        const b = teamById(t, pair.b);
        if (!b || !b.alive) return;
        const battle = autoBattle(beginFight(t, a, b));
        applyOutcome(t, battle, a, b, []);
      });
      finalizeRound(t);
      if (t.phase === 'over') break;
    }
    return buildStandings(t);
  }

  // 平衡性检查用的随机 3v3（不依赖进行中的赛事）
  function simulateRandomBattle(round, items) {
    const used = new Set();
    const a = createTeam({ id: 'simA', name: '模拟 A', glyph: 'a', color: '#ffffff', power: 1 }, used);
    const b = createTeam({ id: 'simB', name: '模拟 B', glyph: 'b', color: '#ffffff', power: 1 }, used);
    if (items) {
      const legendary = shopPool('completed');
      [a, b].forEach((team) => team.heroes.forEach((slot) => {
        slot.items = [U.pick(legendary).id];
        slot.prismatic = U.pick(PRISMATICS()).id;
      }));
    }
    const ctx = { round: round || 1, cityIds: [], cityHistory: [], arenaMapId: null, lastArenaMapId: null };
    ctx.arenaMapId = pickArenaMap(ctx);
    return autoBattle(beginFight(ctx, a, b));
  }

  /* ======================================================================
     10. 导出
     ====================================================================== */
  global.ArenaEngine = {
    createTournament,
    startRound,
    roundPlan: (round) => A.roundPlan(round),
    playerTeam, teamById, aliveTeams, heroLevel,
    humanSeatsOf, cityVoteAllVoted,
    chooseCityForTeam, castCityVote, revealCityVote, cityTally, confirmCityVote, votedFor, cityEffects, cityModsFor,
    pendingGuestChoices, chooseGuestChoice, guestTahmAvailable, tahmDeal, ornnShopInfo, buyOrnnPrismatic, pickGreedAugment, pickBrokenAugment,
    choosePrismaticItem, rerollPrismaticOption,
    augmentPool, rollAugmentOffers, chooseAugmentTier, rerollAugment, pickAugment, pickAugmentLevel, pickAugmentAnvil,
    pickBonusAugment, grantAugment, beginAugmentReplacement,
    maxAugmentLevel, removeAugmentForLevels, canDiscardAugmentForLevels,
    teamEconomy, shopPool, drawShopItems, basePrice, itemSalePrice, shopPrice, anvilPrice, juicePrice, potionPrice, itemCostFor, purchaseLimit, rerollCost, rerollShop,
    shopCatalog, shopCatalogByRole, SHOP_ROLES, SHOP_ROLE_IDS, itemRoles,
    SUMMONER_CARDS: (D.ARENA && D.ARENA.SUMMONER_CARDS) || {},
    buyCatalogItem, shopRandomOffers, openRandomShopOffers, chooseRandomShopOffer, cancelRandomShopOffers, rerollShopRandomOffer, rerollShopRandomOffers, buyRandomOffer,
    buyItem, sellItem, undoSellItem, sellRefund, buyJuice, buyPotion, isBootsItem, heroHasBoots,
    buyForgeAnvil, chooseForgeShard, forgeSummary, forgeOption,
    rollForgeShards, ensureForge, applyForgeShard, chooseCraftPlan, chooseCraftShard,
    teamForgeAmps,
    teamHeroStats,
    buildTeamHeroes, beginFight, startPlayerBattle, arenaOf,
    runAIHeroTurn, autoBattle,
    applyOutcome, resolvePlayerBattle, resolveBye, simulateOtherMatches, advanceSpectatorMatches,
    startSpectatorBattle, resolveSpectatorBattle, finishSpectatorRound,
    confirmRound, finishRoundForPlayer, requestSurrender, startSurrenderVote, castSurrenderVote, finalizeSurrenderVote, surrenderBlocked, checkTournamentOver, buildStandings, simulateToEnd, autoPrepForAll, aiBuyItems,
    simulateRandomBattle,
    pushTournamentLog: (t, text, tone) => log(t, text, tone),
    tierWeights: (round) => A.tierWeights(round),
    lossFor: (round) => A.lossFor(round),
    // 任务型海克斯与装备栏扩展的查询/调试入口
    syncHeroTasks, taskStatus, deliverTaskItem, heroItemCapacity, recordTaskEvent, settleTaskBattle,
    heroOwnsItem, flushPendingTaskItems,
  };
})(window);
