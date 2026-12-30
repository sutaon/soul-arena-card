/* ==========================================================================
   斗魂牌局 · SOUL ARENA v2 — 战斗核心
   3v3 卡牌战斗：真实英雄面板、护甲/魔抗减伤、状态、海克斯/装备触发器。
   ========================================================================== */
(function (global) {
  'use strict';

  const Arena = global.Arena;
  const D = global.ArenaData;
  const U = Arena.util;
  const R = D.RULES;

  const ITEMS = () => D.ITEMS || [];
  const ITEM_BY_ID = () => D.ITEM_BY_ID || {};
  const CITY_BY_ID = () => D.CITY_STATE_BY_ID || {};
  const CHAMPIONS = () => D.CHAMPIONS || {};

  const clamp = U.clamp;
  const round = (n) => Math.max(0, Math.round(n));
  // 数据层混用「百分点 (15)」与「小数 (0.15)」，统一成小数
  const ratio = (value) => {
    if (value == null) return 0;
    return Math.abs(value) > 1.5 ? value / 100 : value;
  };

  // 每一层百分比减伤只作用于上一层剩余的伤害。上限也避免面板四舍五入到 100%。
  function stackReduction(current, added) {
    return Math.min(0.9999, 1 - (1 - (current || 0)) * (1 - clamp(ratio(added), 0, 0.9999)));
  }

  const KILL_GOLD = (D.ARENA && D.ARENA.KILL_GOLD) || 250;
  const SUMMONER_CARDS = () => (D.ARENA && D.ARENA.SUMMONER_CARDS) || {};

  /* ======================================================================
     1. 英雄实例
     ====================================================================== */

  function statusBag() {
    const bag = {};
    D.STATUS_KEYS.forEach((key) => { bag[key] = 0; });
    return bag;
  }

  function championOf(id) {
    return CHAMPIONS()[id] || CHAMPIONS()[D.CHAMPION_ORDER[0]];
  }

  function makeHero(champId, options = {}) {
    const champ = championOf(champId);
    const level = options.level || R.startLevel;
    // 兼容旧战斗快照用同一 ID 的副本表示等级。每枚强化始终只注册一次。
    const copies = {};
    for (const id of options.augments || []) copies[id] = (copies[id] || 0) + 1;
    const augmentLevels = {};
    for (const id of Object.keys(copies)) {
      augmentLevels[id] = D.ARENA.augmentAtLevel(id, options.augmentLevels?.[id] || copies[id])?.level || 1;
    }
    const hero = {
      uid: options.uid || U.uid('h'),
      champId: champ.id,
      champ,
      name: champ.name,
      side: options.side || 'ally',
      teamId: options.teamId || 'player',
      slot: options.slot == null ? 0 : options.slot,
      isPlayer: Boolean(options.isPlayer),
      owner: options.owner || null,   // 队友的身份：{ name, avatar, kind }，用于界面标注
      profile: options.profile || null, // 出牌性格；缺省时由 ai.js 按队伍推断
      level,
      items: (options.items || []).slice(),
      prismatic: options.prismatic || null,
      juices: (options.juices || []).map((juice) => ({ ...juice })),
      potions: {
        health: Math.max(0, Number(options.potions && options.potions.health) || 0),
        mana: Math.max(0, Number(options.potions && options.potions.mana) || 0),
      },
      augments: Object.keys(copies), augmentLevels,
      cityMods: options.cityMods || null,
      forgeMods: options.forgeMods || null,   // 锻体积累的固定属性
      taskState: options.taskState ? JSON.parse(JSON.stringify(options.taskState)) : null, // 任务型海克斯进度与奖励
      combatTaskStats: { takedowns: 0, healShield: 0, skillHits: 0, skillCasts: 0 },
      forgeAmps: options.forgeAmps || null,   // 碎片之刃的全属性增幅
      forgeCount: Number(options.forgeCount) || 0,
      forgeAmpAt: Number(options.forgeAmpAt) || 0,
      forgeBlade: Boolean(options.forgeBlade),
      debugStats: options.debugStats ? { ...options.debugStats } : null, // 内置修改器的最终属性覆盖
      feast: { stacks: Math.max(0, Number(options.feast?.stacks) || 0), hp: Math.max(0, Number(options.feast?.hp) || 0) },
      statuses: statusBag(),
      statusMeta: {},          // taunt 来源等
      buffs: [],
      flags: {},
      triggerCounts: {},
      alive: true,
      downed: false,
      mana: 0,
      maxMana: 0,
      power: 0,
      maxPower: 0,
      powerPerRound: 0,
      hand: [],
      drawPile: [],
      discardPile: [],
      shield: 0,
      magicShield: 0,
      hp: 1,
      maxHp: 1,
      basicUsed: false,
      acted: false,
    };
    if (hero.prismatic && !hero.items.includes(hero.prismatic)) hero.items.push(hero.prismatic);
    hero.prismatic = null;
    recomputeStats(hero, { full: true });
    hero.hp = hero.maxHp;
    hero.mana = hero.maxMana;
    return hero;
  }

  // 「升级：XX」类海克斯需要持有对应成装才生效（requiresItem 由 data-arena 绑定）。
  function augmentActiveForHero(hero, aug) {
    if (!aug) return false;
    if (aug.requiresItem && !(hero.items || []).includes(aug.requiresItem)) return false;
    return true;
  }

  // 同一属性可能同时来自以小数和以百分点标注的装备、海克斯及碎片。
  const RATIO_MODS = new Set(['dmgAmp', 'physAmp', 'magicAmp', 'armorPenPct', 'magicPenPct',
    'hpPct', 'apPct', 'adPct', 'armorPct', 'mrPct', 'allStatsPct', 'hpRegenPct',
    'shieldPower', 'healPower', 'lowHpAmp']);
  // 22 前缀为竞技场副本 ID，与基础装备 ID 在任务/消耗逻辑中视为同一件装备。
  const baseItemId = (id) => {
    const s = String(id == null ? '' : id);
    return /^22\d{4}$/.test(s) ? s.slice(2) : s;
  };
  const sameItemId = (a, b) => String(a) === String(b) || baseItemId(a) === baseItemId(b);
  function mergedMods(hero) {
    const mods = {};
    const add = (source, scaleFactor = 1) => {
      if (!source) return;
      Object.keys(source).forEach((key) => {
        if (key === 'teamAura' || key === 'enemyAura') return;
        const value = source[key];
        if (key === 'thornsScale' && value && typeof value === 'object') {
          mods.thornsScale = mods.thornsScale || {};
          Object.keys(value).forEach((stat) => {
            mods.thornsScale[stat] = (mods.thornsScale[stat] || 0) + value[stat] * scaleFactor;
          });
        }
        if (key === 'dmgReducePct' || key === 'dmgReduceCrit') {
          mods[key] = stackReduction(mods[key], value);
          return;
        }
        if (typeof value === 'number') {
          let normalized = RATIO_MODS.has(key) ? ratio(value) : value;
          if (scaleFactor !== 1) normalized *= scaleFactor;
          mods[key] = (mods[key] || 0) + normalized;
        } else if (typeof value === 'boolean') mods[key] = mods[key] || value;
        else if (value != null) mods[key] = value;
      });
    };
    add(hero.champ.passive && hero.champ.passive.mods);
    const taskState = hero.taskState || {};
    const masterwork = Boolean(taskState.aug_333 && taskState.aug_333.completed && taskState.aug_333.masterwork);
    const boostTask = taskState.aug_1337 && taskState.aug_1337.completed ? taskState.aug_1337.itemBoostId : null;
    hero.items.forEach((itemId) => {
      const item = ITEM_BY_ID()[itemId];
      if (item) {
        let factor = 1;
        if (masterwork) factor *= 1.25;
        if (boostTask && sameItemId(itemId, boostTask)) factor *= 1.25;
        add(item.mods, factor);
        // 装备英雄共鸣已移除：装备只提供自身属性与效果。
      }
    });
    if (hero.prismatic) {
      const prism = ITEM_BY_ID()[hero.prismatic];
      if (prism) add(prism.mods, masterwork ? 1.25 : 1);
    }
    hero.augments.forEach((augId) => {
      const aug = D.ARENA.augmentAtLevel(augId, hero.augmentLevels?.[augId]);
      if (aug && augmentActiveForHero(hero, aug)) add(aug.mods);
      const task = taskState[augId];
      if (task && task.completed && task.rewardMods) add(task.rewardMods);
    });
    if (hero.cityMods) add(hero.cityMods);
    if (hero.forgeMods) add(hero.forgeMods);
    (hero.juices || []).forEach((juice) => {
      const data = D.ARENA && D.ARENA.JUICE_BY_ID && D.ARENA.JUICE_BY_ID[juice.id];
      const selected = data && (juice.choice ? data.choices[juice.choice] : data);
      if (selected) {
        add(selected.mods);
        // 榨汁机（aug_242）：饮品额外提供对应属性增幅。
        if (mods.juiceBoost) {
          if (juice.id === '2142') add(juce.choice === 'ad' ? { adPct: 10 } : { apPct: 10 });
          else if (juice.id === '2143') add({ hpPct: 10 });
        }
      }
    });
    return mods;
  }

  /* ----------------------------------------------------------------------
     攻击特效（on-hit）分类
     只有「普通攻击命中时携带」的效果会被攻击特效再次触发：
       - 无条件/条件命中类（目标残血、目标带状态、自身残血等）的 basicAttack 触发器；
       - 每 N 次普攻计数器、首次普攻、概率再攻击等属于“普攻计数/攻击动作”效果，不在此列。
     attackEffectCarry 表示该触发器本身会产生一次攻击特效，用来避免自我递归。
     ---------------------------------------------------------------------- */
  // 额外通过技能牌触发一次攻击特效的英雄技能（只列单目标/主目标命中后触发一次）。
  // 与 data-arena.js 的 EXTRA_CARD_ATTACK_EFFECTS 保持一致。
  const CARD_ATTACK_EFFECT_KEYS = new Set([
    'ezreal:Q',     // 秘术射击
    'yasuo:Q',      // 斩钢闪
    'yone:Q',       // 错玉切
    'fiora:Q',      // 破空斩
    'volibear:W',   // 暴怒撕咬
    'irelia:Q',     // 利刃冲击
    'senna:Q',      // 黑暗洞灭
    'shyvana:Q',    // 龙牙突刺
    'masteryi:Q',   // 阿尔法突袭
  ]);

  function attackEffectCarriedByDefault(trigger) {
    if (!trigger || trigger.on !== 'basicAttack') return false;
    if (trigger.attackEffectCarry) return false;
    if (trigger.attackEffect === false) return false;
    if (trigger.attackEffect === true) return true;
    const cond = trigger.cond || {};
    return !(cond.every || cond.once || cond.oncePerRound || cond.chance != null);
  }

  function collectTriggers(hero) {
    const triggers = [];
    const push = (list, sourceId, sourceName, sourceIcon, instanceId = sourceId) => {
      (list || []).forEach((trigger, index) => {
        const carried = attackEffectCarriedByDefault(trigger);
        triggers.push({
          ...trigger,
          attackEffect: Boolean(carried),
          sourceId,
          sourceName,
          sourceIcon: sourceIcon || '',
          triggerKey: `${instanceId}:${index}`,
        });
      });
    };
    push(hero.champ.passive && hero.champ.passive.triggers, 'passive', hero.champ.passive && hero.champ.passive.name,
      hero.champ.passive && hero.champ.passive.icon, `passive:${hero.champId}`);
    hero.items.forEach((itemId, itemIndex) => {
      const item = ITEM_BY_ID()[itemId];
      if (item) {
        push(item.triggers, item.id, item.name, item.icon, `item:${item.id}:${itemIndex}`);
        // 装备英雄共鸣已移除：不再附加共鸣触发器。
      }
    });
    if (hero.prismatic) {
      const prism = ITEM_BY_ID()[hero.prismatic];
      if (prism) push(prism.triggers, prism.id, prism.name, prism.icon, `prismatic:${prism.id}`);
    }
    hero.augments.forEach((augId) => {
      const aug = D.ARENA.augmentAtLevel(augId, hero.augmentLevels?.[augId]);
      if (aug && augmentActiveForHero(hero, aug)) push(aug.triggers, aug.id, aug.name, aug.icon, `augment:${aug.id}:0`);
    });
    if (hero.cityTriggers) push(hero.cityTriggers, 'city', '城邦', '', `city:${hero.uid}`);
    if (hero.taskState) {
      Object.keys(hero.taskState).forEach((augId) => {
        const entry = hero.taskState[augId];
        if (!entry || !entry.completed || !entry.rewardTriggers) return;
        const def = D.TASK_AUGMENTS && D.TASK_AUGMENTS[augId];
        push(entry.rewardTriggers, `task:${augId}`, (def && def.name) || '任务奖励', '', `task:${augId}:${hero.uid}`);
      });
    }
    return triggers;
  }

  /* ----------------------------------------------------------------------
     内置修改器：把面板填写的最终属性覆盖到英雄身上。
     debugStats 使用人类可读单位：生命/攻击/护甲等为绝对值，暴击率/命中率等为百分数。
     每次 recomputeStats 末尾都会重新套用，避免换装、Buff、锻体触发后把修改冲掉。
     ---------------------------------------------------------------------- */
  function applyDebugStats(hero) {
    const d = hero && hero.debugStats;
    if (!d) return hero;
    const n = (value) => {
      const number = Number(value);
      return Number.isFinite(number) ? number : null;
    };
    const set = (key, value, min = 0) => {
      const number = n(value);
      if (number != null) hero[key] = Math.max(min, number);
    };
    const setPct = (key, value, min = 0) => {
      const number = n(value);
      if (number != null) hero[key] = Math.max(min, number / 100);
    };

    set('maxHp', d.maxHp, 1);
    set('ad', d.ad, 1);
    set('ap', d.ap, 0);
    set('armor', d.armor, 0);
    set('mr', d.mr, 0);
    setPct('crit', d.crit);
    setPct('critDmg', d.critDmg, 1);
    setPct('lifesteal', d.lifesteal);
    setPct('omnivamp', d.omnivamp);
    setPct('hit', d.hit);
    setPct('dodge', d.dodge);
    hero.hit = clamp(Number.isFinite(hero.hit) ? hero.hit : 1, 0.01, 2);
    hero.dodge = clamp(Number.isFinite(hero.dodge) ? hero.dodge : 0, 0, 1);
    setPct('armorPenPct', d.armorPenPct);
    setPct('magicPenPct', d.magicPenPct);
    set('range', d.range, 0);
    if (hero.champ.resource === '法力') set('maxMana', d.maxMana, 0);
    if (hero.maxMana != null) hero.mana = Math.min(hero.mana || 0, hero.maxMana);
    return hero;
  }

  function recomputeStats(hero, opts = {}) {
    // 召唤物（提伯斯、草间人、复制人）使用创建时快照的属性，不参与装备/海克斯重算。
    if (!hero || hero.isPet || hero.isClone) return hero;
    const champ = hero.champ;
    const scheme = champ.powerScheme || null;
    const powerValue = (value) => (typeof value === 'function' ? Number(value(hero)) || 0 : Number(value) || 0);
    const s = champ.stats;
    const lv = hero.level;
    const mods = mergedMods(hero);
    hero.mods = mods;
    const baseHp = s.hp + (s.hpLv || 0) * (lv - 1);
    const baseAd = s.ad + (s.adLv || 0) * (lv - 1);
    const baseArmor = s.armor + (s.armorLv || 0) * (lv - 1);
    const baseMr = s.mr + (s.mrLv || 0) * (lv - 1);
    const baseAp = (s.ap || 0) + (s.apLv || 0) * (lv - 1);
    const hpPct = (mods.hpPct || 0);
    const apPct = (mods.apPct || 0);
    const pactHp = mods.vladimirPact ? (baseAp + (mods.ap || 0)) * (1 + apPct) * 1.6 : 0;
    const extraHp = Math.max(0, (baseHp + (mods.hp || 0)) * (1 + hpPct) - baseHp);
    const pactAp = mods.vladimirPact ? Math.floor(extraHp / 30) : 0;

    const allPct = Math.max(0, mods.allStatsPct || 0);
    hero.baseHp = baseHp;
    hero.baseAd = baseAd;
    hero.baseArmor = baseArmor;
    hero.baseMr = baseMr;
    hero.maxHp = Math.max(120, round((baseHp + (mods.hp || 0) + pactHp) * (1 + hpPct) * (1 + allPct)));
    hero.ad = Math.max(1, (baseAd + (mods.ad || 0)) * (1 + (mods.adPct || 0)) * (1 + allPct));
    hero.ap = Math.max(0, (baseAp + (mods.ap || 0) + pactAp) * (1 + apPct) * (1 + allPct));
    hero.armor = Math.max(0, (baseArmor + (mods.armor || 0)) * (1 + Math.max(0, mods.armorPct || 0)) * (1 + allPct));
    hero.mr = Math.max(0, (baseMr + (mods.mr || 0)) * (1 + Math.max(0, mods.mrPct || 0)) * (1 + allPct));
    hero.crit = clamp((mods.crit || 0) / 100, 0, 1);
    hero.critDmg = 1.75 + (mods.critDmg || 0) / 100;
    hero.lifesteal = (mods.lifesteal || 0) / 100;
    hero.omnivamp = (mods.omnivamp || 0) / 100;
    hero.lethality = mods.lethality || 0;
    hero.armorPenPct = clamp((mods.armorPenPct || 0), 0, 0.9);
    hero.magicPenPct = clamp((mods.magicPenPct || 0), 0, 0.9);
    hero.healPower = 1 + (mods.healPower || 0);
    hero.shieldPower = 1 + (mods.shieldPower || 0);
    // 法力池：Data Dragon 的基础法力 + 成长，装备/海克斯直接加法力上限。
    const baseMana = Math.max(0, (s.mp || 0) + (s.mpLv || 0) * (lv - 1));
    hero.baseMaxMana = baseMana;
    let nextMaxMana = baseMana + (mods.mp || 0) + (mods.maxMana || 0);
    if (hero.champId === 'ryze') {
      // 奥术专精：每 1 点法术强度提高 0.1% 最大法力值。
      nextMaxMana *= 1 + Math.max(0, hero.ap) * 0.001;
    }
    const usesMana = champ.resource === '法力';
    hero.maxMana = usesMana ? round(nextMaxMana) : 0;
    const secondsPerRound = R.secondsPerRound || (D.ARENA && D.ARENA.SECONDS_PER_ROUND) || 10;
    hero.hpRegenPerRound = Math.max(0, Math.round(
      ((s.hpRegen || 0) + (s.hpRegenLv || 0) * (lv - 1)) * secondsPerRound + (mods.hpRegen || 0)
      + hero.maxHp * (mods.hpRegenPct || 0),
    ));
    // Data Dragon 的 mpRegen 是每 5 秒回复量；1 回合 10 秒，每回合自然回蓝 = 面板回蓝 × (secondsPerRound / 5)。
    hero.manaRegenPerRound = !usesMana ? 0 : Math.max(0, Math.round(
      ((s.mpRegen || 0) + (s.mpRegenLv || 0) * (lv - 1)) * (secondsPerRound / 5) + (mods.mpRegen || 0),
    ));
    // 旧界面/旧海克斯字段仍可读取，但数值单位已是每回合法力。
    hero.manaRegen = hero.manaRegenPerRound;
    hero.regen = hero.hpRegenPerRound;
    // 命中 / 闪避：英雄开局固定为 命中 100% / 闪避 0%，只受装备、海克斯与技能修正影响。
    // 命中率可被削减但不会低于 1%；闪避率最高 100%。
    hero.hit = clamp(1 + ((mods.hit || 0)) / 100, 0.01, 2);
    hero.dodge = clamp(((mods.dodge || 0) / 100), 0, 1);
    let buffHit = 0;
    let buffDodge = 0;
    let buffCrit = 0;
    let buffAdPct = 0;
    let buffApPct = 0;
    let buffArmorPct = 0;
    let buffMrPct = 0;
    let buffAllStatsPct = 0;
    hero.range = s.range || 125;
    hero.triggers = collectTriggers(hero);
    hero.dmgBuff = 0;
    hero.dmgReduceBuff = 0;
    (hero.buffs || []).forEach((buff) => {
      if (buff.stat === 'ad') hero.ad += buff.amount;
      if (buff.stat === 'ap') hero.ap += buff.amount;
      if (buff.stat === 'armor') hero.armor += buff.amount;
      if (buff.stat === 'mr') hero.mr += buff.amount;
      if (buff.stat === 'hit') buffHit += buff.amount;
      if (buff.stat === 'dodge') buffDodge += buff.amount;
      if (buff.stat === 'crit') buffCrit += buff.amount;
      if (buff.stat === 'dmgAmp') hero.dmgBuff += ratio(buff.amount);
      if (buff.stat === 'lifesteal') hero.lifesteal += ratio(buff.amount);
      if (buff.stat === 'omnivamp') hero.omnivamp += ratio(buff.amount);
      if (buff.stat === 'dmgReducePct') hero.dmgReduceBuff = stackReduction(hero.dmgReduceBuff, buff.amount);
      if (buff.stat === 'adPct') buffAdPct += ratio(buff.amount);
      if (buff.stat === 'apPct') buffApPct += ratio(buff.amount);
      if (buff.stat === 'armorPct') buffArmorPct += ratio(buff.amount);
      if (buff.stat === 'mrPct') buffMrPct += ratio(buff.amount);
      if (buff.stat === 'allStatsPct') buffAllStatsPct += ratio(buff.amount);
      if (buff.stat === 'critDmg') hero.critDmg += ratio(buff.amount);
    });
    if (buffAdPct) hero.ad *= Math.max(0, 1 + buffAdPct);
    if (buffApPct) hero.ap *= Math.max(0, 1 + buffApPct);
    if (buffArmorPct) hero.armor = Math.max(0, hero.armor * Math.max(0, 1 + buffArmorPct));
    if (buffMrPct) hero.mr = Math.max(0, hero.mr * Math.max(0, 1 + buffMrPct));
    if (buffAllStatsPct) {
      const allMult = Math.max(0, 1 + buffAllStatsPct);
      hero.maxHp = Math.max(120, round(hero.maxHp * allMult));
      hero.ad = Math.max(1, hero.ad * allMult);
      hero.ap = Math.max(0, hero.ap * allMult);
      hero.armor = Math.max(0, hero.armor * allMult);
      hero.mr = Math.max(0, hero.mr * allMult);
    }
    if (buffHit) hero.hit = clamp(hero.hit + buffHit / 100, 0.01, 2);
    if (buffDodge) hero.dodge = clamp(hero.dodge + buffDodge / 100, 0, 1);
    if (buffCrit) hero.crit = clamp(hero.crit + buffCrit / 100, 0, 1);
    // 专属资源阈值强化：在属性、装备与临时 Buff 结算后统一生效。
    if (scheme && hero.maxPower > 0) {
      const emp = scheme.empowered;
      const active = Boolean(emp) && hero.power >= powerValue(emp.threshold);
      hero.flags.powerEmpowered = active;
      if (active) {
        if (emp.dmgPct) hero.dmgBuff += emp.dmgPct;
        if (emp.dmgReducePct) hero.mods.dmgReducePct = stackReduction(hero.mods.dmgReducePct || 0, emp.dmgReducePct);
        if (emp.crit) hero.crit = clamp(hero.crit + emp.crit / 100, 0, 1);
        if (emp.shieldPower) hero.shieldPower += emp.shieldPower;
        if (emp.healPower) hero.healPower += emp.healPower;
        if (emp.lifesteal) hero.lifesteal += emp.lifesteal;
        if (emp.omnivamp) hero.omnivamp += emp.omnivamp;
      }
    }
    // 纳尔巨型形态：伤害提高 20%，护甲与魔抗各提高 15 点。
    if (hero.champId === 'gnar' && (hero.flags.gnarMegaRounds || 0) > 0) {
      hero.dmgBuff += 0.20;
      hero.armor += 15;
      hero.mr += 15;
    }
    // 兰博过热（热量 100）：在危险区域的 25% 增伤之上再提高 25%。
    if (hero.champId === 'rumble' && hero.maxPower > 0 && hero.power >= hero.maxPower) {
      hero.dmgBuff += 0.25;
    }
    // 14 名改版英雄的常驻被动（随等级 / 技能等级 / 当前生命动态结算）。
    const rrank = Math.min(2, Math.max(0, (lv >= 16 ? 3 : lv >= 11 ? 2 : 1) - 1));
    if (hero.champId === 'annie') {
      hero.magicPenPct = clamp(hero.magicPenPct + [0.10, 0.15, 0.20][rrank], 0, 0.9);
    }
    if (hero.champId === 'olaf') {
      const missingHealth = hero.maxHp > 0 ? clamp(1 - hero.hp / hero.maxHp, 0, 1) : 0;
      const rage = clamp(missingHealth / 0.7, 0, 1);
      hero.lifesteal += 0.08 + 0.17 * rage;
      hero.armor += [10, 15, 20][rrank];
      hero.mr += [10, 15, 20][rrank];
    }
    if (hero.champId === 'kayle') {
      if (lv >= 6) hero.ad += 50;
      if (lv >= 16) hero.ad += 150;
      const zeal = lv >= 16 ? 5 : clamp(Number(hero.flags.kayleZeal) || 0, 0, 5);
      hero.omnivamp += zeal * 0.06;
      if (zeal >= 5) hero.dmgBuff += 0.10;
    }
    if (hero.champId === 'sion') {
      hero.maxHp += Math.max(0, Number(hero.flags.sionBonusHp) || 0);
      if (hero.flags.sionUndead) hero.lifesteal = Math.max(hero.lifesteal, 1);
    }
    refitStats(hero);
    // 从基础属性重新计算，先结算装备、临时效果及英雄被动，再统一放大一次。
    for (const amp of hero.forgeAmps || []) {
      const factor = 1 + amp.pct;
      const stats = amp.stat === 'all' ? [
        'maxHp', 'maxMana', 'ad', 'ap', 'armor', 'mr', 'hit', 'dodge', 'crit', 'critDmg',
        'lifesteal', 'omnivamp', 'lethality', 'armorPenPct', 'magicPenPct',
        'hpRegenPerRound', 'manaRegenPerRound', 'healPower', 'shieldPower',
      ] : [amp.stat === 'hp' ? 'maxHp' : amp.stat];
      for (const stat of stats) {
        if (hero[stat] > 0) hero[stat] *= factor;
      }
      hero.maxHp = round(hero.maxHp);
      hero.maxMana = round(hero.maxMana);
      hero.regen = hero.hpRegenPerRound = round(hero.hpRegenPerRound);
      hero.manaRegen = hero.manaRegenPerRound = round(hero.manaRegenPerRound);
      hero.hit = clamp(hero.hit, 0.01, 2);
      hero.dodge = clamp(hero.dodge, 0, 1);
      hero.crit = Math.min(hero.crit, 1);
      hero.armorPenPct = Math.min(hero.armorPenPct, 0.9);
      hero.magicPenPct = Math.min(hero.magicPenPct, 0.9);
    }
    // 雪球类海克斯提供的召唤师技能牌 id（界面展示 / 战斗注入共用）
    hero.summonerCardIds = summonerCardDefIds(hero);
    // 内置修改器的最终属性覆盖放在所有常规计算之后，保证面板值就是最终值。
    applyDebugStats(hero);
    // 迟滞：每层削减 10% 最大法力值（最多 5 层，持续到战斗结束）；没有法力的英雄不受影响。
    const slowStacks = Math.min(5, Math.max(0, (hero.statuses && hero.statuses.slow) || 0));
    hero.flags = hero.flags || {};
    hero.flags.slowManaShrinkPct = usesMana ? slowStacks * 0.10 : 0;
    if (usesMana && slowStacks > 0 && hero.maxMana > 0) {
      hero.maxMana = Math.max(0, Math.round(hero.maxMana * (1 - hero.flags.slowManaShrinkPct)));
      hero.mana = Math.min(hero.mana == null ? hero.maxMana : hero.mana, hero.maxMana);
    }
    // 能量和特殊资源独立于法力装备、回蓝及药剂。无蓝条英雄的专属资源由 POWER_SCHEMES 驱动。
    const dragon = hero.champId === 'shyvana' && lv >= R.ultimateUnlockLevel;
    hero.maxPower = champ.maxEnergy || (scheme ? powerValue(scheme.max)
      : (dragon || hero.champId === 'tryndamere' ? 100
        : hero.champId === 'sett' ? Math.floor(hero.maxHp / 2) : 0));
    hero.powerPerRound = champ.energyPerRound || (dragon ? [1, 1.5, 2][rrank] * secondsPerRound
      : scheme ? powerValue(scheme.perRound) : 0);
    if (opts.full) {
      hero.power = champ.maxEnergy || dragon ? hero.maxPower
        : scheme ? clamp(powerValue(scheme.start), 0, hero.maxPower) : 0;
    } else {
      hero.power = Math.min(Number(hero.power) || 0, hero.maxPower);
    }
    if (opts.full) {
      hero.hp = hero.maxHp;
      hero.mana = hero.maxMana;
    } else {
      hero.hp = Math.min(hero.hp, hero.maxHp);
      hero.mana = Math.min(hero.mana == null ? hero.maxMana : hero.mana, hero.maxMana);
    }
    return hero;
  }

  function rankOf(hero, key) {
    return key === 'R' ? D.ULT_RANK_BY_LEVEL(hero.level) : D.RANK_BY_LEVEL(hero.level);
  }

  function cardCost(hero, card) {
    if (card.refitFree || hero.flags.karthusGhost) return 0;
    // 召唤师技能牌始终是 0 法力；技能牌按资料库的等级消耗扣法力。
    if (card.summoner || (hero.champ && hero.champ.resource !== '法力')) return 0;
    const mods = hero.mods || {};
    const costs = card.manaCosts;
    const rank = rankOf(hero, card.key || 'Q') - 1;
    let cost = Array.isArray(costs) && costs.length
      ? Number(costs[Math.min(costs.length - 1, Math.max(0, rank))]) || 0
      : (Number(card.cost) || 0);
    const reduceKey = { Q: 'qManaReduce', W: 'wManaReduce', E: 'eManaReduce' }[card.key];
    if (reduceKey) cost -= mods[reduceKey] || 0;
    if (card.key === 'R') {
      cost -= mods.ultManaReduce || 0;
      if (mods.firstUltFree && !hero.flags.firstUltUsed) cost = 0;
    }
    return Math.max(0, Math.round(cost));
  }

  function resourceBar(hero) {
    if (hero.maxMana > 0) return { name: '法力', value: hero.mana, max: hero.maxMana, regen: hero.manaRegenPerRound };
    if (hero.maxPower > 0) return { name: hero.champ.resource, value: hero.power, max: hero.maxPower, regen: hero.powerPerRound };
    return null;
  }

  function gainPower(hero, amount, battle) {
    if (!hero || !(hero.maxPower > 0)) return 0;
    const before = hero.power;
    hero.power = clamp(hero.power + amount, 0, hero.maxPower);
    const scheme = hero.champ && hero.champ.powerScheme;
    if (hero.champId === 'tryndamere') recomputeStats(hero);
    else if (scheme && scheme.empowered) {
      // 仅在跨过强化阈值时才重算面板，避免每次小幅涨资源都重置临时战斗属性。
      const rawThreshold = scheme.empowered.threshold;
      const threshold = typeof rawThreshold === 'function' ? rawThreshold(hero) : (Number(rawThreshold) || 0);
      const wasEmpowered = threshold > 0 && before >= threshold;
      const nowEmpowered = threshold > 0 && hero.power >= threshold;
      if (wasEmpowered !== nowEmpowered) recomputeStats(hero);
    }
    if (hero.champId === 'gnar' && battle && hero.power >= hero.maxPower && !(hero.flags.gnarMegaRounds > 0)) {
      triggerGnarTransform(battle, hero);
    }
    return hero.power - before;
  }

  // 纳尔：怒气达到 100 时变身巨型纳尔 2 回合。
  function triggerGnarTransform(battle, hero) {
    hero.power = 0;
    hero.flags.gnarMegaRounds = 2;
    recomputeStats(hero);
    applyShield(battle, hero, 40);
    enemiesOf(battle, hero).forEach((foe) => {
      if (foe && foe.alive) {
        dealDamage(battle, hero, foe, 20, {
          type: 'physical',
          skill: { name: '狂怒基因', type: 'passive', champId: 'gnar', champName: hero.name },
        });
      }
    });
    pushLog(battle, `${hero.name} 怒气爆发，变身为巨型纳尔！`, 'skill', hero);
  }

  // 兰博：热量达到 100 后进入过热——回合结束时爆发并清空热量，下回合无法出技能牌。
  function triggerRumbleOverheat(battle, hero) {
    hero.power = 0;
    recomputeStats(hero);
    enemiesOf(battle, hero).slice().forEach((foe) => {
      if (!foe || !foe.alive) return;
      dealDamage(battle, hero, foe, 25, {
        type: 'magic',
        skill: { name: '过热', type: 'passive', champId: 'rumble', champName: hero.name },
      });
      if (foe.alive) applyStatus(battle, hero, foe, 'burn', 2, { cardName: '过热' });
    });
    if (hero.alive) applyStatus(battle, hero, hero, 'silence', 1, { cardName: '过热' });
    pushLog(battle, `${hero.name} 热量爆表进入过热：烈焰灼烧所有敌人，下回合无法打出技能牌。`, 'status', hero);
  }

  // 雷恩加尔满残暴值强化 / 卡特琳娜匕首风暴等出牌后的资源结算。
  function resolvePowerCardSpecials(battle, hero, card, primary, paidPower) {
    if (!card || card.summoner) return;
    if (hero.champId === 'rengar' && hero.flags.ferociousActive) {
      hero.flags.ferociousActive = false;
      if (card.key === 'Q' && primary && primary.alive) {
        dealDamage(battle, hero, primary, 25, { type: 'physical', skill: { name: '强化·残忍无情', type: 'skill', champId: 'rengar', champName: hero.name } });
      } else if (card.key === 'W') {
        healHero(battle, hero, 20);
      } else if (card.key === 'E' && primary && primary.alive) {
        applyStatus(battle, hero, primary, 'stun', 1, { cardName: '强化·套索打击' });
      }
      pushLog(battle, `${hero.name} 消耗 4 点残暴值强化了【${card.name}】。`, 'skill', hero);
    }
    if (hero.champId === 'katarina' && card.key === 'R' && paidPower > 0) {
      enemiesOf(battle, hero).filter((foe) => foe && foe.alive).forEach((foe) => {
        dealDamage(battle, hero, foe, paidPower * 45, { type: 'magic', skill: { name: '死亡莲华·匕首', type: 'skill', champId: 'katarina', champName: hero.name } });
        if (foe.alive) applyStatus(battle, hero, foe, 'healcut', paidPower, { cardName: '死亡莲华' });
      });
      pushLog(battle, `${hero.name} 的【死亡莲华】掷出 ${paidPower} 把匕首，刃风席卷全场！`, 'skill', hero);
    }
  }

  // 终极觉醒：让部分英雄的 R 具备一锤定音 / 绝地翻盘的终结能力。
  // 结算顺序：处决残血 → 统计此牌击杀 → 返还资源 / 抽牌 / 永久成长 → 濒死护盾。
  function resolveUltimateAwaken(battle, hero, card, primary, enemiesBefore) {
    if (!card || card.summoner || card.key !== 'R') return;
    const awaken = (hero.champ && hero.champ.ultAwaken) || (D.CHAMPIONS[hero.champId] && D.CHAMPIONS[hero.champId].ultAwaken);
    if (!awaken) return;
    const isAoe = card.target === 'allEnemies'
      || (card.effects || []).some((e) => e.type === 'damage' && (e.target === 'allEnemies' || e.target === 'threeEnemies'));
    const threshold = Math.max(awaken.execute || 0, card.executeBelow || 0);
    if (threshold > 0) {
      const targets = isAoe
        ? enemiesOf(battle, hero).filter((foe) => foe && foe.alive)
        : [primary].filter((foe) => foe && foe.alive);
      targets.forEach((foe) => {
        if (!foe.alive) return;
        if (foe.hp / Math.max(1, foe.maxHp) <= threshold) {
          dealDamage(battle, hero, foe, foe.hp + foe.shield + 1, {
            type: 'true',
            skill: { name: '终极觉醒·处决', type: 'ultimate', champId: hero.champId, champName: hero.name },
          });
          pushLog(battle, `${hero.name} 的终极觉醒直接处决了 ${foe.name}（生命低于 ${Math.round(threshold * 100)}%）！`, 'skill', hero);
        }
      });
    }
    let killed = 0;
    if (enemiesBefore && enemiesBefore.length) {
      const units = battle.allies.concat(battle.enemies, battle.companions || []);
      killed = enemiesBefore.filter((uid) => {
        const unit = units.find((u) => u && u.uid === uid);
        return !unit || !unit.alive;
      }).length;
    }
    if (killed > 0) {
      if (awaken.refundPct) {
        if (hero.maxMana > 0) restoreMana(hero, hero.maxMana * awaken.refundPct, battle);
        else if (hero.maxPower > 0) gainPower(hero, hero.maxPower * awaken.refundPct, battle);
      }
      if (awaken.killDraw) drawCards(battle, hero, awaken.killDraw);
      if (awaken.killMaxHp) {
        const bonus = awaken.killMaxHp * killed;
        hero.maxHp += bonus;
        hero.hp += bonus;
        pushLog(battle, `${hero.name} 的终极觉醒永久获得 ${bonus} 点最大生命。`, 'skill', hero);
      }
      pushLog(battle, `${hero.name} 的终极技能击杀 ${killed} 名敌人，终极觉醒触发终结收益！`, 'skill', hero);
    }
    const hpRatio = hero.maxHp > 0 ? hero.hp / hero.maxHp : 0;
    if (awaken.clutchBelow && hero.alive && hpRatio <= awaken.clutchBelow) {
      if (awaken.clutchHeal) healHero(battle, hero, hero.maxHp * awaken.clutchHeal);
      if (awaken.clutchShield) applyShield(battle, hero, hero.maxHp * awaken.clutchShield);
      pushLog(battle, `${hero.name} 在绝境中触发终极觉醒，回复并获得护盾！`, 'skill', hero);
    }
  }

  // 随英雄等级成长的三档回能，按牌局 1 / 7 / 13 级分档。
  function energyTier(hero) {
    return hero.level >= 13 ? 2 : hero.level >= 7 ? 1 : 0;
  }

  function onEnergySkill(battle, hero, key, damageDealt) {
    const flags = hero.flags;
    // 普攻返还在命中时结算，连打技能只刷新次数。
    if (hero.champId === 'ambessa') flags.energyAttacks = 1;
    if (hero.champId === 'leesin') flags.energyAttacks = 2;
    if (hero.champId === 'zed' && (key === 'W' || key === 'R')) flags.shadowUntil = battle.round + 1;
    if (damageDealt <= 0) return;
    if (hero.champId === 'kennen' && key === 'E') gainPower(hero, 40);
    if (key !== 'Q' && key !== 'E') return;
    if (hero.champId === 'shen') gainPower(hero, [30, 40, 50][energyTier(hero)]);
    if (hero.champId === 'zed' && flags.shadowUntil >= battle.round) {
      gainPower(hero, [30, 35, 40, 45, 50][rankOf(hero, 'W') - 1]);
    }
  }

  // 预览、AI、手牌和实际扣费共用。百分比生命按出牌前的生命计算。
  function skillCost(hero, card) {
    const rank = rankOf(hero, card.key) - 1;
    const mana = cardCost(hero, card);
    const hp = hero.champId === 'soraka' && card.key === 'W' ? { maxPct: 10 } : card.healthCost;
    let health = !hp ? 0 : hp.flat ? hp.flat[rank]
      : Math.max(1, round(hp.currentPct ? hero.hp * hp.currentPct / 100 : hero.maxHp * hp.maxPct / 100));
    if (hero.flags.karthusGhost) health = 0;
    const rejuvenated = hero.champId === 'soraka' && card.key === 'W' && hero.flags.refitRejuvenation > 0;
    if (rejuvenated) {
      health = round(health * (1 - [0.8, 0.85, 0.9, 0.95, 1][rank]));
    }
    const power = card.powerCost === 'all' ? hero.power : card.energyCosts?.[rank] || card.powerCost || 0;
    const name = hero.champ?.resource || '';
    const reason = hero.champId === 'soraka' && card.key === 'W' && hero.hp < hero.maxHp * 0.05 ? '生命低于 5%'
      : card.key === 'R' && hero.level < R.ultimateUnlockLevel ? '6 级解锁终极技能'
      : mana > hero.mana ? '法力不足' : power > hero.power ? name + '不足'
      : health && health >= hero.hp ? '生命值不足' : '';
    const parts = [];
    if (mana) parts.push(mana + ' 法力');
    if (card.powerCost === 'all') parts.push('全部' + name);
    else if (power) parts.push(power + ' ' + name);
    if (hp && health) parts.push(hp.flat || rejuvenated ? health + ' 生命'
      : hp.currentPct ? hp.currentPct + '% 当前生命' : hp.maxPct + '% 最大生命');
    return { mana, power, health, reason, label: parts.join(' + ') || '无消耗' };
  }

  function restoreMana(hero, amount, battle, quiet) {
    if (!hero || !hero.alive || hero.downed) return 0;
    const before = Math.max(0, Number(hero.mana) || 0);
    const value = Math.max(0, Number(amount) || 0);
    hero.mana = Math.min(Math.max(0, Number(hero.maxMana) || 0), before + value);
    const gained = Math.max(0, hero.mana - before);
    if (gained > 0 && battle && !quiet) float(battle, hero, gained, 'mana');
    return gained;
  }

  /* 固定药剂栏：库存由战备阶段的 E.buyPotion 用个人金币购买。
     使用不检查 activeUid、沉默、眩晕或 battle.busy——不论是否轮到自己的回合，都可即时饮用。
     不消耗行动 / 出牌次数，也不改变当前行动者。 */
  function usePotion(battle, hero, potionId) {
    const cfg = D.ARENA && D.ARENA.POTIONS && D.ARENA.POTIONS[potionId];
    if (!battle || battle.phase === 'done' || battle.result) return { ok: false, reason: '战斗已结束' };
    if (!cfg || !POTION_KEYS().includes(potionId)) return { ok: false, reason: '没有这种药剂' };
    if (!hero || hero.isPet || hero.isClone || !hero.alive || hero.downed) return { ok: false, reason: '当前无法使用药剂' };
    if (potionId === 'mana' && !hero.maxMana) return { ok: false, reason: '该英雄不使用法力' };
    if (!hero.potions) hero.potions = { health: 0, mana: 0 };
    if ((Number(hero.potions[potionId]) || 0) <= 0) return { ok: false, reason: `${cfg.name}已用完` };
    if (potionId === 'health' && hero.hp >= hero.maxHp) return { ok: false, reason: '生命值已满' };
    if (potionId === 'mana' && hero.mana >= hero.maxMana) return { ok: false, reason: '法力值已满' };
    hero.potions[potionId] -= 1;
    if (battle.activeUid === hero.uid) hero.flags.actedThisTurn = true;
    let amount = 0;
    if (potionId === 'health') {
      amount = healHero(battle, hero, round(hero.maxHp * cfg.healPct));
    } else {
      amount = restoreMana(hero, round(hero.maxMana * cfg.restorePct), battle);
    }
    pushLog(battle, `${hero.name} 在${battle.activeUid === hero.uid ? '自己的' : '非自己的'}回合饮用【${cfg.name}】，回复 ${round(amount)} 点${potionId === 'health' ? '生命' : '法力'}。`, 'potion', hero);
    return { ok: true, potion: cfg, amount, left: hero.potions[potionId] };
  }

  function POTION_KEYS() {
    return (D.ARENA && D.ARENA.POTION_ORDER) || ['health', 'mana'];
  }

  /* ======================================================================
     1b. 召唤师技能牌（雪球系列海克斯每回合免费发到手牌）
     - 数据来自 ArenaData.ARENA.SUMMONER_CARDS；augment.mods.summonerCard 指向卡牌 id。
     - 召唤师技能牌不进入抽牌堆/弃牌堆，每回合由 beginTurn 重新注入，
       同一张每回合只来一次；random_summoner 在注入时随机解析成真正的雪球技能。
     ====================================================================== */
  function summonerCardDefIds(hero) {
    const ids = [];
    ((hero && hero.augments) || []).forEach((augId) => {
      const aug = D.ARENA.augmentAtLevel(augId, hero.augmentLevels?.[augId]);
      const value = aug && aug.mods ? aug.mods.summonerCard : null;
      if (!value) return;
      (Array.isArray(value) ? value : [value]).forEach((cardId) => {
        if (cardId && !ids.includes(cardId)) ids.push(cardId);
      });
    });
    return ids;
  }

  function summonerCardDefsFor(hero) {
    const cards = SUMMONER_CARDS();
    return summonerCardDefIds(hero).map(id => {
      const def = cards[id];
      if (id !== 'blade_waltz') return def;
      const aug = D.ARENA.augmentAtLevel('aug_6', hero.augmentLevels?.aug_6);
      return { ...def, dmg: { ...def.dmg, hits: aug.hits }, level: aug.level,
        desc: `随机斩击 <b>${aug.hits}</b> 次，每段独立选择存活敌人。` };
    }).filter(Boolean);
  }

  // random_summoner：每回合从 randomPool 里随机挑一张真正的召唤师技能。
  function resolveSummonerCardDef(def) {
    if (!def || !Array.isArray(def.randomPool) || !def.randomPool.length) return def;
    const cards = SUMMONER_CARDS();
    const candidates = def.randomPool.map((id) => cards[id]).filter(Boolean);
    return U.pick(candidates) || def;
  }

  function summonerCardInstance(def) {
    const card = {
      uid: U.uid('c'), key: def.key || 'S', name: def.name, icon: def.icon || '', cost: 0,
      type: def.type || 'attack', target: def.target || 'enemy', desc: def.desc || '',
      summoner: true, freeAction: true, oncePerRound: true,
      summonerCardId: def.id || '', augmentLevel: def.level || 1,
      effects: (def.effects || []).map((effect) => Object.assign({}, effect)),
    };
    if (def.dmg) card.dmg = Object.assign({}, def.dmg, { base: (def.dmg.base || []).slice() });
    if (def.shield) card.shield = Object.assign({}, def.shield, { base: (def.shield.base || []).slice() });
    if (def.heal) card.heal = Object.assign({}, def.heal, { base: (def.heal.base || []).slice() });
    return card;
  }

  // 每回合开始把召唤师技能牌塞进手牌：直接 push（允许 5 张常规手牌 + 召唤师牌）。
  function injectSummonerCards(battle, hero) {
    if (!hero || !hero.alive) return [];
    const defs = summonerCardDefsFor(hero);
    if (!defs.length) return [];
    // 上一回合没打出的召唤师技能牌直接作废，不进入弃牌堆。
    hero.hand = hero.hand.filter((card) => !card.summoner);
    const added = [];
    const seen = new Set();
    defs.forEach((def) => {
      const resolved = resolveSummonerCardDef(def);
      if (!resolved) return;
      const key = resolved.id || resolved.name;
      if (seen.has(key)) return;
      seen.add(key);
      const card = summonerCardInstance(resolved);
      hero.hand.push(card);
      added.push(card);
    });
    return added;
  }

  function buildDeck(hero) {
    const deck = [];
    const basicKeys = ['Q', 'W', 'E'].filter(key => hero.champ.cards[key] && !hero.champ.cards[key].passiveOnly);
    const keys = basicKeys.flatMap(key => [key, key]);
    // 常驻被动不入牌库，其空位均衡补入可施放的基础技能，保持六张基础牌。
    for (let i = 0; basicKeys.length && keys.length < 6; i++) keys.push(basicKeys[i % basicKeys.length]);
    keys.concat('R').forEach((key) => {
      if (key === 'R' && hero.level < R.ultimateUnlockLevel) return;
      const card = hero.champ.cards[key];
      if (card && !card.passiveOnly) deck.push({ ...card, uid: U.uid('c') });
    });
    // 英雄专属额外卡（例如「热身动作」召唤师技能）
    if (hero.mods && hero.mods.extraCard === 'warmup') {
      deck.push({
        uid: U.uid('c'), key: 'S', name: '热身动作', cost: 0, type: 'utility',
        icon: 'assets/augments/93.png',
        desc: '本回合每打出一张牌，造成的伤害提高 <b>4%</b>（可叠加）。',
        effects: [{ type: 'buff', stat: 'dmgAmp', amount: 0.04, turns: 1 }],
        target: 'self',
      });
    }
    return U.shuffle(deck);
  }

  /* ======================================================================
     2. 目标与数值
     ====================================================================== */

  function aliveOf(list) {
    return list.filter((hero) => hero.alive && !hero.downed);
  }

  function companionsOf(battle, side) {
    return aliveOf((battle && battle.companions) || []).filter((unit) => unit.side === side);
  }

  function combatantsOf(battle) {
    return battle.allies.concat(battle.enemies, battle.companions || []);
  }

  function enemiesOf(battle, hero) {
    const side = hero.side === 'ally' ? 'enemy' : 'ally';
    const heroes = side === 'ally' ? battle.allies : battle.enemies;
    return aliveOf(heroes).filter((unit) => !unit.flags?.karthusGhost)
      .concat(companionsOf(battle, side));
  }

  function alliesOf(battle, hero) {
    const heroes = hero.side === 'ally' ? battle.allies : battle.enemies;
    return aliveOf(heroes).filter((unit) => !unit.flags?.karthusGhost)
      .concat(companionsOf(battle, hero.side));
  }

  function lowestHp(list) {
    if (!list.length) return null;
    return list.slice().sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
  }

  function tauntCloneOf(battle, side) {
    return ((battle && battle.clones) || []).find((clone) => clone.alive && clone.side === side) || null;
  }

  // 位移魔术：复制使用者当前属性生成一个无法攻击、带嘲讽的复制人。
  function createVoidClone(hero) {
    return {
      uid: U.uid('clone'), name: `${hero.name}的复制人`, champ: hero.champ,
      side: hero.side, isClone: true, alive: true, downed: false, level: hero.level,
      owner: hero.owner, ownerUid: hero.uid, ownerName: hero.name, teamId: hero.teamId, slot: hero.slot,
      maxHp: hero.maxHp, hp: hero.maxHp, shield: round(hero.maxHp * (hero.mods.cloneShieldPct || 0)),
      ad: hero.ad, ap: hero.ap, armor: hero.armor, mr: hero.mr, hit: hero.hit,
      crit: hero.crit, critDmg: hero.critDmg, lifesteal: hero.lifesteal || 0, omnivamp: hero.omnivamp || 0,
      lethality: hero.lethality || 0, armorPenPct: hero.armorPenPct || 0, magicPenPct: hero.magicPenPct || 0,
      healPower: hero.healPower || 1, shieldPower: hero.shieldPower || 1,
      dodge: hero.dodge || 0, regen: 0, hpRegenPerRound: 0, manaRegenPerRound: 0,
      range: hero.range, mana: 0, maxMana: 0, power: 0, maxPower: 0, powerPerRound: 0,
      statuses: statusBag(), statusMeta: {}, buffs: [], mods: {},
      // 复制人与本体拥有完全一致的装备栏、海克斯栏（快照复制，不影响本体）。
      items: (hero.items || []).slice(),
      augments: (hero.augments || []).slice(),
      augmentLevels: { ...(hero.augmentLevels || {}) },
      juices: (hero.juices || []).map((juice) => ({ ...juice })),
      forgeBlade: Boolean(hero.forgeBlade), forgeAmps: hero.forgeAmps ? hero.forgeAmps.map((a) => ({ ...a })) : null,
      forgeCount: Number(hero.forgeCount) || 0, forgeAmpAt: Number(hero.forgeAmpAt) || 0,
      forgeMods: hero.forgeMods ? { ...hero.forgeMods } : null,
      flags: {}, triggers: [], hand: [], drawPile: [], discardPile: [],
    };
  }

  function pickTargets(battle, hero, targetType, primary) {
    const allFoes = enemiesOf(battle, hero);
    const foes = ['allEnemies', 'threeEnemies'].includes(targetType) ? allFoes
      : allFoes.filter(unit => !unit.flags?.refitHidden && !unit.flags?.refitUntargetable);
    const friends = alliesOf(battle, hero).filter(unit => !unit.isPet && !unit.isClone && !unit.flags?.karthusGhost);
    // 位移魔术的复制人：带有嘲讽，敌方必须先攻击它（单体攻击强制转火，群体攻击连同复制人一起命中）。
    const offensive = !targetType || ['enemy', 'enemyAndTeammate', 'randomEnemy', 'highestEnemy', 'allEnemies', 'threeEnemies'].includes(targetType);
    const foeClone = tauntCloneOf(battle, hero.side === 'ally' ? 'enemy' : 'ally');
    if (foeClone && offensive) {
      if (targetType === 'allEnemies') return [foeClone].concat(foes);
      return [foeClone];
    }
    switch (targetType) {
      case 'allEnemies': return foes;
      case 'threeEnemies': {
        const first = primary && foes.includes(primary) ? primary : null;
        return [first, ...foes.filter((target) => target !== first)].filter(Boolean).slice(0, 3);
      }
      case 'allAllies': return friends;
      case 'ally':
      case 'allyOther': {
        const candidates = targetType === 'allyOther' ? friends.filter((unit) => unit.uid !== hero.uid) : friends;
        if (primary && candidates.includes(primary)) return [primary];
        return candidates.length ? [lowestHp(candidates)] : (targetType === 'ally' ? [hero] : []);
      }
      case 'self': return [hero];
      case 'lowestAlly': return [lowestHp(friends) || hero];
      case 'randomEnemy': return foes.length ? [U.pick(foes)] : [];
      case 'highestEnemy': {
        if (!foes.length) return [];
        return foes.slice().sort((a, b) => b.hp - a.hp)[0] ? [foes.slice().sort((a, b) => b.hp - a.hp)[0]] : [];
      }
      case 'enemyAndTeammate':
      case 'enemy':
      default: {
        if (primary && primary.alive && foes.includes(primary)) return [primary];
        const tauntSource = hero.statusMeta && hero.statusMeta.tauntSource;
        if (tauntSource && foes.includes(tauntSource)) return [tauntSource];
        return foes.length ? [primary && foes.includes(primary) ? primary : U.pick(foes)] : [];
      }
    }
  }

  function mitigation(target, type, source) {
    if (type === 'true') return 1;
    if (type === 'physical') {
      const armor = Math.max(0, target.armor * (1 - (source?.armorPenPct || 0)) - (source?.lethality || 0));
      return 100 / (100 + armor);
    }
    const mr = Math.max(0, target.mr * (1 - (source?.magicPenPct || 0)));
    return 100 / (100 + mr);
  }

  function ampOf(hero, type) {
    const mods = hero.mods || {};
    let amp = 1 + (mods.dmgAmp || 0) + (hero.dmgBuff || 0);
    if (type === 'physical') amp += (mods.physAmp || 0);
    if (type === 'magic') amp += (mods.magicAmp || 0);
    amp *= 1 - statusEffect(hero, 'weak');
    return amp;
  }

  // 附加段、普攻附伤和特殊技能的数值同时用于结算与说明，单位为点数或百分点。
  const byRank = (hero, key, amounts) => amounts[rankOf(hero, key) - 1];
  const byLevel = (hero, low, high) => low + (high - low) * clamp((hero.level - 1) / 17, 0, 1);
  const mimicKey = (hero) => ['Q', 'W', 'E'].includes(hero.flags.lastSkillKey) ? hero.flags.lastSkillKey : 'W';
  const MIMIC_DAMAGE = {
    Q: { base: [60, 128, 196], ap: 0.34, type: 'magic', hits: 1 },
    W: { base: [128, 268, 408], ap: 0.77, type: 'magic', hits: 1 },
    E: { base: [179, 383, 587], ap: 1.06, type: 'magic', hits: 1 },
  };
  // 提伯斯：生命 1275-4000（7/11/16 级成长）+50% 法强 +150% 额外生命；双抗 30~90（7 级起每级 +5）。
  const tibbersBaseHp = (level) => {
    if (level <= 6) return 1275;
    if (level <= 10) return 1275 + 75 * (level - 6);
    if (level <= 15) return 1575 + 275 * (level - 10);
    return 2950 + 350 * (level - 15);
  };
  const tibbersResist = (level) => 30 + 5 * Math.max(0, level - 6);
  const tibbersMaxHp = (h) => Math.max(1, Math.round(tibbersBaseHp(h.level) + 0.5 * (h.ap || 0)
    + 1.5 * Math.max(0, h.maxHp - (h.baseHp || h.champ?.stats?.hp || 0))));
  // 选牌三色牌：可通过暴击率提升伤害，满暴击时提高 25%（每 1% 暴击率 +0.25%）。
  const tfCardAmp = (h) => 1 + 0.25 * clamp(h.crit || 0, 0, 1);
  // 加里奥 · 杜朗护盾：基础减伤（随 W 等级）+ 0.04% 法强 + 0.08% 额外魔抗 + 0.01% 额外生命；
  // 物理伤害减免为魔法伤害减免的一半（对应 12.5%~22.5% 及 0.02%/0.04%/0.005% 系数）。
  const galioWReduction = (h, type, rankIdx) => {
    const idx = rankIdx == null ? Math.min(4, Math.max(0, rankOf(h, 'W') - 1)) : Math.min(4, Math.max(0, rankIdx));
    const base = [25, 30, 35, 40, 45][idx];
    const extraMr = Math.max(0, (h.mr || 0) - (h.baseMr || h.champ?.stats?.mr || 0));
    const extraHp = Math.max(0, (h.maxHp || 0) - (h.baseHp || 0));
    const magicPct = base + 0.04 * (h.ap || 0) + 0.08 * extraMr + 0.01 * extraHp;
    const frac = clamp(magicPct / 100, 0, 0.9);
    return type === 'physical' ? frac * 0.5 : frac;
  };
  const skillValues = {
    reflect: (h) => byRank(h, 'E', [25, 35, 45, 55, 65]) + h.ap * 0.4,
    tibbersAd: (h) => byRank(h, 'R', [30, 50, 70]) + h.ap * 0.1,
    tibbersBurn: (h) => (byRank(h, 'R', [10, 15, 20]) + h.ap * 0.04) * R.cardScale,
    tibbersHp: (h) => tibbersMaxHp(h),
    tibbersResist: (h) => tibbersResist(h.level),
    olafAd: (h) => byRank(h, 'R', [10, 20, 30]),
    wind: (h) => 8 + 0.04 * h.ap,
    galioShield: (h) => byRank(h, 'R', [8, 11, 14]),
    galioMagicDr: (h) => galioWReduction(h, 'magic') * 100,
    galioPhysDr: (h) => galioWReduction(h, 'physical') * 100,
    galioWMin: (h) => (byRank(h, 'W', [20, 30, 40, 50, 60]) + 0.3 * h.ap) * R.cardScale,
    galioWMax: (h) => (byRank(h, 'W', [60, 90, 120, 150, 180]) + 0.9 * h.ap) * R.cardScale,
    ultRank: (h) => rankOf(h, 'R'),
    blue: (h) => (byRank(h, 'W', [40, 60, 80, 100, 120]) + h.ad + h.ap) * R.cardScale * tfCardAmp(h),
    blueMana: (h) => byRank(h, 'W', [70, 90, 110, 130, 150]),
    red: (h) => (byRank(h, 'W', [30, 45, 60, 75, 90]) + h.ad + 0.7 * h.ap) * R.cardScale * tfCardAmp(h),
    yellow: (h) => (byRank(h, 'W', [15, 22.5, 30, 37.5, 45]) + h.ad + 0.5 * h.ap) * R.cardScale * tfCardAmp(h),
    stackedDeck: (h) => (byRank(h, 'E', [65, 90, 115, 140, 165]) + 0.2 * h.ad + 0.4 * h.ap) * R.cardScale,
    claw: (h) => (byRank(h, 'Q', [15, 30, 45, 60, 75]) + 0.45 * h.ad) * R.cardScale,
    chargeHit: (h) => byRank(h, 'E', [9.5, 11.5, 13.5, 15.5, 17.5]),
    purge: (h) => (12 + byRank(h, 'W', [0.20, 0.235, 0.27, 0.305, 0.34]) * h.ad) * R.cardScale,
    mirrorMark: (h) => (byRank(h, 'R', [140, 300, 460]) + 0.8 * h.ap) * R.cardScale,
    poolHeal: (h) => byLevel(h, 24, 90) + 0.045 * h.maxHp,
    plagueHeal: (h) => byLevel(h, 60, 140) + 0.28 * h.ap,
    fear: (h) => byRank(h, 'Q', [4, 4.5, 5, 5.5, 6]) + 0.03 * h.ap,
    repeatFear: (h) => skillValues.fear(h) * 2,
    drain: (h) => byRank(h, 'W', [12, 14.5, 17, 19.5, 22]),
    leech: (h) => byRank(h, 'W', [18, 24, 30, 36, 42]),
    starfire: (h) => byRank(h, 'E', [8, 8.5, 9, 9.5, 10]) + 0.015 * h.ap,
    // 牌面、普攻面板和实际结算共用当前属性。目标生命项保留为百分比。
    cardScale: () => R.cardScale,
    spikeBase: h => byRank(h, 'E', [22,38,54,70,86]) + .25 * h.ap,
    spikePct: h => byRank(h, 'E', [2.5,2.85,3.2,3.55,3.9]) + (h.feast?.stacks || 0) * .25,
    ricochet: h => h.ad * byRank(h, 'W', [.4,.425,.45,.475,.5]),
    spellShieldHeal: h => (byRank(h, 'E', [.6,.65,.7,.75,.8]) * h.ad + .5 * h.ap) * R.cardScale,
    rejuvenation: h => (byRank(h, 'Q', [60,75,90,105,120]) + .3 * h.ap) * R.cardScale,
    toxicHit: h => (byRank(h, 'E', [9,23,37,51,65]) + .3 * h.ap + .05 * Math.max(0, h.ad - h.baseAd)) * R.cardScale,
    toxicDot: h => (byRank(h, 'E', [24,48,72,96,120]) + .4 * h.ap + .1 * Math.max(0, h.ad - h.baseAd)) * R.cardScale,
    rainVulnerability: h => 40 + .06 * h.ap,
    rangerAttack: h => basicAttackPower(h, true),
    rageUnit: h => byRank(h, 'Q', [.5,.95,1.4,1.85,2.3]) + .012 * h.ap,
    empowerHit: h => (byRank(h, 'W', [50,85,120,155,190]) + .6 * h.ap) * R.cardScale,
    hateSpike: h => (byRank(h, 'Q', [15,25,35,45,55]) + .25 * h.ap) * R.cardScale,
    whiplashPct: h => (3 + .015 * h.ap) * R.cardScale,
    whiplashBonusPct: h => (4 + .025 * h.ap) * R.cardScale,
    whiplashBase: h => byRank(h, 'E', [80,120,160,200,240]) * R.cardScale,
    venomSlow: h => byRank(h, 'W', [30,35,40,45,50]) + .06 * h.ap,
    venomPhysical: h => (byRank(h, 'E', [25,35,45,55,65]) + .5 * Math.max(0, h.ad - h.baseAd)) * R.cardScale,
    venomMagic: h => .6 * h.ap * R.cardScale,
    despairPct: h => byRank(h, 'W', [1,1.25,1.5,1.75,2]) + .005 * h.ap,
    tantrumGuard: h => byRank(h, 'E', [5,7,9,11,13]) + .03 * (Math.max(0, h.armor - h.baseArmor) + Math.max(0, h.mr - h.baseMr)),
    powerballHit: h => (byRank(h, 'Q', [80,120,160,200,240]) + h.ap) * R.cardScale,
    curlReflect: h => 15 + (h.armor + h.mr) * .1,
    slamHit: h => (40 + h.ap) * R.cardScale,
    wuju: (h) => byRank(h, 'E', [20, 25, 30, 35, 40]) + 0.35 * h.ad,
    highlander: (h) => byRank(h, 'R', [25, 45, 65]),
    trample: (h) => byLevel(h, 20, 275) * R.cardScale,
    unbreakable: (h) => byRank(h, 'R', [30, 38, 46]),
    flux: (h) => byRank(h, 'R', [40, 65, 90]),
    explosion: (h) => (byRank(h, 'W', [40, 65, 90, 115, 140]) + 0.4 * h.ap) * R.cardScale + 0.14 * h.maxHp,
  };

  // 在展示或施放时取快照，不把临时属性写回共享卡牌。伤害是目标抗性、暴击前的面板值。
  function cardDescription(hero, card, text = card?.desc) {
    if (!hero || !card || !text) return text || '';
    if (card.summonerCardId === 'blade_waltz') return `随机斩击 <b>${card.dmg.hits}</b> 次，每段造成 <b>${round(cardBase(hero, card, 'dmg'))}</b> 物理伤害，可命中不同敌人。`;
    if (card.summoner || card.key === 'S') return text;
    // 凯尔 · 星火符刃：按当前等级与属性计算实际数值，不把各等级数组展示给玩家自行换算。
    if (hero.champId === 'kayle' && card.key === 'E') {
      const extraAd = Math.max(0, (hero.ad || 0) - (hero.baseAd || hero.champ?.stats?.ad || 0));
      const onHit = round((byRank(hero, 'E', [15, 20, 25, 30, 35]) + 0.2 * (hero.ap || 0) + 0.1 * extraAd) * R.cardScale);
      const starfirePct = Number(skillValues.starfire(hero).toFixed(2));
      text = text
        .replace(/额外的\(【15\/20\/25\/30\/35】\+20%【法术强度】\s*\+10%【额外攻击力】\)魔法伤害/, `额外的 <b>${onHit}</b> 点魔法伤害`)
        .replace(/\((\{\{starfireText\}\})\)/, `<b>${starfirePct}%</b>`);
    }
    const amount = (stat) => {
      const base = cardBase(hero, card, stat);
      if (stat === 'heal') return round(base * (hero.healPower || 1));
      if (stat === 'shield') return round(base * (hero.shieldPower || 1));
      return round(base);
    };
    if (text.includes('{{')) {
      return text.replace(/\{\{(\w+)\}\}/g, (_, key) => {
        if (key === 'dmg' || key === 'shield' || key === 'heal' || key === 'thrust') return amount(key);
        if (key === 'total') return round(cardBase(hero, card, 'dmg') * card.dmg.hits);
        if (key === 'fiddleRTotal') return '【750/1250/1750】【随等级提升】+250%【法术强度】';
        if (key === 'starfireText') return '【8% /8.5%/9%/9.5%/10%】+0.015%【法术强度】';
        if (key === 'transfusion') return hero.flags.vladQCharges >= 1 ? '【强化】' : '';
        if (key === 'mimicName') return hero.champ.cards[mimicKey(hero)].name;
        if (key === 'mimicEffect') {
          if (mimicKey(hero) === 'Q') return '引爆魔印再造成 <b>' + round(skillValues.mirrorMark(hero)) + '</b> 点魔法伤害。';
          return mimicKey(hero) === 'E' ? '禁锢目标 1 回合。' : '命中敌方全体。';
        }
        if (card.descByLevel && Object.hasOwn(card.descByLevel, key)) {
          const values = card.descByLevel[key];
          return Number(byLevel(hero, ...values).toFixed(2));
        }
        if (card.descValues && Object.hasOwn(card.descValues, key)) {
          const values = card.descValues[key];
          const value = Array.isArray(values) ? byRank(hero, card.key, values) : values;
          return Number(value.toFixed(2));
        }
        const value = skillValues[key](hero);
        if (key.endsWith('Pct') || ['cardScale','rageUnit','venomSlow','rainVulnerability','tantrumGuard','spikeBase'].includes(key)) return Number(value.toFixed(2));
        if (key === 'poolHeal' || key === 'plagueHeal') return round(value * (hero.healPower || 1));
        return ['wind', 'tibbersBurn', 'chargeHit', 'fear', 'repeatFear', 'drain', 'leech', 'starfire', 'galioMagicDr', 'galioPhysDr'].includes(key)
          ? Number(value.toFixed(2)) : round(value);
      }).replace(/\s+<\/b>/g, '</b>');
    }

    // 旧牌的首个同类点数是主效果，后续的追加伤害、持续时间和触发阈值保持原样。
    let desc = text;
    if (hero.champId === 'yorick' && card.key === 'Q') {
      desc = desc.replace('基础物理伤害，另加攻击力的 50%', '物理伤害').replace('基础生命，另加最大生命值的 6%', '生命');
    }
    if (card.dmg) {
      const hits = /每波对|每段造成/.test(desc) ? 1 : (card.dmg.hits || 1);
      const damage = round(cardBase(hero, card, 'dmg') * hits);
      desc = desc.replace(/<b>[\d.]+<\/b>(?=\s*点(?:物理|魔法|真实)?伤害)/, '<b>' + damage + '</b>');
    }
    if (card.shield) desc = desc.replace(/<b>[\d.]+<\/b>(?=\s*点(?:魔法)?护盾)/, '<b>' + amount('shield') + '</b>');
    if (card.heal) {
      desc = desc.replace(/<b>[\d.]+<\/b>(?=\s*点(?:生命|治疗))/, '<b>' + amount('heal') + '</b>');
      desc = desc.replace(/(回复|恢复)生命/, '$1 <b>' + amount('heal') + '</b> 点生命');
      // 卡尔萨斯 E 和卡萨丁 W 同时回复两种资源，旧牌面只列出了法力。
      if (card.heal.target === 'self' && !desc.includes('点生命')) {
        desc = desc.replace(/(回复 <b>\d+<\/b> 点法力)/, '$1和 <b>' + amount('heal') + '</b> 点生命');
      }
    }
    if (hero.champId === 'shen') desc = desc.replace('30/40/50', [30, 40, 50][energyTier(hero)]);
    if (hero.champId === 'zed') desc = desc.replace('30/35/40/45/50', byRank(hero, 'W', [30, 35, 40, 45, 50]));
    return desc;
  }

  function cardBase(hero, card, stat, power = hero.power, target = null) {
    const data = stat === 'dmg' && card.special === 'leblanc_mimic' ? MIMIC_DAMAGE[mimicKey(hero)] : card[stat];
    if (card.special === 'vladimir_transfusion' && hero.flags.vladQCharges >= 1) {
      if (stat === 'dmg') return (byLevel(hero, 148, 296) + 1.11 * hero.ap) * R.cardScale;
      if (stat === 'heal') return byLevel(hero, 30, 200) + (0.05 + 0.0004 * hero.ap) * Math.max(0, hero.maxHp - hero.hp);
    }
    if (!data || !data.base || !data.base.length) return 0;
    const rank = rankOf(hero, card.key);
    const base = data.baseByLevel ? byLevel(hero, ...data.baseByLevel) : data.base[Math.min(rank - 1, data.base.length - 1)];
    const scale = R.cardScale;
    const pick = (key) => {
      if (data[key + 'ByLevel']) return byLevel(hero, ...data[key + 'ByLevel']);
      const value = data[key];
      if (Array.isArray(value)) return Number(value[Math.min(rank - 1, value.length - 1)]) || 0;
      return Number(value) || 0;
    };
    let value = base;
    if (stat === 'dmg' || stat === 'thrust') {
      value += pick('ad') * hero.ad;
      value += pick('extraAd') * Math.max(0, hero.ad - (hero.baseAd || hero.champ.stats.ad || 0));
      value += pick('ap') * hero.ap;
      value += pick('hp') * hero.maxHp;
      value += pick('bonusHp') * Math.max(0, hero.maxHp - (hero.baseHp || 0));
      value += pick('armor') * hero.armor;
      value += pick('mr') * hero.mr;
      value += pick('mana') * Math.max(0, hero.maxMana - hero.baseMaxMana);
      value += pick('targetMaxHp') * (target?.maxHp || 0);
    } else if (stat === 'shield' || stat === 'heal') {
      value += pick('ad') * hero.ad;
      value += pick('ap') * hero.ap;
      value += pick('hp') * hero.maxHp;
      value += pick('bonusHp') * Math.max(0, hero.maxHp - (hero.baseHp || 0));
      value += pick('missingHp') * Math.max(0, hero.maxHp - hero.hp);
    }
    if (stat === 'heal' && data.missingHpMax) {
      value *= 1 + data.missingHpMax * clamp(1 - hero.hp / Math.max(1, hero.maxHp), 0, 1);
    }
    // 预览使用当前资源，施放时传入已支付的数量，避免扣费后加成为零。
    let bonus = 0;
    if (stat === 'shield' && hero.champId === 'sett' && card.key === 'W') bonus = power;
    if (stat === 'heal' && hero.champId === 'tryndamere' && card.key === 'Q') {
      bonus = power * skillValues.rageUnit(hero);
    }
    if ((stat === 'dmg' || stat === 'thrust') && data.critScale) {
      value *= 1 + clamp(hero.crit * Math.max(0, hero.critDmg - 1) * pick('critScale'), 0, 2);
    }
    if (stat === 'dmg' && hero.champId === 'tristana' && ['E', 'R'].includes(card.key)) value += byLevel(hero, 30, 185);
    if (stat === 'dmg' && card.refitEmpowered) value *= 2;
    // 终极觉醒：R 技能伤害倍率（定胜负 / 绝地翻盘）
    if (card.key === 'R' && (stat === 'dmg' || stat === 'thrust')) {
      const awaken = (hero.champ && hero.champ.ultAwaken) || (D.CHAMPIONS[hero.champId] && D.CHAMPIONS[hero.champId].ultAwaken);
      if (awaken && awaken.dmgAmp) value *= 1 + awaken.dmgAmp;
      const ultAmp = (hero.mods && hero.mods.ultAmpPct) || 0;
      if (ultAmp) value *= 1 + ratio(ultAmp);
    }
    // 低生命增伤（裁决使 / 虚空等）：对技能伤害同样生效
    if ((stat === 'dmg' || stat === 'thrust') && target && hero.mods && hero.mods.lowHpAmp
      && target.maxHp > 0 && target.hp / target.maxHp <= (hero.mods.lowHpBelow || 0.4)) {
      value *= 1 + ratio(hero.mods.lowHpAmp);
    }
    return value * scale + bonus;
  }

  // 层数与持续时间分别结算。普通层每轮减一，指定持续回合的效果独立到期。
  const STATUS_RATES = { weak: 0.25, healcut: 0.4, vulnerable: 0.3 };
  const STUN_MAX_STACKS = 10;
  // 可扩展的状态层数上限表：后续新增控制/减益状态可直接登记上限，无需改多处判断。
  const STATUS_CAPS = Object.create(null);
  STATUS_CAPS.stun = STUN_MAX_STACKS;
  STATUS_CAPS.slow = 5;

  function registerStatusCap(status, maxStacks) {
    if (!status) return () => {};
    const key = String(status);
    const previous = STATUS_CAPS[key];
    if (maxStacks == null) {
      delete STATUS_CAPS[key];
    } else {
      const cap = Math.floor(Number(maxStacks));
      if (!Number.isFinite(cap) || cap < 0) return () => {};
      STATUS_CAPS[key] = cap;
    }
    // 返回撤销函数，便于测试或临时机制结束后恢复原有上限。
    return () => {
      if (previous == null) delete STATUS_CAPS[key];
      else STATUS_CAPS[key] = previous;
    };
  }

  function capStatusStacks(status, value) {
    const total = Number(value);
    if (!Number.isFinite(total)) return 0;
    const safe = Math.max(0, total);
    const cap = STATUS_CAPS[status];
    return cap == null ? safe : Math.min(cap, safe);
  }

  function statusEffect(hero, key) {
    const count = capStatusStacks(key, hero.statuses?.[key] || 0);
    if (!count) return 0;
    if (key === 'slow') return count * 0.10;
    if (key === 'vulnerable') {
      const timed = hero.statusMeta?.vulnerable?.timed || [];
      return Math.max(0, count - timed.length) * STATUS_RATES.vulnerable
        + timed.reduce((sum, entry) => sum + entry.rate, 0);
    }
    if (key === 'weak' || key === 'healcut') return Math.min(0.9999, 1 - (1 - STATUS_RATES[key]) ** count);
    return count;
  }

  function decayStatus(hero, key) {
    const count = hero.statuses[key] || 0;
    const timed = hero.statusMeta?.[key]?.timed || [];
    const ordinary = Math.max(0, count - timed.length - 1);
    if (timed.length) hero.statusMeta[key].timed = timed.filter(entry => --entry.rounds > 0);
    hero.statuses[key] = ordinary + (hero.statusMeta?.[key]?.timed?.length || 0);
  }

  function damageAfterDefense(source, target, amount, type, critical = false) {
    if (!(amount > 0)) return 0;
    if (type === 'true') return amount;
    const mods = target.mods || {};
    let reduction = stackReduction(target.dmgReduceBuff, mods.dmgReducePct);
    if (target.champId === 'galio' && target.flags && target.flags.galioW) {
      reduction = stackReduction(reduction, galioWReduction(target, type, target.flags.galioW.rank));
    }
    if (target.champId === 'masteryi' && target.flags && target.flags.masterYiWRounds > 0) {
      const pct = target.flags.masterYiWRounds >= 3 ? 70 : byRank(target, 'W', [45, 47.5, 50, 52.5, 55]);
      reduction = stackReduction(reduction, pct / 100);
    }
    if (critical) reduction = stackReduction(reduction, mods.dmgReduceCrit);
    const value = amount * (source ? ampOf(source, type) : 1) * (1 + statusEffect(target, 'vulnerable')) * mitigation(target, type, source);
    return Math.max(1, value * (1 - reduction) - (mods.dmgReduce || 0));
  }

  function previewCard(battle, hero, card, primary) {
    const lines = [];
    const compact = [];
    const dmg = cardBase(hero, card, 'dmg');
    if (card.summonerCardId === 'blade_waltz') {
      const summary = `${round(dmg)} 物理 × ${card.dmg.hits} · 随机目标`;
      return { compact: [summary], lines: [summary + '（抗性前）'] };
    }
    if (dmg > 0 && card.dmg) {
      const targets = pickTargets(battle, hero, card.target || 'enemy', primary);
      const type = card.dmg.type || 'magic';
      const hits = card.thrust ? 2 : card.dmg.hits || 1;
      let total = 0;
      targets.forEach((target) => {
        total += card.thrust
          ? damageAfterDefense(hero, target, dmg, type) + damageAfterDefense(hero, target, cardBase(hero, card, 'thrust'), type)
          : damageAfterDefense(hero, target, cardBase(hero, card, 'dmg', hero.power, target), type) * hits;
      });
      const label = type === 'physical' ? '物理' : type === 'magic' ? '魔法' : '真实';
      if (targets.length > 1) {
        lines.push(`约 ${round(total)} 点${label}总伤害 · ${targets.length} 名目标`);
        if (total > 0) compact.push(`${round(total)} ${label}×${targets.length}`);
      } else if (total > 0) {
        const suffix = card.thrust ? '（斩击 + 突刺）' : hits > 1 ? `（${hits} 段 × ${round(total / hits)}）` : '';
        lines.push(`约 ${round(total)} 点${label}伤害${suffix}`);
        compact.push(`${round(total)} ${label}${hits > 1 ? ` · ${hits} 段` : ''}`);
      }
    }
    const shield = cardBase(hero, card, 'shield');
    if (shield > 0) {
      const shieldTarget = (card.shield && card.shield.target) || 'self';
      const targets = pickTargets(battle, hero, shieldTarget, primary);
      const value = round(shield * hero.shieldPower);
      lines.push(targets.length > 1 ? `为 ${targets.length} 名友军各提供 ${value} 护盾` : `${value} 护盾`);
      compact.push(targets.length > 1 ? `${value} 护盾×${targets.length}` : `${value} 护盾`);
    }
    const heal = cardBase(hero, card, 'heal');
    if (heal > 0) {
      const healTarget = (card.heal && card.heal.target) || 'self';
      const targets = pickTargets(battle, hero, healTarget, primary);
      const value = round(heal * hero.healPower);
      lines.push(targets.length > 1 ? `为 ${targets.length} 名友军各回复 ${value} 生命` : `回复 ${value} 生命`);
      compact.push(targets.length > 1 ? `${value} 治疗×${targets.length}` : `${value} 治疗`);
    }
    const statuses = [];
    const collectStatus = (effect) => {
      if (effect && effect.type === 'status' && D.STATUSES[effect.status]) {
        const name = D.STATUSES[effect.status].name;
        if (!statuses.includes(name)) statuses.push(name);
      }
    };
    (card.effects || []).forEach(collectStatus);
    if (card.bonus && card.bonus.status) collectStatus({ type: 'status', status: card.bonus.status });
    if (statuses.length) {
      lines.push(`附加 ${statuses.join(' / ')}`);
      compact.push(statuses.join('/'));
    }
    const draws = (card.effects || []).filter((effect) => effect.type === 'draw').reduce((sum, effect) => sum + (effect.amount || 1), 0);
    if (draws) { lines.push(`抽 ${draws} 张牌`); compact.push(`抽 ${draws}`); }
    if (card.executeBelow) {
      lines.push(`生命 ≤ ${Math.round(card.executeBelow * 100)}% 可处决`);
      compact.push(`斩杀 ≤${Math.round(card.executeBelow * 100)}%`);
    }
    const payment = skillCost(hero, card);
    return { cost: payment.mana, payment, lines, compact, affordable: !payment.reason };
  }

  /* ======================================================================
     3. 事件 / 日志
     ====================================================================== */

  // extra 可选：{ skill: {name,icon,desc,champId,champName,key,ownerName,side,type} }，
  // 只有「打出技能 / 使用召唤师技能」这类日志才携带，供界面悬停显示技能详情。
  function pushLog(battle, text, tone = 'system', hero, tag, extra) {
    const entry = {
      id: U.uid('log'), round: battle.round, text, tone,
      hero: hero ? hero.uid : null,
      side: hero ? hero.side : null,
      tag: tag || null,
    };
    if (extra && extra.skill) entry.skill = extra.skill;
    battle.log.push(entry);
    if (battle.log.length > 160) battle.log.shift();
  }

  // 技能元数据：日志悬停用。
  function skillMetaOf(hero, card, type) {
    const champ = (hero && hero.champ) || {};
    return {
      name: (card && card.name) || '',
      icon: (card && card.icon) || '',
      desc: cardDescription(hero, card),
      champId: (hero && hero.champId) || champ.id || '',
      champName: champ.name || (hero && hero.name) || '',
      key: (card && card.key) || 'S',
      ownerName: (hero && hero.owner && hero.owner.name) || (hero && hero.name) || '',
      side: (hero && hero.side) || '',
      type: type || ((card && card.summoner) ? 'summoner' : 'skill'),
    };
  }

  function float(battle, hero, amount, type, label, details = {}) {
    battle.floats.push({
      // 浮字保留正负号。属性计算用的 round() 会把所有伤害截成 0。
      id: U.uid('f'), hero: hero.uid, side: hero.side, amount: Math.round(amount),
      type, label: label || '', ...details,
    });
    if (battle.floats.length > 40) battle.floats.shift();
  }

  function isCombatHero(hero) {
    return Boolean(hero && !hero.isPet && !hero.isClone && !hero.isDecoy);
  }

  function statsOf(battle, hero) {
    const key = hero.side === 'ally' ? 'allies' : 'enemies';
    const bucket = battle.stats[key];
    const entry = bucket[hero.uid] || (bucket[hero.uid] = {
      damage: 0, taken: 0, healing: 0, shielding: 0, kills: 0, deaths: 0, assists: 0, cards: 0,
    });
    return entry;
  }

  // 助攻记录：英雄对敌方英雄造成过攻击/伤害后，3 个战斗回合内该目标阵亡且不是自己击杀，记 1 次助攻。
  function recordAttackParticipation(battle, source, target) {
    if (!battle || !isCombatHero(source) || !isCombatHero(target) || source.side === target.side) return;
    if (!battle.attackLog) battle.attackLog = {};
    const targetLog = battle.attackLog[target.uid] || (battle.attackLog[target.uid] = {});
    targetLog[source.uid] = battle.round || 1;
  }

  function recordDeathAndAssists(battle, target, killer) {
    if (!battle || !isCombatHero(target)) return;
    statsOf(battle, target).deaths += 1;
    const attackers = (battle.attackLog && battle.attackLog[target.uid]) || {};
    const round = battle.round || 1;
    const side = target.side === 'ally' ? battle.enemies : battle.allies;
    Object.keys(attackers).forEach((uid) => {
      if (round - Number(attackers[uid]) > 3) return;
      if (killer && killer.uid === uid) return;
      const helper = (side || []).find((unit) => unit && unit.uid === uid && isCombatHero(unit));
      if (helper) statsOf(battle, helper).assists += 1;
    });
  }

  // 战斗内的赏金记入每名英雄自己的钱包，结算时再分发回个人金币余额。
  function awardBattleGold(battle, hero, amount, note) {
    const value = Math.max(0, Math.round(amount || 0));
    if (!value || !hero) return 0;
    if (hero.side === 'ally') battle.goldEarned += value;
    else battle.enemyGoldEarned += value;
    if (!battle.goldEarnedByHero) battle.goldEarnedByHero = {};
    if (!battle.goldEarnedByHero[hero.teamId]) battle.goldEarnedByHero[hero.teamId] = {};
    const slotIndex = Number.isInteger(hero.slot) ? hero.slot : 0;
    battle.goldEarnedByHero[hero.teamId][slotIndex] = (battle.goldEarnedByHero[hero.teamId][slotIndex] || 0) + value;
    if (note) pushLog(battle, note, 'gold', hero);
    return value;
  }

  /* ======================================================================
     4. 伤害 / 治疗 / 护盾
     ====================================================================== */

  // 输出和承伤按真正损失的生命记账。护盾吸收单列，溢出、生命消耗不算伤害。
  function recordInjury(battle, source, target, value) {
    if (target.flags?.karthusGhost || target.flags?.refitUntargetable) return 0;
    const floor = target.flags.refitUndying?.floor || 0;
    const lost = Math.min(Math.max(0, target.hp - floor), Math.max(0, value));
    if (!lost) return 0;
    target.hp -= lost;
    target.flags.refitLastInjury = battle.round;
    if (target.champId === 'missfortune') target.flags.refitSafeRounds = 0;
    if (target.champId === 'evelynn') { target.flags.refitHidden = false; target.flags.refitLastAction = battle.round; }
    refitLinkDamage(target, source, lost);
    if (target.champId === 'tryndamere' || target.champId === 'missfortune') recomputeStats(target);
    statsOf(battle, target).taken += lost;
    if (source && source !== target) statsOf(battle, source).damage += lost;
    if (target.champId === 'sett') gainPower(target, lost);
    if (target.champId === 'tryndamere') {
      const old = target.power;
      gainPower(target, R.sufferingFury * (1 + Math.floor(lost * 10 / target.maxHp)));
      if (target.power > old) float(battle, target, target.power - old, 'fury', '怒气');
    }
    const victimScheme = target.champ && target.champ.powerScheme;
    if (victimScheme && victimScheme.onDamaged) {
      const rawGain = victimScheme.onDamaged;
      const gain = typeof rawGain === 'function' ? rawGain(target, lost) : rawGain;
      if (gain) gainPower(target, gain, battle);
    }
    if (source && source !== target && source.champ && source.champ.powerScheme && source.champ.powerScheme.onDealDamagePct) {
      gainPower(source, lost * source.champ.powerScheme.onDealDamagePct, battle);
    }
    return lost;
  }

  // 魔法伤害先消耗专用盾，所有伤害都能消耗通用盾。
  function absorbDamage(target, value, type) {
    const magic = type === 'magic' ? Math.min(target.magicShield || 0, target.shield, value) : 0;
    if (magic) {
      target.magicShield -= magic;
      target.shield -= magic;
    }
    const general = Math.min(Math.max(0, target.shield - (target.magicShield || 0)), value - magic);
    target.shield -= general;
    refitAbsorbed(target, magic, general);
    return magic + general;
  }

  function dealDamage(battle, source, target, amount, options = {}) {
    if (!target || !target.alive || target.downed || amount <= 0) return 0;
    const damageSkill = options.skill || source?.flags?.currentDamageSkill || {
      name: options.isBasic ? '普通攻击' : source?.isPet ? '召唤物攻击' : source ? '战斗效果' : '场地效果',
      type: options.isBasic ? 'basic' : source?.isPet ? 'summon' : source ? 'effect' : 'environment',
    };
    const miss = label => {
      float(battle, target, 0, 'miss', label, { source: source?.uid, skill: damageSkill });
      return 0;
    };
    const blocked = refitBlock(battle, source, target, options);
    if (blocked) return miss(blocked);
    if (options.refitDecoy) target = options.refitDecoy;
    if (source && source.side !== target.side && target.champId === 'xinzhao'
      && target.flags.xinzhaoGuardRounds > 0
      && source.uid !== target.flags.xinzhaoGuardTargetUid) {
      return miss('新月护卫');
    }
    if (target.flags && target.flags.vladPoolRounds > 0 && source && source.side !== target.side
      && source.uid !== target.uid && options.floatType !== 'dot') {
      return miss('血红之池');
    }
    if (target.flags && target.flags.kayleImmuneRounds > 0 && source && source.uid !== target.uid) {
      return miss('圣裁之刻');
    }
    // 乐芙兰：镜花水月发动后的 1 回合内无法被直接攻击；单体敌方伤害 50% 转给幻像，否则落空。
    if (target.champId === 'leblanc' && !target.isDecoy && target.flags.leblancHiddenUntil >= battle.round
      && source && source.side !== target.side) {
      const mirror = (battle.companions || []).find((unit) => unit.alive && unit.isMirror && unit.ownerUid === target.uid);
      if (mirror && Math.random() < 0.5) {
        target = mirror;
        options = { ...options, noEffigy: true };
      } else {
        return miss('镜花水月');
      }
    }
    // 费德提克：受击时生成草间人，并按 R 等级的概率让其替本体承受本次伤害。
    if (target.champId === 'fiddlesticks' && !target.isDecoy && source && source.side !== target.side
      && !options.noEffigy && !options.isOnHit) {
      let effigy = fiddleEffigyOf(battle, target);
      if (!effigy) {
        const brokenRound = target.flags.fiddleEffigyBrokenRound;
        if (brokenRound == null || battle.round - brokenRound >= 2) {
          effigy = createFiddleEffigy(battle, target);
        }
      }
      if (effigy) {
        const rrank = Math.min(2, Math.max(0, rankOf(target, 'R') - 1));
        const chance = [0.20, 0.28, 0.36][rrank];
        if (Math.random() < chance) {
          target = effigy;
          options = { ...options, noEffigy: true };
        }
      }
    }
    const type = options.type || 'physical';
    // 只要对本回合/近三回合内敌对英雄发起过攻击（即便被闪避/护盾吸收），就进入助攻候选窗口。
    if (source && source.side !== target.side) recordAttackParticipation(battle, source, target);
    let effectiveHit = source && Number.isFinite(source.hit) ? source.hit : 1;
    if (source?.champId === 'warwick' && target && !target.isPet && !target.isClone && target.maxHp > 0
      && target.hp / target.maxHp < 0.5) {
      effectiveHit += byRank(source, 'W', [0.35, 0.425, 0.5, 0.575, 0.65]);
    }
    // 命中率默认 100%、闪避率默认 0%：最终闪避概率 = 对手闪避率 + (1 - 命中率)，限制在 0%~100%。
    const evadeChance = clamp((target.dodge || 0) + 1 - effectiveHit, 0, 1);
    const trueSight = Boolean(target.flags && target.flags.leblancTrueSightUntil != null
      && battle.round <= target.flags.leblancTrueSightUntil);
    if (!options.isOnHit && !trueSight && evadeChance && (type === 'physical' || options.isBasic) && Math.random() < evadeChance) {
      pushLog(battle, `${target.name} 闪避了这次攻击${source && source.hit ? `（${source.name} 命中 ${Math.round(source.hit * 100)}%）` : ''}`, 'status', target);
      return miss('闪避');
    }
    // 命中结果由发起这一次攻击的调用方持有，避免反伤、分身或嵌套触发覆盖目标。
    if (options.hitResult) options.hitResult.target = target;
    amount = refitDamageAmount(battle, source, target, amount, options);
    let value = damageAfterDefense(source, target, amount, type, options.isCritical);
    if (type === 'physical' && target.flags.refitAmumuGuard) value = Math.max(0, value - target.flags.refitAmumuGuard.amount);
    if (target.flags.refitCounter && source?.flags.refitCast?.aoe) value *= 0.75;
    const before = target.hp;
    const shieldBefore = target.shield;
    const absorbed = absorbDamage(target, value, type);
    const lost = recordInjury(battle, source, target, value - absorbed);
    triggerLeBlancMirror(battle, target);
    if (target.champId === 'galio') {
      target.flags.lastDamagedRound = battle.round;
      delete target.flags.galioShieldGranted;
    }
    const dealt = lost + absorbed;
    if (dealt > 0 && source && source.combatTaskStats && source.flags && source.flags.taskCardCast
      && source.side !== target.side && target && !target.isPet && !target.isClone) {
      const cast = source.flags.taskCardCast;
      if (!cast.hitTargets[target.uid]) {
        cast.hitTargets[target.uid] = true;
        source.combatTaskStats.skillHits += 1;
      }
    }
    refitDamaged(battle, source, target, dealt, lost, type, options);
    if (target.mods && target.mods.olafRage && target.hp > 0) recomputeStats(target);
    const molten = target.flags.annieMolten;
    if (molten && molten.round === battle.round && source && source.side !== target.side
      && shieldBefore > 0 && !molten.attackers[source.uid]) {
      molten.attackers[source.uid] = true;
      const owner = combatantsOf(battle).find((unit) => unit.uid === molten.ownerUid);
      if (owner) {
        dealDamage(battle, owner, source, skillValues.reflect(owner), { type: 'magic', noThorns: true });
      }
    }
    if (source && source.champId === 'twistedfate' && source.side !== target.side
      && !target.isClone && !target.isPet && before > target.hp) {
      const tier = (source.mods && source.mods.loadedDiceTier) || 60;
      const paid = Math.max(1, Math.min(6, 1 + Math.floor((before - target.hp) / tier)));
      if (paid > 0) {
        awardBattleGold(battle, source, paid * 10);
      }
    }
    float(battle, target, -dealt, options.floatType || 'damage', '', {
      source: source ? source.uid : null,
      sourceName: source ? source.name : '',
      damageType: type,
      skill: damageSkill,
      isOnHit: Boolean(options.isOnHit),
      isCritical: Boolean(options.isCritical),
      absorbed: Math.round(absorbed), healthLost: Math.round(lost),
    });

    if (options.isBasic && options.isCritical) {
      const block = absorbed ? `，护盾吸收 ${round(absorbed)}` : '';
      pushLog(battle, `${source.name} 普攻暴击 → ${target.name}，造成 ${round(lost)} 点伤害${block}`, 'basic', source, 'basicCrit');
    }

    // 吸血 / 全能吸血
    const lifeSteal = (type === 'physical' && (options.isBasic || options.isOnHit) ? (source?.lifesteal || 0) : 0)
      + (source?.omnivamp || 0);
    if (lifeSteal > 0 && dealt > 0) healHero(battle, source, dealt * lifeSteal, true);

    // 荆棘（noThorns 防止反伤互相递归）
    if (!options.noThorns && target.mods && target.mods.thorns && source?.alive) {
      const scale = target.mods.thornsScale || {};
      const amount = target.mods.thorns + (scale.ad || 0) * target.ad
        + (scale.ap || 0) * target.ap + (scale.hp || 0) * target.maxHp
        + (scale.armor || 0) * target.armor + (scale.mr || 0) * target.mr;
      dealDamage(battle, target, source, amount, { type: 'magic', noThorns: true });
    }
    // 护盾反击
    if (!options.noThorns && target.mods && target.mods.shieldRetaliate && absorbed > 0) {
      dealDamage(battle, target, source, target.mods.shieldRetaliate, { type: 'magic', noThorns: true });
    }

    if (target.hp <= 0 && target.alive) {
      handleLethal(battle, source, target);
    } else {
      if (!options.noTriggers) fireTriggers(battle, target, 'damaged', { target: source });
      // 低生命触发改为逐条按各自阈值判定：每个 lowHp 触发器每场战斗只触发一次，
      // 修复此前统一在 40% 血线一次性拦截、低于 40% 的阈值（如中娅沙漏 35%）永远不触发的问题。
      if (target.hp / target.maxHp <= 0.75) fireTriggers(battle, target, 'lowHp', {});
      // 逃跑计划：生命值首次低于阈值时获得巨额护盾（每场战斗一次）。
      const escapePlan = target.mods && target.mods.escapePlan;
      if (escapePlan && !target.flags.escapePlanFired && target.hp / target.maxHp <= ratio(escapePlan.below)) {
        target.flags.escapePlanFired = true;
        const shieldValue = applyShield(battle, target, target.maxHp * ratio(escapePlan.shieldPct));
        pushLog(battle, `${target.name} 触发【逃跑计划】，获得 ${Math.round(shieldValue)} 点巨额护盾！`, 'augment', target);
      }
      if (!options.noExecute && source?.mods?.executeBelow && target.alive
        && target.hp / target.maxHp <= ratio(source.mods.executeBelow)) {
        dealDamage(battle, source, target, target.hp + target.shield + 1,
          { type: 'true', noTriggers: true, noSpellBlock: true, noExecute: true });
      }
      if (target.alive) checkUrgotMark(battle, target);
    }
    return dealt;
  }

  // 任务统计：记录由英雄主动为友方（含自身）提供的实际治疗/护盾量。
  function recordTaskSupport(battle, caster, target, value) {
    if (!caster || !caster.combatTaskStats || !target || !(value > 0)) return;
    if (caster.side !== target.side) return;
    caster.combatTaskStats.healShield += value;
  }

  function healHero(battle, hero, amount, quiet) {
    if (!hero.alive || hero.downed) return 0;
    let value = amount * (hero.healPower || 1);
    value *= 1 - statusEffect(hero, 'healcut');
    const before = hero.hp;
    hero.hp = Math.min(hero.maxHp, hero.hp + value);
    const healed = hero.hp - before;
    if (healed > 0) {
      if (hero.mods && hero.mods.olafRage || hero.champId === 'tryndamere') recomputeStats(hero);
      statsOf(battle, hero).healing += healed;
      if (!quiet) float(battle, hero, healed, 'heal');
      if (!quiet && battle) fireTriggers(battle, hero, 'heal', {});
    }
    return healed;
  }

  function applyShield(battle, hero, amount, kind) {
    if (!hero.alive || hero.downed) return 0;
    const value = amount * (hero.shieldPower || 1);
    hero.shield += value;
    if (kind === 'magic') hero.magicShield = (hero.magicShield || 0) + value;
    statsOf(battle, hero).shielding += value;
    float(battle, hero, value, 'shield');
    fireTriggers(battle, hero, 'shieldGain', {});
    return value;
  }

  function addBuff(source, target, stat, amount, turns, battle, skillName, triggerKey) {
    if (!target || !target.alive || !stat) return;
    // 同一技能或同一枚强化的减伤再次生效时刷新。独立来源和强化的不同等级仍可叠加。
    const reductionKey = triggerKey || (skillName && 'skill:' + skillName);
    if (stat === 'dmgReducePct' && reductionKey) {
      const active = target.buffs.find(buff => buff.stat === stat && buff.sourceUid === source?.uid
        && buff.reductionKey === reductionKey);
      if (active) {
        active.turns = Math.max(active.turns, turns || 1);
        active.amount = Number(amount) || 0;
        recomputeStats(target);
        return;
      }
    }
    target.buffs.push({
      reductionKey: stat === 'dmgReducePct' ? reductionKey : undefined,
      stat,
      amount: Number(amount) || 0,
      turns: Math.max(1, Number(turns) || 1),
      sourceUid: source ? source.uid : null,
      sourceName: (source && source.champ && source.champ.name) || (source && source.name) || '',
      sourceSkill: String(skillName || ''),
      sourceSide: source ? source.side : null,
    });
    recomputeStats(target);
  }

  /* ---- 状态来源记录 --------------------------------------------------------
     target.statusMeta[status] = { sourceUid, sourceName, sourceChampName, sourceSkillName, round }
     - 界面读取 sourceName / sourceChampName / sourceSkillName 显示「来自谁」；
     - taunt 仍保留原有的 statusMeta.tauntSource / tauntTurns（战斗目标选择依赖它）；
     - 状态层数归零或回合清除时移除对应 statusMeta 项，避免残留旧来源。 */
  function clearStatusMeta(hero, status) {
    if (!hero || !hero.statusMeta) return;
    delete hero.statusMeta[status];
    if (status === 'taunt') {
      delete hero.statusMeta.tauntSource;
      delete hero.statusMeta.tauntTurns;
    }
  }

  function pruneStatusMeta(hero) {
    if (!hero || !hero.statusMeta) return;
    Object.keys(hero.statusMeta).forEach((key) => {
      if (key === 'tauntSource' || key === 'tauntTurns') return;
      if (!(hero.statuses && hero.statuses[key] > 0)) delete hero.statusMeta[key];
    });
    if (!(hero.statuses && hero.statuses.taunt > 0)) {
      delete hero.statusMeta.tauntSource;
      delete hero.statusMeta.tauntTurns;
    }
  }

  const CONTROL = [...D.HARD_CC, 'taunt', 'silence', 'root', 'slow', 'blind'];
  // 第五次实际失去施法机会时立即净化，触发轮不扣免控时长。
  function recordControl(battle, hero, blocked) {
    const flags = hero.flags;
    if (flags.lastControlCheck === battle.round) return;
    const consecutive = flags.lastControlCheck === battle.round - 1;
    flags.lastControlCheck = battle.round;
    flags.controlStreak = blocked ? (consecutive ? flags.controlStreak || 0 : 0) + 1 : 0;
    if (flags.controlStreak < 5) return;
    flags.controlStreak = 0;
    flags.protectedRounds = 3;
    flags.protectionStart = battle.round;
    CONTROL.forEach((key) => { hero.statuses[key] = 0; });
    pruneStatusMeta(hero);
    recomputeStats(hero);
    pushLog(battle, hero.name + ' 连续 5 回合无法施法，已解除控制，接下来 3 回合免控。', 'status', hero);
  }

  function applyStatus(battle, source, target, status, stacks, meta) {
    if (!target || !target.alive || !status) return;
    if (!target.statuses || !(status in target.statuses)) return;
    if (target.flags.karthusGhost || target.flags.refitUntargetable || refitSpellBlocked(battle, source, target)) return;
    if (CONTROL.includes(status) && (target.flags.refitShields || []).some(s => s.key === 'black' && s.value > 0)) return;
    if (CONTROL.includes(status) && (target.flags.controlImmuneRounds > 0 || target.flags.protectedRounds > 0)) return;
    if ([...D.HARD_CC, 'silence'].includes(status) && stacks > 0) refitInterrupt(battle, target);
    const timed = target.statusMeta?.[status]?.timed || [];
    const sources = target.statusMeta?.[status]?.sources || [];
    const duration = STATUS_RATES[status] && meta?.turns;
    let amount = duration ? 1 : Number(stacks) || 0;
    if (!Number.isFinite(amount)) amount = 0;
    if (status === 'slow' && source && source.mods && source.mods.statusAmp) {
      amount *= Math.max(0.1, 1 + ratio(source.mods.statusAmp));
    }
    if (duration) timed.push({ rounds: duration, rate: meta.rate ?? STATUS_RATES[status] });
    const total = Math.max(0, (target.statuses[status] || 0) + amount);
    target.statuses[status] = capStatusStacks(status, total);
    if (!target.statusMeta) target.statusMeta = {};
    // 记录来源：优先使用当前打出的牌名（ctx.cardName），没有则回退到来源英雄名。
    if (source && target.statuses[status] > 0) {
      const info = meta || {};
      const sourceChampName = (source.champ && source.champ.name) || source.name || '';
      target.statusMeta[status] = {
        sourceUid: source.uid || null,
        sourceName: source.name || sourceChampName,
        sourceChampName,
        sourceSkillName: info.cardName || info.skillName || sourceChampName,
        round: battle.round,
      };
      if (D.STATUSES[status].dot && amount > 0) {
        target.statusMeta[status].sources = sources;
        const sourceEntry = sources.find((entry) => entry.sourceUid === source.uid);
        if (sourceEntry) {
          sourceEntry.stacks += amount;
          sourceEntry.skillName = info.cardName || info.skillName || sourceChampName;
        } else {
          sources.push({
            sourceUid: source.uid || null,
            stacks: amount,
            skillName: info.cardName || info.skillName || sourceChampName,
          });
        }
      }
    } else if (target.statuses[status] <= 0) {
      clearStatusMeta(target, status);
    }
    if (timed.length && target.statuses[status]) {
      target.statusMeta[status] ||= {};
      target.statusMeta[status].timed = timed;
    }
    // 嘲讽原有的目标选择字段：只在嘲讽仍然生效时指向来源。
    if (status === 'taunt' && source && target.statuses.taunt > 0) target.statusMeta.tauntSource = source;
    if (status === 'taunt' && target.statuses.taunt > 0) target.statusMeta.tauntTurns = 1;
    if (status === 'slow') {
      // 迟滞层数上限（默认 5，可通过 registerStatusCap 调整）；立即削减最大法力值，无蓝条英雄不受影响。
      target.statuses.slow = capStatusStacks('slow', target.statuses.slow);
      const usesMana = target.champ && target.champ.resource === '法力' && target.maxMana > 0;
      if (usesMana) {
        const before = target.maxMana;
        recomputeStats(target);
        const cut = Math.max(0, before - target.maxMana);
        if (cut > 0) {
          pushLog(battle, `${target.name} 受迟滞影响，最大法力值降低 ${cut} 点`, 'status', target);
          float(battle, target, -cut, 'status', '迟滞');
        }
      } else {
        float(battle, target, stacks, 'status', D.STATUSES[status] ? D.STATUSES[status].glyph : status);
      }
    } else {
      float(battle, target, stacks, 'status', D.STATUSES[status] ? D.STATUSES[status].glyph : status);
    }
    if (D.HARD_CC.includes(status)) {
      pushLog(battle, `${target.name} 被施加了${D.STATUSES[status].name}`, 'status', target);
    }
    if (source && source.champId === 'alistar' && source.side !== target.side && status === 'stun' && amount > 0) {
      alistarAddTriumph(battle, source);
    }
    if (target.champId === 'sion' && target.flags.sionQCharge && amount > 0
      && [...D.HARD_CC, 'silence', 'root', 'taunt'].includes(status)) {
      sionCancelQCharge(battle, target, status);
    }
  }

  // 死亡 / 复活时清空所有状态、来源与临时 Buff，只保留明确指定的战斗标记。
  // 复活后的英雄以无状态重新站起，不会带着眩晕、持续伤害或增益回归。
  const REVIVE_KEEP_FLAGS = ['revived', 'revivedThisBattle', 'sionUndeadUsed', 'galioHeroEntryUsed', 'guestLanternUsed', 'sionBonusHp', 'refitEggUsed', 'refitGhostUsed'];
  function clearCombatStatuses(hero, keepFlags = []) {
    if (!hero) return;
    const saved = {};
    (keepFlags || []).forEach((key) => {
      if (hero.flags && key in hero.flags) saved[key] = hero.flags[key];
    });
    hero.statuses = statusBag();
    hero.statusMeta = {};
    hero.buffs = [];
    hero.flags = saved;
    hero.shield = 0;
    hero.magicShield = 0;
  }

  function handleLethal(battle, source, target) {
    if (refitPreventLethal(battle, source, target)) return;
    if (target && target.isPet) {
      if (target.isDecoy && target.champId === 'fiddlesticks') {
        const owner = combatantsOf(battle).find((unit) => unit.uid === target.ownerUid);
        if (owner) owner.flags.fiddleEffigyBrokenRound = battle.round;
      }
      target.hp = 0;
      target.alive = false;
      target.downed = true;
      clearCombatStatuses(target);
      pushLog(battle, `${target.name} 被击退，消散在火光中。`, 'status');
      return;
    }
    // 复制人作为嘲讽实体：被击破后直接消散，不参与击杀赏金 / 首杀 / 复活统计。
    if (target && target.isClone) {
      target.hp = 0;
      target.alive = false;
      target.downed = true;
      clearCombatStatuses(target);
      pushLog(battle, `${target.name} 被击破，消散在虚无空间里`, 'status');
      return;
    }
    const mods = target.mods || {};
    if (target.champId === 'sion' && !target.flags.sionUndeadUsed) {
      clearCombatStatuses(target, ['sionUndeadUsed', 'sionBonusHp']);
      target.flags.sionUndeadUsed = true;
      target.flags.sionUndead = true;
      target.flags.sionUndeadRounds = 4;
      target.hp = target.maxHp;
      target.alive = true;
      target.downed = false;
      delete target.flags.sionQCharge;
      delete target.flags.sionQTargetUid;
      target.flags.sionQRecoverPct = 0;
      sionReplaceSkillsWithDeathdash(target);
      recomputeStats(target);
      target.hp = target.maxHp;
      pushLog(battle, `${target.name} 进入回光返照：4 回合内继续战斗，每回合衰减 25% 最大生命值，技能全部替换为【死亡冲动】。`, 'revive', target);
      return;
    }
    const hasLivingAlly = combatantsOf(battle).some((ally) => ally.side === target.side
      && ally.uid !== target.uid && ally.alive && !ally.isPet);
    const galioUltimate = target.champId === 'galio' && target.level >= R.ultimateUnlockLevel && !target.flags.galioHeroEntryUsed && hasLivingAlly
      ? (target.hand || []).find((card) => card.key === 'R' && card.special === 'galio_entry')
      : null;
    if (galioUltimate && target.mana >= cardCost(target, galioUltimate)) {
      target.hand = target.hand.filter((card) => card.uid !== galioUltimate.uid);
      target.discardPile.push(galioUltimate);
      target.mana -= cardCost(target, galioUltimate);
      target.flags.galioReviveActivation = true;
      clearCombatStatuses(target);
      target.flags.galioReviveActivation = true;
      target.hp = Math.max(1, round(target.maxHp * 0.25));
      target.alive = true;
      target.downed = false;
      target.reviveAt = null;
      recomputeStats(target);
      target.hp = Math.max(1, round(target.maxHp * 0.25));
      SPECIALS.galio_entry(battle, target);
      enemiesOf(battle, target).forEach((enemy) => applyStatus(battle, target, enemy, 'stun', 1, { cardName: galioUltimate.name }));
      pushLog(battle, `${target.name} 在倒下前打出【${galioUltimate.name}】，以 ${target.hp} 点生命重返战场！`, 'revive', target);
      return;
    }
    // 主宾保命：塔里克的无敌壁垒 / 锤石的暗影灯笼（每场战斗各触发一次）。
    if (target.flags && target.flags.guestGuard > 0) {
      const guardLeft = target.flags.guestGuard - 1;
      clearCombatStatuses(target, ['guestLanternUsed']);
      target.flags.guestGuard = guardLeft;
      target.hp = Math.max(1, round(target.maxHp * 0.25));
      target.shield = Math.max(0, round(target.maxHp * 0.1));
      target.alive = true;
      target.downed = false;
      recomputeStats(target);
      target.hp = Math.max(1, round(target.maxHp * 0.25));
      target.shield = Math.max(0, round(target.maxHp * 0.1));
      pushLog(battle, `${target.name} 触发塔里克的【无敌壁垒】，抵挡致命伤害并以 ${target.hp} 点生命重返战斗`, 'revive', target);
      return;
    }
    if (target.flags && target.flags.guestLantern && !target.flags.guestLanternUsed) {
      const lantern = target.flags.guestLantern;
      clearCombatStatuses(target, ['guestGuard']);
      target.flags.guestLantern = lantern;
      target.flags.guestLanternUsed = true;
      target.hp = Math.max(1, round(target.maxHp * 0.25));
      target.shield = Math.max(0, round(target.maxHp * 0.15));
      target.alive = true;
      target.downed = false;
      recomputeStats(target);
      target.hp = Math.max(1, round(target.maxHp * 0.25));
      target.shield = Math.max(0, round(target.maxHp * 0.15));
      pushLog(battle, `${target.name} 接住锤石的【暗影灯笼】，以 ${target.hp} 点生命与护盾重返战斗`, 'revive', target);
      return;
    }
    if (mods.reviveOnce && !target.flags.revived) {
      clearCombatStatuses(target, ['sionUndeadUsed', 'galioHeroEntryUsed', 'guestLanternUsed']);
      target.flags.revived = true;
      target.hp = Math.max(1, round(target.maxHp * (mods.revivePct || 0.4)));
      target.alive = true;
      target.downed = false;
      recomputeStats(target);
      target.hp = Math.max(1, round(target.maxHp * (mods.revivePct || 0.4)));
      pushLog(battle, `${target.name} 拒绝倒下，以 ${target.hp} 点生命重新站起！`, 'revive', target);
      return;
    }
    target.hp = 0;
    target.alive = false;
    target.downed = true;
    clearCombatStatuses(target, REVIVE_KEEP_FLAGS);
    pushLog(battle, `${target.name} 被击倒`, source ? 'kill' : 'system', target);
    const killer = source && source !== target && source.side !== target.side ? source : null;
    recordDeathAndAssists(battle, target, killer);
    // 顶部条幅只播报击杀：记录击杀者与阵亡者，供界面显示「谁击杀了谁」。
    if (killer) float(battle, target, 0, 'kill', '', { source: killer.uid, sourceName: killer.name });
    refitKilled(battle, killer, target);
    // 莫甘娜 · 受折磨的暗影：英雄阵亡时化作暗影，灼烧其敌人。
    if ((battle.guests || []).includes('guest_morgana') && !target.isPet && !target.isClone) {
      const victims = target.side === 'ally' ? (battle.enemies || []) : (battle.allies || []);
      const livingVictims = victims.filter((unit) => unit && unit.alive && !unit.isPet && !unit.isClone);
      if (livingVictims.length) {
        pushLog(battle, `${target.name} 倒下后化作【受折磨的暗影】，灼烧周围敌人`, 'status');
        livingVictims.forEach((enemy) => {
          dealDamage(battle, null, enemy, Math.max(1, round(enemy.maxHp * 0.05)), {
            type: 'magic', noThorns: true, floatType: 'dot', skill: { name: '受折磨的暗影', type: 'effect' },
          });
        });
      }
    }
    if (killer) {
      const firstKill = !battle.firstKill[killer.side];
      battle.firstKill[killer.side] = true;
      awardBattleGold(battle, killer, KILL_GOLD,
        `${killer.name} 击败一名对手，获得 ${KILL_GOLD} 金币${firstKill ? '（本队首杀）' : ''}`);
    }
    if (killer) {
      statsOf(battle, killer).kills += 1;
      const killGold = killer.mods && killer.mods.goldPerKill ? killer.mods.goldPerKill : 0;
      if (killGold) awardBattleGold(battle, killer, killGold, `${killer.name} 的击杀金币 +${killGold}`);
      healOnKill(battle, killer);
      if (killer.champId === 'masteryi') masterYiTakedown(killer, battle);
      if (killer.champId === 'masteryi' && (killer.flags.masterYiRUltRounds || 0) > 0) {
        killer.flags.masterYiRUltRounds += 2;
        const rrank = Math.min(2, Math.max(0, rankOf(killer, 'R') - 1));
        addBuff(killer, killer, 'adPct', [25, 45, 65][rrank], 2, battle, '高原血统');
        pushLog(battle, `${killer.name} 参与击杀，高原血统延长 2 回合！`, 'skill', killer);
      }
      fireTriggers(battle, killer, 'kill', { target });
      // 击杀方的队友（包括击杀者本人）各结算一次，阵亡方不获得击杀奖励。
      alliesOf(battle, killer).forEach((ally) => {
        if (!ally.isPet && !ally.isClone) {
          if (ally.combatTaskStats) ally.combatTaskStats.takedowns += 1;
          if (ally.champId === 'masteryi' && ally !== killer) masterYiTakedown(ally, battle);
          fireTriggers(battle, ally, 'allyKill', { target });
        }
      });
    }
    // 凯旋怒吼：附近有敌人阵亡时，阿利斯塔获得 1 层。
    battle.allies.concat(battle.enemies).forEach((hero) => {
      if (hero.alive && hero.champId === 'alistar' && hero.side !== target.side) alistarAddTriumph(battle, hero);
    });
    // 安妮阵亡时，提伯斯暴怒。
    if (target.champId === 'annie') {
      (battle.companions || []).forEach((pet) => {
        if (pet.ownerUid === target.uid && pet.isPet && pet.alive) pet.enraged = true;
      });
    }
  }

  function masterYiTakedown(hero, battle) {
    refreshMasterYiCards(hero, battle);
    const round = battle?.round ?? hero.flags.turnRound ?? 0;
    if (hero.flags.masterYiBonusCardRound !== round) {
      hero.flags.masterYiBonusCardRound = round;
      hero.flags.masterYiBonusCardUses = 0;
    }
    hero.flags.masterYiBonusCardUses = (hero.flags.masterYiBonusCardUses || 0) + 1;
    if (battle) pushLog(battle, `${hero.name} 参与击杀，本回合额外获得 1 次卡牌使用次数。`, 'skill', hero);
  }

  function refreshMasterYiCards(hero, battle) {
    ['Q', 'W', 'E'].forEach((key) => {
      const def = hero.champ.cards[key];
      if (!def) return;
      let entry = hero.discardPile.find((card) => card.key === key && !card.summoner && !card.masterYiCharged);
      if (entry) hero.discardPile = hero.discardPile.filter((card) => card !== entry);
      else entry = { ...def, uid: U.uid('c') };
      if (hero.hand.length < R.handSize + 2 && !hero.hand.some((card) => card.key === key && !card.masterYiCharged)) hero.hand.push(entry);
    });
  }

  function healOnKill(battle, hero) {
    const mods = hero.mods || {};
    if (mods.healOnKill) healHero(battle, hero, mods.healOnKill);
    if (mods.shieldOnKill) applyShield(battle, hero, mods.shieldOnKill);
    if (hero.champId === 'tryndamere') gainPower(hero, 10);
    const killScheme = hero.champ && hero.champ.powerScheme;
    if (killScheme && killScheme.onKill) gainPower(hero, killScheme.onKill, battle);
    if (mods.onKillMana) restoreMana(hero, mods.onKillMana);
    if (mods.onKillDraw) drawCards(battle, hero, mods.onKillDraw);
    if (mods.apPerKill) hero.ap += mods.apPerKill;
    if (mods.adPerKill) hero.ad += mods.adPerKill;
    if (mods.hpPerKill) { hero.maxHp += mods.hpPerKill; hero.hp += mods.hpPerKill; }
    if (mods.armorPerKill) hero.armor += mods.armorPerKill;
  }

  /* ======================================================================
     5. 抽牌 / 法力 / 触发器
     ====================================================================== */

  function drawCards(battle, hero, amount) {
    const slots = Math.min(amount, R.handSize + 2 - hero.hand.length);
    if (!(slots > 0)) return 0;
    let drawn = 0;
    // 一次刷新只掷一次。R 无论在牌库还是弃牌堆，均不参加普通抽牌与回洗。
    if (hero.level >= R.ultimateUnlockLevel && hero.flags.ultimateRollRound !== battle.round) {
      hero.flags.ultimateRollRound = battle.round;
      if (!hero.hand.some((card) => card.key === 'R') && !(hero.champId === 'nunu' && hero.flags.refitChannel) && U.chance(R.ultimateRefreshChance)) {
        for (const pile of [hero.drawPile, hero.discardPile]) {
          const index = pile.findIndex((card) => card.key === 'R');
          if (index < 0) continue;
          const [ultimate] = pile.splice(index, 1);
          ultimate.drawnRound = battle.round;
          hero.hand.push(ultimate);
          drawn += 1;
          break;
        }
      }
    }
    const blockE = hero.champId === 'nunu' && !!hero.flags.refitNunuE;
    while (drawn < slots) {
      if (!hero.drawPile.length) {
        const normal = hero.discardPile.filter((card) => card.key !== 'R' && !(blockE && card.key === 'E'));
        if (!normal.length) break;
        hero.drawPile = U.shuffle(normal);
        hero.discardPile = hero.discardPile.filter((card) => card.key === 'R' || (blockE && card.key === 'E'));
      }
      const card = hero.drawPile.pop();
      if (hero.champId === 'urgot' && hero.flags.urgotPurgeActive && card.special === 'urgot_purge') continue;
      if (card.key === 'R' || (blockE && card.key === 'E')) {
        hero.discardPile.push(card);
        continue;
      }
      hero.hand.push(card);
      drawn += 1;
    }
    return drawn;
  }

  // 以 mods 形式记录的“普通攻击附带状态/回复”同样属于攻击特效携带的效果：
  // basicVuln（易伤）、basicBurn（灼烧）、basicBleed（流血）、statusOnHit（命中施加重伤等）与 healOnAttack。
  function applyBasicAttackModOnHit(battle, hero, target) {
    const mods = hero.mods || {};
    if (target && target.alive) {
      if (mods.basicVuln) applyStatus(battle, hero, target, 'vulnerable', mods.basicVuln);
      if (mods.basicBurn) applyStatus(battle, hero, target, 'burn', mods.basicBurn, { cardName: '普通攻击' });
      if (mods.basicBleed) applyStatus(battle, hero, target, 'bleed', mods.basicBleed);
      if (mods.statusOnHit) applyStatus(battle, hero, target, mods.statusOnHit, 1);
    }
    if (mods.healOnAttack) healHero(battle, hero, mods.healOnAttack);
  }

  function fireAttackEffects(battle, hero, ctx = {}) {
    // 攻击特效联动入口：非递归、只触发“普通攻击携带”的效果一次。
    if (!battle || !hero || !hero.alive || !hero.triggers) return 0;
    if ((battle.attackEffectDepth || 0) > 0) return 0;
    const target = ctx.target && ctx.target.alive ? ctx.target : null;
    if (!target) return 0;
    battle.attackEffectDepth = 1;
    let total = 0;
    try {
      // 普攻附伤（mods.basicBonus）同样属于普通攻击携带的效果，攻击特效触发时再结算一次。
      // 接二连三（aug_107）的 14 点附伤已经在普攻本体结算，这里扣除，避免重复放大。
      const aug107 = D.AUGMENT_BY_ID && D.AUGMENT_BY_ID.aug_107;
      const aug107Bonus = hero.augments && hero.augments.includes('aug_107') && aug107 && aug107.mods
        ? Number(aug107.mods.basicBonus) || 0 : 0;
      const echo = Math.max(0, (Number(hero.mods && hero.mods.basicBonus) || 0) - aug107Bonus);
      const damageScale = ctx.damageScale == null ? 1 : Math.max(0, Number(ctx.damageScale) || 0);
      if (echo > 0) {
        total += dealDamage(battle, hero, target, echo * damageScale, {
          type: 'physical', isOnHit: true, noRefit: true, noSpellBlock: true,
        });
      }
      // 重做英雄的普攻命中被动（如提莫毒、沃里克被动、厄运小姐爱意标记）同样属于攻击特效携带内容。
      // 由沃里克Q/R、厄运小姐Q、伊芙琳E 的 refitOnHit 入口调用时传入 skipChampionPassive，
      // 因为这些技能在调用 fireAttackEffects 之前已经结算过自己的命中被动，避免双算。
      if (!ctx.skipChampionPassive && target.alive) {
        refitChampionOnHitPassive(battle, hero, target);
      }
      // 普通攻击附带的 mods 类命中效果（灼烧/易伤/流血/重伤/攻击回血）再结算一次。
      applyBasicAttackModOnHit(battle, hero, target);
      fireTriggers(battle, hero, 'attackEffect', {
        target,
        damageDealt: 0,
        inAttackEffect: true,
        attackEffectSource: ctx.source || null,
        damageScale,
      });
    } finally {
      battle.attackEffectDepth = 0;
    }
    return total;
  }

  function fireTriggers(battle, hero, event, ctx = {}) {
    if (!hero.alive || !hero.triggers) return;
    if ((battle.triggerDepth || 0) > 3) return;
    const attackEffectEvent = event === 'attackEffect';
    const hasEchoPassive = hero.triggers.some((t) => t.sourceId === 'aug_107' && t.attackEffectCarry);
    battle.triggerDepth = (battle.triggerDepth || 0) + 1;
    try {
      hero.triggers.forEach((trigger) => {
        if (trigger.on !== event && !(attackEffectEvent && trigger.attackEffect)) return;
        if (attackEffectEvent && trigger.attackEffectCarry) return;
        const cond = trigger.cond || {};
        const triggerKey = trigger.triggerKey || trigger.sourceId || 'trigger';
        const onceKey = `once_${triggerKey}_${event}`;
        if (cond.once && hero.flags[onceKey]) return;
        if (event === 'lowHp') {
          // lowHp 是跨过血线触发，本身只应触发一次；阈值优先读取触发器自身配置，
          // 未配置时读取装备/英雄的 lowHpBelow，再退回默认 40%。
          const lowKey = `lowHp_${triggerKey}`;
          if (hero.flags[lowKey]) return;
          const threshold = Number(cond.lowHp) || Number(hero.mods && hero.mods.lowHpBelow) || 0.4;
          if (hero.hp / hero.maxHp > threshold) return;
          hero.flags[lowKey] = true;
        }
        const roundKey = `onceRound_${triggerKey}_${event}_${battle.round}`;
        if (cond.lowHp != null && hero.hp / hero.maxHp > Number(cond.lowHp)) return;
        if (cond.oncePerRound) {
          if (hero.flags[roundKey]) return;
        }
        if (cond.slot && cond.slot !== ctx.slot) return;
        if (cond.cardType && cond.cardType !== ctx.cardType) return;
        if (cond.status && !(ctx.target && ctx.target.statuses[cond.status] > 0)) return;
        if (cond.targetLowHp && (!ctx.target || ctx.target.hp / ctx.target.maxHp > cond.targetLowHp)) return;
        if (cond.chance != null && Math.random() >= cond.chance) return;
        if (cond.every) {
          const key = `${triggerKey}_${cond.counter || event}_${cond.every}`;
          if (cond.startReady && hero.triggerCounts[key] == null) {
            hero.triggerCounts[key] = cond.every - 1;
          }
          hero.triggerCounts[key] = (hero.triggerCounts[key] || 0) + 1;
          if (hero.triggerCounts[key] % cond.every !== 0) return;
        }
        if (cond.once) hero.flags[onceKey] = true;
        if (cond.oncePerRound) hero.flags[roundKey] = true;
        const effects = trigger.effects || (trigger.effect ? [trigger.effect] : []);
        if (effects.length && trigger.text) {
          const source = trigger.sourceName || '';
          const body = source && trigger.text.startsWith(`${source}：`) ? trigger.text : [source, trigger.text].filter(Boolean).join('：');
          pushLog(battle, `${hero.name} · ${body}`, 'augment', hero);
        }
        if (effects.length) {
          const target = cond.self ? hero : ctx.target;
          resolveEffects(battle, hero, effects, {
            primary: target,
            source: trigger,
            damageDealt: ctx.damageDealt || 0,
            damageScale: attackEffectEvent ? ctx.damageScale : undefined,
            attackProc: event === 'basicAttack' || attackEffectEvent,
            lockTarget: event === 'basicAttack' || attackEffectEvent || event === 'crit' || event === 'damageDealt',
          });
        }
        // 该触发器本身是“触发一次攻击特效”的来源：特效结算完后，发出一次攻击特效联动。
        // 接二连三会让普攻引发的每个攻击特效再触发一次（双刀流弩箭/双重打击都算），
        // 但它自己的那一次额外回响只执行一遍，避免递归放大。
        if (trigger.attackEffectCarry && !attackEffectEvent && !ctx.inAttackEffect) {
          const repeat = event === 'basicAttack' && hasEchoPassive && trigger.sourceId !== 'aug_107' ? 2 : 1;
          for (let pass = 0; pass < repeat; pass += 1) {
            fireAttackEffects(battle, hero, { target: ctx.target, source: trigger });
          }
        }
      });
    } finally {
      battle.triggerDepth -= 1;
    }
  }

  /* ======================================================================
     6. 效果结算
     ====================================================================== */

  // 自定义效果注册表：后续新机制可注册新的 effect.type，而不用改动核心 switch。
  // 回调参数：{ battle, hero, targets, effect, ctx, source, effectIndex, effectSkill, helpers }。
  const customEffectHandlers = Object.create(null);
  function registerEffectHandler(type, handler) {
    if (!type || typeof handler !== 'function') return () => {};
    const key = String(type);
    const previous = customEffectHandlers[key];
    customEffectHandlers[key] = handler;
    return () => {
      if (customEffectHandlers[key] === handler) {
        if (previous) customEffectHandlers[key] = previous;
        else delete customEffectHandlers[key];
      }
    };
  }

  function resolveEffects(battle, hero, effects, ctx = {}) {
    const source = ctx.source || {};
    const effectSkill = source.sourceName ? {
      name: source.sourceName,
      icon: source.sourceIcon || '',
      champId: hero.champId,
      champName: hero.name,
      ownerName: hero.owner && hero.owner.name ? hero.owner.name : hero.name,
      side: hero.side,
      type: ctx.attackProc ? 'on-hit' : 'effect',
    } : null;
    (effects || []).forEach((effect, effectIndex) => {
      const targetMode = effect.target
        || (effect.type === 'shield' || effect.type === 'heal' || effect.type === 'buff' ? 'self' : 'enemy');
      // 单体命中特效绑定本次命中的单位，不能在它倒下后自动跳到另一个敌人。
      const targets = (ctx.lockTarget && targetMode === 'enemy' && ctx.primary && ctx.primary.side !== hero.side
        ? (ctx.primary.alive ? [ctx.primary] : [])
        : pickTargets(battle, hero, targetMode, ctx.primary))
        .filter(target => target.side === hero.side || !refitSpellBlocked(battle, hero, target));
      const customHandler = effect.type && customEffectHandlers[effect.type];
      if (customHandler) {
        customHandler({
          battle, hero, targets, effect, ctx, source, effectIndex, effectSkill,
          helpers: {
            dealDamage, healHero, applyShield, applyStatus, addBuff,
            drawCards, restoreMana, recomputeStats, pushLog, recordTaskSupport,
          },
        });
        return;
      }
      switch (effect.type) {
        case 'damage': {
          const type = effect.dmgType || (effect.dmg && effect.dmg.type) || 'magic';
          let amount = effect.amount || 0;
          if (effect.scale) {
            amount += (effect.scale.ad || 0) * hero.ad;
            amount += (effect.scale.ap || 0) * hero.ap;
            amount += (effect.scale.hp || 0) * hero.maxHp;
            amount += (effect.scale.armor || 0) * hero.armor;
            amount += (effect.scale.mr || 0) * hero.mr;
          }
          if (ctx.ultAmp) amount *= 1 + ctx.ultAmp;
          if (ctx.damageScale != null) amount *= ctx.damageScale;
          const hits = effect.hits || 1;
          let damageDealt = 0;
          targets.forEach((target) => {
            let value = amount;
            if (effect.scale && effect.scale.targetMaxHp && target.maxHp > 0) value += effect.scale.targetMaxHp * target.maxHp;
            if (effect.bonus && target.statuses[effect.bonus.status] > 0) value += effect.bonus.amount;
            if (effect.lowHpBonus && target.hp / target.maxHp <= effect.lowHpBonus.below) value += effect.lowHpBonus.amount;
            if (hero.mods && hero.mods.lowHpAmp && target.maxHp > 0
              && target.hp / target.maxHp <= (hero.mods.lowHpBelow || 0.4)) value *= 1 + ratio(hero.mods.lowHpAmp);
            for (let i = 0; i < hits; i += 1) {
              if (!target.alive) break;
              damageDealt += dealDamage(battle, hero, target, value, {
                type,
                isOnHit: Boolean(ctx.attackProc),
                skill: source.sourceId === 'aug_6' ? { ...effectSkill, strike: effectIndex + 1 } : effectSkill || undefined,
              });
            }
            if (effect.executeBelow && target.alive && target.hp / target.maxHp <= effect.executeBelow) {
              damageDealt += dealDamage(battle, hero, target, target.hp + 1, { type: 'true' });
            }
          });
          if (damageDealt > 0) fireTriggers(battle, hero, 'damageDealt', { target: targets[0], damageDealt });
          break;
        }
        case 'shield': {
          let amount = effect.amount || 0;
          if (effect.scale) {
            amount += (effect.scale.ad || 0) * hero.ad;
            amount += (effect.scale.ap || 0) * hero.ap;
            amount += (effect.scale.hp || 0) * hero.maxHp;
          }
          targets.forEach((target) => {
            const applied = applyShield(battle, target, amount, effect.magicOnly ? 'magic' : 'all');
            recordTaskSupport(battle, hero, target, applied);
          });
          break;
        }
        case 'heal': {
          let amount = effect.amount || 0;
          if (effect.scale) {
            amount += (effect.scale.ad || 0) * hero.ad;
            amount += (effect.scale.ap || 0) * hero.ap;
            amount += (effect.scale.hp || 0) * hero.maxHp;
          }
          targets.forEach((target) => {
            const healed = healHero(battle, target, amount);
            recordTaskSupport(battle, hero, target, healed);
          });
          break;
        }
        case 'status':
          targets.forEach((target) => applyStatus(battle, hero, target, effect.status, effect.stacks || 1, {
            cardName: ctx.cardName || (ctx.source && ctx.source.sourceName) || '',
            turns: effect.turns, rate: effect.rate,
          }));
          break;
        case 'draw':
          drawCards(battle, hero, effect.amount || 1);
          break;
        case 'restoreEnergy':
          if (hero.champ.resource === '能量') gainPower(hero, effect.amount || 0);
          break;
        case 'mana':
          restoreMana(hero, effect.amount || 0, battle);
          break;
        case 'energy':
          // 旧效果兜底：1 点旧能量 = 100 法力。
          restoreMana(hero, (effect.amount || 1) * 100, battle);
          break;
        case 'cleanse':
          targets.forEach((target) => {
            D.STATUS_KEYS.forEach((key) => { target.statuses[key] = 0; });
            pruneStatusMeta(target);
            recomputeStats(target);
          });
          break;
        case 'buff':
          {
            const sourceSkill = ctx.cardName || source.sourceName || source.text;
            targets.forEach(target => addBuff(hero, target, effect.stat, effect.amount, effect.turns,
              battle, sourceSkill, source.triggerKey));
          }
          break;
        case 'execute':
          targets.forEach((target) => {
            if (target.hp / target.maxHp <= (effect.value || 0.25)) {
              dealDamage(battle, hero, target, target.hp + target.shield + 1, { type: 'true' });
            }
          });
          break;
        case 'gold':
          {
            let amount = effect.value || effect.amount || 0;
            if (effect.scale && effect.scale.damage) amount += (ctx.damageDealt || 0) * effect.scale.damage;
            if (effect.max != null) amount = Math.min(amount, effect.max);
            awardBattleGold(battle, hero, amount);
          }
          break;
        case 'maxhp':
          hero.maxHp += effect.value || effect.amount || 0;
          hero.hp += effect.value || effect.amount || 0;
          break;
        case 'cooldown':
          restoreMana(hero, (effect.value || 1) * 100, battle);
          break;
        default:
          break;
      }
    });
  }

  /* ======================================================================
     7. 特殊机制（英雄专属）
     ====================================================================== */

  function prepareLeBlancMimic(hero, card) {
    const last = mimicKey(hero);
    card.dmg = MIMIC_DAMAGE[last];
    card.target = last === 'W' ? 'allEnemies' : 'enemy';
    card.effects = last === 'E'
      ? [
        { type: 'status', status: 'vulnerable', turns: 3, target: 'enemy' },
        { type: 'status', status: 'root', stacks: 1, target: 'enemy' },
      ]
      : [];
    card.mimicKey = last;
    if (last === 'Q') hero.flags.leblancMirrorMark = true;
    else delete hero.flags.leblancMirrorMark;
    return last;
  }

  function applyLeBlancTrueSight(battle, hero, target) {
    if (!target || !target.alive) return;
    target.flags.leblancTrueSightUntil = Math.max(target.flags.leblancTrueSightUntil || 0, battle.round + 2);
    target.flags.leblancTrueSightSource = hero.uid;
    if (target.flags.refitHidden) target.flags.refitHidden = false;
  }

  function refundLeBlancQ(battle, hero, sourceCard) {
    const qCard = hero.discardPile.find((entry) => entry.key === 'Q');
    if (!qCard) return;
    hero.discardPile = hero.discardPile.filter((entry) => entry !== qCard);
    if (hero.hand.length < R.handSize + 2) hero.hand.push(qCard);
    const refund = cardCost(hero, qCard);
    restoreMana(hero, refund, battle);
    if (sourceCard && sourceCard.key === 'Q') {
      hero.flags.cardsThisTurn = Math.max(0, (hero.flags.cardsThisTurn || 1) - 1);
      if (!hero.hand.includes(sourceCard)) hero.hand.push(sourceCard);
      hero.discardPile = hero.discardPile.filter((entry) => entry !== sourceCard);
    }
    pushLog(battle, `${hero.name} 的魔印击杀目标，返还【恶意魔印】并回复 ${refund} 点法力。`, 'skill', hero);
  }

  function alistarAddTriumph(battle, hero) {
    if (!hero || !hero.alive || hero.champId !== 'alistar') return;
    hero.flags.alistarTriumph = (hero.flags.alistarTriumph || 0) + 1;
    if (hero.flags.alistarTriumph < 4) return;
    hero.flags.alistarTriumph = 0;
    hero.flags.alistarEmpoweredStrike = true;
    alliesOf(battle, hero).filter((ally) => !ally.isPet && !ally.isClone).forEach((ally) => {
      const pct = ally.uid === hero.uid ? 0.03 : 0.03;
      healHero(battle, ally, ally.maxHp * pct, true);
      float(battle, ally, ally.maxHp * pct, 'heal', '凯旋怒吼');
    });
    pushLog(battle, `${hero.name} 发出凯旋怒吼，治疗自己与友军！`, 'skill', hero);
  }

  function addRyzeQToHand(hero) {
    if (hero.hand.length >= R.handSize + 2) return;
    const def = hero.champ.cards.Q;
    if (!def) return;
    const copy = { ...def, uid: U.uid('c'), ryzeGenerated: true, ryzeKeepLeft: 1 };
    hero.hand.push(copy);
  }

  function applyRyzeFlow(battle, hero, enemy) {
    if (!enemy.statusMeta) enemy.statusMeta = {};
    enemy.statusMeta.ryzeFlow = { sourceUid: hero.uid, expires: battle.round + 1, round: battle.round };
  }

  function fiddleEffigyOf(battle, owner) {
    return ((battle && battle.companions) || []).find((unit) => unit.alive
      && unit.isDecoy && unit.ownerUid === owner.uid) || null;
  }

  function companionLoadout() {
    // 召唤物没有装备与海克斯；保留空数组字段，界面可按与英雄一致的结构渲染空栏位。
    return { items: [], augments: [], augmentLevels: {}, juices: [], forgeBlade: false, forgeAmps: null, forgeCount: 0, forgeAmpAt: 0, forgeMods: null };
  }

  function createFiddleEffigy(battle, owner) {
    const effigy = {
      uid: U.uid('effigy'), ownerUid: owner.uid, name: '草间人', champ: owner.champ, champId: owner.champId,
      side: owner.side, teamId: owner.teamId, slot: owner.slot, isPet: true, isDecoy: true, alive: true, downed: false,
      level: owner.level || 1,
      maxHp: owner.maxHp, hp: owner.maxHp, shield: 0, magicShield: 0,
      ad: owner.ad, ap: owner.ap, armor: owner.armor, mr: owner.mr, hit: owner.hit, dodge: 0,
      crit: 0, critDmg: 1.75, lethality: 0, armorPenPct: 0, magicPenPct: 0, healPower: 1, shieldPower: 1,
      lifesteal: 0, omnivamp: 0, dmgBuff: 0, dmgReduceBuff: 0, statuses: statusBag(), statusMeta: {},
      buffs: [], mods: {}, flags: {}, triggerCounts: {}, triggers: [], hand: [], drawPile: [], discardPile: [],
      mana: 0, maxMana: 0, regen: 0, turnsRemaining: 99, ...companionLoadout(),
    };
    if (!battle.companions) battle.companions = [];
    battle.companions.push(effigy);
    pushLog(battle, `${owner.name} 的身后立起草间人，替本体承受来袭。`, 'skill', owner);
    return effigy;
  }

  function createLeBlancMirror(battle, owner) {
    const mirror = {
      uid: U.uid('mirror'), ownerUid: owner.uid, name: '乐芙兰的镜影', champ: owner.champ, champId: owner.champId,
      side: owner.side, teamId: owner.teamId, slot: owner.slot, isPet: true, isDecoy: true, isMirror: true,
      level: owner.level || 1,
      alive: true, downed: false, maxHp: owner.maxHp, hp: owner.maxHp, shield: 0, magicShield: 0,
      ad: owner.ad, ap: owner.ap, armor: owner.armor, mr: owner.mr, hit: owner.hit, dodge: owner.dodge,
      crit: owner.crit, critDmg: owner.critDmg, lethality: 0, armorPenPct: 0, magicPenPct: 0,
      healPower: 1, shieldPower: 1, lifesteal: 0, omnivamp: 0, dmgBuff: 0, dmgReduceBuff: 0,
      statuses: statusBag(), statusMeta: {}, buffs: [], mods: {}, flags: {}, triggerCounts: {},
      triggers: [], hand: [], drawPile: [], discardPile: [], mana: 0, maxMana: 0, regen: 0,
      turnsRemaining: 99,
      ...companionLoadout(),
    };
    if (!battle.companions) battle.companions = [];
    battle.companions.push(mirror);
    return mirror;
  }

  function triggerLeBlancMirror(battle, hero) {
    if (!hero || hero.champId !== 'leblanc' || hero.isClone || hero.isPet || !hero.alive) return null;
    if (hero.flags.leblancMirrorUsed || hero.hp / Math.max(1, hero.maxHp) > 0.4) return null;
    hero.flags.leblancMirrorUsed = true;
    hero.flags.leblancHiddenUntil = battle.round;
    D.STATUS_KEYS.forEach((key) => { hero.statuses[key] = 0; });
    pruneStatusMeta(hero);
    recomputeStats(hero);
    const mirror = createLeBlancMirror(battle, hero);
    pushLog(battle, `${hero.name} 的生命降至 40% 以下，镜花水月发动：隐入镜影 1 回合并制造一个无法攻击的幻像！`, 'skill', hero);
    return mirror;
  }

  /* ---- 杜朗护盾（加里奥 W）：蓄力 / 释放 / 余韵 ---------------------------- */
  // 打出 W 后进入蓄力：age=1 表示蓄力第 1 回合；每个轮末 age+1（伤害、嘲讽随之提高，最高按 3 回合结算）。
  // 蓄满 3 回合后的轮末自动释放；蓄力期间普通攻击或使用其它技能牌时提前释放。
  // 释放后伤害减免延长 1 回合（releaseRound 的下一轮结束时移除）。
  function galioWCharge(hero) {
    const g = hero && hero.flags && hero.flags.galioW;
    return g && g.releaseRound == null ? Math.min(3, Math.max(1, g.age || 1)) : 0;
  }

  function galioWRelease(battle, hero, primary) {
    const g = hero && hero.flags && hero.flags.galioW;
    if (!g || g.releaseRound != null || !hero.alive) return;
    const charge = Math.min(3, Math.max(1, g.age || 1));
    const rank = g.rank == null ? Math.min(4, Math.max(0, rankOf(hero, 'W') - 1)) : g.rank;
    const foes = enemiesOf(battle, hero).filter((unit) => !unit.isClone);
    g.releaseRound = battle.round;
    if (!foes.length) return;
    let main = primary && foes.includes(primary) && primary.alive ? primary
      : (g.targetUid && foes.find((unit) => unit.uid === g.targetUid && unit.alive)) || null;
    if (!main) main = lowestHp(foes) || foes[0];
    // 目标敌人 + 随机一名队友（目标以外的随机一名敌人）；1v1 时只有目标敌人。
    const targets = [main];
    const others = foes.filter((unit) => unit !== main && unit.alive);
    if (others.length) targets.push(U.pick(others));
    const t = (charge - 1) / 2;
    const base = [20, 30, 40, 50, 60][rank] + ([60, 90, 120, 150, 180][rank] - [20, 30, 40, 50, 60][rank]) * t;
    const ratio = 0.3 + 0.6 * t;
    const dmg = (base + ratio * hero.ap) * R.cardScale;
    targets.forEach((enemy) => {
      if (!enemy.alive) return;
      dealDamage(battle, hero, enemy, dmg, { type: 'magic', skill: { name: '杜朗护盾', type: 'skill' } });
      if (enemy.alive) applyStatus(battle, hero, enemy, 'taunt', charge, { cardName: '杜朗护盾' });
    });
    pushLog(battle, `${hero.name} 释放蓄力 ${charge} 回合的【杜朗护盾】，嘲讽 ${targets.map((unit) => unit.name).join('、')} ${charge} 回合，造成 ${round(dmg)} 点魔法伤害。`, 'skill', hero);
  }

  /* ---- 鲁莽挥击（奥拉夫 E）：普通攻击充能，满 100% 赠一张免费且不计次数的 E ---- */
  function grantOlafFreeE(battle, hero) {
    const card = { ...hero.champ.cards.E, uid: U.uid('c'), refitGenerated: true, refitFree: true, olafFreeCast: true };
    hero.hand.push(card);
    pushLog(battle, `${hero.name} 的【鲁莽挥击】充能达到 100%，获得一张不消耗法力且不受技能牌次数限制的鲁莽挥击！`, 'skill', hero);
  }

  function olafAddECharge(battle, hero, amount = 10) {
    const next = (hero.flags.olafECharge || 0) + amount;
    if (next >= 100) {
      hero.flags.olafECharge = 0;
      grantOlafFreeE(battle, hero);
    } else {
      hero.flags.olafECharge = next;
    }
  }

  function sionDeathdashCard(hero) {
    return {
      uid: U.uid('c'), id: 'sion_deathdash', key: 'D', name: '死亡冲动', type: 'utility', target: 'self',
      cost: 0, manaCosts: [0, 0, 0, 0, 0], desc: '回光返照期间，该牌无任何效果。',
      refitGenerated: true, sionDeathdash: true, icon: hero.champ.cards.Q.icon || hero.champ.passive.icon,
    };
  }

  function sionReplaceSkillsWithDeathdash(hero) {
    const replace = (card) => (card && !card.summoner && ['Q', 'W', 'E', 'R'].includes(card.key)
      ? sionDeathdashCard(hero) : card);
    hero.hand = (hero.hand || []).map(replace);
    hero.drawPile = (hero.drawPile || []).map(replace);
    hero.discardPile = (hero.discardPile || []).map(replace);
  }

  function sionCancelQCharge(battle, hero, reason) {
    const charge = hero.flags.sionQCharge;
    if (!charge) return;
    delete hero.flags.sionQCharge;
    delete hero.flags.sionQTargetUid;
    const recovered = (hero.flags.sionQRecoverPct || 0) + 50;
    if (recovered >= 100) {
      hero.flags.sionQRecoverPct = 0;
      const hasQ = hero.hand.some((card) => card.key === 'Q' && !card.refitGenerated);
      if (!hasQ && hero.hand.length < R.handSize + 2) hero.hand.push(charge.card);
      else if (!hero.discardPile.includes(charge.card)) hero.discardPile.push(charge.card);
      pushLog(battle, `${hero.name} 的【残虐猛击】被打断，充能达到 100%，重新获得该卡牌。`, 'status', hero);
    } else {
      hero.flags.sionQRecoverPct = recovered;
      if (!hero.discardPile.includes(charge.card)) hero.discardPile.push(charge.card);
      pushLog(battle, `${hero.name} 的【残虐猛击】被打断，返还 ${recovered}% 充能（不影响洗牌随机获取）。`, 'status', hero);
    }
  }

  function nunuApplyPassiveBuff(battle, source, target, stat, amount, turns, name) {
    if (!target || !target.alive) return;
    const existing = (target.buffs || []).find((buff) => buff.sourceUid === source.uid
      && buff.sourceSkill === name && buff.stat === stat);
    if (existing) {
      existing.turns += turns;
      existing.amount = amount;
    } else {
      addBuff(source, target, stat, amount, turns, battle, name);
    }
    recomputeStats(target);
  }

  function nunuPassiveActive(hero) {
    return !!(hero && (hero.buffs || []).some((buff) => buff.sourceUid === hero.uid
      && buff.sourceSkill === '弗雷尔卓德的召唤' && buff.stat === 'armorPct' && buff.turns > 0));
  }

  function nunuWStartCharge(battle, hero, card) {
    hero.flags.refitNunuW = {
      card: { ...card }, cast: { ...hero.flags.refitCast }, skill: skillMetaOf(hero, card, 'skill'), age: 1,
    };
    pushLog(battle, `${hero.name} 开始蓄力【史上最大雪球！】（1/3 回合），普通攻击可提前释放。`, 'skill', hero);
  }

  function nunuWRelease(battle, hero) {
    const charge = hero.flags.refitNunuW;
    if (!charge) return;
    delete hero.flags.refitNunuW;
    const age = clamp(charge.age || 1, 1, 3);
    const chargeFactor = age / 3;
    const healthRatio = clamp((hero.maxHp || 0) / 4000, 0, 1);
    const healthFactor = (1 + 2 * healthRatio) / 3;
    const turns = Math.max(1, Math.min(3, Math.ceil((1 + 2 * healthRatio) * chargeFactor)));
    const amount = cardBase(hero, charge.card, 'dmg') * healthFactor * chargeFactor;
    refitCastContext(hero, { cast: charge.cast, skill: charge.skill }, () => {
      enemiesOf(battle, hero).forEach((unit) => {
        if (!unit || !unit.alive) return;
        const result = refitHit(battle, hero, unit, amount, 'magic');
        if (result.hit && unit.alive) applyStatus(battle, hero, unit, 'knockup', turns, { cardName: charge.card.name });
      });
    });
    pushLog(battle, `${hero.name} 释放【史上最大雪球！】（蓄力 ${age}/3 回合），造成 ${round(amount)} 点魔法伤害，击飞 ${turns} 回合。`, 'skill', hero);
  }

  function warwickHuntExtraStrike(battle, hero, target) {
    if (!target || !target.alive) return;
    let value = basicAttackPower(hero);
    if (hero.mods && hero.mods.lowHpAmp && target.maxHp > 0 && target.hp / target.maxHp <= 0.4) {
      value *= 1 + hero.mods.lowHpAmp;
    }
    const critical = Math.random() < hero.crit;
    if (critical && hero.champId !== 'ashe') value *= hero.critDmg;
    const hit = {};
    const dealt = dealDamage(battle, hero, target, value, {
      type: 'physical', isBasic: true, hitResult: hit, isCritical: critical,
      skill: { name: '普通攻击', icon: hero.champ.passive.icon, champId: hero.champId, champName: hero.name, type: 'basic' },
    });
    if (dealt <= 0) return;
    const struck = hit.target || target;
    if (critical) confirmCrit(battle, hero, struck, dealt);
    refitOnHit(battle, hero, struck, { critical, basic: true, value });
  }

  const SPECIALS = {
    yasuo_q_stack(battle, hero, card, target) {
      hero.flags.qStacks = (hero.flags.qStacks || 0) + 1;
      if (hero.flags.qStacks >= 3) {
        hero.flags.qStacks = 0;
        hero.flags.whirlwindReady = true;
      }
    },
    yasuo_whirlwind(battle, hero) {
      hero.flags.whirlwindReady = false;
      pushLog(battle, `${hero.name} 的【斩钢闪】化作旋风，击飞了对手！`, 'skill', hero);
    },
    darius_execute(battle, hero, card, target) {
      const stacks = target ? target.statuses.bleed : 0;
      if (stacks > 0 && target.alive) {
        dealDamage(battle, hero, target, target.hp * Math.min(0.6, 0.2 * stacks), { type: 'true' });
      }
      if (target && target.alive && target.hp / target.maxHp <= 0.25) {
        dealDamage(battle, hero, target, target.hp + 1, { type: 'true' });
      }
    },
    ekko_rewind(battle, hero) {
      const missing = hero.maxHp - hero.hp;
      healHero(battle, hero, missing * 0.35);
      pushLog(battle, `${hero.name} 撕裂时间，回到更完整的自己。`, 'skill', hero);
    },
    mordekaiser_realm(battle, hero, card, target) {
      if (target) {
        applyStatus(battle, hero, target, 'weak', 1, { cardName: card && card.name, turns: 2 });
        hero.flags.realmTarget = target.uid;
        pushLog(battle, `${target.name} 被拖入轮回绝境。`, 'skill', hero);
      }
    },
    annie_fireball_refund(battle, hero, card, target) {
      if (!target || target.alive) return;
      const cost = card.paidCost || 0;
      restoreMana(hero, cost, battle);
      hero.flags.cardsThisTurn = Math.max(0, (hero.flags.cardsThisTurn || 0) - 1);
      hero.discardPile = hero.discardPile.filter((entry) => entry.uid !== card.uid);
      if (!hero.hand.some((entry) => entry.uid === card.uid)) hero.hand.push(card);
      pushLog(battle, `${hero.name} 的【${card.name}】击杀目标，返还 ${cost} 点法力，火球回到手中。`, 'skill', hero);
    },
    vladimir_transfusion(battle, hero, card, target) {
      if (target && !target.alive) {
        pushLog(battle, `${hero.name} 的【鲜血转换】汲取了最后一丝生命。`, 'skill', hero);
      }
    },
    yorick_ritual(battle, hero, card, target) {
      if (!target || target.alive) return;
      hero.maxHp += 30;
      hero.hp += 30;
      pushLog(battle, `${hero.name} 击倒敌人，临终仪式使最大生命永久提高 30 点。`, 'skill', hero);
    },
    annie_molten(battle, hero) {
      const target = lowestHp(alliesOf(battle, hero).filter((unit) => !unit.isPet && !unit.isClone));
      if (target) {
        target.flags.annieMolten = { ownerUid: hero.uid, round: battle.round, attackers: {} };
        pushLog(battle, `${hero.name} 为 ${target.name} 撑起熔岩护盾。护盾持续时，敌人首次命中会受到法强加成反伤。`, 'skill', hero);
      }
    },
    annie_tibbers(battle, hero) {
      battle.companions = (battle.companions || []).filter((pet) => pet.ownerUid !== hero.uid);
      const rrank = Math.min(2, rankOf(hero, 'R') - 1);
      const erank = Math.min(4, rankOf(hero, 'E') - 1);
      const maxHp = tibbersMaxHp(hero);
      const resist = tibbersResist(hero.level);
      const petAd = skillValues.tibbersAd(hero);
      const tibbers = {
        uid: U.uid('pet'), ownerUid: hero.uid, name: '提伯斯', champ: hero.champ, champId: hero.champId,
        side: hero.side, teamId: hero.teamId, slot: hero.slot, isPet: true, alive: true, downed: false,
        level: hero.level || 1,
        maxHp, hp: maxHp, shield: 0, magicShield: 0,
        ad: petAd, ap: hero.ap, armor: resist, mr: resist, as: 0.65, crit: 0, critDmg: 1.75,
        lethality: 0, armorPenPct: 0, magicPenPct: 0, healPower: 1, shieldPower: 1,
        lifesteal: 0, omnivamp: 0, dmgBuff: 0, dmgReduceBuff: 0, statuses: statusBag(), statusMeta: {},
        buffs: [], mods: {}, flags: {}, triggerCounts: {}, triggers: [], hand: [], drawPile: [], discardPile: [],
        mana: 0, maxMana: 0, regen: 0, turnsRemaining: 99, enraged: true, rRank: rrank, eRank: erank,
        hit: 1, dodge: 0, range: hero.range || 125, ...companionLoadout(),
      };
      battle.companions.push(tibbers);
      applyShield(battle, tibbers, [60, 95, 130, 165, 200][erank] + 0.4 * hero.ap);
      pushLog(battle, `${hero.name} 召出暴怒的提伯斯（${maxHp} 生命 / ${Math.round(petAd)} 攻击力 / ${resist} 双抗）！提伯斯会持续攻击并灼烧敌人，直到倒下。`, 'skill', hero);
    },
    galio_w(battle, hero, card, target) {
      const rank = Math.min(4, Math.max(0, rankOf(hero, 'W') - 1));
      hero.flags.galioW = {
        age: 1, rank, releaseRound: null, startedRound: battle.round,
        targetUid: target && target.side !== hero.side ? target.uid : null,
      };
      const magic = Math.round(galioWReduction(hero, 'magic', rank) * 100);
      const phys = Math.round(galioWReduction(hero, 'physical', rank) * 1000) / 10;
      pushLog(battle, `${hero.name} 开始蓄力【杜朗护盾】：即将受到的魔法伤害降低 ${magic}%、物理伤害降低 ${phys}%；蓄力期间普通攻击或使用技能会释放嘲讽与伤害。`, 'skill', hero);
    },
    galio_wind(battle, hero) {
      hero.flags.galioWindRounds = 2;
      pushLog(battle, `${hero.name} 的双重罡风汇聚成龙卷风，风暴将在随后两个轮末席卷敌阵。`, 'skill', hero);
    },
    galio_entry(battle, hero) {
      const allies = alliesOf(battle, hero).filter((unit) => !unit.isPet && !unit.isClone);
      const ally = lowestHp(allies) || hero;
      const pct = skillValues.galioShield(hero) / 100;
      applyShield(battle, ally, ally.maxHp * pct, 'magic');
      pushLog(battle, `${hero.name} 的英雄登场为 ${ally.name} 提供最大生命值 ${Math.round(pct * 100)}% 的魔法护盾。`, 'skill', hero);
      if (hero.flags.galioReviveActivation) {
        hero.flags.galioHeroEntryUsed = true;
        delete hero.flags.galioReviveActivation;
      }
    },
    olaf_recoil(battle, hero, card, target, damageDealt) {
      if (damageDealt > 0 && hero.alive) {
        const amount = damageDealt * 0.03;
        const loss = recordInjury(battle, null, hero, amount);
        float(battle, hero, -loss, 'damage', '鲁莽反噬');
        if (hero.hp <= 0) handleLethal(battle, target, hero);
      }
    },
    tf_three_cards(battle, hero, card, target, damageDealt) {
      const first = target && target.alive ? target : null;
      const splashes = enemiesOf(battle, hero).filter((enemy) => enemy !== first).slice(0, 2);
      const base = cardBase(hero, card, 'dmg');
      splashes.forEach((enemy) => dealDamage(battle, hero, enemy, base, { type: card.dmg.type }));
    },
    tf_pick(battle, hero, card, target) {
      const suit = hero.flags.tfCardSuit || card.defaultChoice || 'yellow';
      hero.flags.tfCardSuit = suit;
      pushLog(battle, `${hero.name} 预备了${{ red: '红', yellow: '黄', blue: '蓝' }[suit] || ''}牌，留待下次普攻。`, 'skill', hero);
    },
    tf_stack(battle, hero) {
      hero.flags.tfAttacks = 3;
      pushLog(battle, `${hero.name} 将卡牌骗术准备妥当，下一次普攻立即触发。`, 'skill', hero);
    },
    xin_claws(battle, hero) {
      hero.flags.xinClawsRemaining = 3;
    },
    xin_charge(battle, hero, card, target) {
      addBuff(hero, hero, 'hit', skillValues.chargeHit(hero), 6, battle, card.name || '无畏冲锋');
      hero.flags.xinChargeUntil = Math.max(hero.flags.xinChargeUntil || 0, battle.round + 3);
      if (hero.flags.challengeBeforeCardUid === (target && target.uid)) {
        pushLog(battle, `${hero.name} 趁目标专注与他对决，强化了无畏冲锋。`, 'skill', hero);
      }
    },
    olaf_r(battle, hero) {
      hero.flags.controlImmuneRounds = 3;
      addBuff(hero, hero, 'ad', skillValues.olafAd(hero), 3, battle, '诸神黄昏');
      pushLog(battle, `${hero.name} 进入诸神黄昏，接下来 3 个战斗回合免疫控制。`, 'skill', hero);
    },
    xinzhao_guard(battle, hero, card, target) {
      const challenged = enemiesOf(battle, hero).find((enemy) => enemy.uid === hero.flags.challengeTargetUid)
        || (hero.flags.lastChallengeTarget && hero.flags.lastChallengeTarget.alive ? hero.flags.lastChallengeTarget : null);
      target = challenged || (target && target.alive ? target : null);
      if (!target) return;
      hero.flags.challengeTargetUid = target.uid;
      hero.flags.lastChallengeTarget = target;
      hero.flags.xinzhaoGuardTargetUid = target.uid;
      hero.flags.xinzhaoGuardRounds = 3;
      pushLog(battle, `${hero.name} 挑战 ${target.name}，除被挑战者外，其他敌人无法伤及他。`, 'skill', hero);
    },
    urgot_purge(battle, hero, card) {
      // 净除是持续生效的开关：使用后把所有【净除】牌从手牌、牌库、弃牌堆永久移出，
      // 避免另一张同名牌或后续回洗再次进入手牌。
      const isPurge = (entry) => entry && entry.special === 'urgot_purge';
      hero.hand = hero.hand.filter((entry) => !isPurge(entry));
      hero.drawPile = hero.drawPile.filter((entry) => !isPurge(entry));
      hero.discardPile = hero.discardPile.filter((entry) => !isPurge(entry) && entry !== card);
      hero.flags.urgotPurgeActive = true;
      if (hero.champ && hero.champ.cards && hero.champ.cards.W) hero.flags.urgotPurgeIcon = hero.champ.cards.W.icon || '';
      pushLog(battle, `${hero.name} 开启净除：每回合结束自动发射 3 次链枪。`, 'skill', hero);
    },
    urgot_mark(battle, hero, card, target) {
      if (target && !target.alive) {
        enemiesOf(battle, hero).forEach((enemy) => applyStatus(battle, hero, enemy, 'fear', 1, { cardName: card.name }));
        return;
      }
      if (!target) return;
      hero.flags.urgotMarkUid = target.uid;
      hero.flags.urgotMarkUntil = battle.round + 4;
      pushLog(battle, `${hero.name} 标记了 ${target.name}；目标生命降至 25% 以下时将被处决。`, 'skill', hero);
    },
    leblanc_mark(battle, hero, card, target) {
      if (card.key === 'Q' && target && !target.alive) {
        refundLeBlancQ(battle, hero, card);
        return;
      }
      if (!target || !target.alive) return;
      const mirror = hero.flags.leblancActingKey === 'Q' && card.key === 'R';
      const amount = mirror
        ? skillValues.mirrorMark(hero)
        : cardBase(hero, card, 'dmg');
      if (!target.statusMeta) target.statusMeta = {};
      target.statusMeta.leblancMark = {
        sourceUid: hero.uid, amount, expires: battle.round + 2, round: battle.round,
      };
      pushLog(battle, `${hero.name} 在 ${target.name} 身上刻下恶意魔印。`, 'skill', hero);
    },
    leblanc_e(battle, hero, card, target) {
      applyLeBlancTrueSight(battle, hero, target);
    },
    leblanc_recast(battle, hero, card) {
      if (card.recast) return;
      if (hero.hand.length < R.handSize + 2) {
        hero.hand.push({ ...card, uid: U.uid('c'), recast: true });
      }
      pushLog(battle, `${hero.name} 的【魔影迷踪】仍可再次释放。`, 'skill', hero);
    },
    leblanc_mimic(battle, hero, card, target) {
      const key = hero.flags.leblancActingKey || 'W';
      if (key === 'Q' && target && target.alive) {
        const amount = skillValues.mirrorMark(hero);
        if (!target.statusMeta) target.statusMeta = {};
        target.statusMeta.leblancMark = {
          sourceUid: hero.uid, amount, expires: battle.round + 2, round: battle.round,
        };
      }
      if (key === 'E') applyLeBlancTrueSight(battle, hero, target);
      pushLog(battle, `${hero.name} 故技重施${{ Q: '恶意魔印', W: '魔影迷踪', E: '幻影锁链' }[key]}！`, 'skill', hero);
    },
    fiddle_q_dummy() { /* keep slot stable for authoring diffs */ },
    fiddlesticks_q(battle, hero, card, target) {
      if (!target || !target.alive) return;
      const fearTurns = byRank(hero, 'Q', [1.2, 1.4, 1.6, 1.8, 2]);
      const fearBefore = target.statuses.fear || 0;
      applyStatus(battle, hero, target, 'fear', fearTurns, { cardName: card.name });
      if ((target.statuses.fear || 0) > fearBefore) {
        target.statuses.fear = Math.max(fearBefore, fearTurns);
      }
      const recent = target.flags.fiddleFearedRound != null
        && battle.round - target.flags.fiddleFearedRound <= 3;
      const pct = (recent ? skillValues.repeatFear(hero) : skillValues.fear(hero)) / 100;
      const dealt = dealDamage(battle, hero, target, Math.max(1, target.hp * pct), { type: 'magic' });
      target.flags.fiddleFearedRound = battle.round;
      pushLog(battle, `${hero.name} 对 ${target.name} 造成 ${round(dealt)} 点基于当前生命的恐惧伤害。`, 'skill', hero);
    },
    fiddlesticks_w(battle, hero, card, target) {
      if (!target) return;
      hero.flags.fiddleWChannels = (hero.flags.fiddleWChannels || []).slice();
      hero.flags.fiddleWChannels.push({
        targetUid: target.uid,
        remaining: 3,
        amount: cardBase(hero, card, 'dmg'),
        missingPct: skillValues.drain(hero) / 100,
        leech: skillValues.leech(hero) / 100,
        total: 0,
        round: battle.round,
      });
      pushLog(battle, `${hero.name} 开始汲取 ${target.name} 的灵魂，持续 3 回合。`, 'skill', hero);
    },
    fiddlesticks_e(battle, hero, card) {
      const bleed = byRank(hero, 'E', [30, 40, 50, 60, 70]);
      enemiesOf(battle, hero).forEach((enemy) => {
        if (!enemy || !enemy.alive) return;
        enemy.flags.fiddleBleed = (enemy.flags.fiddleBleed || []).slice();
        enemy.flags.fiddleBleed.push({ sourceUid: hero.uid, amount: bleed, remaining: 3 });
      });
    },
    fiddlesticks_r(battle, hero, card) {
      const total = cardBase(hero, card, 'dmg');
      hero.flags.refitChannel = refitEffect(battle, hero, 'fiddlesticksR', 2, card, { amount: total });
      hero.flags.refitCast = { id: U.uid('cast'), card, movement: false, aoe: true };
      pushLog(battle, `${hero.name} 开始引导群鸦风暴（2 回合）。`, 'skill', hero);
    },
    vladimir_pool(battle, hero, card) {
      const hits = Math.max(1, hero.flags.vladWHits || 1);
      const each = skillValues.poolHeal(hero);
      healHero(battle, hero, each * hits, true);
      float(battle, hero, each * hits, 'heal', '血红之池');
      hero.flags.vladPoolRounds = 3;
      pushLog(battle, `${hero.name} 化入血红之池，3 回合内无法被敌方选中，也无法攻击或施放其它技能。`, 'skill', hero);
    },
    vladimir_tide(battle, hero, card) {
      pushLog(battle, `${hero.name} 以生命为代价释放血之潮汐。`, 'skill', hero);
    },
    vladimir_plague(battle, hero, card) {
      const extraHits = Math.max(0, (hero.flags.vladRHits || 1) - 1);
      const baseHeal = cardBase(hero, card, 'heal');
      const extraHeal = extraHits > 0 ? skillValues.plagueHeal(hero) * extraHits : 0;
      const amount = baseHeal + extraHeal;
      hero.flags.vladRPending = (hero.flags.vladRPending || []).slice();
      hero.flags.vladRPending.push({ dueRound: battle.round + 3, amount, round: battle.round });
      hero.flags.vladRHits = 0;
      pushLog(battle, `${hero.name} 的血之瘟疫将在 3 回合后回复 ${round(amount)} 点生命。`, 'skill', hero);
    },
    kayle_e(battle, hero) {
      hero.flags.kayleEActive = true;
      pushLog(battle, `${hero.name} 的星火符刃已附在下一张普通攻击上。`, 'skill', hero);
    },
    kayle_r(battle, hero, card) {
      const allies = alliesOf(battle, hero).filter((unit) => !unit.isPet && !unit.isClone);
      const ally = lowestHp(allies) || hero;
      ally.flags.kayleImmuneRounds = 3;
      D.STATUS_KEYS.forEach((key) => { ally.statuses[key] = 0; });
      pruneStatusMeta(ally);
      recomputeStats(ally);
      pushLog(battle, `${hero.name} 让 ${ally.name} 在 3 回合内免疫伤害。`, 'skill', hero);
    },
    masteryi_alpha(battle, hero, card, target, damageDealt) {
      const foes = enemiesOf(battle, hero);
      if (foes.length === 1 && foes[0].alive) {
        const extra = dealDamage(battle, hero, foes[0], cardBase(hero, card, 'dmg') * 0.5 * (card.masterYiCharged ? 1.2 : 1), { type: 'physical' });
        if (extra > 0) pushLog(battle, `${hero.name} 的阿尔法突袭对唯一目标追加了 50% 伤害。`, 'skill', hero);
      }
    },
    masteryi_w(battle, hero) {
      hero.flags.masterYiWRounds = 3;
      pushLog(battle, `${hero.name} 开始冥想引导（3 回合），期间将获得双重打击层数。`, 'skill', hero);
    },
    masteryi_e(battle, hero) {
      hero.flags.masterYiERounds = 3;
      pushLog(battle, `${hero.name} 的无极剑道已激活：接下来 3 回合普攻附带真实伤害。`, 'skill', hero);
    },
    masteryi_r(battle, hero, card) {
      addBuff(hero, hero, 'adPct', skillValues.highlander(hero), 5, battle, card.name);
      hero.flags.masterYiRUltRounds = 5;
      pushLog(battle, `${hero.name} 开启高原血统：5 回合内每次普攻都触发双重打击与无极剑道。`, 'skill', hero);
    },
    alistar_e(battle, hero, card) {
      hero.flags.alistarStompRounds = 4;
      hero.flags.alistarStompDamage = cardBase(hero, card, 'dmg') * 0.25;
      if (enemiesOf(battle, hero).some((enemy) => !enemy.isPet && !enemy.isClone)) alistarAddTriumph(battle, hero);
    },
    alistar_r(battle, hero, card) {
      addBuff(hero, hero, 'dmgReducePct', skillValues.unbreakable(hero), 4, battle, card.name);
    },
    ryze_q(battle, hero, card, target, damageDealt) {
      if (!hero.flags.ryzePrimaryHadFlow) return;
      const others = enemiesOf(battle, hero).filter((enemy) => enemy !== target
        && enemy.statusMeta && enemy.statusMeta.ryzeFlow && enemy.statusMeta.ryzeFlow.expires >= battle.round);
      const bounce = cardBase(hero, card, 'dmg') * 1.1;
      others.forEach((enemy) => {
        delete enemy.statusMeta.ryzeFlow;
        dealDamage(battle, hero, enemy, bounce, { type: card.dmg.type });
      });
      hero.flags.ryzePrimaryHadFlow = false;
    },
    ryze_w(battle, hero, card, target) {
      if (target && target.alive && target.statusMeta && target.statusMeta.ryzeFlow
        && target.statusMeta.ryzeFlow.expires >= battle.round) {
        delete target.statusMeta.ryzeFlow;
        applyStatus(battle, hero, target, 'root', 1, { cardName: card.name });
      }
      addRyzeQToHand(hero);
    },
    ryze_e(battle, hero, card) {
      enemiesOf(battle, hero).forEach((enemy) => applyRyzeFlow(battle, hero, enemy));
      addRyzeQToHand(hero);
    },
    ryze_r(battle, hero) {
      enemiesOf(battle, hero).forEach((enemy) => applyRyzeFlow(battle, hero, enemy));
    },
    sion_q(battle, hero, card) {
      hero.discardPile = hero.discardPile.filter((entry) => entry !== card);
      hero.flags.sionQCharge = { card, readyRound: battle.round + 3, targetUid: (hero.flags.sionQTargetUid || null) };
      pushLog(battle, `${hero.name} 开始蓄力【残虐猛击】，3 回合后砸下；期间被控制会取消并返还此牌。`, 'skill', hero);
      delete hero.flags.sionQTargetUid;
    },
    sion_w(battle, hero, card) {
      hero.flags.sionWExplodeRound = battle.round + 3;
      hero.flags.sionWExplodeDamage = skillValues.explosion(hero);
      pushLog(battle, `${hero.name} 的灵魂熔炉将在 3 回合后引爆。`, 'skill', hero);
    },
    sion_e(battle, hero, card, target, damageDealt) {
      if (!(damageDealt > 0) || !target || !target.alive) return;
      const nonHero = !target.champId || target.isPet || target.isClone || target.isDecoy;
      if (!nonHero) return;
      const amount = cardBase(hero, card, 'dmg', hero.power, target);
      refitTimed(battle, target, 'refitSionEKnock', 2, { sourceUid: hero.uid, amount });
      for (const enemy of enemiesOf(battle, hero)) {
        if (!enemy || enemy === target || !enemy.alive) continue;
        const result = refitHit(battle, hero, enemy, amount, 'magic');
        if (!result.hit || !enemy.alive) continue;
        addBuff(hero, enemy, 'hit', -25, 3, battle, card.name);
        addBuff(hero, enemy, 'armorPct', -25, 3, battle, card.name);
        recomputeStats(enemy);
      }
      pushLog(battle, `${hero.name} 的【杀手怒吼】击退了 ${target.name}，被击退的单位撞击了其他敌人并传播等额伤害与效果。`, 'skill', hero);
    },
    sion_r(battle, hero, card, target, damageDealt) {
      const critical = !!hero.flags.sionRCrit;
      delete hero.flags.sionRCrit;
      if (damageDealt <= 0) return;
      if (critical) {
        enemiesOf(battle, hero).forEach((enemy) => {
          if (!enemy || !enemy.alive) return;
          const turns = target && enemy.uid === target.uid ? 2 : 1;
          applyStatus(battle, hero, enemy, 'stun', turns, { cardName: card.name });
        });
      } else if (target && target.alive) {
        applyStatus(battle, hero, target, 'stun', 1, { cardName: card.name });
      }
    },
  };

  function fireUrgotLeg(battle, hero, target) {
    if (!target || !target.alive) return 0;
    if (hero.flags.urgotLegReloadRound && battle.round < hero.flags.urgotLegReloadRound) return 0;
    if (hero.flags.urgotLegs == null) hero.flags.urgotLegs = 6;
    if (hero.flags.urgotLegs <= 0) return 0;
    hero.flags.urgotLegs -= 1;
    const lvT = clamp((hero.level - 1) / 17, 0, 1);
    const amount = (0.4 * hero.ad + (0.02 + 0.04 * lvT) * target.maxHp) * R.cardScale;
    const dealt = dealDamage(battle, hero, target, amount, { type: 'physical' });
    if (hero.flags.urgotLegs === 0) hero.flags.urgotLegReloadRound = battle.round + 3;
    return dealt;
  }

  function checkUrgotMark(battle, target) {
    if (!target || !target.alive || target.isPet || target.isClone) return;
    if (target.hp / target.maxHp > 0.25) return;
    const urgot = battle.allies.concat(battle.enemies).find((hero) => hero.alive
      && hero.champId === 'urgot' && hero.flags.urgotMarkUid === target.uid
      && (hero.flags.urgotMarkUntil || 0) >= battle.round);
    if (!urgot) return;
    delete urgot.flags.urgotMarkUid;
    delete urgot.flags.urgotMarkUntil;
    dealDamage(battle, urgot, target, target.hp + target.shield + 1, { type: 'true', noTriggers: true });
    enemiesOf(battle, urgot).forEach((enemy) => {
      if (enemy.alive) applyStatus(battle, urgot, enemy, 'fear', 1, { cardName: '超越死亡的恐惧' });
    });
    pushLog(battle, `${urgot.name} 处决了被标记的 ${target.name}，剩余敌人陷入恐惧！`, 'skill', urgot);
  }

  /* ======================================================================
     8. 卡牌 / 普攻执行
     ====================================================================== */

  function masterYiAddQCharge(battle, hero, amount = 15) {
    if (!hero || hero.champId !== 'masteryi') return;
    const next = (hero.flags.masterYiQCharge || 0) + amount;
    if (next >= 100) {
      hero.flags.masterYiQCharge = 0;
      const charged = {
        ...hero.champ.cards.Q, uid: U.uid('c'),
        masterYiCharged: true, masterYiFreeCast: true, refitGenerated: true, refitFree: true,
      };
      hero.hand.push(charged);
      pushLog(battle, `${hero.name} 的【阿尔法突袭】充能达到 100%，获得一张不消耗法力与出牌次数、伤害提高 20% 的强化牌！`, 'skill', hero);
    } else {
      hero.flags.masterYiQCharge = next;
    }
  }

  function turnCardLimit(hero) {
    let limit = R.maxCardsPerTurn + (hero.flags.passActive ? R.passPlays : 0);
    if (hero.champId === 'masteryi' && hero.flags.masterYiBonusCardRound === hero.flags.turnRound) {
      limit += Number(hero.flags.masterYiBonusCardUses) || 0;
    }
    return limit;
  }

  function temporaryCard(card) {
    return card.summoner || card.recast || card.ryzeGenerated || card.refitGenerated;
  }

  function ultimateRoundsLeft(card, roundNumber) {
    if (card?.key !== 'R' || temporaryCard(card)) return 0;
    return Math.max(0, R.ultimateHoldRounds - (roundNumber - (card.drawnRound ?? roundNumber)));
  }

  function canKeep(card) {
    return !!card && !temporaryCard(card) && ['Q', 'W', 'E'].includes(card.key);
  }

  // 留牌只标记真实手牌，不复制到牌库。取消标记或打出后立即腾出名额。
  function setKeep(battle, hero, uid, keep) {
    if (!hero?.alive || hero.uid !== battle.activeUid || battle.result || battle.phase === 'done'
      || hero.flags.skipTurn || hero.downed) return { ok: false, reason: '只能在自己行动时留牌' };
    const card = hero.hand.find(entry => entry.uid === uid);
    if (ultimateRoundsLeft(card, battle.round)) return { ok: true, automatic: true };
    if (!canKeep(card)) return { ok: false, reason: '这张牌不能保留' };
    const ids = new Set(hero.flags.keepIds || []);
    if (keep) ids.add(uid);
    else ids.delete(uid);
    if (ids.size > R.keepLimit) return { ok: false, reason: `每回合最多指定 ${R.keepLimit} 张留牌` };
    hero.flags.keepIds = [...ids];
    return { ok: true };
  }

  function canPass(battle, hero) {
    return !!hero?.alive && !hero.flags.actedThisTurn && !hero.basicUsed && !hero.flags.cardsThisTurn
      && !hero.statuses.silence && !hero.flags.reviveStarted && battle.round < R.maxRounds
      && !D.HARD_CC.some(key => hero.statuses[key] > 0) && hasAvailableAction(battle, hero);
  }

  function keepHand(battle, hero, manual) {
    if (hero.flags.skipTurn) return;
    const ids = (hero.flags.keepIds || []).filter(uid => hero.hand.some(card => card.uid === uid && canKeep(card)));
    if (hero.flags.passPending && hero.statuses.silence && !ids.length) return;
    if (manual && canPass(battle, hero)) {
      hero.flags.passPending = true;
      if (!ids.length) {
        const autoKept = hero.hand.some(card => ultimateRoundsLeft(card, battle.round) > 1) ? 1 : 0;
        ids.push(...hero.hand.filter(canKeep).slice(0, R.handSize - autoKept).map(card => card.uid));
      }
      pushLog(battle, `${hero.name} 主动空过，保留 ${ids.length} 张牌。下次施法回合补到 6 张，可出 3 张。`, 'card', hero);
    }
    hero.flags.retained = ids.slice();
    hero.flags.keepIds = [];
  }

  function canPlay(hero, card) {
    if (!hero.alive || hero.downed) return { ok: false, reason: '已倒下' };
    const refitReason = refitCanPlay(hero, card);
    if (refitReason) return { ok: false, reason: refitReason };
    const unrestricted = hero.champId === 'tryndamere' && card.key === 'R';
    if ((hero.flags && hero.flags.vladPoolRounds > 0) && !(hero.flags.vladPoolCastTurn && hero.champId === 'vladimir' && card.key === 'E')) {
        return { ok: false, reason: '血红之池中无法使用其它技能' };
      }
      if (hero.flags && hero.flags.vladPoolCastTurn && hero.champId === 'vladimir' && card.key !== 'E') {
        return { ok: false, reason: '血红之池中只能施放血之潮汐' };
      }
    if (hero.flags && hero.flags.skipTurn && !unrestricted) return { ok: false, reason: '无法行动' };
    // 召唤师技能和旧版 S 牌不占用出牌次数，也不受沉默影响；鲁莽挥击的充能赠牌不计次数但仍会被沉默。
    const freeCard = Boolean(card.summoner) || card.key === 'S';
    const ignoresCardLimit = freeCard || Boolean(card.olafFreeCast) || Boolean(card.masterYiFreeCast);
    if (!ignoresCardLimit && (hero.flags.cardsThisTurn || 0) >= turnCardLimit(hero)) {
      return { ok: false, reason: '本回合技能牌已打满' };
    }
    if (hero.statuses.silence > 0 && !freeCard && !unrestricted) return { ok: false, reason: '沉默中' };
    if (!unrestricted && D.HARD_CC.some((key) => hero.statuses[key] > 0)) return { ok: false, reason: '无法行动' };
    const payment = skillCost(hero, card);
    return payment.reason ? { ok: false, reason: payment.reason } : { ok: true, payment };
  }

  // 只判断能否继续行动，不消耗药剂、不选择随机目标，也不触发任何技能。
  function hasAvailableAction(battle, hero) {
    if (!battle || battle.result || battle.phase === 'done' || !hero?.alive || hero.downed
      || hero.uid !== battle.activeUid) return false;
    if (canBasicAttack(hero).ok && (enemiesOf(battle, hero).length || canHitFlower(battle, hero).ok)) return true;
    if (canRevive(battle, hero).ok || hero.hand.some((card) => canPlay(hero, card).ok)) return true;
    // 药剂可以在回合外使用。只有喝完能打出手牌时，才为玩家保留回合。
    const { health, mana } = hero.potions || {};
    if (!health && !mana) return false;
    const cfg = D.ARENA.POTIONS;
    const heal = round(hero.maxHp * cfg.health.healPct) * (hero.healPower || 1) * (1 - statusEffect(hero, 'healcut'));
    const restored = {
      ...hero,
      hp: Math.min(hero.maxHp, hero.hp + (health || 0) * heal),
      mana: Math.min(hero.maxMana, hero.mana + (mana || 0) * round(hero.maxMana * cfg.mana.restorePct)),
    };
    return hero.hand.some((card) => canPlay(restored, card).ok);
  }

  function playCard(battle, hero, cardUid, primaryUid, choiceId) {
    const card = hero.hand.find((c) => c.uid === cardUid);
    if (!card) return { ok: false, reason: '手牌不存在' };
    const check = canPlay(hero, card);
    if (!check.ok) return check;
    // 乐芙兰：故技重施在结算前化作上一个基础技能的强化版本。
    if (hero.champId === 'leblanc' && card.key === 'R' && card.special === 'leblanc_mimic') {
      hero.flags.leblancActingKey = prepareLeBlancMimic(hero, card);
    }
    const choices = card.choiceModes || [];
    const choice = choices.length
      ? choices.find((mode) => mode.id === choiceId)
        || choices.find((mode) => mode.id === card.defaultChoice)
        || choices[0]
      : null;
    if (choiceId && choices.length && !choices.some((mode) => mode.id === choiceId)) {
      return { ok: false, reason: '选牌选项无效' };
    }
    const targetMode = (choice && choice.target) || card.target || 'enemy';
    const challengeBeforeCardUid = hero.flags.challengeTargetUid || null;
    let primary = null;
    const targetPool = ['ally', 'allyOther', 'allAllies', 'self', 'lowestAlly'].includes(targetMode)
      ? alliesOf(battle, hero).filter(unit => !unit.isPet && !unit.isClone && !unit.flags?.karthusGhost) : enemiesOf(battle, hero);
    if (primaryUid) primary = targetPool.find((h) => h.uid === primaryUid) || null;
    if (!primary) primary = pickTargets(battle, hero, targetMode, null)[0] || null;
    if (!primary && !['self', 'allAllies'].includes(targetMode)) return { ok: false, reason: '没有合法目标' };
    if (['enemy', 'randomEnemy', 'highestEnemy'].includes(targetMode) && primary
      && !pickTargets(battle, hero, targetMode, primary).includes(primary)) return { ok: false, reason: '目标不可选取' };
    if (targetMode === 'self') primary = hero;
    if (targetMode === 'allyOther' && primary?.uid === hero.uid) return { ok: false, reason: '需要选择其他友军' };
    if (['enemy', 'randomEnemy', 'highestEnemy'].includes(targetMode) && hero.statuses.taunt > 0 && hero.statusMeta.tauntSource && hero.statusMeta.tauntSource.alive) {
      primary = hero.statusMeta.tauntSource;
    }
    if (hero.champId === 'xinzhao' && card.special === 'xin_charge') {
      hero.flags.challengeBeforeCardUid = challengeBeforeCardUid;
    }
    if (hero.champId === 'twistedfate' && card.special === 'tf_pick') {
      hero.flags.tfCardSuit = (choice && choice.id) || card.defaultChoice || 'yellow';
    }

    const isSummoner = Boolean(card.summoner);
    const currentDamageSkill = skillMetaOf(hero, card, isSummoner ? 'summoner' : 'skill');
    const { mana: cost, health, power } = check.payment;
    const playScheme = hero.champ && hero.champ.powerScheme;
    // 雷恩加尔：残暴值满 4 时，下一张 Q/W/E 自动消耗全部残暴值并获得强化。
    if (hero.champId === 'rengar' && !isSummoner && ['Q', 'W', 'E'].includes(card.key)
      && hero.maxPower > 0 && hero.power >= hero.maxPower) {
      hero.power = 0;
      hero.flags.ferociousActive = true;
      hero.flags.ferociousRound = battle.round;
      recomputeStats(hero);
    }
    hero.mana -= cost;
    hero.power -= power;
    if (power && (hero.champId === 'tryndamere' || (playScheme && playScheme.empowered))) recomputeStats(hero);
    // 出牌获得资源（如兰博热量、卡特琳娜匕首、雷恩加尔残暴值、里弗斯符文充能）。
    if (playScheme && !isSummoner && card.key !== 'S') {
      const eligible = !(playScheme.noSkillGainR && card.key === 'R');
      if (eligible && playScheme.onSkill) {
        const gain = typeof playScheme.onSkill === 'function' ? playScheme.onSkill(hero, card) : playScheme.onSkill;
        if (gain) gainPower(hero, gain, battle);
      }
    }
    if (health) {
      hero.hp -= health;
      float(battle, hero, -health, 'damage', '生命消耗');
    }
    card.paidCost = cost;
    card.paidPower = power;
    if (card.key === 'R' && hero.mods.firstUltFree && !hero.flags.firstUltUsed) {
      hero.flags.firstUltUsed = true;
      hero.mana = Math.min(hero.maxMana, hero.mana + cost);
      pushLog(battle, `${hero.name} 的终极技能免费施放！`, 'augment', hero);
    }
    // 赛娜 · 幽魂行者：每场战斗首次施放技能牌时返还法力消耗。
    if (hero.flags.guestSenna && !isSummoner && !hero.flags.guestSennaUsed && cost > 0) {
      hero.flags.guestSennaUsed = true;
      hero.mana = Math.min(hero.maxMana, hero.mana + cost);
      pushLog(battle, `${hero.name} 的【幽魂穿行】返还了本次施法的 ${cost} 点法力`, 'augment', hero);
    }
    hero.hand = hero.hand.filter((c) => c.uid !== card.uid);
    hero.flags.currentDamageSkill = currentDamageSkill;
    hero.flags.refitCast = { id: U.uid('cast'), card, movement: !!card.movement, aoe: ['allEnemies', 'threeEnemies'].includes(targetMode) };
    if (!isSummoner && !(hero.champId === 'evelynn' && card.key === 'W')
      && !(hero.champId === 'twitch' && card.key === 'Q')
      && !(hero.champId === 'teemo' && card.key === 'W')) refitBreakHidden(battle, hero);
    // 临时生成的牌不进入弃牌堆，避免回洗后当成普通牌带入下回合。
    if (!temporaryCard(card)) hero.discardPile.push(card);
    hero.flags.cardsPlayed = (hero.flags.cardsPlayed || 0) + 1;
    // 免费牌也算行动，使用后不能通过主动结束回合获得蓄力。
    hero.flags.actedThisTurn = true;
    if (!isSummoner && card.key !== 'S') {
      hero.flags.skillPlayed = true;
      if (!card.olafFreeCast && !card.masterYiFreeCast) hero.flags.cardsThisTurn = (hero.flags.cardsThisTurn || 0) + 1;
      if (hero.combatTaskStats) {
        hero.combatTaskStats.skillCasts += 1;
        hero.flags.taskCardCast = { hitTargets: {} };
      }
    }
    if (hero.flags.keepIds) hero.flags.keepIds = hero.flags.keepIds.filter(id => id !== cardUid);
    statsOf(battle, hero).cards += 1;

    if (isSummoner) {
      pushLog(battle, `${hero.name} 使用召唤师技能【${card.name}】`, 'skill', hero, 'summoner',
        { skill: currentDamageSkill });
    } else {
      pushLog(battle, `${hero.name} 打出【${card.name}】`, 'card', hero, null,
        { skill: currentDamageSkill });
    }

    // 崔斯特的命运：先施加 50% 易伤，再结算伤害。
    if (hero.champId === 'twistedfate' && card.key === 'R') {
      pickTargets(battle, hero, card.target || 'allEnemies', primary).forEach((target) => {
        applyStatus(battle, hero, target, 'vulnerable', 1, { cardName: card.name, turns: 1, rate: 0.5 });
      });
    }
    if (hero.champId === 'vladimir' && card.key === 'R') {
      hero.flags.vladRHits = pickTargets(battle, hero, card.target || 'allEnemies', primary)
        .filter((unit) => unit && !unit.isPet && !unit.isClone).length;
    }
    if (hero.champId === 'vladimir' && card.key === 'W') {
      hero.flags.vladWHits = pickTargets(battle, hero, card.target || 'allEnemies', primary).length;
    }
    if (hero.champId === 'ryze' && card.key === 'Q') {
      hero.flags.ryzePrimaryHadFlow = Boolean(primary && primary.statusMeta && primary.statusMeta.ryzeFlow
        && primary.statusMeta.ryzeFlow.expires >= battle.round);
    }
    if (hero.champId === 'sion' && card.key === 'Q') {
      hero.flags.sionQTargetUid = primary ? primary.uid : null;
    }

    // 特殊机制：亚索斩钢闪的旋风
    if (card.key === 'Q' && hero.champ.cards.Q.special === 'yasuo_q_stack') {
      if (hero.flags.whirlwindReady) {
        SPECIALS.yasuo_whirlwind(battle, hero);
        if (primary) applyStatus(battle, hero, primary, 'stun', 1, { cardName: card.name });
      } else {
        SPECIALS.yasuo_q_stack(battle, hero, card, primary);
      }
    }

    // 主伤害
    let damageDealt = 0;
    const xinW = hero.champId === 'xinzhao' && card.key === 'W';
    let xinThrustHit = null;
    const isFiddleW = hero.champId === 'fiddlesticks' && card.key === 'W';
    const isFiddleR = hero.champId === 'fiddlesticks' && card.key === 'R';
    let masterYiQHitTargets = [];
    const ultEnemiesBefore = card.key === 'R' && !isSummoner
      ? enemiesOf(battle, hero).filter((foe) => foe && foe.alive && !foe.isPet).map((foe) => foe.uid)
      : null;
    const isDeferredSionQ = hero.champId === 'sion' && card.key === 'Q' && card.special === 'sion_q';
    const fizzQAttackEffect = !isSummoner && !card.refit && hero.champId === 'fizz' && card.key === 'Q'
      && primary && primary.alive && (primary.statuses.bleed || 0) > 0;
    if (card.refit && !isSummoner) damageDealt = refitPlay(battle, hero, card, primary, choice);
    if (card.dmg && !isDeferredSionQ && !card.refit && !isFiddleW && !isFiddleR) {
      const isWaltz = card.summonerCardId === 'blade_waltz';
      let targets = pickTargets(battle, hero, targetMode, primary);
      if (hero.champId === 'masteryi' && card.key === 'Q') {
        targets = masterYiQTargets(battle, hero);
        masterYiQHitTargets = targets.slice();
      }
      let base = cardBase(hero, card, 'dmg');
      if (hero.champId === 'masteryi' && card.key === 'Q' && card.masterYiCharged) base *= 1.2;
      const mods = hero.mods || {};
      // 召唤师技能牌不计入「第一张 / 第三张技能牌」加成。
      const played = isSummoner ? 0 : (hero.flags.cardsThisTurn || 1);
      if (played === 1 && mods.firstCardBonus) base += mods.firstCardBonus;
      if (played === 3 && mods.thirdCardBonus) base += mods.thirdCardBonus;
      if (card.type === 'attack' && !hero.flags.firstAttackUsed && mods.firstAttackBonus) {
        hero.flags.firstAttackUsed = true;
        base += mods.firstAttackBonus;
      }
      if ((card.dmg.hits || 1) > 1 && mods.multiHitBonus) base += mods.multiHitBonus;
      const hits = card.thrust ? 2 : card.dmg.hits || 1;
      let firstHit = null;
      if (hero.champId === 'sion' && card.key === 'R') hero.flags.sionRCrit = false;
      targets.forEach((target) => {
        if (!target.alive) return;
        const actingKey = hero.flags.leblancActingKey || card.key;
        if (hero.champId === 'leblanc' && actingKey !== 'Q' && target.statusMeta && target.statusMeta.leblancMark) {
          const mark = target.statusMeta.leblancMark;
          if (mark.sourceUid === hero.uid && mark.expires >= battle.round) {
            hero.flags.currentDamageSkill = { ...currentDamageSkill, name: '恶意魔印·引爆' };
            const burst = dealDamage(battle, hero, target, mark.amount, { type: 'magic' });
            hero.flags.currentDamageSkill = currentDamageSkill;
            if (burst > 0 && !firstHit) firstHit = target;
            damageDealt += burst;
            delete target.statusMeta.leblancMark;
            float(battle, target, 0, 'status', '魔印引爆');
            if (!target.alive) refundLeBlancQ(battle, hero, card);
          }
        }
        for (let i = 0; i < hits; i += 1) {
          if (isWaltz) {
            target = hero.statuses.taunt && hero.statusMeta.tauntSource?.alive
              ? hero.statusMeta.tauntSource : pickTargets(battle, hero, 'randomEnemy')[0];
          }
          if (!target?.alive) break;
          let value = card.thrust && i === 1 ? cardBase(hero, card, 'thrust')
            : base + cardBase(hero, card, 'dmg', hero.power, target) - cardBase(hero, card, 'dmg');
          const curPct = Array.isArray(card.dmg.currentHp)
            ? card.dmg.currentHp[Math.min(card.dmg.currentHp.length - 1, Math.max(0, rankOf(hero, card.key) - 1))]
            : card.dmg.currentHp;
          if (curPct) value += target.hp * curPct;
          if (hero.champId === 'ryze' && card.key === 'Q' && target.statusMeta && target.statusMeta.ryzeFlow
            && target.statusMeta.ryzeFlow.expires >= battle.round) {
            delete target.statusMeta.ryzeFlow;
            const ryzeBonus = skillValues.flux(hero) / 100;
            value *= 1 + ryzeBonus;
          }
          if (hero.champId === 'xinzhao' && card.special === 'xin_charge'
            && challengeBeforeCardUid === target.uid) value *= 1.25;
          if (xinW) {
            if (i === 1) value *= 1 + 0.333 * clamp(hero.crit || 0, 0, 1);
            if (target.isPet || target.isClone || target.isDecoy) value *= 1.5;
          }
          if (card.bonus && card.bonus.status && target.statuses[card.bonus.status] > 0) value += card.bonus.amount;
          if (card.lowHpBonus && target.hp / target.maxHp <= card.lowHpBonus.below) value += card.lowHpBonus.amount;
          const critical = card.dmg.type !== 'true' && (hero.mods.spellCrit || card.key === 'R') && Math.random() < hero.crit;
          const hit = {};
          const dealt = dealDamage(battle, hero, target, critical ? value * hero.critDmg : value, {
            type: card.dmg.type, isCritical: critical, hitResult: hit,
            skill: isWaltz ? { ...currentDamageSkill, strike: i + 1 } : undefined,
          });
          if (hero.champId === 'sion' && card.key === 'R' && dealt > 0) hero.flags.sionRCrit = critical;
          if (dealt <= 0) continue;
          if (!firstHit) firstHit = hit.target;
          damageDealt += dealt;
          if (critical) confirmCrit(battle, hero, hit.target, dealt, card);
          if (xinW) {
            if (i === 1) xinThrustHit = hit.target || target;
            const lifesteal = (hero.lifesteal || 0) * 0.33;
            if (lifesteal > 0) healHero(battle, hero, dealt * lifesteal, true);
          }
        }
        if (hero.champId === 'shyvana' && card.key === 'Q' && mods.permanentDragon && target.alive) {
          damageDealt += dealDamage(battle, hero, target, base * 1.5, {
            type: 'true', skill: { ...currentDamageSkill, desc: '满额龙怒令希瓦娜的【焚焰打击】追加魔龙形态的真实伤害。' },
          });
        }
        if (card.executeBelow && target.alive && target.hp / target.maxHp <= card.executeBelow) {
          damageDealt += dealDamage(battle, hero, target, target.hp + target.shield + 1, { type: 'true' });
        }
      });
      if (damageDealt > 0) fireTriggers(battle, hero, 'damageDealt', {
        target: firstHit || targets[0], slot: card.key, cardType: card.type, damageDealt,
      });
    }

    // 菲兹 Q：目标带流血时，淘气打击本身视为一次攻击特效。
    if (fizzQAttackEffect && primary && primary.alive) {
      fireAttackEffects(battle, hero, { target: primary });
    }
    // 其他“技能附带攻击特效”的英雄牌：伊泽瑞尔Q、亚索Q、永恩Q、菲奥娜Q、沃利贝尔W、艾瑞莉娅Q、赛娜Q、希瓦娜Q。
    if (!isSummoner && !card.refit && card.dmg
      && ((primary && primary.alive) || (hero.champId === 'masteryi' && card.key === 'Q'))
      && CARD_ATTACK_EFFECT_KEYS.has(`${hero.champId}:${card.key}`)) {
      if (hero.champId === 'masteryi' && card.key === 'Q') {
        (masterYiQHitTargets.length ? masterYiQHitTargets : [primary]).forEach((hitTarget) => {
          if (hitTarget && hitTarget.alive) fireAttackEffects(battle, hero, { target: hitTarget });
        });
      } else {
        fireAttackEffects(battle, hero, { target: primary });
      }
    }

    if (hero.champId === 'xinzhao' && card.key !== 'R' && primary && damageDealt > 0) {
      applyXinChallenge(battle, hero, primary);
    }
    if (xinW && xinThrustHit) {
      if (!xinThrustHit.flags.refitHidden) {
        xinThrustHit.flags.xinRevealedUntil = Math.max(xinThrustHit.flags.xinRevealedUntil || 0, battle.round + 2);
      }
      applyXinChallenge(battle, hero, xinThrustHit);
    }

    if (hero.champId === 'annie' && !isSummoner) {
      if (card.dmg && (hero.flags.pyromaniaStacks || 0) >= 4) {
        const targets = pickTargets(battle, hero, targetMode, primary);
        targets.forEach((target) => applyStatus(battle, hero, target, 'stun', 1, { cardName: '嗜火' }));
        hero.flags.pyromaniaStacks = 0;
        (battle.companions || []).forEach((pet) => {
          if (pet.ownerUid === hero.uid && pet.isPet && pet.alive) pet.enraged = true;
        });
      } else {
        hero.flags.pyromaniaStacks = Math.min(4, (hero.flags.pyromaniaStacks || 0) + 1);
      }
    }

    // 护盾 / 治疗
    if (card.shield && !card.refit) {
      const amount = cardBase(hero, card, 'shield', power);
      pickTargets(battle, hero, card.shield.target || 'self', primary)
        .forEach((target) => {
          const applied = applyShield(battle, target, amount, card.shield.magicOnly ? 'magic' : 'all');
          recordTaskSupport(battle, hero, target, applied);
        });
    }
    if (card.heal && !card.refit && !(hero.champId === 'vladimir' && card.key === 'R')) {
      const vladQ = hero.champId === 'vladimir' && card.key === 'Q';
      const vladEmpowered = vladQ && (hero.flags.vladQCharges || 0) >= 1;
      const amount = cardBase(hero, card, 'heal', power);
      pickTargets(battle, hero, card.heal.target || 'self', primary).forEach((target) => {
        const healed = healHero(battle, target, amount);
        recordTaskSupport(battle, hero, target, healed);
      });
      if (vladQ) hero.flags.vladQCharges = vladEmpowered ? 0 : (hero.flags.vladQCharges || 0) + 1;
    }

    // 附加效果
    const effects = (card.effects || []).concat(choice ? (choice.effects || []) : []);
    if (effects.length) resolveEffects(battle, hero, effects, {
      primary,
      cardName: card.name,
      cardKey: card.key,
      ultAmp: (card.key === 'R' && !isSummoner
        && ((hero.champ && hero.champ.ultAwaken) || (D.CHAMPIONS[hero.champId] && D.CHAMPIONS[hero.champId].ultAwaken)) || {}).dmgAmp || 0,
    });
    if (hero.champ.maxEnergy && !isSummoner && card.key !== 'S') onEnergySkill(battle, hero, card.key, damageDealt);

    // 特殊机制
    if (card.special && SPECIALS[card.special]) SPECIALS[card.special](battle, hero, card, primary, damageDealt);
    if (hero.champId === 'kayle' && !isSummoner && card.dmg && damageDealt > 0 && hero.level >= 16) {
      const strikeTarget = (primary && primary.alive) ? primary
        : enemiesOf(battle, hero).find((enemy) => enemy && enemy.alive);
      if (strikeTarget) kayleLv16ExtraStrikes(battle, hero, strikeTarget);
    }
    // 加里奥：蓄力期间使用其它技能牌会释放杜朗护盾（嘲讽 + 伤害）。
    if (hero.champId === 'galio' && !isSummoner && card.key !== 'S' && card.special !== 'galio_w') {
      galioWRelease(battle, hero, primary);
    }
    if (hero.champId === 'leblanc' && ['Q', 'W', 'E'].includes(card.key)) hero.flags.lastSkillKey = card.key;
    delete hero.flags.challengeBeforeCardUid;
    delete hero.flags.currentDamageSkill;
    delete hero.flags.leblancActingKey;
    delete hero.flags.refitCast;

    // 装备 / 海克斯触发
    fireTriggers(battle, hero, 'cardPlayed', { card, cardType: card.type, slot: card.key, target: primary });
    if (card.type === 'ultimate') {
      if (hero.mods.ultShield) applyShield(battle, hero, hero.mods.ultShield);
      if (hero.mods.ultDraw) drawCards(battle, hero, hero.mods.ultDraw);
      if (hero.mods.ultBonus) {
        const targets = pickTargets(battle, hero, 'allEnemies', primary);
        targets.forEach((t) => dealDamage(battle, hero, t, hero.mods.ultBonus, { type: 'magic' }));
      }
    }
    if (card.type === 'attack') {
      if (hero.mods.healOnAttack) healHero(battle, hero, hero.mods.healOnAttack);
      if (hero.mods.applyVulnOnSkill && primary) applyStatus(battle, hero, primary, 'vulnerable', 1);
    }
    resolvePowerCardSpecials(battle, hero, card, primary, power);
    resolveUltimateAwaken(battle, hero, card, primary, ultEnemiesBefore);
    delete hero.flags.taskCardCast;
    checkBattleEnd(battle);
    return { ok: true, card, choice };
  }

  function confirmCrit(battle, hero, target, damageDealt, card) {
    if (hero.champId === 'tryndamere') {
      hero.flags.refitCritCount = (hero.flags.refitCritCount || 0) + 1;
      if (hero.flags.refitCritCount >= 5) { hero.flags.refitCritCount -= 5; refitReturn(hero, 'E'); }
    }
    float(battle, target, 0, 'crit', '暴击', { source: hero.uid, sourceName: hero.name });
    fireTriggers(battle, hero, 'crit', { target, damageDealt, slot: card?.key, cardType: card?.type });
  }

  function basicAttackLimit(hero) {
    if (hero && hero.champId === 'kayle' && hero.level >= 6) {
      return 1 + Math.max(0, Math.round((hero.ap || 0) * 0.02));
    }
    return 1;
  }
  function basicAttacksUsed(hero) {
    if (!hero || !hero.basicUsed) return 0;
    return Math.max(1, Number(hero?.flags?.basicAttacksUsed) || 0);
  }
  function canBasicAttack(hero) {
    if (!hero || !hero.alive || hero.downed) return { ok: false, reason: '已倒下' };
    if (hero.flags.aniviaEgg || hero.flags.karthusGhost || hero.flags.refitChannel) return { ok: false, reason: '当前形态无法普攻' };
    if (hero.flags && hero.flags.vladPoolRounds > 0) return { ok: false, reason: '血红之池中无法普通攻击' };
    if (hero.flags && hero.flags.vladPoolCastTurn) return { ok: false, reason: '血红之池中无法普通攻击' };
    if (hero.flags && hero.flags.skipTurn) return { ok: false, reason: '无法行动' };
    if (basicAttacksUsed(hero) >= basicAttackLimit(hero)) return { ok: false, reason: '本回合已经普攻过' };
    if (D.HARD_CC.some((key) => hero.statuses[key] > 0)) return { ok: false, reason: '无法行动' };
    return { ok: true };
  }

  function attackTarget(battle, hero, primaryUid) {
    const foes = enemiesOf(battle, hero);
    const forcedTaunt = hero.statuses.taunt > 0 && hero.statusMeta.tauntSource
      && hero.statusMeta.tauntSource.alive ? hero.statusMeta.tauntSource : null;
    const forcedUid = hero.flags.refitCharm?.sourceUid || hero.flags.refitTaunt?.sourceUid;
    if (forcedUid) {
      const forced = foes.find(foe => foe.uid === forcedUid && !foe.flags.refitHidden && !foe.flags.refitUntargetable);
      return forced || null;
    }
    const primary = forcedTaunt || foes.find((foe) => foe.uid === primaryUid && foe.alive) || null;
    // 普攻与技能共用强制嘲讽规则，包括位移魔术创造的优先承伤复制人。
    return pickTargets(battle, hero, 'enemy', primary)[0] || null;
  }

  // 面板普攻公式：只按攻击力 1:1；暴击 = 攻击力 × 1.5 × 暴击伤害（爆伤乘法计算）。
  function basicAttackCritMultiplier(hero) {
    const critDmg = Number(hero && hero.critDmg) > 0 ? Number(hero.critDmg) : 1;
    return 1.5 * critDmg;
  }
  function basicAttackPanelPreview(hero) {
    const base = Math.max(0, Number(hero && hero.ad) || 0);
    const critMult = basicAttackCritMultiplier(hero);
    return {
      physical: round(base), magic: 0, pure: 0, total: round(base),
      crit: round(base * critMult), critMult: Number(critMult.toFixed(4)),
      critRate: Math.max(0, Math.min(1, Number(hero && hero.crit) || 0)),
      critDmg: Number(hero && hero.critDmg) > 0 ? Number(hero.critDmg) : 1,
      maxHpPct: 0,
    };
  }

  function basicAttackPower(hero, rangerActive = hero.flags.refitAsheQ) {
    const value = hero.ad + (hero.mods.basicBonus || 0);
    if (hero.champId !== 'ashe') return value;
    return value * (1 + hero.crit * (hero.critDmg - 1)) *
      (rangerActive ? byRank(hero, 'Q', [1.1,1.15,1.2,1.25,1.3]) : 1);
  }

  // 只计一定触发的主目标伤害，不提前抽取随机数或读取敌人防御。
  function basicAttackPreview(hero) {
    const f = hero.flags, id = hero.champId;
    let physical = basicAttackPower(hero), magic = 0, pure = 0, percent = 0;
    if (id === 'chogath' && f.refitSpikes > 0) {
      magic += skillValues.spikeBase(hero) * R.cardScale;
      percent = skillValues.spikePct(hero) * R.cardScale;
    }
    if (id === 'xinzhao') {
      if (f.xinClawsRemaining) physical += skillValues.claw(hero);
      if ((f.xinBasicCount || 0) % 3 === 2) physical += xinThirdHit(hero);
    }
    if (id === 'twistedfate') {
      if (f.tfCardSuit) magic += skillValues[f.tfCardSuit](hero);
      if (f.tfAttacks === 3) magic += skillValues.stackedDeck(hero);
    }
    if (id === 'galio' && f.galioColossusReady) magic += colossusHit(hero);
    if (id === 'kayle') magic += kayleOnHit(hero);
    if (id === 'masteryi') {
      if (f.masterYiERounds > 0 || f.masterYiRUltRounds > 0) pure += skillValues.wuju(hero);
      if (f.masterYiRUltRounds > 0 || f.masterYiStrikeCount === 3) physical += hero.ad * .5;
    }
    if (id === 'alistar' && f.alistarEmpoweredStrike) magic += skillValues.trample(hero);
    if (id === 'teemo') magic += skillValues.toxicHit(hero);
    if (id === 'warwick') magic += warwickOnHit(hero);
    if (id === 'rammus' && f.refitRoll) magic += skillValues.powerballHit(hero);
    if (id === 'jax') {
      if (f.refitJaxW) magic += skillValues.empowerHit(hero);
      if ((f.refitJaxAttacks || 0) + 1 >= (f.refitJaxR ? 2 : 3)) magic += jaxThirdHit(hero);
    }
    return { physical: round(physical), magic: round(magic), pure: round(pure),
      total: round(physical + magic + pure), maxHpPct: Number(percent.toFixed(2)) };
  }

  const xinThirdHit = h => {
    const tier = Math.min(3, Math.max(0, Math.floor((h.level - 1) / 4)));
    return (h.ad * [.15,.3,.45,.6][tier] + h.ap * [.05,.1,.15,.2][tier]) * R.cardScale;
  };
  const xinChargeAttacks = h => {
    const base = byRank(h, 'E', [1, 1, 2, 2, 3]);
    const s = (h.champ && h.champ.stats) || {};
    const permaHit = Math.max(0, (Number(s.hit) || 0) + (Number(s.hitLv) || 0) * Math.max(0, h.level - 1)
      + (Number(h.mods && h.mods.hit) || 0));
    return Math.max(1, Math.round(base * (1 + permaHit / 400 + Math.max(0, h.ap || 0) / 1000)));
  };
  const applyXinChallenge = (battle, h, target) => {
    if (!h || !target) return;
    h.flags.challengeTargetUid = target.uid;
    h.flags.lastChallengeTarget = target;
    if (!target.flags.refitHidden) {
      target.flags.xinRevealedUntil = Math.max(target.flags.xinRevealedUntil || 0, battle.round + 2);
    }
  };
  const masterYiQTargets = (battle, hero) => {
    const counts = hero.flags.masterYiQHitCounts || (hero.flags.masterYiQHitCounts = {});
    const candidates = pickTargets(battle, hero, 'allEnemies')
      .filter((unit) => unit && unit.alive)
      .map((unit, index) => ({ unit, index, hitCount: Number(counts[unit.uid]) || 0 }));
    candidates.sort((a, b) => (a.hitCount - b.hitCount) || (a.index - b.index));
    return candidates.slice(0, 4).map((entry) => {
      counts[entry.unit.uid] = entry.hitCount + 1;
      return entry.unit;
    });
  };
  const colossusHit = h => (byLevel(h, 10, 65) + .75 * h.ad + .3 * h.ap + .4 * Math.max(0, h.mr - (h.champ.stats.mr || 0))) * R.cardScale;
  const kayleExtraAd = h => Math.max(0, (h.ad || 0) - (h.baseAd || (h.champ && h.champ.stats && h.champ.stats.ad) || 0));
  const kayleOnHit = h => (byRank(h, 'E', [15,20,25,30,35]) + .2 * h.ap + .1 * kayleExtraAd(h)) * R.cardScale;
  const kayleOnHitRaw = h => byRank(h, 'E', [15,20,25,30,35]) + .2 * h.ap + .1 * kayleExtraAd(h);
  function kayleExtraBasicStrike(battle, hero, target) {
    if (!hero || !target || !target.alive) return;
    let value = basicAttackPower(hero);
    const critical = Math.random() < (hero.crit || 0);
    if (critical && hero.champId !== 'ashe') value *= hero.critDmg;
    const dealt = dealDamage(battle, hero, target, value, {
      type: 'physical', isBasic: true, isCritical: critical,
      skill: { name: '普通攻击', icon: hero.champ.passive.icon, champId: hero.champId, champName: hero.name, type: 'basic' },
    });
    if (dealt <= 0) return;
    if (critical) confirmCrit(battle, hero, target, dealt);
    dealDamage(battle, hero, target, kayleOnHit(hero), { type: 'magic', isBasic: true });
    if (target.alive) fireAttackEffects(battle, hero, { target });
  }
  function kayleLv16ExtraStrikes(battle, hero, target) {
    if (!hero || hero.champId !== 'kayle' || hero.level < 16 || hero.flags.kayleExtraStrikeDepth > 0) return;
    const count = Math.max(0, Math.round((hero.ap || 0) * 0.03));
    if (!count) return;
    hero.flags.kayleExtraStrikeDepth = 1;
    try {
      for (let i = 0; i < count; i += 1) {
        let victim = target && target.alive ? target : enemiesOf(battle, hero).find((enemy) => enemy.alive);
        if (!victim) break;
        kayleExtraBasicStrike(battle, hero, victim);
      }
    } finally {
      delete hero.flags.kayleExtraStrikeDepth;
    }
  }
  const warwickOnHit = h => (byLevel(h, 6, 55) + .15 * Math.max(0, h.ad - h.baseAd) + .1 * h.ap) * R.cardScale;
  const jaxThirdHit = h => (byRank(h, 'R', [75,130,185]) + .6 * h.ap) * R.cardScale;

  function basicAttack(battle, hero, primaryUid) {
    const check = canBasicAttack(hero);
    if (!check.ok) return check;
    if (primaryUid === 'flower') return hitFlower(battle, hero);
    let target = attackTarget(battle, hero, primaryUid);
    if (!target) return { ok: false, reason: '没有目标' };
    refitBreakHidden(battle, hero);
    hero.flags.actedThisTurn = true;
    hero.basicUsed = true;
    hero.flags.basicAttacksUsed = (Number(hero.flags.basicAttacksUsed) || 0) + 1;
    pushLog(battle, `${hero.name} 攻击 ${target.name}`, 'basic', hero);
    if (hero.statuses.blind > 0) {
      hero.statuses.blind = Math.max(0, hero.statuses.blind - 1);
      pruneStatusMeta(hero);
      pushLog(battle, `${hero.name} 被致盲，攻击落空`, 'status', hero);
      float(battle, target, 0, 'miss', '致盲', { source: hero.uid, skill: { type: 'basic', name: '普通攻击' } });
      if (hero.champId === 'galio') galioWRelease(battle, hero, target);
      if (hero.champId === 'nunu' && hero.flags.refitNunuW) nunuWRelease(battle, hero);
      return { ok: true, missed: true };
    }
    let value = basicAttackPower(hero);
    if (hero.mods.lowHpAmp && target.hp / target.maxHp <= 0.4) value *= 1 + hero.mods.lowHpAmp;
    const hit = {};
    const critical = Math.random() < hero.crit;
    if (critical && hero.champId !== 'ashe') {
      value *= hero.critDmg;
    }
    let damageDealt = dealDamage(battle, hero, target, value, {
      type: 'physical', isBasic: true, hitResult: hit,
      isCritical: critical,
      skill: { name: '普通攻击', icon: hero.champ.passive.icon, champId: hero.champId, champName: hero.name, type: 'basic' },
    });
    if (damageDealt <= 0) {
      if (hero.champId === 'galio') galioWRelease(battle, hero, target);
      if (hero.champId === 'nunu' && hero.flags.refitNunuW) nunuWRelease(battle, hero);
      return { ok: true, missed: true };
    }
    target = hit.target;
    refitOnHit(battle, hero, target, { critical, basic: true, value });
    if (hero.champId === 'sion' && hero.flags.sionUndead && target.alive) {
      const extra = dealDamage(battle, hero, target, target.maxHp * 0.1, {
        type: 'physical', isBasic: true,
        skill: { name: '死亡荣耀', icon: hero.champ.passive.icon, champId: hero.champId, champName: hero.name, type: 'basic' },
      });
      damageDealt += extra;
    }
    if (hero.flags.energyAttacks > 0) {
      const tier = energyTier(hero);
      const amount = hero.champId === 'ambessa' ? [40, 55, 70][tier]
        : [20, 30, 40][tier] * (hero.flags.energyAttacks === 2 ? 1 : 0.5);
      gainPower(hero, amount);
      hero.flags.energyAttacks -= 1;
    }
    if (hero.champId === 'shyvana') gainPower(hero, 2);
    if (hero.champId === 'tryndamere') gainPower(hero, critical ? 10 : 5);
    const basicScheme = hero.champ && hero.champ.powerScheme;
    const rawBasicGain = basicScheme ? (basicScheme.perBasic != null ? basicScheme.perBasic : basicScheme.onBasic) : 0;
    if (basicScheme && rawBasicGain) {
      const gain = typeof rawBasicGain === 'function' ? rawBasicGain(hero, { critical }) : rawBasicGain;
      if (gain) gainPower(hero, gain, battle);
    }
    if (critical) confirmCrit(battle, hero, target, damageDealt);
    if (hero.champId === 'annie') hero.flags.pyromaniaStacks = Math.min(4, (hero.flags.pyromaniaStacks || 0) + 1);
    if (hero.champId === 'olaf') {
      // 鲁莽挥击：每次普通攻击使 E 充能 +10%，满 100% 时获得一张免费且不计次数的 E。
      olafAddECharge(battle, hero, 10);
      if (hero.flags.controlImmuneRounds > 0) {
        hero.flags.controlImmuneRounds = Math.min(7, hero.flags.controlImmuneRounds + 0.25);
      }
    }
    if (hero.champId === 'xinzhao') {
      const xinAfterHit = (thisTarget, thisDamage) => {
        if (!thisTarget) return;
        if (hero.flags.xinClawsRemaining > 0) {
          const thirdHit = hero.flags.xinClawsRemaining === 1;
          const extra = skillValues.claw(hero);
          dealDamage(battle, hero, thisTarget, extra, { type: 'physical' });
          hero.flags.xinClawsRemaining -= 1;
          if (thirdHit && thisTarget.alive) applyStatus(battle, hero, thisTarget, 'stun', 1, { cardName: '三重爪击' });
        }
        hero.flags.xinBasicCount = (hero.flags.xinBasicCount || 0) + 1;
        if (hero.flags.xinBasicCount % 3 === 0) {
          const tier = Math.min(3, Math.max(0, Math.floor((hero.level - 1) / 4)));
          const healTier = Math.min(2, tier);
          dealDamage(battle, hero, thisTarget, xinThirdHit(hero), { type: 'physical' });
          healHero(battle, hero, hero.maxHp * [0.02, 0.035, 0.05][healTier] + hero.ap * [0.4, 0.5, 0.7][healTier], true);
        }
      };
      xinAfterHit(target, damageDealt);
      if ((hero.flags.xinChargeUntil || 0) >= battle.round) {
        const totalAttacks = xinChargeAttacks(hero);
        for (let extraIndex = 1; extraIndex < totalAttacks && target.alive; extraIndex += 1) {
          let extraValue = basicAttackPower(hero);
          const extraCritical = Math.random() < hero.crit;
          if (extraCritical && hero.champId !== 'ashe') extraValue *= hero.critDmg;
          const extraHit = {};
          const extraDealt = dealDamage(battle, hero, target, extraValue, {
            type: 'physical', isBasic: true, isCritical: extraCritical, hitResult: extraHit,
            skill: { name: '普通攻击', icon: hero.champ.passive.icon, champId: hero.champId, champName: hero.name, type: 'basic' },
          });
          if (extraDealt <= 0) continue;
          target = extraHit.target || target;
          if (extraCritical) confirmCrit(battle, hero, target, extraDealt);
          xinAfterHit(target, extraDealt);
        }
      }
    }
    if (hero.champId === 'twistedfate' && damageDealt > 0) {
      const tfSuit = hero.flags.tfCardSuit;
      if (tfSuit === 'red') {
        const splash = skillValues.red(hero);
        enemiesOf(battle, hero).forEach((enemy) => {
          dealDamage(battle, hero, enemy, splash, { type: 'magic' });
          if (enemy.alive) addBuff(hero, enemy, 'hit', -50, 3, battle, '红牌');
        });
      } else if (tfSuit === 'yellow' && target.alive) {
        const goldHit = skillValues.yellow(hero);
        dealDamage(battle, hero, target, goldHit, { type: 'magic' });
        if (target.alive) applyStatus(battle, hero, target, 'stun', skillValues.ultRank(hero), { cardName: '黄牌' });
      } else if (tfSuit === 'blue') {
        const blueHit = skillValues.blue(hero);
        dealDamage(battle, hero, target, blueHit, { type: 'magic' });
        restoreMana(hero, skillValues.blueMana(hero), battle);
      }
      if (tfSuit) hero.flags.tfCardSuit = null;
      hero.flags.tfAttacks = (hero.flags.tfAttacks || 0) + 1;
      if (hero.flags.tfAttacks % 4 === 0) {
        const extra = skillValues.stackedDeck(hero);
        dealDamage(battle, hero, target, extra, { type: 'magic' });
        hero.flags.tfAttacks = 0;
      }
    }
    if (hero.champId === 'galio' && hero.flags.galioColossusReady) {
      hero.flags.galioColossusReady = false;
      const hit = colossusHit(hero);
      enemiesOf(battle, hero).forEach((enemy) => dealDamage(battle, hero, enemy, hit, { type: 'magic' }));
      pushLog(battle, `${hero.name} 的【巨像重击】横扫敌方全体。`, 'skill', hero);
    }
    if (hero.champId === 'urgot') fireUrgotLeg(battle, hero, target);
    if (hero.champId === 'kayle') {
      const lv = hero.level;
      hero.flags.kayleZeal = lv >= 16 ? 5 : Math.min(5, (hero.flags.kayleZeal || 0) + 1);
      const zealMax = hero.flags.kayleZeal >= 5;
      const onHit = kayleOnHit(hero);
      dealDamage(battle, hero, target, onHit, { type: 'magic' });
      if (lv >= 11 && zealMax) {
        const lvT = clamp((lv - 1) / 17, 0, 1);
        const wave = ((20 + 21 * lvT) + 0.25 * hero.ap + 0.1 * hero.ad) * R.cardScale;
        enemiesOf(battle, hero).forEach((enemy) => {
          if (enemy !== target) dealDamage(battle, hero, enemy, wave, { type: 'magic' });
        });
      }
      if (hero.flags.kayleEActive) {
        hero.flags.kayleEActive = false;
        const missing = Math.max(0, target.maxHp - target.hp);
        const extra = missing * skillValues.starfire(hero) / 100;
        if (extra > 0) {
          dealDamage(battle, hero, target, extra, { type: 'magic' });
          if (lv >= 11) {
            enemiesOf(battle, hero).forEach((enemy) => {
              if (enemy !== target) dealDamage(battle, hero, enemy, extra, { type: 'magic' });
            });
          }
        }
      }
      recomputeStats(hero);
      if (lv >= 16) kayleLv16ExtraStrikes(battle, hero, target);
    }
    if (hero.champId === 'masteryi') {
      const rActive = (hero.flags.masterYiRUltRounds || 0) > 0;
      if (rActive || (hero.flags.masterYiERounds || 0) > 0) {
        const trueHit = skillValues.wuju(hero);
        dealDamage(battle, hero, target, trueHit, { type: 'true' });
      }
      hero.flags.masterYiStrikeCount = (hero.flags.masterYiStrikeCount || 0) + 1;
      if (rActive || hero.flags.masterYiStrikeCount % 4 === 0) {
        let doubleDamage = hero.ad * 0.5;
        const doubleCrit = Math.random() < (hero.crit || 0);
        if (doubleCrit && hero.champId !== 'ashe') doubleDamage *= hero.critDmg;
        const doubleTarget = target;
        const doubleDealt = dealDamage(battle, hero, doubleTarget, doubleDamage, {
          type: 'physical', isBasic: true, isCritical: doubleCrit,
          skill: { name: '双重打击', icon: hero.champ.passive.icon, champId: hero.champId, champName: hero.name, type: 'basic' },
        });
        if (doubleDealt > 0) {
          if (doubleCrit) confirmCrit(battle, hero, doubleTarget, doubleDealt);
          masterYiAddQCharge(battle, hero, 15);
          if (doubleTarget.alive) fireAttackEffects(battle, hero, { target: doubleTarget });
        }
      }
      if (hero.flags.masterYiStrikeCount >= 4) hero.flags.masterYiStrikeCount = hero.flags.masterYiStrikeCount % 4;
      if (damageDealt > 0) masterYiAddQCharge(battle, hero, 15);
    }
    if (hero.champId === 'alistar' && hero.flags.alistarEmpoweredStrike) {
      const extra = skillValues.trample(hero);
      dealDamage(battle, hero, target, extra, { type: 'magic' });
      if (target.alive) applyStatus(battle, hero, target, 'stun', 1, { cardName: '践踏' });
      hero.flags.alistarEmpoweredStrike = false;
    }
    if (hero.champId === 'xinzhao' && damageDealt > 0) {
      applyXinChallenge(battle, hero, target);
    }
    applyBasicAttackModOnHit(battle, hero, target);
    if (hero.champId === 'warwick' && target.alive && hero.flags.refitHunt?.targetUid === target.uid) {
      warwickHuntExtraStrike(battle, hero, target);
    }
    // 加里奥：蓄力期间打出普通攻击会释放杜朗护盾（嘲讽 + 伤害）。
    if (hero.champId === 'galio') galioWRelease(battle, hero, target);
    // 努努：蓄力中的雪球可由普通攻击提前释放。
    if (hero.champId === 'nunu' && hero.flags.refitNunuW) nunuWRelease(battle, hero);
    fireTriggers(battle, hero, 'basicAttack', { target, damageDealt, critical });
    fireTriggers(battle, hero, 'damageDealt', { target, damageDealt });
    checkBattleEnd(battle);
    return { ok: true };
  }

  /* ---- 能量花卉（中立单位） ----------------------------------------------
     普通攻击可以打花：回复最大生命、获得护盾（回合结束时清空），并返还这次普通攻击。
     花卉共 hpMax 格，打空后经过 regrow 个战斗回合重新绽放；每名英雄每次绽放只能汲取一次。 */
  function flowerConfig() {
    return (D.ARENA && D.ARENA.FLOWER) || { hpMax: 3, healPct: 0.06, shieldPct: 0.08, mana: 100, regrow: 3, hitPerHero: 1 };
  }

  function flowerReady(battle) {
    return Boolean(battle && battle.flower && battle.flower.alive && battle.flower.hp > 0);
  }

  function canHitFlower(battle, hero) {
    const cfg = flowerConfig();
    if (!flowerReady(battle)) return { ok: false, reason: '场上没有绽放的能量花卉' };
    const check = canBasicAttack(hero);
    if (!check.ok) return check;
    if (hero.flags.refitCharm || hero.flags.refitTaunt) return { ok: false, reason: '当前只能攻击控制来源' };
    if (hero.statuses.taunt > 0 && hero.statusMeta.tauntSource && hero.statusMeta.tauntSource.alive) {
      return { ok: false, reason: '被嘲讽时只能攻击嘲讽来源' };
    }
    const used = (battle.flower.usedBy && battle.flower.usedBy[hero.uid]) || 0;
    if (used >= (cfg.hitPerHero || 1)) return { ok: false, reason: '这次绽放你已经汲取过能量花卉' };
    return { ok: true };
  }

  function initFlower(battle) {
    const cfg = flowerConfig();
    battle.flower = { hp: cfg.hpMax, max: cfg.hpMax, alive: true, usedBy: {}, regrowRound: null, hits: 0 };
  }

  function regrowFlower(battle) {
    const flower = battle.flower;
    if (!flower || flower.alive || flower.regrowRound == null) return false;
    if (battle.round < flower.regrowRound) return false;
    const cfg = flowerConfig();
    flower.hp = cfg.hpMax;
    flower.alive = true;
    flower.usedBy = {};
    flower.regrowRound = null;
    pushLog(battle, '能量花卉重新绽放', 'flower');
    return true;
  }

  function hitFlower(battle, hero) {
    const check = canHitFlower(battle, hero);
    if (!check.ok) return check;
    const cfg = flowerConfig();
    const flower = battle.flower;
    hero.flags.actedThisTurn = true;
    hero.basicUsed = true;
    flower.usedBy[hero.uid] = (flower.usedBy[hero.uid] || 0) + 1;
    flower.hp -= 1;
    flower.hits += 1;
    const healed = healHero(battle, hero, round(hero.maxHp * cfg.healPct), true);
    const shielded = applyShield(battle, hero, round(hero.maxHp * cfg.shieldPct));
    if (cfg.mana) restoreMana(hero, cfg.mana, battle);
    hero.basicUsed = false; // 返还这次普通攻击：本回合还能再普攻
    pushLog(battle, `${hero.name} 攻击能量花卉：回复 ${round(healed)} 点生命，获得 ${round(shielded)} 点护盾，本回合可再次普攻`, 'flower', hero);
    if (flower.hp <= 0) {
      flower.alive = false;
      flower.depletedRound = battle.round;
      flower.regrowRound = battle.round + cfg.regrow;
      pushLog(battle, `能量花卉被打空，${cfg.regrow} 个战斗回合后重新绽放`, 'flower');
    }
    return { ok: true, heal: healed, shield: round(shielded), left: flower.hp };
  }

  /* ---- 复活队友 -----------------------------------------------------------
     每人每回合可发起一次复活，不占用普攻或技能。
     经过 3 个战斗回合后，阵亡队友以 40% 最大生命重新站起。每名英雄每场战斗只能被复活一次；
     发起者在完成前阵亡则复活中断。 */
  const REVIVE_ROUNDS = 3;
  const REVIVE_HP = 0.4;

  function reviveTargets(battle, hero) {
    if (!hero || !hero.alive || hero.downed) return [];
    return (hero.side === 'ally' ? battle.allies : battle.enemies)
      .filter((mate) => mate !== hero && !mate.alive && mate.reviveAt == null && !(mate.flags && mate.flags.revivedThisBattle));
  }

  function canRevive(battle, hero, fallenUid) {
    if (battle.phase === 'done') return { ok: false, reason: '战斗已经结束' };
    if (!hero?.alive || hero.downed) return { ok: false, reason: '已倒下' };
    if (hero.flags.aniviaEgg || hero.flags.karthusGhost || hero.flags.refitChannel) return { ok: false, reason: '当前状态无法复活队友' };
    if (battle.activeUid !== hero.uid) return { ok: false, reason: '还没轮到你行动' };
    const controlled = hero.flags.hardBlockedRound === battle.round
      || D.HARD_CC.some((key) => hero.statuses[key] > 0)
      || Boolean(hero.flags.refitCharm || hero.flags.refitTaunt);
    if (hero.flags.skipTurn && !controlled) return { ok: false, reason: '无法行动' };
    if (hero.flags.reviveStarted) return { ok: false, reason: '本回合已发起一次复活' };
    const targets = reviveTargets(battle, hero);
    if (!targets.length) return { ok: false, reason: '没有可以复活的队友（每名英雄每场战斗只能被复活一次）', targets };
    const target = fallenUid ? targets.find((mate) => mate.uid === fallenUid) : targets[0];
    if (!target) return { ok: false, reason: '这名队友现在不能被复活', targets };
    return { ok: true, target, targets };
  }

  function startRevive(battle, hero, fallenUid) {
    const check = canRevive(battle, hero, fallenUid);
    if (!check.ok) return check;
    const fallen = check.target;
    hero.flags.reviveStarted = true;
    hero.flags.actedThisTurn = true;
    fallen.reviveAt = battle.round + REVIVE_ROUNDS;
    fallen.reviveBy = hero.uid;
    pushLog(battle, `${hero.name} 开始复活 ${fallen.name}（${REVIVE_ROUNDS} 个回合后重新站起）`, 'revive', hero, 'reviveStart');
    return { ok: true, target: fallen, at: fallen.reviveAt };
  }

  function processRevives(battle) {
    battle.allies.concat(battle.enemies).forEach((hero) => {
      if (hero.alive || hero.reviveAt == null) return;
      const by = battle.allies.concat(battle.enemies).find((entry) => entry.uid === hero.reviveBy) || null;
      if (!by || !by.alive) {
        hero.reviveAt = null;
        hero.reviveBy = null;
        pushLog(battle, `${hero.name} 的复活中断了`, 'revive', hero, 'reviveBreak');
        return;
      }
      if (battle.round < hero.reviveAt) return;
      hero.alive = true;
      hero.downed = false;
      hero.reviveAt = null;
      hero.reviveBy = null;
      clearCombatStatuses(hero, REVIVE_KEEP_FLAGS);
      hero.flags.revivedThisBattle = true;
      hero.flags.reviveStarted = false;
      if (hero.champId === 'annie') hero.flags.pyromaniaStacks = 4;
      recomputeStats(hero);
      hero.hp = Math.max(1, round(hero.maxHp * REVIVE_HP));
      pushLog(battle, `${hero.name} 被 ${by.name} 复活了，以 ${hero.hp} 点生命重新站起！`, 'revive', hero, 'reviveDone');
      float(battle, hero, hero.hp, 'heal', '复苏');
    });
  }

  /* ======================================================================
     9. 回合流程
     ====================================================================== */

  function resetForBattle(hero) {
    hero.alive = true;
    hero.downed = false;
    hero.shield = 0;
    hero.magicShield = 0;
    hero.statuses = statusBag();
    hero.statusMeta = {};
    hero.flags = {};
    if (hero.champId === 'annie') hero.flags.pyromaniaStacks = 4;
    hero.triggerCounts = {};
    hero.buffs = [];
    recomputeStats(hero, { full: true });
    hero.drawPile = buildDeck(hero);
    hero.hand = [];
    hero.discardPile = [];
  }

  // 每回合开始时统一结算自然回复：1 回合 = 10 秒，回复 = 每秒基数 × 10。
  function applyRoundRegen(battle) {
    battle.allies.concat(battle.enemies).forEach((hero) => {
      if (!hero || !hero.alive || hero.downed || hero.flags.karthusGhost || hero.flags.aniviaEgg) return;
      if (hero.flags.lastRegenRound === battle.round) return;
      hero.flags.lastRegenRound = battle.round;
      const hpGain = Math.max(0, hero.hpRegenPerRound || 0);
      if (hero.powerPerRound && battle.round > 1) gainPower(hero, hero.powerPerRound, battle);
      const powerGain = Math.max(0, (hero.mods && hero.mods.roundPower) || 0);
      if (powerGain > 0 && hero.maxPower > 0) gainPower(hero, powerGain, battle);
      const mpGain = Math.max(0, (hero.manaRegenPerRound || 0) + (hero.mods.roundMana || 0));
      const healed = hpGain > 0 ? healHero(battle, hero, hpGain, true) : 0;
      const gained = mpGain > 0 ? restoreMana(hero, mpGain, battle, true) : 0;
      if (healed > 0) float(battle, hero, healed, 'heal', '回血');
      if (gained > 0) float(battle, hero, gained, 'mana', '回蓝');
    });
  }

  function beginTurn(battle, hero) {
    hero.basicUsed = false;
    hero.flags.basicAttacksUsed = 0;
    hero.flags.skipTurn = false;
    hero.flags.cardsThisTurn = 0;
    hero.flags.reviveStarted = false;
    hero.flags.actedThisTurn = false;
    hero.flags.skillPlayed = false;
    hero.flags.passActive = false;
    hero.flags.reviveDeclined = false;
    hero.flags.flowerSkip = false;
    hero.flags.vladPoolCastTurn = false;
    hero.flags.turnRound = battle.round;
    hero.flags.silencedAtTurnStart = hero.statuses.silence > 0;
    hero.flags.tauntAtTurnStart = hero.statuses.taunt > 0;
    hero.acted = true;
    if (!hero.alive) return;
    refitBeforeTurn(battle, hero);
    if (!hero.alive) return;
    const hard = D.HARD_CC.filter((key) => hero.statuses[key] > 0);
    const eggOrChannel = hero.flags.aniviaEgg || (hero.flags.refitChannel && hero.champId !== 'nunu');
    const pool = (hero.flags.vladPoolRounds || 0) > 0;
    if (pool) {
      if (hard.length) {
        hero.flags.hardBlockedRound = battle.round;
        recordControl(battle, hero, true);
      }
      hero.flags.vladPoolRounds = Math.max(0, hero.flags.vladPoolRounds - 1);
      const canCastTide = !hard.length && !(hero.statuses.silence > 0)
        && hero.hand.some((card) => card.key === 'E' && !card.summoner);
      if (canCastTide) {
        hero.flags.vladPoolCastTurn = true;
        pushLog(battle, `${hero.name} 在血红之池中准备施放血之潮汐。`, 'status', hero);
      } else {
        hero.flags.skipTurn = true;
        pushLog(battle, `${hero.name} 仍在血红之池中。`, 'status', hero);
        return;
      }
    } else if (eggOrChannel) {
      // 凤凰蛋 / 引导也会跳过一次行动：若此时仍带有硬控，
      // 同样要计入「连续无法施法」，否则这段时间的眩晕会被漏算而不触发免控。
      if (hard.length) {
        hero.flags.hardBlockedRound = battle.round;
        recordControl(battle, hero, true);
      }
      hero.flags.skipTurn = true;
      return;
    }
    if (hero.champId === 'galio') hero.flags.galioColossusReady = true;
    if (hard.length) {
      const key = hard[0];
      hero.statuses[key] = Math.max(0, hero.statuses[key] - 1);
      pruneStatusMeta(hero);
      pushLog(battle, `${hero.name} 因${D.STATUSES[key].name}无法行动`, 'status', hero);
      hero.flags.skipTurn = true;
      hero.flags.hardBlockedRound = battle.round;
      if (hero.flags.controlStreak >= 4) recordControl(battle, hero, true);
      if (hero.champId === 'tryndamere' && hero.hand.length < R.handSize) drawCards(battle, hero, R.handSize - hero.hand.length);
      return;
    }
    if (hero.flags.passPending && !hero.statuses.silence) {
      hero.flags.passActive = true;
      hero.flags.passPending = false;
      pushLog(battle, hero.name + ' 获得空过奖励，本回合多抽一张、可多打出一张技能牌。', 'card', hero);
    }
    const targetSize = R.handSize + (hero.flags.passActive ? R.passDraw : 0);
    if (hero.hand.length < targetSize) drawCards(battle, hero, targetSize - hero.hand.length);
    if (hero.mods.roundDraw) drawCards(battle, hero, hero.mods.roundDraw);
    // 每回合额外补充召唤师技能牌。
    injectSummonerCards(battle, hero);
    refitInject(hero);
    fireTriggers(battle, hero, 'turnStart', {});
  }

  function endTurn(battle, hero) {
    const silenced = hero.flags.silencedAtTurnStart && hero.statuses.silence > 0 && !hero.flags.skillPlayed;
    recordControl(battle, hero, hero.flags.hardBlockedRound === battle.round || silenced);
    fireTriggers(battle, hero, 'turnEnd', {});
    if (hero.flags.tauntAtTurnStart && hero.statuses.taunt > 0) {
      hero.statuses.taunt -= 1;
      pruneStatusMeta(hero);
    }
    delete hero.flags.tauntAtTurnStart;
    if (hero.flags.silencedAtTurnStart && hero.statuses.silence > 0) {
      hero.statuses.silence -= 1;
      pruneStatusMeta(hero);
    }
    delete hero.flags.silencedAtTurnStart;
    if (hero.statuses.root > 0) {
      hero.statuses.root = Math.max(0, hero.statuses.root - 1);
      pruneStatusMeta(hero);
    }
    // 纳尔：巨型形态持续 2 个己方回合，结束后恢复属性。
    if (hero.champId === 'gnar' && hero.flags.gnarMegaRounds > 0) {
      hero.flags.gnarMegaRounds -= 1;
      recomputeStats(hero);
    }
    // 兰博：热量达到 100 时在回合结束触发过热。
    if (hero.champId === 'rumble' && hero.maxPower > 0 && hero.power >= hero.maxPower) {
      triggerRumbleOverheat(battle, hero);
    }
    if (hero.mods.roundHeal) healHero(battle, hero, hero.mods.roundHeal);
  }

  // 先结算全部持续伤害，再清理增减益和护盾，避免双方因结算顺序不同而受到不同伤害。
  function tickDots(battle, hero, units) {
    for (const key of D.DOTS) {
      const stacks = hero.statuses[key] || 0;
      if (!stacks) continue;
      const type = D.STATUSES[key].damageType;
      const meta = hero.statusMeta[key] || {};
      const sources = meta.sources || [];
      const hits = sources.slice();
      const unattributed = stacks - sources.reduce((sum, entry) => sum + entry.stacks, 0);
      if (unattributed > 0) hits.push({ stacks: unattributed });
      let remaining = stacks;
      for (const entry of hits) {
        const amount = Math.min(remaining, entry.stacks);
        if (!amount || hero.hp <= 0) break;
        remaining -= amount;
        const source = units.find(unit => unit.uid === entry.sourceUid);
        const hit = {};
        dealDamage(battle, source, hero, amount, {
          type, hitResult: hit, floatType: 'dot', noThorns: true, noSpellBlock: true, noDecoy: true,
          skill: { name: entry.skillName || D.STATUSES[key].name, type: 'dot' },
        });
        const lost = hit.healthLost || 0;
        if (key === 'burn' && source && source.side !== hero.side) {
          const owner = source.isPet ? units.find(unit => unit.uid === source.ownerUid) : source;
          if (owner?.mods?.burnGoldRatio) awardBattleGold(battle, owner, lost * owner.mods.burnGoldRatio);
        }
      }
      hero.statuses[key] = stacks - 1;
      if (sources.length) {
        sources[0].stacks--;
        if (!sources[0].stacks) sources.shift();
        if (sources.length) Object.assign(meta, {
          sourceUid: sources[0].sourceUid, sourceName: units.find(unit => unit.uid === sources[0].sourceUid)?.name,
          sourceSkillName: sources[0].skillName,
        });
      }
      triggerLeBlancMirror(battle, hero);
      if (!hero.alive || hero.flags.karthusGhost) {
        break;
      }
    }
  }

  function applyRoundEnd(battle) {
    refitRoundEnd(battle);
    // 安妮 · 火焰之环：每回合结束灼烧所有存活英雄，回合越久伤害越高（最高 6% 最大生命真实伤害）。
    if ((battle.guests || []).includes('guest_annie')) {
      const pct = Math.min(0.06, 0.02 + 0.005 * Math.max(0, (battle.round || 1) - 1));
      const units = combatantsOf(battle);
      const ringVictims = units.filter((unit) => unit.alive && !unit.isPet && !unit.isClone);
      if (ringVictims.length) {
        pushLog(battle, `安妮的【火焰之环】收缩：所有英雄受到最大生命 ${Math.round(pct * 100)}% 的真实伤害`, 'status');
        ringVictims.forEach((unit) => {
          if (!unit.alive) return;
          dealDamage(battle, null, unit, Math.max(1, round(unit.maxHp * pct)), {
            type: 'true', noThorns: true, floatType: 'dot', skill: { name: '火焰之环', type: 'effect' },
          });
        });
      }
    }
    const units = combatantsOf(battle);
    const heroes = units.filter(hero => hero.alive && !hero.isPet && !hero.isClone);
    heroes.forEach(hero => tickDots(battle, hero, units));
    // 费德提克 · 夜割：流血每回合造成固定真实伤害，持续 3 回合。
    units.forEach((unit) => {
      if (!unit.alive || !Array.isArray(unit.flags.fiddleBleed) || !unit.flags.fiddleBleed.length) return;
      const list = unit.flags.fiddleBleed.slice();
      list.forEach((entry) => {
        if (!unit.alive) return;
        const src = units.find(u => u.uid === entry.sourceUid) || null;
        dealDamage(battle, src, unit, entry.amount, {
          type: 'true', noThorns: true, floatType: 'dot', skill: { name: '夜割', type: 'skill' },
        });
        entry.remaining -= 1;
      });
      unit.flags.fiddleBleed = list.filter(e => e.remaining > 0);
    });
    heroes.forEach((hero) => {
      if (!hero.alive) return;
      // 费德提克 · 五骨丰登：每回合汲取目标灵魂，3 回合后追加已损失生命伤害并吸血。
      if (hero.champId === 'fiddlesticks' && Array.isArray(hero.flags.fiddleWChannels) && hero.flags.fiddleWChannels.length) {
        const channels = hero.flags.fiddleWChannels.slice();
        for (const ch of channels) {
          if (!hero.alive) break;
          const target = units.find(u => u.uid === ch.targetUid);
          if (!target || !target.alive) {
            if (ch.total > 0) {
              const healed = healHero(battle, hero, ch.total * ch.leech);
              pushLog(battle, `${hero.name} 的五骨丰登提前结束，回复 ${round(healed)} 点生命。`, 'skill', hero);
            }
            ch.remaining = 0;
            continue;
          }
          const dealt = dealDamage(battle, hero, target, ch.amount, {
            type: 'magic', floatType: 'dot', skill: { name: '五骨丰登', type: 'skill' },
          });
          ch.total += dealt;
          ch.remaining -= 1;
          if (!target.alive) {
            const healed = healHero(battle, hero, ch.total * ch.leech);
            pushLog(battle, `${hero.name} 的五骨丰登吞噬了目标，回复 ${round(healed)} 点生命。`, 'skill', hero);
            ch.remaining = 0;
            continue;
          }
          if (ch.remaining <= 0) {
            const missingDmg = Math.max(1, (target.maxHp - target.hp) * ch.missingPct);
            ch.total += dealDamage(battle, hero, target, missingDmg, {
              type: 'magic', floatType: 'dot', skill: { name: '五骨丰登', type: 'skill' },
            });
            const healed = healHero(battle, hero, ch.total * ch.leech);
            pushLog(battle, `${hero.name} 的五骨丰登结算完毕，回复 ${round(healed)} 点生命。`, 'skill', hero);
          }
        }
        hero.flags.fiddleWChannels = hero.flags.fiddleWChannels.filter(ch => ch.remaining > 0);
      }
      Object.keys(STATUS_RATES).forEach((key) => decayStatus(hero, key));
      pruneStatusMeta(hero);
      const sionShieldPending = hero.champId === 'sion' && hero.flags.sionWExplodeRound
        && battle.round < hero.flags.sionWExplodeRound;
      if (!sionShieldPending) {
        const persistent = hero.flags.refitShields || [];
        hero.shield = persistent.reduce((sum, entry) => sum + entry.value, 0);
        hero.magicShield = persistent.filter(entry => entry.magic).reduce((sum, entry) => sum + entry.value, 0);
      }
      delete hero.flags.annieMolten;
      delete hero.flags.vladPoolCastTurn;
      hero.buffs = (hero.buffs || []).filter((b) => {
        b.turns -= 1;
        return b.turns > 0;
      });
      if (hero.flags.controlImmuneRounds > 0) hero.flags.controlImmuneRounds -= 1;
      if (hero.flags.xinzhaoGuardRounds > 0) {
        hero.flags.xinzhaoGuardRounds -= 1;
        if (hero.flags.xinzhaoGuardRounds === 0) delete hero.flags.xinzhaoGuardTargetUid;
      }
      if (hero.flags.galioWindRounds > 0) {
        enemiesOf(battle, hero).forEach((enemy) => dealDamage(
          battle, hero, enemy, Math.max(1, enemy.maxHp * skillValues.wind(hero) / 100), { type: 'magic' },
        ));
        hero.flags.galioWindRounds -= 1;
      }
      if (hero.champId === 'alistar' && hero.flags.alistarStompRounds > 0) {
        const stompDamage = hero.flags.alistarStompDamage || 0;
        const foes = enemiesOf(battle, hero);
        foes.forEach((enemy) => dealDamage(battle, hero, enemy, stompDamage, { type: 'magic' }));
        if (foes.some((enemy) => !enemy.isPet && !enemy.isClone)) alistarAddTriumph(battle, hero);
        hero.flags.alistarStompRounds -= 1;
      }
      if (hero.champId === 'urgot' && hero.flags.urgotPurgeActive) {
        let shotTarget = enemiesOf(battle, hero).find((enemy) => enemy.uid === hero.flags.urgotMarkUid && enemy.alive)
          || enemiesOf(battle, hero)[0];
        for (let shot = 0; shot < 3 && shotTarget; shot += 1) {
          if (!shotTarget.alive) shotTarget = enemiesOf(battle, hero)[0];
          if (!shotTarget) break;
          const amount = skillValues.purge(hero);
          const dealt = dealDamage(battle, hero, shotTarget, amount, { type: 'physical', canCrit: false });
          if (dealt > 0) fireAttackEffects(battle, hero, { target: shotTarget, damageScale: 0.5 });
          fireUrgotLeg(battle, hero, shotTarget);
        }
      }
      if (hero.flags.masterYiERounds > 0) hero.flags.masterYiERounds -= 1;
      if (hero.flags.masterYiRUltRounds > 0) hero.flags.masterYiRUltRounds -= 1;
      if (hero.champId === 'masteryi' && hero.flags.masterYiWRounds > 0) {
        hero.flags.masterYiStrikeCount = ((hero.flags.masterYiStrikeCount || 0) + 1) % 4;
        hero.flags.masterYiWRounds -= 1;
        if (hero.flags.masterYiWRounds === 0) pushLog(battle, `${hero.name} 的冥想引导结束。`, 'status', hero);
      }
      if (hero.flags.kayleImmuneRounds > 0) hero.flags.kayleImmuneRounds -= 1;
      // 加里奥 · 杜朗护盾：蓄力回合数在轮末推进，蓄满 3 回合后自动释放；释放后的减伤延续 1 回合。
      if (hero.champId === 'galio' && hero.flags.galioW) {
        const g = hero.flags.galioW;
        if (g.releaseRound == null) {
          g.age = Math.min(4, (g.age || 1) + 1);
          if (g.age > 3) galioWRelease(battle, hero, null);
          else pushLog(battle, `${hero.name} 的【杜朗护盾】继续蓄力（${Math.min(3, g.age)}/3 回合）。`, 'status', hero);
        } else if (battle.round >= g.releaseRound + 1) {
          delete hero.flags.galioW;
          pushLog(battle, `${hero.name} 的【杜朗护盾】减伤效果结束。`, 'status', hero);
        }
      }
      if (hero.champId === 'nunu' && hero.flags.refitNunuW) {
        const w = hero.flags.refitNunuW;
        w.age = Math.min(4, (w.age || 1) + 1);
        if (w.age > 3) nunuWRelease(battle, hero);
        else pushLog(battle, `${hero.name} 正在滚动雪球（${Math.min(3, w.age)}/3 回合）。`, 'status', hero);
      }
      if (hero.champId === 'sion' && hero.flags.sionUndead && hero.alive) {
        const decay = hero.maxHp * 0.25;
        hero.hp -= decay;
        float(battle, hero, -decay, 'damage', '回光返照');
        hero.flags.sionUndeadRounds = Math.max(0, (hero.flags.sionUndeadRounds || 1) - 1);
        if (hero.hp <= 0 || hero.flags.sionUndeadRounds <= 0) {
          hero.flags.sionUndead = false;
          handleLethal(battle, null, hero);
        }
      }
      if (!hero.isPet) recomputeStats(hero);
    });
    (battle.companions || []).slice().forEach((pet) => {
      if (!pet.alive || pet.turnsRemaining <= 0) return;
      if (pet.isDecoy) return;
      const owner = combatantsOf(battle).find((unit) => unit.uid === pet.ownerUid);
      if (owner && pet.name === '提伯斯') {
        const rrank = Math.min(2, pet.rRank == null ? 0 : pet.rRank);
        const enraged = Boolean(pet.enraged);
        const enrageAmp = enraged ? 1.25 : 1;
        const burn = ([10, 15, 20][rrank] + 0.04 * pet.ap) * R.cardScale * enrageAmp;
        enemiesOf(battle, pet).forEach((enemy) => dealDamage(battle, pet, enemy, burn, { type: 'magic' }));
        // 常态每回合攻击 2 次；暴怒时伤害 +25% 且可攻击次数 +3（共 5 次），暴怒结算一次后平息。
        const attacks = enraged ? 5 : 2;
        for (let i = 0; i < attacks; i += 1) {
          const target = lowestHp(enemiesOf(battle, pet));
          if (!target) break;
          dealDamage(battle, pet, target, pet.ad * enrageAmp, { type: 'physical' });
        }
        pushLog(battle, enraged
          ? '暴怒的提伯斯连续攻击 5 次，烈焰灼烧敌方全体。'
          : '提伯斯攻击 2 次，烈焰灼烧敌方全体。', 'skill', pet);
        if (enraged) pet.enraged = false;
      }
      if (pet.turnsRemaining < 90) pet.turnsRemaining -= 1;
      if (pet.turnsRemaining === 0 && pet.alive) {
        pet.alive = false;
        pet.hp = 0;
        pet.downed = true;
        pushLog(battle, '提伯斯燃尽最后一丝怒火，回到火焰中。', 'skill', pet);
      }
    });
    // 灵魂之环收缩
    if (battle.round >= R.shrinkFromRound) {
      const dmg = R.shrinkDamage + (battle.round - R.shrinkFromRound) * 28;
      battle.allies.concat(battle.enemies).forEach((hero) => {
        if (!hero.alive) return;
        const loss = recordInjury(battle, null, hero, dmg);
        triggerLeBlancMirror(battle, hero);
        float(battle, hero, -loss, 'ring');
        pushLog(battle, `灵魂之环收缩：${hero.name} 受到 ${round(loss)} 点真实伤害`, 'ring', hero);
        if (hero.hp <= 0) handleLethal(battle, null, hero);
      });
    }
  }

  function checkBattleEnd(battle) {
    if (battle.result) return true;
    const alliesAlive = aliveOf(battle.allies).length;
    const enemiesAlive = aliveOf(battle.enemies).length;
    if (enemiesAlive === 0) {
      battle.result = 'win';
      return true;
    }
    if (alliesAlive === 0) {
      battle.result = 'lose';
      return true;
    }
    return false;
  }

  function hpRatio(battle, side) {
    const list = side === 'ally' ? battle.allies : battle.enemies;
    return list.reduce((sum, h) => sum + (h.maxHp > 0 ? Math.max(0, h.hp) / h.maxHp : 0), 0) / Math.max(1, list.length);
  }

  function processRoundStartHeroes(battle) {
    battle.allies.concat(battle.enemies).forEach((hero) => {
      if (!hero.alive || hero.downed) return;
      if (hero.champId === 'sion' && hero.flags.sionGrowthRound !== battle.round) {
        hero.flags.sionGrowthRound = battle.round;
        hero.flags.sionBonusHp = (hero.flags.sionBonusHp || 0) + 300;
        recomputeStats(hero);
        hero.hp = Math.min(hero.maxHp, hero.hp + 300);
      }
      if (hero.champId === 'urgot' && hero.flags.urgotLegReloadRound && battle.round >= hero.flags.urgotLegReloadRound) {
        hero.flags.urgotLegs = 6;
        delete hero.flags.urgotLegReloadRound;
      }
      if (hero.champId === 'galio') {
        if (hero.flags.lastDamagedRound == null) hero.flags.lastDamagedRound = battle.round;
        if (battle.round - hero.flags.lastDamagedRound >= 2 && !(hero.magicShield > 0) && !hero.flags.galioShieldGranted) {
          const rank = Math.min(4, Math.max(0, rankOf(hero, 'Q') - 1));
          applyShield(battle, hero, hero.maxHp * [0.08, 0.11, 0.14, 0.17, 0.20][rank], 'magic');
          hero.flags.galioShieldGranted = true;
          pushLog(battle, `${hero.name} 连续 2 回合未受伤，获得魔法护盾。`, 'skill', hero);
        }
      }
      if (hero.champId === 'sion' && hero.flags.sionQCharge && battle.round >= hero.flags.sionQCharge.readyRound) {
        const charge = hero.flags.sionQCharge;
        const controlled = [...D.HARD_CC, 'silence', 'root', 'taunt'].some((key) => hero.statuses[key] > 0);
        if (controlled) {
          sionCancelQCharge(battle, hero, 'controlled', true);
        } else {
          delete hero.flags.sionQCharge;
          const target = enemiesOf(battle, hero).find((enemy) => enemy.uid === charge.targetUid && enemy.alive)
            || enemiesOf(battle, hero)[0];
          if (target) {
            const raw = cardBase(hero, charge.card, 'dmg');
            dealDamage(battle, hero, target, raw, { type: 'physical' });
            if (target.alive) applyStatus(battle, hero, target, 'stun', 2, { cardName: charge.card.name });
            pushLog(battle, `${hero.name} 的【残虐猛击】蓄力完成，重创 ${target.name}！`, 'skill', hero);
            if (!hero.discardPile.includes(charge.card)) hero.discardPile.push(charge.card);
          } else if (hero.hand.length < R.handSize + 2) {
            hero.hand.push(charge.card);
          } else {
            hero.discardPile.push(charge.card);
          }
        }
      }
      if (hero.champId === 'vladimir' && Array.isArray(hero.flags.vladRPending) && hero.flags.vladRPending.length) {
        const due = hero.flags.vladRPending.filter((entry) => battle.round >= entry.dueRound);
        if (due.length) {
          hero.flags.vladRPending = hero.flags.vladRPending.filter((entry) => battle.round < entry.dueRound);
          due.forEach((entry) => {
            const healed = healHero(battle, hero, entry.amount);
            pushLog(battle, `${hero.name} 的血之瘟疫结算，回复 ${round(healed)} 点生命。`, 'skill', hero);
          });
        }
      }
      if (hero.champId === 'sion' && hero.flags.sionWExplodeRound && battle.round >= hero.flags.sionWExplodeRound) {
        const due = hero.flags.sionWExplodeRound;
        const amount = hero.flags.sionWExplodeDamage || 0;
        delete hero.flags.sionWExplodeRound;
        delete hero.flags.sionWExplodeDamage;
        if (hero.shield > 0) {
          enemiesOf(battle, hero).forEach((enemy) => dealDamage(battle, hero, enemy, amount, { type: 'magic' }));
          pushLog(battle, `${hero.name} 引爆灵魂熔炉，火焰席卷敌方全体。`, 'skill', hero);
        }
        hero.shield = 0;
        hero.magicShield = 0;
      }
    });
  }

  function startRound(battle) {
    refitRoundStart(battle);
    if (battle.result) { battle.phase = 'done'; return; }
    processRoundStartHeroes(battle);
    battle.allies.concat(battle.enemies).forEach((hero) => {
      if (!hero.alive || hero.flags.aniviaEgg || hero.flags.karthusGhost) return;
      fireTriggers(battle, hero, 'roundStart', {});
      if (hero.mods && hero.mods.roundDamage) {
        const foes = enemiesOf(battle, hero);
        if (foes.length) dealDamage(battle, hero, U.pick(foes), hero.mods.roundDamage, { type: 'magic' });
      }
    });
    if (battle.triggerDepth) battle.triggerDepth = 0;
    // 回合开始的伤害/触发器可能已经决出胜负，避免继续给已阵亡单位排行动。
    if (battle.result || checkBattleEnd(battle)) {
      battle.phase = 'done';
      return;
    }
    regrowFlower(battle);
    processRevives(battle);
    applyRoundRegen(battle);
    // 行动顺序：双方交替行动；先手方每个战斗回合轮换一次，避免固定先手优势
    const first = battle.firstSide === 'enemy' ? 'enemy' : 'ally';
    const allyList = battle.allies.filter((hero) => hero.alive);
    const enemyList = battle.enemies.filter((hero) => hero.alive);
    const queue = [];
    const longest = Math.max(allyList.length, enemyList.length);
    for (let i = 0; i < longest; i += 1) {
      const pair = first === 'ally' ? [allyList[i], enemyList[i]] : [enemyList[i], allyList[i]];
      pair.forEach((hero) => { if (hero) queue.push(hero.uid); });
    }
    battle.queue = queue;
    battle.turnIndex = 0;
    battle.phase = 'round';
    battle.activeUid = battle.queue[0] || null;
    // 每个战斗回合的第一个行动者也要走一次 beginTurn：
    // 补满手牌、注入召唤师技能牌，并触发回合开始效果。
    const firstHero = activeHeroOf(battle);
    if (firstHero) beginTurn(battle, firstHero);
  }

  function finishRound(battle) {
    applyRoundEnd(battle);
    battle.allies.concat(battle.enemies).forEach((hero) => {
      const flags = hero.flags;
      if (flags.protectedRounds > 0 && flags.protectionStart !== battle.round) flags.protectedRounds--;
      if (!hero.alive || hero.downed) flags.controlStreak = 0;
    });
    if (checkBattleEnd(battle)) {
      battle.phase = 'done';
      return;
    }
    battle.round += 1;
    battle.firstSide = battle.firstSide === 'ally' ? 'enemy' : 'ally';
    if (battle.round > R.maxRounds) {
      const ally = hpRatio(battle, 'ally');
      const enemy = hpRatio(battle, 'enemy');
      battle.result = ally >= enemy ? 'win' : 'lose';
      battle.resultReason = '回合上限，按剩余生命比例判定';
      battle.phase = 'done';
      return;
    }
    battle.allies.concat(battle.enemies).forEach((hero) => {
      if (!hero.alive) return;
      // 召唤师技能牌不进入弃牌堆（它每回合由 beginTurn 重新注入）。
      const kept = new Set(hero.flags.retained || []);
      hero.hand = hero.hand.filter((card) => {
        // 瑞兹由 W / E 重新获得的【超负荷】可保留到下一回合（再下一回合未打出则消失）。
        if (card.ryzeGenerated && (card.ryzeKeepLeft || 0) > 0) {
          card.ryzeKeepLeft -= 1;
          return true;
        }
        if (temporaryCard(card)) return false;
        if (card.key === 'R') {
          card.drawnRound ??= battle.round - 1;
          if (ultimateRoundsLeft(card, battle.round)) return true;
          delete card.drawnRound;
        }
        if (kept.has(card.uid) && canKeep(card)) return true;
        hero.discardPile.push(card);
        return false;
      });
    });
    startRound(battle);
    if (!battle.result) battle.phase = 'round';
  }

  // 寄生突变：战斗开始时，携带【寄生突变】的英雄会临时突变成为对手拥有的一个海克斯；
// 仅影响本场战斗的英雄副本，战斗结束/回战备后仍显示原来的【寄生突变】。
  function applyParasiticMutations(allies, enemies) {
    const byId = D.AUGMENT_BY_ID || {};
    const allAugments = D.AUGMENTS || [];
    const rollable = (aug, hero) => Boolean(aug
      && aug.id !== 'aug_240'
      && (!Array.isArray(aug.modes) || aug.modes.includes('arena'))
      && (!Array.isArray(aug.championIds) || aug.championIds.includes(hero.champId))
      && !(hero.augments || []).includes(aug.id));
    [[allies, enemies], [enemies, allies]].forEach(([own, foes]) => {
      (own || []).forEach((hero) => {
        if (!hero || !Array.isArray(hero.augments)) return;
        const slot = hero.augments.indexOf('aug_240');
        if (slot < 0) return;
        const candidates = [];
        (foes || []).forEach((foe) => {
          (foe.augments || []).forEach((id) => {
            const aug = byId[id];
            if (rollable(aug, hero) && !candidates.includes(id)) candidates.push(id);
          });
        });
        let picked = candidates.length ? U.pick(candidates) : null;
        if (!picked) {
          const fallback = allAugments.filter((aug) => rollable(aug, hero));
          picked = fallback.length ? U.pick(fallback).id : null;
        }
        if (!picked) return;
        const previousLevel = hero.augmentLevels?.['aug_240'] || 1;
        hero.augments[slot] = picked;
        hero.augmentLevels = hero.augmentLevels || {};
        hero.augmentLevels[picked] = Math.max(Number(hero.augmentLevels[picked]) || 0, previousLevel);
        delete hero.augmentLevels['aug_240'];
        hero.parasiteMutation = { from: 'aug_240', to: picked, originalName: (byId.aug_240 || {}).name || '寄生突变' };
      });
    });
  }

  function beginBattle(allies, enemies, ctx = {}) {
    const battle = {
      id: U.uid('battle'),
      allies, enemies,
      round: 1,
      phase: 'round',
      turnIndex: 0,
      activeUid: null,
      queue: [],
      log: [],
      floats: [],
      result: null,
      resultReason: '',
      clones: [],
      companions: [],
      firstSide: Math.random() < 0.5 ? 'ally' : 'enemy',
      cityId: ctx.cityId || null,
      guests: Array.isArray(ctx.guests) ? ctx.guests.slice() : [],
      tournamentRound: ctx.round || 1,
      goldEarned: 0,          // 我方玩家通过击杀与海克斯获得的个人金币总额
      enemyGoldEarned: 0,     // 敌方在战斗中获得的同类金币
      firstKill: { ally: false, enemy: false }, // 首次击杀标记；每次击杀的金币均归击杀者
      stats: { allies: {}, enemies: {} },
      attackLog: {},
      startedAt: Date.now(),
    };
    if (ctx.flower) initFlower(battle);
    applyParasiticMutations(allies, enemies);
    allies.concat(enemies).forEach((hero) => resetForBattle(hero));
    // 位移魔术：战斗开始时进入虚无空间，并召唤带嘲讽的自身复制人（无法攻击）。
    allies.concat(enemies).forEach((hero) => {
      if (!hero.alive || !(hero.mods && hero.mods.voidClone)) return;
      battle.clones.push(createVoidClone(hero));
    });
    allies.concat(enemies).forEach((hero) => {
      if (hero.champId === 'shyvana' && hero.mods && hero.mods.permanentDragon) {
        hero.flags.dragonForm = true;
      }
    });
    // 战斗开始触发器
    allies.concat(enemies).forEach((hero) => {
      if (hero.mods.startShield) applyShield(battle, hero, hero.mods.startShield);
      fireTriggers(battle, hero, 'battleStart', {});
    });
    battle.allies.concat(battle.enemies).forEach((hero) => {
      if (!hero.alive) return;
      drawCards(battle, hero, R.handSize);
    });
    startRound(battle);
    pushLog(battle, `战斗开始：${allies.map((h) => h.name).join('、')} VS ${enemies.map((h) => h.name).join('、')}`, 'system');
    (battle.clones || []).forEach((clone) => {
      pushLog(battle, `${clone.name} 从虚无空间中出现，嘲讽了所有敌人`, 'augment');
    });
    return battle;
  }

  function activeHeroOf(battle) {
    if (!battle.activeUid) return null;
    return battle.allies.concat(battle.enemies).find((h) => h.uid === battle.activeUid) || null;
  }

  function advanceTurn(battle, { manual = false } = {}) {
    if (battle.phase === 'done') return;
    const current = activeHeroOf(battle);
    if (current && current.alive) {
      keepHand(battle, current, manual);
      endTurn(battle, current);
      current.flags.passActive = false;
    }
    let guard = 0;
    while (guard < 24) {
      guard += 1;
      battle.turnIndex += 1;
      if (battle.turnIndex >= battle.queue.length) {
        finishRound(battle);
        return;
      }
      const uid = battle.queue[battle.turnIndex];
      const hero = battle.allies.concat(battle.enemies).find((h) => h.uid === uid);
      if (!hero || !hero.alive) continue;
      battle.activeUid = uid;
      beginTurn(battle, hero);
      if (battle.result) { battle.phase = 'done'; return; }
      if (hero.alive) return;
    }
  }

  /* ======================================================================
     10. 战斗结果与导出
     ====================================================================== */

  function estimateCard(battle, hero, card, target) {
    let damage = 0;
    let kills = 0;
    if (card.dmg) {
      const type = card.dmg.type;
      const foes = card.target === 'allEnemies' ? enemiesOf(battle, hero) : (target ? [target] : []);
      const hits = card.thrust ? 2 : card.dmg.hits || 1;
      foes.forEach((foe) => {
        const raw = cardBase(hero, card, 'dmg', hero.power, foe);
        const value = card.thrust
          ? damageAfterDefense(hero, foe, raw, type) + damageAfterDefense(hero, foe, cardBase(hero, card, 'thrust'), type)
          : damageAfterDefense(hero, foe, raw, type) * hits;
        damage += value;
        if (value >= foe.hp + foe.shield) kills += 1;
      });
      if (card.executeBelow && target && target.hp / target.maxHp <= card.executeBelow && target.alive) kills += 1;
    }
    const shieldTargets = card.shield ? (card.shield.target === 'allAllies' ? alliesOf(battle, hero).length : 1) : 0;
    const shield = cardBase(hero, card, 'shield') * hero.shieldPower * shieldTargets;
    const healTargets = card.heal ? (card.heal.target === 'allAllies' ? alliesOf(battle, hero).length : 1) : 0;
    const heal = cardBase(hero, card, 'heal') * hero.healPower * healTargets;
    const statuses = (card.effects || []).filter((effect) => effect.type === 'status');
    const draws = (card.effects || []).filter((effect) => effect.type === 'draw').reduce((sum, e) => sum + (e.amount || 1), 0);
    return { damage, shield, heal, kills, statuses, draws };
  }

  function battleSummary(battle) {
    // 结算只统计真正的英雄；假人、复制人、召唤物（草间人/镜影/提伯斯/老鼠假人等）不显示伤害与击杀。
    const all = battle.allies.concat(battle.enemies).filter(isCombatHero);
    return {
      result: battle.result,
      reason: battle.resultReason,
      round: battle.round,
      gold: battle.goldEarned,
      enemyGold: battle.enemyGoldEarned || 0,
      firstKill: battle.firstKill ? { ...battle.firstKill } : null,
      firstKillGold: 0,
      heroes: all.map((hero) => {
        const stat = statsOf(battle, hero);
        return {
          uid: hero.uid, name: hero.name, side: hero.side, champId: hero.champId,
          slot: hero.slot, isPlayer: Boolean(hero.isPlayer), alive: Boolean(hero.alive),
          hp: Math.max(0, round(hero.hp)), maxHp: round(hero.maxHp),
          damage: round(stat.damage), taken: round(stat.taken),
          healing: round(stat.healing),
          shielding: round(stat.shielding),
          kills: stat.kills || 0, deaths: stat.deaths || 0, assists: stat.assists || 0,
        };
      }),
    };
  }

  /* 后续英雄改版共用结算。持续效果保留独立来源与施法编号，附伤不递归触发自身。 */
  function refitStats(hero) {
    const f = hero.flags;
    if (hero.champId === 'tristana') hero.ad += byLevel(hero, 30, 185);
    if (hero.champId === 'tryndamere') {
      hero.crit = clamp(hero.crit + (hero.power || 0) * 0.005, 0, 1);
      const missingPercent = clamp((1 - hero.hp / hero.maxHp) * 100, 0, 90);
      hero.ad += Math.min(20, byRank(hero, 'Q', [0.2,0.35,0.5,0.65,0.8]) * missingPercent);
    }
    if (hero.champId === 'missfortune') hero.ad += byRank(hero, 'W', [30,35,40,45,50]) * Math.min(2, f.refitSafeRounds || 0);
    if (hero.champId === 'jax' && f.refitJaxStacks) {
      const factor = 1 + f.refitJaxStacks.count * byLevel(hero, 0.05, 0.125);
      hero.ad *= factor;
      hero.ap *= factor;
    }
    if (hero.champId === 'chogath') {
      hero.maxHp += hero.feast?.hp || 0;
      hero.hpRegenPerRound += byLevel(hero, 4, 12);
      hero.manaRegenPerRound += byLevel(hero, 1, 3);
    }
    if (f.refitSingedR) {
      const amount = byRank(hero, 'R', [25,55,85]);
      hero.ap += amount; hero.armor += amount; hero.mr += amount;
      hero.hpRegenPerRound += amount;
      hero.manaRegenPerRound += byRank(hero, 'R', [5,11,17]);
      hero.dodge = clamp(hero.dodge + amount / 1000, 0, 1);
    }
    if (f.refitRammusW) {
      hero.armor = (hero.armor + byRank(hero, 'W', [32.25,40.5,49,58,67.5])) * (1 + byRank(hero, 'W', [0.3,0.35,0.4,0.45,0.5]));
      hero.mr = (hero.mr + byRank(hero, 'W', [26,33.75,42,50.75,60])) * (1 + byRank(hero, 'W', [0.3,0.35,0.4,0.45,0.5]));
    }
    if (f.refitRoll) {
      const factor = 1 + byLevel(hero, 1.5, 2.35) * Math.min(1, (f.refitRoll.age + 1) / 6);
      hero.armor *= factor; hero.mr *= factor;
    }
    if (hero.champId === 'rammus') hero.ad += (hero.armor + hero.mr) * 0.15;
    if (f.aniviaEgg) {
      hero.armor = Math.max(0, hero.armor - byLevel(hero, 25, 10));
      hero.mr = Math.max(0, hero.mr - byLevel(hero, 25, 10));
    }
    hero.regen = hero.hpRegenPerRound;
    hero.manaRegen = hero.manaRegenPerRound;
  }

  function refitTimed(battle, hero, key, turns, extra = {}) {
    hero.flags[key] = { ...extra, until: battle.round + turns };
    return hero.flags[key];
  }

  function refitBuff(battle, source, target, stat, amount, turns, name) {
    target.buffs = target.buffs.filter(b => !(b.sourceUid === source.uid && b.sourceSkill === name && b.stat === stat));
    addBuff(source, target, stat, amount, turns, battle, name);
  }

  function refitReturn(hero, key, extra) {
    const generated = !!extra;
    if (!generated && hero.champId === 'nunu' && key === 'E' && hero.flags.refitNunuE) return;
    if (!generated && hero.hand.some(c => c.key === key && !c.refitGenerated)) return;
    let card = !generated && hero.discardPile.find(c => c.key === key && !temporaryCard(c));
    if (card) hero.discardPile = hero.discardPile.filter(c => c !== card);
    else card = { ...hero.champ.cards[key], uid: U.uid('c') };
    if (extra) Object.assign(card, { refitGenerated: true }, extra);
    hero.hand.push(card);
  }

  function refitShield(battle, hero, key, amount, turns, magic = false) {
    const list = hero.flags.refitShields ||= [];
    const old = list.find(s => s.key === key);
    if (old) {
      hero.shield = Math.max(0, hero.shield - old.value);
      if (old.magic) hero.magicShield = Math.max(0, hero.magicShield - old.value);
      list.splice(list.indexOf(old), 1);
    }
    const value = applyShield(battle, hero, amount, magic ? 'magic' : 'all');
    recordTaskSupport(battle, hero, hero, value);
    list.push({ key, value, magic, until: battle.round + turns });
  }

  function refitAbsorbed(hero, magic, general) {
    const list = hero.flags?.refitShields || [];
    for (const entry of list) {
      const absorbed = Math.min(entry.value, entry.magic ? magic : general);
      entry.value -= absorbed;
      if (entry.magic) magic -= absorbed; else general -= absorbed;
    }
    hero.flags.refitShields = list.filter(entry => entry.value > 0);
  }

  function refitCastContext(hero, effect, callback) {
    const oldCast = hero.flags.refitCast;
    const oldSkill = hero.flags.currentDamageSkill;
    hero.flags.refitCast = effect.cast;
    hero.flags.currentDamageSkill = effect.skill;
    try { return callback(); }
    finally { hero.flags.refitCast = oldCast; hero.flags.currentDamageSkill = oldSkill; }
  }

  function refitEffect(battle, hero, kind, turns, card, extra = {}) {
    const effects = battle.refitEffects ||= [];
    const effect = {
      sourceUid: hero.uid, kind, remaining: turns, age: 0, card: { ...card },
      cast: { ...hero.flags.refitCast }, skill: skillMetaOf(hero, card, 'skill'), ...extra,
    };
    if (!extra.independent) {
      const old = effects.find(e => e.sourceUid === hero.uid && e.kind === kind && e.targetUid === extra.targetUid);
      if (old) Object.assign(old, { cancelled: true });
    }
    effects.push(effect);
    return effect;
  }

  function refitDot(battle, hero, target, kind, amount, turns, options = {}) {
    const list = target.flags.refitDots ||= [];
    if (kind === 'twitch') {
      const owned = list.filter(d => d.kind === kind && d.sourceUid === hero.uid);
      if (owned.length >= 6) list.splice(list.indexOf(owned[0]), 1);
    }
    list.push({ sourceUid: hero.uid, kind, amount, remaining: turns, created: battle.round,
      type: options.type || 'magic', cast: { ...hero.flags.refitCast },
      skill: { name: ({ teemo: '毒性射击', singed: '剧毒冲流', twitch: '死亡毒液', mushroom: '种蘑菇' })[kind] || kind, type: 'dot' },
      ...options });
  }

  function refitSpellBlocked(battle, source, target) {
    if (!source || source.side === target.side) return false;
    const cast = source.flags.refitCast;
    if (cast?.id && (target.flags.refitBlockedCasts || []).includes(cast.id)) return true;
    if (!cast || !target.flags.refitSpellShield) return false;
    delete target.flags.refitSpellShield;
    (target.flags.refitBlockedCasts ||= []).push(cast.id);
    healHero(battle, target, skillValues.spellShieldHeal(target));
    refitShield(battle, target, 'sivir', byLevel(target, 100, 900), 3);
    pushLog(battle, `${target.name} 的法术屏障格挡了整次技能。`, 'skill', target);
    return true;
  }

  function refitBlock(battle, source, target, options) {
    if (target.flags.karthusGhost || target.flags.refitUntargetable) return '不可选取';
    if (source?.side !== target.side && source) {
      const cast = source.flags.refitCast;
      if (target.flags.refitIceWall && (cast?.movement || options.isBasic && source.range > 300 && source.champ?.roles?.includes('marksman'))) return '寒冰屏障';
      if (options.isBasic && target.flags.refitCounter) {
        target.flags.refitCounter.dodged = Math.min(5, target.flags.refitCounter.dodged + 1);
        return '反击风暴';
      }
      if (!options.isBasic && !options.isOnHit && !options.noSpellBlock) {
        if (refitSpellBlocked(battle, source, target)) return '法术屏障';
        if (!cast && target.flags.refitSpellShield) {
          const temporary = { id: U.uid('effect') };
          source.flags.refitCast = temporary;
          const blocked = refitSpellBlocked(battle, source, target);
          delete source.flags.refitCast;
          if (blocked) return '法术屏障';
        }
      }
      if (!cast?.aoe && !options.noDecoy && !options.isOnHit) {
        const decoy = (battle.companions || []).find(u => u.alive && u.refitTwitchDecoy && u.ownerUid === target.uid);
        if (decoy) {
          // 在伤害入口改派，后续生命扣除、反伤与死亡均使用假人。
          options.refitDecoy = decoy;
        }
      }
    }
    return '';
  }

  function refitDamageAmount(battle, source, target, amount) {
    if (source?.champId === 'warwick') {
      const hunt = source.flags.refitHunt;
      const fraction = target.hp / target.maxHp;
      if (fraction < 0.5 || hunt?.targetUid === target.uid) {
        amount *= 1 + byRank(source, 'W', [0.2,0.3,0.4,0.5,0.6]) * (fraction < 0.25 ? 3 : 1);
      }
    }
    return amount;
  }

  function refitLinkDamage(target, source, lost) {
    if (!source || !lost) return;
    for (const link of target.flags.refitLinks || []) {
      if (link.targetUid === source.uid) link.damage += lost;
    }
  }

  function refitDamaged(battle, source, target, dealt, lost, type, options) {
    if (options.hitResult) options.hitResult.healthLost = lost;
    if (source && source.side !== target.side && dealt > 0) {
      (source.flags.refitRecentHits ||= {})[target.uid] = battle.round;
      if (source.champId === 'sivir' && !options.noRefit && target.champId && !target.isPet && !target.isClone && !target.isDecoy) refitShield(battle, source, 'sivir', byLevel(source, 100, 900), 3);
      if (source.champId === 'nunu' && !options.noRefit) {
        const friend = lowestHp(alliesOf(battle, source).filter(u => u !== source && !u.isPet && u.alive));
        for (const unit of [source, friend].filter(Boolean)) {
          nunuApplyPassiveBuff(battle, source, unit, 'armorPct', 18, 3, '弗雷尔卓德的召唤');
          nunuApplyPassiveBuff(battle, source, unit, 'mrPct', 18, 3, '弗雷尔卓德的召唤');
        }
      }
      if (source.champId === 'singed' && !options.noRefit && target.alive) {
        refitDot(battle, source, target, 'singed', target.maxHp * 0.03, 5);
      }
      if (source.champId === 'ashe' && !options.noRefit) refitFrost(battle, source, target, !!options.isCritical);
      if (source.champId === 'morgana' && !options.isBasic && !options.noRefit && lost > 0 && !target.isPet && !target.isClone) {
        if (healHero(battle, source, lost * 0.18, true) > 0) {
          source.flags.refitMorganaCharge = (source.flags.refitMorganaCharge || 0) + 1;
          if (source.flags.refitMorganaCharge >= 10) {
            source.flags.refitMorganaCharge -= 10;
            refitReturn(source, 'Q', { refitEmpowered: true, name: '暗之禁锢·强化' });
          }
        }
      }
      if (!options.noRefit && target.flags.refitTristBomb?.sourceUid === source.uid) {
        const bomb = target.flags.refitTristBomb;
        const id = options.isBasic ? U.uid('basic') : source.flags.refitCast?.id || U.uid('damage');
        if (bomb.lastHit !== id) { bomb.lastHit = id; bomb.stacks++; }
        if (bomb.stacks >= 4) refitTristExplode(battle, source, target);
      }
      if (source.champId === 'evelynn' && !options.noRefit) {
        const mark = target.flags.refitEvelynnQ;
        if (mark?.sourceUid === source.uid && mark.remaining > 0 && mark.castId !== source.flags.refitCast?.id) {
          const id = source.flags.refitCast?.id || U.uid('attack');
          if (mark.lastHit !== id) {
            mark.lastHit = id; mark.remaining--;
            dealDamage(battle, source, target, mark.amount, { type: 'magic', isOnHit: true, noRefit: true });
          }
        }
        const lure = target.flags.refitLure;
        if (lure?.sourceUid === source.uid) {
          delete target.flags.refitLure;
          restoreMana(source, lure.refund, battle);
          refitBuff(battle, source, target, 'hit', -50, 1, '引诱');
          refitBuff(battle, source, target, 'mrPct', -byRank(source, 'W', [35,37.5,40,42.5,45]), 4, '引诱');
          if (!CONTROL.some(k => target.flags.controlImmuneRounds > 0 || target.flags.protectedRounds > 0)
            && !(target.flags.refitShields || []).some(s => s.key === 'black' && s.value > 0)) {
            refitTimed(battle, target, 'refitCharm', byRank(source, 'W', [2,2,2,2,3]), { sourceUid: source.uid });
            refitInterrupt(battle, target);
          }
        }
      }
    }
    if (options.isBasic && dealt > 0) {
      if (target.champId === 'amumu') target.flags.refitAmumuRage = (target.flags.refitAmumuRage || 0) + 1;
      if (target.flags.refitRammusW && !options.noThorns && source?.alive) {
        dealDamage(battle, target, source, skillValues.curlReflect(target), { type: 'magic', noThorns: true, noRefit: true, noSpellBlock: true });
      }
    }
    if (type === 'magic' && lost > 0 && target.flags.refitCurse && !options.noCurse && target.hp > 0) {
      dealDamage(battle, source, target, lost * 0.1, { type: 'true', noCurse: true, noRefit: true, noThorns: true, noSpellBlock: true });
    }
  }

  function refitFrost(battle, hero, target, strong) {
    const value = byLevel(hero, 20, 30);
    refitBuff(battle, hero, target, 'hit', -value * (strong ? 2 : 1), 2, '冰霜射击');
    refitTimed(battle, target, 'refitFrost', 2, { sourceUid: hero.uid, strong: !!strong });
  }

  function refitBreakHidden(battle, hero) {
    const teemoAmbush = hero.champId === 'teemo' && !!hero.flags.refitHidden;
    hero.flags.refitLastAction = battle.round;
    hero.flags.refitHidden = false;
    if (teemoAmbush) hero.flags.refitTeemoAmbush = true;
    if (hero.flags.refitAmbush) {
      delete hero.flags.refitAmbush;
      for (const pet of battle.companions || []) if (pet.refitTwitchDecoy && pet.ownerUid === hero.uid) pet.alive = false;
      hero.buffs = hero.buffs.filter(b => b.sourceSkill !== '埋伏');
      const amount = byRank(hero, 'Q', [40,45,50,55,60]);
      refitBuff(battle, hero, hero, 'hit', amount, 6, '埋伏·现身');
      refitBuff(battle, hero, hero, 'dmgAmp', amount, 6, '埋伏·现身');
    }
  }

  function refitCanPlay(hero, card) {
    if (card.passiveOnly) return '常驻被动无需施放';
    if (hero.flags.aniviaEgg) return '凤凰蛋无法行动';
    if (hero.flags.refitChannel && !card.refitDetonate) return '正在引导';
    if (card.refitDetonate && !hero.flags.refitChannel) return '引导已结束';
    if ((hero.flags.refitCharm || hero.flags.refitTaunt) && !(hero.champId === 'tryndamere' && card.key === 'R')) return '当前只能普攻控制来源';
    if (card.movement && hero.statuses.root > 0) return '缚地中无法使用位移';
    if (hero.champId === 'ashe' && card.key === 'Q' && (hero.flags.refitFocus?.count || 0) < 4) return '需要四层专注';
    if (hero.champId === 'zilean' && card.key === 'W' && hero.flags.refitResetUsed) return '本回合已重置';
    if (hero.champId === 'nunu' && card.key === 'W' && hero.flags.refitNunuW) return '雪球蓄力中';
    return '';
  }

  function refitHeal(battle, source, target, amount, ultimate = false) {
    if (source.champId === 'soraka' && target.maxHp > 0 && target.hp < target.maxHp * 0.4) {
      amount *= 1.5;
      if (ultimate) amount *= 1.5;
    }
    const healed = healHero(battle, target, amount);
    recordTaskSupport(battle, source, target, healed);
    return healed;
  }

  function refitHit(battle, hero, target, amount, type = 'magic', options = {}) {
    const hit = {};
    const dealt = dealDamage(battle, hero, target, amount, { type, hitResult: hit, ...options });
    return { dealt, lost: hit.healthLost || 0, target: hit.target || target, hit: !!hit.target };
  }

  // 重做英雄被动里“普通攻击附带”的部分：攻击特效触发时也会再次结算。
  // 只包含真正的命中被动（提莫毒、沃里克回血、厄运小姐爱意标记、图奇毒、阿木木诅咒）；
  // 贾克斯三环/无情连打/W 强化属于普攻计数或下一次普攻强化，不随攻击特效额外推进。
  function refitChampionOnHitPassive(battle, hero, target) {
    if (!target || !target.alive) return;
    const f = hero.flags;
    const extra = (amount, type = 'magic') => refitHit(battle, hero, target, amount, type, { isOnHit: true, noRefit: true, noSpellBlock: true });
    if (hero.champId === 'teemo') {
      const amp = target.isPet || target.isClone ? 1.6 : 1;
      extra(skillValues.toxicHit(hero) * amp);
      refitDot(battle, hero, target, 'teemo', skillValues.toxicDot(hero) * amp / 4, 4);
    }
    if (hero.champId === 'warwick') {
      const hit = extra(warwickOnHit(hero));
      if (hero.hp < hero.maxHp * 0.5) healHero(battle, hero, hit.lost * (hero.hp < hero.maxHp * 0.25 ? 2.5 : 1));
    }
    if (hero.champId === 'missfortune') {
      if (f.refitLoveTarget !== target.uid) extra(hero.ad * byLevel(hero, 0.5, 1), 'physical');
      f.refitLoveTarget = target.uid;
    }
    if (hero.champId === 'twitch') refitDot(battle, hero, target, 'twitch', byLevel(hero, 5, 16) + 0.07 * hero.ap, 6, { type: 'true' });
    if (hero.champId === 'amumu') refitTimed(battle, target, 'refitCurse', 3, { sourceUid: hero.uid });
  }

  function refitOnHit(battle, hero, target, info = {}) {
    const f = hero.flags;
    const extra = (amount, type = 'magic', unit = target) => refitHit(battle, hero, unit, amount, type, { isOnHit: true, noRefit: true, noSpellBlock: true });
    refitChampionOnHitPassive(battle, hero, target);
    if (hero.champId === 'teemo' && f.refitTeemoAmbush && info.basic) {
      delete f.refitTeemoAmbush;
      extra(info.value * 0.5, 'magic');
    }
    if (hero.champId === 'jax') {
      if (info.basic) {
        refitTimed(battle, hero, 'refitJaxStacks', 3, { count: Math.min(8, (f.refitJaxStacks?.count || 0) + 1) });
        recomputeStats(hero);
        f.refitJaxAttacks = (f.refitJaxAttacks || 0) + 1;
        if (f.refitJaxAttacks >= (f.refitJaxR ? 2 : 3)) {
          f.refitJaxAttacks = 0;
          extra(jaxThirdHit(hero));
        }
      }
      if (f.refitJaxW) {
        delete f.refitJaxW;
        extra(skillValues.empowerHit(hero));
      }
    }
    if (!info.basic) {
      // 技能描述里的“触发攻击特效”走专用 attackEffect 事件：
      // 只结算普通攻击携带的命中效果，不推进“每第 N 次普攻”计数器，也不会再次触发双刀流。
      fireAttackEffects(battle, hero, { target, skipChampionPassive: true });
      return;
    }
    if (hero.champId === 'sivir') {
      if (f.refitSivirW) {
        const foes = enemiesOf(battle, hero).filter(u => u !== target && u.alive);
        const counts = new Map();
        let launched = 0;
        while (launched < 8) {
          const candidates = foes.filter(u => u.alive && (counts.get(u.uid) || 0) < 3);
          if (!candidates.length) break;
          const unit = candidates[launched % candidates.length];
          counts.set(unit.uid, (counts.get(unit.uid) || 0) + 1);
          extra(skillValues.ricochet(hero) * (info.critical ? hero.critDmg : 1), 'physical', unit);
          launched++;
        }
      }
      if (f.refitHuntTeam && target && !target.isPet && !target.isClone && !target.isDecoy && target.champId) {
        ['Q','W','E'].forEach(key => refitReturn(hero, key));
      }
    }
    if (hero.champId === 'tristana') {
      const splash = cardBase(hero, hero.champ.cards.E, 'dmg', hero.power, target);
      for (const unit of enemiesOf(battle, hero)) if (unit !== target) extra(splash, 'magic', unit);
    }
    if (hero.champId === 'nunu' && nunuPassiveActive(hero)) {
      for (const unit of enemiesOf(battle, hero)) if (unit !== target) extra(hero.ad * 0.30, 'physical', unit);
    }
    if (hero.champId === 'ashe') {
      refitTimed(battle, hero, 'refitFocus', 4, { count: Math.min(4, (f.refitFocus?.count || 0) + 1) });
      if (f.refitAsheQ && Math.random() < byRank(hero, 'Q', [0.2,0.3,0.4,0.5,0.6])) {
        dealDamage(battle, hero, target, info.value, { type: 'physical', isBasic: true, noRefit: true, noThorns: true });
      }
    }
    if (hero.champId === 'chogath' && f.refitSpikes > 0) {
      f.refitSpikes--;
      const units = [target, ...enemiesOf(battle, hero).filter(u => u !== target)].slice(0, 1 + Math.floor((hero.feast?.stacks || 0) / 2));
      for (const unit of units) extra((skillValues.spikeBase(hero) + unit.maxHp * skillValues.spikePct(hero) / 100) * R.cardScale, 'magic', unit);
    }
    if (hero.champId === 'twitch' && f.refitTwitchR) {
      for (const unit of enemiesOf(battle, hero)) {
        if (unit === target) continue;
        const hit = refitHit(battle, hero, unit, info.value, 'physical', { isBasic: true, noRefit: true });
        if (hit.hit) refitDot(battle, hero, hit.target, 'twitch', byLevel(hero, 5, 16) + 0.07 * hero.ap, 6, { type: 'true' });
      }
    }
    if (hero.champId === 'rammus' && f.refitRoll) {
      delete f.refitRoll;
      recomputeStats(hero);
      for (const unit of enemiesOf(battle, hero)) {
        extra(skillValues.powerballHit(hero), 'magic', unit);
        refitBuff(battle, hero, unit, 'hit', -30, 1, '动力冲刺');
      }
    }
  }

  function refitTristExplode(battle, hero, target) {
    const bomb = target.flags.refitTristBomb;
    if (!bomb) return;
    delete target.flags.refitTristBomb;
    refitCastContext(hero, bomb, () => enemiesOf(battle, hero).forEach(unit => dealDamage(battle, hero, unit,
      bomb.amount * (1 + 0.25 * bomb.stacks), { type: 'magic', noRefit: true })));
  }

  function refitInterrupt(battle, hero) {
    const channel = hero.flags.refitChannel;
    if (!channel) return;
    if (hero.champId === 'nunu') refitDetonate(battle, hero, Math.max(1, channel.age) / 3);
    else {
      channel.cancelled = true;
      delete hero.flags.refitChannel;
      pushLog(battle, `${hero.name} 的引导被打断。`, 'status', hero);
    }
  }

  function refitDetonate(battle, hero, fraction = 1) {
    const channel = hero.flags.refitChannel;
    if (!channel) return 0;
    channel.cancelled = true;
    delete hero.flags.refitChannel;
    hero.hand = hero.hand.filter(c => !c.refitDetonate);
    let total = 0;
    refitCastContext(hero, channel, () => enemiesOf(battle, hero).forEach(unit => {
      total += dealDamage(battle, hero, unit, channel.amount * clamp(fraction, 1 / 3, 1), { type: 'magic' });
    }));
    return total;
  }

  function refitPlay(battle, hero, card, primary, choice) {
    const id = hero.champId, key = card.key, f = hero.flags;
    const foes = () => pickTargets(battle, hero, 'allEnemies', primary);
    const targetList = () => pickTargets(battle, hero, card.target || 'enemy', primary);
    const raw = target => cardBase(hero, card, 'dmg', hero.power, target);
    let damage = 0;
    const hit = (target, amount = raw(target), type = card.dmg?.type || 'magic', options = {}) => {
      const result = refitHit(battle, hero, target, amount, type, options);
      damage += result.dealt;
      return result;
    };
    const status = (target, name, turns) => applyStatus(battle, hero, target, name, Math.ceil(turns), { cardName: card.name });
    const buff = (target, stat, amount, turns, name = card.name) => { if (!refitSpellBlocked(battle, hero, target)) refitBuff(battle, hero, target, stat, amount, turns, name); };
    const timed = (name, turns, extra) => refitTimed(battle, hero, name, turns, extra);
    const zone = (kind, turns, extra) => refitEffect(battle, hero, kind, turns, card, extra);
    const direct = (after, amount) => targetList().forEach(t => { const result = hit(t, amount ? amount(t) : raw(t)); if (result.hit && after) after(result.target, result); });

    if (id === 'sivir') {
      if (key === 'Q') direct();
      if (key === 'W') { timed('refitSivirW', 4); buff(hero, 'dmgAmp', byRank(hero, key, [25,30,35,40,45]), 4); }
      if (key === 'E') timed('refitSpellShield', 3);
      if (key === 'R') {
        const turns = byRank(hero, key, [3,5,7]);
        for (const unit of alliesOf(battle, hero)) {
          buff(unit, 'dmgAmp', byRank(hero, key, [25,30,35]), turns, '狩猎');
          refitTimed(battle, unit, 'refitHuntTeam', turns, { sourceUid: hero.uid });
        }
      }
    } else if (id === 'soraka') {
      if (key === 'Q') direct(() => {
        f.refitRejuvenation = 3;
        zone('rejuvenation', 3, { targetUid: hero.uid, amount: skillValues.rejuvenation(hero) / 3 });
      });
      if (key === 'W' && primary) {
        refitHeal(battle, hero, primary, cardBase(hero, card, 'heal'));
        if (f.refitRejuvenation > 0) zone('rejuvenation', 2.5, { targetUid: primary.uid, amount: skillValues.rejuvenation(hero) / 3 });
      }
      if (key === 'E') { direct(t => status(t, 'silence', 3)); zone('sorakaE', 3, { amount: raw(), delay: true }); }
      if (key === 'R') for (const unit of alliesOf(battle, hero)) refitHeal(battle, hero, unit, cardBase(hero, card, 'heal'), true);
    } else if (id === 'teemo') {
      if (key === 'Q') direct(t => status(t, 'blind', byRank(hero, key, [1,2,2,2,3])));
      if (key === 'W') { buff(hero, 'dmgAmp', byRank(hero, key, [12,16,20,24,28]), 1); zone('teemoW', 3, { amount: byRank(hero, key, [300,300,400,400,500]) }); }
      if (key === 'R') (battle.refitMushrooms ||= []).push({ sourceUid: hero.uid, amount: raw(), rate: byRank(hero, 'R', [0.1,0.2,0.3]), cast: { ...f.refitCast }, skill: skillMetaOf(hero, card, 'skill') });
    } else if (id === 'tristana') {
      if (key === 'Q') zone('tristanaQ', 3, { attacks: rankOf(hero, key) });
      if (key === 'W') direct();
      if (key === 'E' && !refitSpellBlocked(battle, hero, primary)) {
        if (primary.flags.refitTristBomb) refitTristExplode(battle, hero, primary);
        primary.flags.refitTristBomb = { sourceUid: hero.uid, stacks: 0, until: battle.round + 4, amount: raw(primary), cast: { ...f.refitCast, aoe: true }, skill: skillMetaOf(hero, card, 'skill') };
      }
      if (key === 'R') { direct(); foes().forEach(t => { buff(t, 'hit', -50, 3); status(t, 'stun', rankOf(hero, key)); }); }
    } else if (id === 'warwick') {
      if (key === 'Q') direct((t, result) => { healHero(battle, hero, result.lost * byRank(hero, key, [0.25,0.375,0.5,0.625,0.75])); refitOnHit(battle, hero, t); });
      if (key === 'W') {
        foes().forEach(t => {
          t.flags.refitHidden = false;
          t.flags.refitRevealedUntil = Math.max(t.flags.refitRevealedUntil || 0, battle.round);
        });
        if (primary) timed('refitHunt', 5, { targetUid: primary.uid });
      }
      if (key === 'E') { buff(hero, 'dmgReducePct', byRank(hero, key, [35,40,45,50,55]), 3); zone('warwickE', 3, { delay: true }); }
      if (key === 'R') {
        status(primary, 'stun', 1);
        for (let i = 0; i < 5 && primary.alive; i++) {
          const result = hit(primary, raw(primary) / 5);
          healHero(battle, hero, result.lost);
          if (result.hit && i % 2 === 0) refitOnHit(battle, hero, result.target);
        }
      }
    } else if (id === 'nunu') {
      if (key === 'Q') direct(() => healHero(battle, hero, cardBase(hero, card, 'heal') * (hero.hp < hero.maxHp * 0.5 ? 1.5 : 1)));
      if (key === 'W') nunuWStartCharge(battle, hero, card);
      if (key === 'E') {
        const isCont = !!card.refitNunuECont;
        let state = f.refitNunuE;
        if (!state) {
          state = f.refitNunuE = {
            startRound: battle.round, endRound: battle.round + 3, until: battle.round + 4,
            targetUid: primary ? primary.uid : null, counts: {}, lastInjectRound: battle.round,
          };
        }
        if (primary && primary.alive) {
          if (!isCont) zone('nunuE', 3, { targetUid: primary.uid, amount: (byLevel(hero, 20, 60) + 0.8 * hero.ap) * R.cardScale, delay: true });
          const result = hit(primary);
          if (result.hit) {
            const targetId = primary.uid;
            state.counts[targetId] = (state.counts[targetId] || 0) + 1;
            if (state.counts[targetId] >= 3) {
              applyStatus(battle, hero, primary, 'vulnerable', 1, { turns: 1, rate: byRank(hero, key, [0.3,0.35,0.4,0.45,0.5]), cardName: card.name });
              state.counts[targetId] = 0;
            }
          }
        }
      }
      if (key === 'R') {
        if (card.refitDetonate) return refitDetonate(battle, hero, Math.max(1, f.refitChannel.age) / 3);
        refitShield(battle, hero, 'nunu', cardBase(hero, card, 'shield'), 3);
        f.refitChannel = zone('nunuR', 3, { amount: raw() });
        foes().forEach(t => buff(t, 'hit', -50, 1));
        refitInject(hero);
      }
    } else if (id === 'missfortune') {
      if (key === 'Q') {
        const units = [primary, ...pickTargets(battle, hero, 'enemy', null).concat(foes()).filter(t => t !== primary)].filter((t, i, a) => a.indexOf(t) === i).slice(0, 2);
        let killed = false;
        units.forEach((t, i) => {
          const crit = i === 1 && (killed || Math.random() < hero.crit);
          const result = hit(t, raw(t) * (crit ? hero.critDmg : 1), 'physical', { isCritical: crit });
          if (result.hit) refitOnHit(battle, hero, result.target);
          if (crit && result.dealt) confirmCrit(battle, hero, result.target, result.dealt, card);
          if (i === 0) killed = !t.alive;
        });
      }
      if (key === 'E') { foes().forEach(t => { t.flags.refitHidden = false; applyStatus(battle, hero, t, 'vulnerable', 1, { turns: 2, rate: skillValues.rainVulnerability(hero) / 100, cardName: card.name }); }); zone('missfortuneE', 2, { amount: raw() }); }
      if (key === 'R') f.refitChannel = zone('missfortuneR', 3, { amount: raw(), waves: byRank(hero, key, [14,16,18]) });
    } else if (id === 'ashe') {
      if (key === 'Q') { timed('refitAsheQ', 6); delete f.refitFocus; }
      if (key === 'W') direct(t => refitFrost(battle, hero, t, true));
      if (key === 'E') { alliesOf(battle, hero).forEach(t => buff(t, 'hit', 50, 5)); foes().forEach(t => { t.flags.refitHidden = false; }); }
      if (key === 'R') { const fraction = primary.hp / primary.maxHp; direct(t => status(t, 'stun', 1 + 2.5 * fraction)); foes().forEach(t => { if (t !== primary) refitFrost(battle, hero, t, false); }); }
    } else if (id === 'tryndamere') {
      if (key === 'Q') healHero(battle, hero, cardBase(hero, card, 'heal', card.paidPower || 0));
      if (key === 'W') foes().forEach(t => { buff(t, 'ad', -byRank(hero, key, [20,35,50,65,80]), 4); if (t.hp < hero.hp) buff(t, 'hit', -byRank(hero, key, [30,35,40,45,50]), 3); });
      if (key === 'E') direct(t => gainPower(hero, t.isPet || t.isClone ? 2 : 5));
      if (key === 'R') { timed('refitUndying', 5, { floor: byRank(hero, key, [30,50,70]) }); hero.hp = Math.max(hero.hp, f.refitUndying.floor); gainPower(hero, byRank(hero, key, [50,75,100])); }
    } else if (id === 'jax') {
      if (key === 'Q') direct(t => {
        if (!f.refitJaxW) return;
        delete f.refitJaxW;
        hit(t, skillValues.empowerHit(hero), 'magic', { isOnHit: true, noSpellBlock: true });
      });
      if (key === 'W') f.refitJaxW = true;
      if (key === 'E') { timed('refitCounter', 2, { dodged: 0 }); zone('jaxE', 2, { amount: raw(), delay: true }); }
      if (key === 'R') {
        let count = 0;
        direct(t => { if (!t.isPet && !t.isClone) count++; });
        if (count > 0) {
          const ad = Math.max(0, hero.ad - hero.baseAd);
          buff(hero, 'armor', byRank(hero, key, [45,60,75]) + 0.4 * ad + (count - 1) * (byRank(hero, key, [20,25,30]) + 0.1 * ad), 8);
          buff(hero, 'mr', byRank(hero, key, [27,36,45]) + 0.24 * ad + (count - 1) * (byRank(hero, key, [12,15,18]) + 0.06 * ad), 8);
          timed('refitJaxR', 8);
        }
      }
    } else if (id === 'morgana') {
      if (key === 'Q') direct(t => status(t, 'root', byRank(hero, key, [2,2.25,2.5,2.75,3])));
      if (key === 'W') zone('morganaW', 5, { amount: raw() });
      if (key === 'E') refitShield(battle, primary, 'black', cardBase(hero, card, 'shield'), 5, true);
      if (key === 'R') {
        const links = [];
        direct(t => links.push({ targetUid: t.uid, damage: 0 }));
        f.refitLinks = links;
        zone('morganaR', 3, { amount: raw(), delay: true, links });
      }
    } else if (id === 'zilean') {
      if (key === 'Q' && !refitSpellBlocked(battle, hero, primary)) {
        const previous = (battle.refitEffects || []).find(e => !e.cancelled && e.kind === 'zileanQ' && e.sourceUid === hero.uid && e.targetUid === primary.uid);
        if (previous) { previous.cancelled = true; foes().forEach(t => { hit(t, previous.amount); status(t, 'stun', 2); }); }
        zone('zileanQ', 3, { targetUid: primary.uid, amount: raw(), delay: true });
      }
      if (key === 'W') { f.refitResetUsed = true; f.cardsThisTurn = 0; hero.basicUsed = false; f.basicAttacksUsed = 0; ['Q','E'].forEach(k => refitReturn(hero, k)); }
      if (key === 'E') buff(primary, 'hit', byRank(hero, key, [40,55,70,85,99]) * (choice?.id === 'haste' ? 1 : -1), 3);
      if (key === 'R') refitTimed(battle, primary, 'refitChronoshift', 5, { sourceUid: hero.uid, amount: cardBase(hero, card, 'heal') });
    } else if (id === 'singed') {
      if (key === 'Q') zone('singedQ', 5, { amount: raw() });
      if (key === 'W') foes().forEach(t => { status(t, 'root', 3); buff(t, 'hit', -byRank(hero, key, [50,55,60,65,70]), 3); if (!refitSpellBlocked(battle, hero, t)) refitTimed(battle, t, 'refitGlue', 3); });
      if (key === 'E') direct(t => { if (t.flags.refitGlue) status(t, 'root', byRank(hero, key, [1,1.25,1.5,1.75,2])); });
      if (key === 'R') { timed('refitSingedR', 10); recomputeStats(hero); }
    } else if (id === 'evelynn') {
      if (key === 'Q') {
        if (card.refitRecast) { for (const t of foes()) hit(t); }
        else {
          direct(t => { t.flags.refitEvelynnQ = { sourceUid: hero.uid, remaining: 3, amount: skillValues.hateSpike(hero), castId: f.refitCast.id }; });
          for (let i = 0; i < 3; i++) refitReturn(hero, 'Q', { refitRecast: true, refitFree: true, name: '憎恨之刺·重施' });
        }
      }
      if (key === 'W' && !refitSpellBlocked(battle, hero, primary)) refitTimed(battle, primary, 'refitLure', 5, { sourceUid: hero.uid, refund: card.paidCost });
      if (key === 'E') {
        const empowered = !!f.refitEvelynnEmpowered;
        if (empowered) f.refitCast.aoe = true;
        delete f.refitEvelynnEmpowered;
        const units = empowered ? foes() : targetList();
        for (const t of units) {
          const amount = (empowered ? skillValues.whiplashBase(hero) : raw(t)) +
            t.maxHp * (empowered ? skillValues.whiplashBonusPct(hero) : skillValues.whiplashPct(hero)) / 100;
          const result = hit(t, amount);
          if (result.hit && t === primary) refitOnHit(battle, hero, result.target);
        }
        buff(hero, 'dodge', byRank(hero, key, [30,35,40,45,50]), 2);
      }
      if (key === 'R') { direct(null, t => raw(t) * (t.hp < t.maxHp * 0.3 ? 2.4 : 1)); refitCleanse(hero); f.refitUntargetable = true; f.refitUntargetableRound = battle.round; f.refitLastAction = battle.round; }
    } else if (id === 'twitch') {
      if (key === 'Q') {
        if (f.refitAmbush) refitBreakHidden(battle, hero);
        else if (!card.refitEndAmbush) {
          timed('refitAmbush', rankOf(hero, key) + 2);
          buff(hero, 'adPct', 20, rankOf(hero, key) + 2, '埋伏');
          buff(hero, 'dmgReducePct', 45, rankOf(hero, key) + 2, '埋伏');
          const decoy = createVoidClone(hero);
          decoy.isClone = false; decoy.isPet = true; decoy.isDecoy = true; decoy.refitTwitchDecoy = true; decoy.ownerUid = hero.uid; decoy.champId = '';
          decoy.name = `${hero.name}的假人`; decoy.flags = {}; decoy.turnsRemaining = rankOf(hero, key) + 2;
          Object.assign(decoy, companionLoadout());
          battle.companions.push(decoy);
          refitReturn(hero, 'Q', { refitEndAmbush: true, refitFree: true, name: '埋伏·现身' });
        }
      }
      if (key === 'W') { foes().forEach(t => { if (!refitSpellBlocked(battle, hero, t)) refitDot(battle, hero, t, 'twitch', byLevel(hero, 5, 16) + 0.07 * hero.ap, 6, { type: 'true' }); }); zone('twitchW', 5); }
      if (key === 'E') for (const t of foes()) {
        const stacks = (t.flags.refitDots || []).filter(d => d.kind === 'twitch' && d.sourceUid === hero.uid).length;
        if (!stacks) continue;
        hit(t, raw(t) + stacks * skillValues.venomPhysical(hero), 'physical');
        hit(t, stacks * skillValues.venomMagic(hero), 'magic');
      }
      if (key === 'R') { timed('refitTwitchR', 6); buff(hero, 'ad', 300, 6); buff(hero, 'dmgAmp', 20, 6); }
    } else if (id === 'karthus') {
      if (key === 'Q') direct(null, t => raw(t) * (foes().length === 1 ? 2 : 1));
      if (key === 'W') { foes().forEach(t => buff(t, 'mrPct', -25, 5)); zone('karthusW', 5); foes().forEach(t => buff(t, 'hit', -byRank(hero, key, [40,50,60,70,80]), 1)); }
      if (key === 'E') zone('karthusE', 5, { amount: raw() });
      if (key === 'R') f.refitChannel = zone('karthusR', 2, { amount: raw(), delay: true });
    } else if (id === 'chogath') {
      if (key === 'Q') direct(t => status(t, 'knockup', 1));
      if (key === 'W') direct(t => status(t, 'silence', 2));
      if (key === 'E') f.refitSpikes = 3;
      if (key === 'R') {
        const wasAlive = primary.alive;
        const result = hit(primary);
        if (wasAlive && (!result.target.alive || result.target.flags.karthusGhost) && !result.target.isClone && !result.target.isDecoy) {
          hero.feast.stacks++;
          const hp = byRank(hero, key, [35,55,75]);
          hero.feast.hp += hp; recomputeStats(hero); hero.hp = Math.min(hero.maxHp, hero.hp + hp);
        }
      }
    } else if (id === 'amumu') {
      if (key === 'Q') direct(t => status(t, 'stun', 1));
      if (key === 'W') zone('amumuW', 5);
      if (key === 'E') {
        const rage = f.refitAmumuRage || 0; f.refitAmumuRage = 0;
        direct(null, t => raw(t) * (1 + rage * 0.15));
        timed('refitAmumuGuard', 3, { amount: skillValues.tantrumGuard(hero) });
      }
      if (key === 'R') direct(t => { status(t, 'stun', 2); refitTimed(battle, t, 'refitCurse', 3, { sourceUid: hero.uid }); });
    } else if (id === 'rammus') {
      if (key === 'Q') { timed('refitRoll', 6, { age: 0 }); recomputeStats(hero); }
      if (key === 'W') { timed('refitRammusW', 7); recomputeStats(hero); }
      if (key === 'E' && !refitSpellBlocked(battle, hero, primary)) {
        status(primary, 'taunt', 3);
        if (primary.statuses.taunt > 0 && primary.statusMeta.tauntSource === hero) {
          refitTimed(battle, primary, 'refitTaunt', 3, { sourceUid: hero.uid }); buff(primary, 'dmgAmp', 30, 3);
        }
      }
      if (key === 'R') {
        const rolling = !!f.refitRoll;
        direct(t => { buff(t, 'hit', -byRank(hero, key, [30,40,50]), 3); if (rolling) { hit(t, skillValues.slamHit(hero)); status(t, 'knockup', 1); } });
        if (rolling) { delete f.refitRoll; recomputeStats(hero); }
        zone('rammusR', 3, { amount: raw() / 3 });
      }
    } else if (id === 'anivia') {
      if (key === 'Q') direct(t => { refitTimed(battle, t, 'refitFrozen', 3); buff(t, 'hit', -20, 3); });
      if (key === 'W') alliesOf(battle, hero).forEach(t => refitTimed(battle, t, 'refitIceWall', 5));
      if (key === 'E') direct(null, t => raw(t) * (t.flags.refitFrozen ? 2 : 1));
      if (key === 'R') zone('aniviaR', 5, { amount: raw() });
    }
    if (damage > 0) fireTriggers(battle, hero, 'damageDealt', { target: primary, slot: key, cardType: card.type, damageDealt: damage });
    return damage;
  }

  function refitCleanse(hero) {
    CONTROL.forEach(key => { hero.statuses[key] = 0; });
    ['weak','healcut','vulnerable','poison','burn','bleed'].forEach(key => { hero.statuses[key] = 0; });
    hero.statusMeta = {};
    hero.buffs = hero.buffs.filter(b => b.sourceSide === hero.side || b.sourceSide == null);
    for (const key of ['refitCharm','refitTaunt','refitGlue','refitFrozen','refitDots','refitLure','refitEvelynnQ','refitCurse']) delete hero.flags[key];
    recomputeStats(hero);
  }

  function refitPreventLethal(battle, source, target) {
    if (!target || target.isPet || target.isClone) return false;
    const f = target.flags;
    if (f.karthusGhost) { target.hp = 1; return true; }
    if (f.refitChronoshift) {
      const rune = f.refitChronoshift;
      clearCombatStatuses(target, REVIVE_KEEP_FLAGS);
      target.alive = true; target.downed = false;
      recomputeStats(target);
      target.hp = 1;
      healHero(battle, target, Math.max(0, rune.amount - 1));
      pushLog(battle, `${target.name} 触发时光倒流，回到战场。`, 'revive', target);
      return true;
    }
    if (target.champId === 'anivia' && !f.refitEggUsed) {
      clearCombatStatuses(target, REVIVE_KEEP_FLAGS);
      target.flags.refitEggUsed = true; target.flags.aniviaEgg = true; target.flags.refitEggUntil = battle.round + 4;
      target.alive = true; target.downed = false;
      recomputeStats(target);
      target.hp = target.maxHp; target.shield = 0; target.magicShield = 0; target.flags.refitShields = [];
      pushLog(battle, `${target.name} 化为凤凰蛋，存活六回合后重生。`, 'revive', target);
      return true;
    }
    return false;
  }

  function refitKilled(battle, killer, target) {
    refitInterrupt(battle, target);
    for (const hero of battle.allies.concat(battle.enemies)) {
      if (!hero.alive || hero.side === target.side) continue;
      const recent = hero.flags.refitRecentHits?.[target.uid];
      if (hero.champId === 'tristana' && recent != null && battle.round - recent <= 3) refitReturn(hero, 'W');
      if (hero.champId === 'sivir' && hero.flags.refitHuntTeam && recent != null && battle.round - recent <= 3) {
        for (const ally of alliesOf(battle, hero)) {
          if (ally.flags.refitHuntTeam?.sourceUid !== hero.uid) continue;
          ally.flags.refitHuntTeam.until += 0.5;
          for (const buff of ally.buffs) if (buff.sourceUid === hero.uid && buff.sourceSkill === '狩猎') buff.turns += 0.5;
        }
      }
      if (hero.champId === 'twitch' && (target.flags.refitDots || []).some(d => d.kind === 'twitch' && d.sourceUid === hero.uid)) refitReturn(hero, 'Q');
    }
    if (killer?.champId === 'karthus') restoreMana(killer, byRank(killer, 'E', [100,200,300,400,500]), battle);
    if (target.champId === 'karthus' && !target.flags.refitGhostUsed) {
      clearCombatStatuses(target, REVIVE_KEEP_FLAGS);
      target.flags.refitGhostUsed = true; target.flags.karthusGhost = true;
      target.flags.refitGhostUntil = battle.round + 4;
      target.alive = true; target.downed = false;
      recomputeStats(target);
      target.hp = 1;
      pushLog(battle, `${target.name} 进入三回合的死亡契约。`, 'skill', target);
    }
  }

  function refitInject(hero) {
    if (hero.champId === 'nunu' && hero.flags.refitNunuE) {
      const state = hero.flags.refitNunuE;
      const round = hero.flags.turnRound;
      if (round != null && round <= state.endRound && state.lastInjectRound !== round) {
        refitReturn(hero, 'E', { refitNunuECont: true, refitFree: true, name: '雪球飞射-续' });
        state.lastInjectRound = round;
      }
    }
    if (hero.champId === 'nunu' && hero.flags.refitChannel && !hero.hand.some(c => c.refitDetonate)) {
      refitReturn(hero, 'R', { refitDetonate: true, refitFree: true, name: '绝对零度·引爆' });
    }
    if (hero.champId === 'twitch' && hero.flags.refitAmbush && !hero.hand.some(c => c.refitEndAmbush)) {
      refitReturn(hero, 'Q', { refitEndAmbush: true, refitFree: true, name: '埋伏·现身' });
    }
  }

  function refitBeforeTurn(battle, hero) {
    hero.flags.refitResetUsed = false;
    delete hero.flags.refitUntargetable;
    const traps = (battle.refitMushrooms || []).filter(trap => {
      const source = battle.allies.concat(battle.enemies).find(u => u.uid === trap.sourceUid);
      if (!source || source.side === hero.side) return true;
      refitCastContext(source, trap, () => enemiesOf(battle, source).forEach(t => {
        if (refitSpellBlocked(battle, source, t)) return;
        refitDot(battle, source, t, 'mushroom', trap.amount / 4, 4);
        applyStatus(battle, source, t, 'vulnerable', 1, { cardName: '种蘑菇', turns: 4, rate: trap.rate });
      }));
      pushLog(battle, `${source.name} 的蘑菇在敌人行动前触发。`, 'skill', source);
      return false;
    });
    battle.refitMushrooms = traps;
  }

  function refitRoundStart(battle) {
    for (const hero of battle.allies.concat(battle.enemies)) {
      const f = hero.flags;
      if (!hero.alive) continue;
      if (f.refitUntargetableRound < battle.round) delete f.refitUntargetable;
      if (f.aniviaEgg && battle.round >= f.refitEggUntil) {
        delete f.aniviaEgg; recomputeStats(hero);
        hero.hp = hero.maxHp;
        pushLog(battle, `${hero.name} 破壳重生。`, 'revive', hero);
      }
      if (f.karthusGhost && battle.round >= f.refitGhostUntil) {
        delete f.karthusGhost; hero.alive = false; hero.downed = true; hero.hp = 0;
        pushLog(battle, `${hero.name} 的灵体消散。`, 'skill', hero);
        continue;
      }
      if (hero.champId === 'zilean' && battle.round > 1 && (battle.round - 1) % 8 === 0) {
        const hp = hero.maxHp, mp = hero.maxMana;
        hero.level = Math.min(20, hero.level + 2); recomputeStats(hero);
        hero.hp += hero.maxHp - hp; hero.mana += hero.maxMana - mp;
      }
      const revealed = (f.xinRevealedUntil || 0) >= battle.round || (f.leblancTrueSightUntil || 0) >= battle.round
        || (f.refitRevealedUntil || 0) >= battle.round;
      if (hero.champId === 'teemo' && !revealed && battle.round - (f.refitLastInjury || 0) >= 2) f.refitHidden = true;
      if (hero.champId === 'warwick') {
        enemiesOf(battle, hero).forEach((target) => {
          if (target && target.alive && !target.isPet && !target.isClone && target.maxHp > 0 && target.hp / target.maxHp < 0.5) {
            target.flags.refitHidden = false;
            target.flags.refitRevealedUntil = Math.max(target.flags.refitRevealedUntil || 0, battle.round);
          }
        });
      }
      if (hero.champId === 'missfortune') { f.refitSafeRounds = Math.min(2, battle.round - (f.refitLastInjury || 1)); recomputeStats(hero); }
      if (hero.champId === 'evelynn') {
        if (!revealed && battle.round - (f.refitLastAction || 1) >= 2 && !f.refitHidden) {
          f.refitHidden = true; f.refitEvelynnEmpowered = true; refitReturn(hero, 'E');
        }
        if (f.refitHidden && hero.hp < byLevel(hero, 250, 590) + 2.5 * hero.ap) healHero(battle, hero, Math.min(byLevel(hero, 300, 1000), byLevel(hero, 250, 590) + 2.5 * hero.ap - hero.hp));
      }
    }
    checkBattleEnd(battle);
  }

  function refitRoundEnd(battle) {
    const units = battle.allies.concat(battle.enemies, battle.companions || [], battle.clones || []);
    const effects = (battle.refitEffects || []).slice();
    for (const effect of effects) {
      if (effect.cancelled) continue;
      const hero = units.find(u => u.uid === effect.sourceUid);
      if (!hero) continue;
      const channel = ['nunuR','karthusR','missfortuneR','fiddlesticksR'].includes(effect.kind);
      if (channel && (!hero.alive || hero.flags.refitChannel !== effect)) { effect.cancelled = true; continue; }
      effect.age++;
      effect.remaining--;
      const foes = () => pickTargets(battle, hero, 'allEnemies');
      const primary = units.find(u => u.uid === effect.targetUid);
      const hit = (target, amount, type = 'magic') => dealDamage(battle, hero, target, amount, { type });
      const status = (target, key, turns) => applyStatus(battle, hero, target, key, Math.ceil(turns), { cardName: effect.card.name });
      refitCastContext(hero, effect, () => {
        const kind = effect.kind;
        if (effect.delay && effect.remaining > 0) return;
        if (kind === 'rejuvenation' && primary?.alive) refitHeal(battle, hero, primary, effect.amount);
        if (kind === 'teemoW' && hero.alive) healHero(battle, hero, effect.amount);
        if (kind === 'sorakaE') foes().forEach(t => { hit(t, effect.amount); status(t, 'root', rankOf(hero, 'E')); });
        if (kind === 'warwickE' && hero.alive) foes().forEach(t => { if (Math.random() < 0.5) status(t, 'fear', 1); });
        if (kind === 'nunuE' && primary?.alive) { hit(primary, effect.amount); status(primary, 'root', byLevel(hero, 0.5, 1.5)); }
        if (kind === 'nunuR') {
          const shield = (hero.flags.refitShields || []).find(s => s.key === 'nunu');
          if (shield) { const decay = shield.value / (effect.remaining + 1); shield.value -= decay; hero.shield = Math.max(0, hero.shield - decay); }
          foes().forEach(t => refitBuff(battle, hero, t, 'hit', -(50 + 45 * effect.age / 3), 2, effect.card.name));
          if (!effect.remaining) refitDetonate(battle, hero);
        }
        if (kind === 'tristanaQ' && hero.alive && !hero.flags.aniviaEgg && !hero.flags.skipTurn && !D.HARD_CC.some(k => hero.statuses[k] > 0)) {
          const used = hero.basicUsed;
          const usedAttacks = Number(hero.flags.basicAttacksUsed) || 0;
          for (let i = 0; i < effect.attacks && hero.alive; i++) { hero.basicUsed = false; if (!basicAttack(battle, hero).ok) break; }
          hero.basicUsed = used;
          hero.flags.basicAttacksUsed = usedAttacks;
        }
        if (['missfortuneE','morganaW','singedQ','karthusE','rammusR','aniviaR'].includes(kind)) {
          if (kind === 'karthusE' && !hero.alive) { effect.cancelled = true; return; }
          foes().forEach(t => {
            let amount = effect.amount;
            if (kind === 'morganaW') amount *= 2 - t.hp / t.maxHp;
            if (kind === 'aniviaR' && effect.age >= 3) amount *= 3;
            const dealt = hit(t, amount);
            if (kind === 'singedQ' && hero.flags.refitSingedR && dealt > 0) applyStatus(battle, hero, t, 'healcut', 1, { cardName: effect.card.name, turns: 1 });
            if (kind === 'aniviaR' && dealt > 0) {
              refitBuff(battle, hero, t, 'hit', -byRank(hero, 'R', effect.age >= 3 ? [30,45,60] : [20,30,40]), 2, effect.card.name);
              if (effect.age >= 3) refitTimed(battle, t, 'refitFrozen', 2);
            }
          });
        }
        if (kind === 'missfortuneR') {
          const waves = Math.floor(effect.waves * effect.age / 3) - Math.floor(effect.waves * (effect.age - 1) / 3);
          for (let i = 0; i < waves; i++) {
            const crit = Math.random() < hero.crit;
            foes().forEach(t => {
              const dealt = dealDamage(battle, hero, t, effect.amount * (crit ? 1.45 : 1), { type: 'physical', isCritical: crit });
              if (crit && dealt > 0) confirmCrit(battle, hero, t, dealt, effect.card);
            });
          }
        }
        if (kind === 'jaxE' && hero.alive) {
          const factor = 1 + (hero.flags.refitCounter?.dodged || 0) * 0.2;
          foes().forEach(t => { hit(t, effect.amount * factor); status(t, 'stun', 1); });
        }
        if (kind === 'morganaR' && hero.alive) {
          for (const link of effect.links) {
            const target = units.find(u => u.uid === link.targetUid);
            if (target?.alive && link.damage < 500) { hit(target, effect.amount); status(target, 'stun', 2); }
          }
          delete hero.flags.refitLinks;
        }
        if (kind === 'zileanQ') foes().forEach(t => hit(t, effect.amount));
        if (kind === 'twitchW') foes().forEach(t => {
          if (refitSpellBlocked(battle, hero, t)) return;
          refitDot(battle, hero, t, 'twitch', byLevel(hero, 5, 16) + 0.07 * hero.ap, 6, { type: 'true' });
          refitBuff(battle, hero, t, 'hit', -skillValues.venomSlow(hero), 2, effect.card.name);
        });
        if (kind === 'karthusW') foes().forEach(t => refitBuff(battle, hero, t, 'hit', -byRank(hero, 'W', [40,50,60,70,80]) * Math.max(0, 1 - effect.age / 5), 2, effect.card.name));
        if (kind === 'karthusR') foes().filter(t => !t.isPet && !t.isClone).forEach(t => hit(t, effect.amount));
        if (kind === 'amumuW' && hero.alive) foes().forEach(t => {
          if (refitSpellBlocked(battle, hero, t)) return;
          refitTimed(battle, t, 'refitCurse', 3, { sourceUid: hero.uid });
          hit(t, (10 + t.maxHp * skillValues.despairPct(hero) / 100) * R.cardScale);
        });
        if (kind === 'fiddlesticksR') {
          if (effect.remaining <= 0) {
            pushLog(battle, `${hero.name} 的群鸦风暴引导完成！`, 'skill', hero);
            refitEffect(battle, hero, 'fiddlesticksStorm', 3, effect.card, {
              amount: effect.amount / 3, independent: true,
            });
          } else {
            pushLog(battle, `${hero.name} 正在引导群鸦风暴（还需 ${effect.remaining} 回合）。`, 'status', hero);
          }
        }
        if (kind === 'fiddlesticksStorm') {
          foes().forEach(t => hit(t, effect.amount));
        }
      });
      if (channel && effect.remaining <= 0 && hero.flags.refitChannel === effect) delete hero.flags.refitChannel;
    }
    battle.refitEffects = (battle.refitEffects || []).filter(e => !e.cancelled && e.remaining > 0);
    for (const target of units) {
      for (const dot of (target.flags.refitDots || []).slice()) {
        if (!target.alive) break;
        const source = units.find(u => u.uid === dot.sourceUid);
        if (!source) continue;
        // 新叠加的毒层从下一轮开始结算，避免同轮追加与执行顺序形成额外伤害。
        if (dot.created === battle.round && ['singed','twitch'].includes(dot.kind)) continue;
        refitCastContext(source, dot, () => dealDamage(battle, source, target, dot.amount, { type: dot.type, noRefit: true, noSpellBlock: dot.kind !== 'mushroom', noThorns: true, noDecoy: true }));
        dot.remaining--;
      }
      target.flags.refitDots = (target.flags.refitDots || []).filter(d => d.remaining > 0);
      if (target.flags.refitTristBomb?.until <= battle.round + 1) {
        const owner = units.find(u => u.uid === target.flags.refitTristBomb.sourceUid);
        if (owner) refitTristExplode(battle, owner, target);
      }
      if (!target.alive) continue;
      const f = target.flags;
      if (f.refitRejuvenation > 0) f.refitRejuvenation--;
      if (f.refitRoll) f.refitRoll.age++;
      if (f.refitAmbush?.until <= battle.round + 1) refitBreakHidden(battle, target);
      for (const key of Object.keys(f)) {
        if (key.startsWith('refit') && f[key] && typeof f[key].until === 'number' && f[key].until <= battle.round + 1) delete f[key];
      }
      const shields = f.refitShields || [];
      for (const shield of shields) if (shield.until <= battle.round + 1) {
        target.shield = Math.max(0, target.shield - shield.value);
        if (shield.magic) target.magicShield = Math.max(0, target.magicShield - shield.value);
      }
      f.refitShields = shields.filter(s => s.until > battle.round + 1 && s.value > 0);
      if (f.refitFrost?.strong) {
        for (const buff of target.buffs) if (buff.sourceSkill === '冰霜射击') buff.amount *= 0.5;
        f.refitFrost.strong = false;
      }
    }
  }

  global.ArenaCombat = {
    makeHero,
    recomputeStats,
    applyDebugStats,
    cardCost,
    skillCost,
    resourceBar,
    restoreMana,
    usePotion,
    cardBase,
    cardDescription,
    previewCard,
    estimateCard,
    buildDeck,
    beginBattle,
    applyParasiticMutations,
    clearCombatStatuses,
    activeHeroOf,
    advanceTurn,
    playCard,
    basicAttack, basicAttackPreview, basicAttackPanelPreview, basicAttackCritMultiplier, galioWReduction,
    canBasicAttack,
    basicAttackLimit,
    basicAttacksUsed,
    attackTarget,
    canHitFlower,
    flowerReady,
    reviveTargets,
    canRevive,
    startRevive,
    REVIVE_ROUNDS,
    canPlay,
    hasAvailableAction, turnCardLimit, canKeep, ultimateRoundsLeft, setKeep, canPass,
    checkBattleEnd,
    startRound,
    finishRound,
    battleSummary,
    applyStatus,
    registerStatusCap,
    capStatusStacks,
    registerEffectHandler,
    resolveEffects,
    dealDamage,
    healHero,
    drawCards,
    enemiesOf,
    alliesOf,
    pickTargets,
    lowestHp,
    rankOf,
    statusBag, statusEffect, damageAfterDefense,
    // 召唤师技能牌 / 状态来源（界面与调试脚本使用）
    SUMMONER_CARDS,
    summonerCardDefIds,
    summonerCardDefsFor,
    summonerCardsForHero: (hero) => summonerCardDefsFor(hero).map((def) => ({
      id: def.id, name: def.name, icon: def.icon, desc: def.desc,
      randomPool: (def.randomPool || []).slice(), summoner: true,
    })),
    injectSummonerCards,
    skillMetaOf,
    pruneStatusMeta,
  };
})(window);
