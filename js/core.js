/* ==========================================================================
   斗魂牌局 · SOUL ARENA v2
   Core utilities, app state, storage and a tiny event bus.
   ========================================================================== */
(function (global) {
  'use strict';

  const DATA = global.ArenaData;
  const listeners = new Map();

  /* ----------------------------------------------------------------------
     属性迁移：移速 → 闪避率，攻速 → 命中率
     - 英雄基础移速按 (移速 - 300) × 0.1 折算为闪避率，基础攻速按 (攻速 - 0.6) × 50 折算为命中率
     - 装备 / 海克斯 / 城邦的 ms 按 0.1、msPct 按 0.4 折算为闪避率；asPct 按 0.25 折算为命中率
     - 迁移后数据里不再保留 as / asLv / ms / msPct / asPct 字段
     ---------------------------------------------------------------------- */
  (function migrateSpeedStats(root) {
    if (!root || root.__speedStatsMigrated) return;
    root.__speedStatsMigrated = true;

    const num = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : null);
    const round1 = (value) => Math.round(value * 10) / 10;
    const round2 = (value) => Math.round(value * 100) / 100;

    const rewriteText = (text) => {
      if (typeof text !== 'string') return text;
      if (!/攻击速度|攻速|移动速度|移速/.test(text)) return text;
      const TAG = '(?:<[^>]+>)*';
      const GAP = `\\s*${TAG}\\s*(?:提高|提升|增加|额外|的)?\\s*${TAG}\\s*[+＋：:]?\\s*${TAG}\\s*`;
      let out = text;
      // 「攻击速度提高 45%」「攻击速度 +<b>8%</b>」这类数字在词后的写法
      out = out.replace(new RegExp(`(攻击速度|攻速)(${GAP})(\\d+(?:\\.\\d+)?)\\s*${TAG}\\s*%`, 'g'),
        (m, word, gap, value) => `命中率${gap}${round1(Number(value) * 0.25)}%`);
      out = out.replace(new RegExp(`(移动速度|移速)(${GAP})(\\d+(?:\\.\\d+)?)\\s*${TAG}\\s*%`, 'g'),
        (m, word, gap, value) => `闪避率${gap}${round1(Number(value) * 0.4)}%`);
      out = out.replace(new RegExp(`(移动速度|移速)(${GAP})(\\d+(?:\\.\\d+)?)(?!\\s*${TAG}\\s*%)`, 'g'),
        (m, word, gap, value) => `闪避率${gap}${round1(Number(value) * 0.1)}%`);
      // 「60%攻击速度」「20移动速度」这类数字在词前的写法：只替换数字，保留 HTML 标签
      out = out.replace(new RegExp(`(\\d+(?:\\.\\d+)?)\\s*%\\s*(?=${TAG}\\s*(?:的)?\\s*${TAG}\\s*(?:攻击速度|攻速))`, 'g'),
        (m, value) => `${round1(Number(value) * 0.25)}%`);
      out = out.replace(new RegExp(`(\\d+(?:\\.\\d+)?)\\s*%\\s*(?=${TAG}\\s*(?:的)?\\s*${TAG}\\s*(?:移动速度|移速))`, 'g'),
        (m, value) => `${round1(Number(value) * 0.4)}%`);
      out = out.replace(new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(?=${TAG}\\s*(?:点)?\\s*${TAG}\\s*(?:攻击速度|攻速))`, 'g'),
        (m, value) => `${round1(Number(value) * 0.25)}%`);
      out = out.replace(new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(?=${TAG}\\s*(?:点)?\\s*${TAG}\\s*(?:移动速度|移速))`, 'g'),
        (m, value) => `${round1(Number(value) * 0.1)}%`);
      // 没带数值的描述性文字
      out = out.replace(/攻击速度|攻速/g, '命中率').replace(/移动速度|移速/g, '闪避率');
      // 「1%</b> 点闪避率」去掉多余的“点”
      return out.replace(/(%)((?:<[^>]+>)*)\s*点\s*(命中率|闪避率)/g, '$1$2$3');
    };

    const convertChampionBag = (bag) => {
      if (!bag || typeof bag !== 'object') return;
      const as = num(bag.as);
      const asLv = num(bag.asLv);
      const ms = num(bag.ms);
      if (as !== null) bag.hit = round2((num(bag.hit) || 0) + Math.max(0, as - 0.6) * 50);
      if (asLv !== null) bag.hitLv = round2((num(bag.hitLv) || 0) + asLv * 0.25);
      if (ms !== null) bag.dodge = round2((num(bag.dodge) || 0) + Math.max(0, ms - 300) * 0.1);
      delete bag.as;
      delete bag.asLv;
      delete bag.ms;
      delete bag.msLv;
    };

    const convertBonusBag = (bag) => {
      if (!bag || typeof bag !== 'object') return;
      const asPct = num(bag.asPct);
      const ms = num(bag.ms);
      const msPct = num(bag.msPct);
      if (asPct !== null) bag.hit = round2((num(bag.hit) || 0) + asPct * 0.25);
      if (ms !== null) bag.dodge = round2((num(bag.dodge) || 0) + ms * 0.1);
      if (msPct !== null) bag.dodge = round2((num(bag.dodge) || 0) + msPct * 0.4);
      delete bag.asPct;
      delete bag.ms;
      delete bag.msPct;
    };

    const seen = new WeakSet();
    const walk = (node, converter) => {
      if (!node || typeof node !== 'object' || seen.has(node)) return;
      seen.add(node);
      if (Array.isArray(node)) {
        node.forEach((item, index) => {
          if (typeof item === 'string') node[index] = rewriteText(item);
          else walk(item, converter);
        });
        return;
      }
      // 属性袋：stats / mods 都按加成换算（英雄 stats 已提前单独处理，字段删除后不会重复换算）
      if (node.stats) converter(node.stats);
      if (node.mods) {
        converter(node.mods);
        // 城邦的 teamAura / enemyAura 等属性袋嵌在 mods 里，需要逐层换算。
        Object.values(node.mods).forEach((value) => {
          if (value && typeof value === 'object' && !Array.isArray(value)) converter(value);
        });
      }
      // 兜底：任何层级残留的加成属性袋（例如嵌套的 aura）也在原地换算。
      if ('asPct' in node || 'ms' in node || 'msPct' in node) converter(node);
      Object.keys(node).forEach((key) => {
        if (key === 'mods' || key === 'stats') return;
        const value = node[key];
        if (typeof value === 'string') {
          node[key] = rewriteText(value);
        } else if (value && typeof value === 'object') {
          walk(value, converter);
        }
      });
      // 效果里的 buff stat 也要迁移
      if (node.stat === 'asPct') {
        node.stat = 'hit';
        node.amount = round2((Number(node.amount) || 0) * 0.25);
      } else if (node.stat === 'ms') {
        node.stat = 'dodge';
        node.amount = round2((Number(node.amount) || 0) * 0.1);
      }
    };

    // 英雄：基础属性单独换算，被动与技能描述递归处理
    Object.values(root.CHAMPIONS || {}).forEach((champ) => {
      if (!champ) return;
      convertChampionBag(champ.stats);
      if (champ.passive) convertBonusBag(champ.passive.mods);
      walk(champ, convertBonusBag);
    });

    // 装备 / 竞技场装备 / 海克斯 / 城邦
    [root.ITEMS, root.ARENA_ITEMS, root.AUGMENTS, root.CITY_STATES].forEach((list) => {
      (list || []).forEach((entry) => walk(entry, convertBonusBag));
    });

    // 竞技场其他数据（锻造碎片、果汁、地图、规则等）
    walk(root.ARENA, convertBonusBag);

    // 清理仍残留的攻速 / 移速标签
    const scrubTags = (list) => (list || []).forEach((entry) => {
      if (!entry) return;
      if (Array.isArray(entry.tags)) {
        entry.tags = entry.tags.filter((tag) => !/^(as|ms|attackspeed|nonbootsmovement)$/i.test(String(tag)));
      }
      if (Array.isArray(entry.storeCategories)) {
        entry.storeCategories = entry.storeCategories.filter((tag) => !/^(AttackSpeed|NonbootsMovement)$/i.test(String(tag)));
      }
    });
    scrubTags(root.ITEMS);
    scrubTags(root.ARENA_ITEMS);
  })(DATA);

  /* ----------------------------------------------------------------------
     法力值改版（2026-12-15）
     旧版以 1–3 点「能量」为费用；新版统一用法力值。为了兼容 479 条海克斯、
     装备与城邦的旧数据，载入时做一次可重入迁移：
       · 1 点旧能量 = 100 法力（整数缩放，方便阅读：Q/W/E 约 50–90，R 约 100）
       · roundEnergy → roundMana，energyMax → maxMana，onKillEnergy → onKillMana
       · 费用减免 ×100；效果 type:'energy' → type:'mana'
       · 只改写「能量上限 / 能量消耗 / 点能量 / 下回合能量」等资源术语，
         保留「虚空能量」「诅咒能量」「能量波」等技能风味文字。
     ---------------------------------------------------------------------- */
  (function migrateEnergyToMana(root) {
    if (!root || root.__manaSystemMigrated) return;
    root.__manaSystemMigrated = true;
    const SCALE = 100;
    const num = (value) => {
      const n = Number(value);
      return Number.isFinite(n) ? n : 0;
    };
    const manaNumber = (value) => {
      const n = num(value) * SCALE;
      return Number.isInteger(n) ? String(n) : String(Math.round(n * 10) / 10);
    };
    const migrateMods = (mods) => {
      if (!mods || typeof mods !== 'object') return;
      if (mods.roundEnergy != null) {
        mods.roundMana = num(mods.roundMana) + num(mods.roundEnergy) * SCALE;
        delete mods.roundEnergy;
      }
      if (mods.energyMax != null) {
        mods.maxMana = num(mods.maxMana) + num(mods.energyMax) * SCALE;
        delete mods.energyMax;
      }
      if (mods.onKillEnergy != null) {
        mods.onKillMana = num(mods.onKillMana) + num(mods.onKillEnergy) * SCALE;
        delete mods.onKillEnergy;
      }
      ['q', 'w', 'e'].forEach((slot) => {
        const oldKey = `${slot}CostReduce`;
        if (mods[oldKey] != null) {
          mods[`${slot}ManaReduce`] = num(mods[`${slot}ManaReduce`]) + num(mods[oldKey]) * SCALE;
          delete mods[oldKey];
        }
      });
      ['ultCostReduce', 'rCostReduce'].forEach((oldKey) => {
        if (mods[oldKey] != null) {
          mods.ultManaReduce = num(mods.ultManaReduce) + num(mods[oldKey]) * SCALE;
          delete mods[oldKey];
        }
      });
      // 城邦等光环把数值包在 teamAura / enemyAura 等嵌套属性袋里。
      Object.keys(mods).forEach((key) => {
        const nested = mods[key];
        if (nested && typeof nested === 'object' && !Array.isArray(nested)) migrateMods(nested);
      });
      // maxMana 与 maxManaFlat 都是绝对值；若某个条目直接写了 mpRegen，也顺延为每回合回复。
      if (mods.energyPenalty != null) {
        mods.manaRegenPenalty = num(mods.manaRegenPenalty) + num(mods.energyPenalty) * SCALE;
        delete mods.energyPenalty;
      }
    };

    const rewriteText = (text) => {
      if (typeof text !== 'string' || !/能量/.test(text)) return text;
      let out = text;
      out = out.replace(/(<b>)(-?\d+(?:\.\d+)?)(<\/b>\s*点\s*能量上限)/g,
        (m, a, value, c) => `${a}${manaNumber(value)}${c}`);
      out = out.replace(/(<b>)(-?\d+(?:\.\d+)?)(<\/b>\s*点\s*能量(?!上限))/g,
        (m, a, value, c) => `${a}${manaNumber(value)}${c}`);
      out = out.replace(/(\d+(?:\.\d+)?)(\s*点\s*能量上限)/g,
        (m, value, c) => `${manaNumber(value)}${c}`);
      out = out.replace(/(\d+(?:\.\d+)?)(\s*点\s*能量(?!上限))/g,
        (m, value, c) => `${manaNumber(value)}${c}`);
      out = out.replace(/((?:能量上限(?:提高|增加|提升)?|(?:能量消耗|费用)降低)\s*)(-?\d+(?:\.\d+)?)(?=\s*点)/g,
        (m, prefix, value) => `${prefix}${manaNumber(value)}`);
      out = out.replace(/(能量上限(?:提高|增加|提升)?\s*<b>)(-?\d+(?:\.\d+)?)(<\/b>)/g,
        (m, a, value, c) => `${a}${manaNumber(value)}${c}`);
      out = out.replace(/((?:能量消耗|费用)降低\s*<b>)(-?\d+(?:\.\d+)?)(<\/b>)/g,
        (m, a, value, c) => `${a}${manaNumber(value)}${c}`);
      out = out.replace(/((?:获得的)?能量(?:每回合)?减少\s*<b>)(-?\d+(?:\.\d+)?)(<\/b>)/g,
        (m, a, value, c) => `${a}${manaNumber(value)}${c}`);
      out = out.replace(/能量\s*-\s*(-?\d+(?:\.\d+)?)/g,
        (m, value) => `法力回复 -${Math.abs(num(value) * SCALE)}`);
      out = out.replace(/能量上限/g, '法力上限')
        .replace(/能量消耗/g, '法力消耗')
        .replace(/费用降低/g, '法力消耗降低')
        .replace(/能量不足/g, '法力不足')
        .replace(/下回合能量/g, '下回合法力回复')
        .replace(/获得的能量减少/g, '获得的法力回复减少')
        .replace(/获得的能量/g, '获得的法力')
        .replace(/点能量/g, '点法力');
      return out;
    };

    const seen = new WeakSet();
    const walk = (node) => {
      if (!node || typeof node !== 'object' || seen.has(node)) return;
      seen.add(node);
      if (Array.isArray(node)) {
        node.forEach((entry, index) => {
          if (typeof entry === 'string') node[index] = rewriteText(entry);
          else walk(entry);
        });
        return;
      }
      if (node.mods) migrateMods(node.mods);
      if (node.type === 'energy') {
        node.type = 'mana';
        node.amount = num(node.amount || 1) * SCALE;
      }
      if (node.type === 'energyMax') {
        node.type = 'maxMana';
        node.amount = num(node.amount || 1) * SCALE;
      }
      if (typeof node.desc === 'string') node.desc = rewriteText(node.desc);
      if (typeof node.text === 'string') node.text = rewriteText(node.text);
      Object.keys(node).forEach((key) => {
        if (key === 'desc' || key === 'text') return;
        const value = node[key];
        if (typeof value === 'string') node[key] = rewriteText(value);
        else if (value && typeof value === 'object') walk(value);
      });
    };

    walk(root);
    if (root.ARENA) {
      const flower = root.ARENA.FLOWER;
      if (flower && flower.energy != null) {
        flower.mana = num(flower.mana) + num(flower.energy) * SCALE;
        delete flower.energy;
      }
    }
    if (root.RULES) {
      delete root.RULES.baseEnergy;
      root.RULES.secondsPerRound = 10;
      root.RULES.legacyManaScale = SCALE;
    }
  })(DATA);

  /* ----------------------------------------------------------------------
     删除「急速」属性（2026-12-15）
     急速旧版只是展示项（实战不参与冷却 / 行动计算），本次从英雄面板、图鉴、
     装备 / 海克斯 / 城邦 / 锻造数值与描述中统一移除：
       · 所有数据对象的 haste / hastePct / abilityhaste 键；
       · 所有 desc / original 中的「技能急速」词条及相邻数值；
       · 装备与海克斯标签中的 haste / abilityhaste。
     纯急速来源（急速饮品、两个急速锻造碎片）已在 data-arena.js 移除；
     荧尘是旧版基础散件（不在竞技场商店 / 图鉴里），描述标为停用。
     ---------------------------------------------------------------------- */
  (function removeHasteStat(root) {
    if (!root || root.__hasteStatRemoved) return;
    root.__hasteStatRemoved = true;

    const HASTE_ATOM = '(?:(?:<b>)?\\d+(?:\\.\\d+)?(?:<\\/b>)?\\s*(?:点|%)?\\s*)?(?:终极)?技能急速(?:\\s*(?:提高|增加|提升|降低|减少|下降))?\\s*(?:[+＋]\\s*)?(?:(?:<b>)?\\d+(?:\\.\\d+)?(?:<\\/b>)?\\s*(?:点|%)?)?';
    const HASTE_RE = new RegExp(HASTE_ATOM, 'g');

    const tidyHasteText = (value) => {
      let out = value.replace(/^战斗开始时，你的[；;]\s*/, '').replace(/^你的[；;]\s*/, '');
      out = out.replace(/([、，])\s*(?:与|和|及|以及)\s*/g, '$1')
        .replace(/(?:与|和|及|以及)\s*(?=[、，；。])/g, '')
        .replace(/([、，])\s*(?=[、，；。])/g, '')
        .replace(/[，、]\s*(?=[。；])/g, '')
        .replace(/([；。])\s*[，、]/g, '$1')
        .replace(/\s*([；。])\s*([；。])+/g, '$1')
        .replace(/[ \t]{2,}/g, ' ')
        .replace(/\s+([，。；、])/g, '$1')
        .replace(/([，。；、])\s+/g, '$1')
        .replace(/获得\s*(?:与|和|及|以及)\s*/g, '获得 ')
        .replace(/提高\s*(?:与|和|及|以及)\s*/g, '提高 ')
        .replace(/(?:获得|提供|增加|提高|提升|降低|减少)\s*(?=[；。])/g, '')
        .replace(/(?:并且|并|且)\s*(?:额外)?\s*(?:获得|提供)?\s*(?=[；。])/g, '')
        .replace(/[，、]\s*(?:并且|并|且)?\s*(?:额外)?\s*(?:获得|提供)?\s*(?=[。；])/g, '')
        .replace(/([；，])\s*你\s*(?=[。；，])/g, '$1')
        .replace(/^[\s，、；。]+/g, '')
        .replace(/^(?:你的|你|获得|提供|并且|并)\s*(?=[，。；、])/g, '')
        .replace(/[；、，]+$/g, '。');
      return out;
    };

    const cleanHasteText = (text) => {
      if (typeof text !== 'string' || !/技能急速/.test(text)) return text;
      let out = text.replace(HASTE_RE, '');
      for (let i = 0; i < 4; i += 1) {
        const next = tidyHasteText(out);
        if (next === out) break;
        out = next;
      }
      return out.trim();
    };

    const seen = new WeakSet();
    const walk = (node) => {
      if (!node || typeof node !== 'object' || seen.has(node)) return;
      seen.add(node);
      if (Array.isArray(node)) {
        for (let i = node.length - 1; i >= 0; i -= 1) {
          const entry = node[i];
          if (typeof entry === 'string') {
            if (/^(?:haste|abilityhaste|急速)$/i.test(entry)) node.splice(i, 1);
            else node[i] = cleanHasteText(entry);
          } else {
            walk(entry);
          }
        }
        return;
      }
      ['haste', 'hastePct', 'abilityhaste'].forEach((key) => { delete node[key]; });
      Object.keys(node).forEach((key) => {
        const value = node[key];
        if (key === 'tags' || key === 'storeCategories') {
          if (Array.isArray(value)) {
            node[key] = value.filter((tag) => !/haste|急速/i.test(String(tag)));
          }
          return;
        }
        if (typeof value === 'string') node[key] = cleanHasteText(value);
        else if (value && typeof value === 'object') walk(value);
      });
    };
    walk(root);

    // 个别模板清洗后会出现“你的；”等残句，直接给出等价的可读文案。
    const augs = root.AUGMENT_BY_ID || {};
    const items = root.ITEM_BY_ID || {};
    if (augs.aug_9) augs.aug_9.desc = '普通攻击命中时点燃目标，使其在每回合结束时受到 <b>6</b> 点魔法伤害（可无限叠加）。';
    if (augs.aug_2118) augs.aug_2118.desc = '战斗开始时，你的终极技能牌的法力消耗降低 <b>200</b> 点。';
    if (augs.aug_7005) augs.aug_7005.desc = '每回合开始时额外抽 <b>1</b> 张技能牌。';
    if (items['2022']) items['2022'].desc = '已停用：该装备提供的属性已从牌局移除。';
  })(DATA);

  // Data Dragon 的 mp 列也存储能量、怒气、剑意等。先完成旧版费用迁移，再按
  // championFull.zh_CN.json 的 partype 拆分。生命消耗来自 tools/raw/meraki。
  (function configureResources(root) {
    if (!root || !root.CHAMPIONS || root.__resourcesConfigured) return;
    root.__resourcesConfigured = true;
    const energy = new Set(['akali', 'ambessa', 'kennen', 'leesin', 'shen', 'zed']);
    const manaless = new Set([
      'aatrox', 'belveth', 'briar', 'drmundo', 'garen', 'gnar', 'katarina', 'kled',
      'mordekaiser', 'reksai', 'renekton', 'rengar', 'riven', 'rumble', 'sett', 'shyvana',
      'tryndamere', 'viego', 'vladimir', 'yasuo', 'yone', 'zac',
    ]);
    const special = { shyvana: '龙怒', tryndamere: '怒气', sett: '豪意' };
    for (const champ of Object.values(root.CHAMPIONS)) {
      const { id, stats, cards, passive } = champ;
      for (const card of Object.values(cards)) {
        if (!card.desc || !card.effects?.some(effect => effect.status === 'weak')) continue;
        card.desc = card.desc.replace('虚弱 <b>2</b> 回合', '虚弱 <b>2</b> 层')
          .replace('虚弱使目标造成的伤害降低25%，持续至回合结束', '虚弱每层降低 25% 剩余物理与魔法伤害，两层共降低 43.75%，每轮减一层');
      }
      const usesEnergy = energy.has(id);
      champ.resource = usesEnergy ? '能量' : manaless.has(id) ? special[id] || '' : '法力';
      if (champ.resource === '法力') continue;
      if (usesEnergy) {
        champ.maxEnergy = stats.mp;
        champ.energyPerRound = stats.mpRegen / 5 * root.RULES.secondsPerRound;
      }
      stats.mp = stats.mpLv = stats.mpRegen = stats.mpRegenLv = 0;
      for (const card of Object.values(cards)) {
        if (usesEnergy) card.energyCosts = card.manaCosts.slice();
        card.manaCosts = card.manaCosts.map(() => 0);
        card.cost = 0;
      }
      // 清掉旧模板附带的回蓝效果。只有英雄自带的能量回复可补充能量。
      for (const entry of [passive, ...(passive.triggers || []), ...Object.values(cards)]) {
        if (entry.effects) entry.effects = entry.effects.filter((effect) => effect.type !== 'mana');
        if (!entry.desc) continue;
        entry.desc = entry.desc.replace(/；若此牌击杀目标，回复 <b>100<\/b> 点法力|，折返时回复 <b>100<\/b> 点法力|；噬咬的满足感回复 <b>100<\/b> 点法力|，斩击后回复 <b>100<\/b> 点法力|，?并(?:回复|获得) <b>\d+<\/b> 点法力|回复 <b>100<\/b> 点法力并/g, '');
      }
    }
    const ch = root.CHAMPIONS;
    if (ch.akali) {
      ch.akali.cards.W.effects.push({ type: 'restoreEnergy', amount: 100, target: 'self' });
      ch.akali.cards.W.desc += '回复 <b>100</b> 点能量。';
    }
    if (ch.ambessa) {
      ch.ambessa.passive.desc += '施放技能后，下次普攻命中回复 <b>40/55/70</b> 点能量，重复施法只刷新一次机会。';
    }
    if (ch.leesin) {
      ch.leesin.passive.desc += '施放技能后，接下来两次普攻命中分别回复 <b>20/30/40</b> 和 <b>10/15/20</b> 点能量。';
    }
    if (ch.kennen) {
      const mark = ch.kennen.passive.triggers.find((trigger) => trigger.on === 'basicAttack' && trigger.cond?.every === 3);
      if (mark) mark.effects.push({ type: 'restoreEnergy', amount: 25, target: 'self' });
      ch.kennen.passive.desc += '引爆雷缚印回复 <b>25</b> 点能量。';
      ch.kennen.cards.E.desc += '造成伤害时回复 <b>40</b> 点能量，每次施放限一次。';
    }
    if (ch.shen) {
      for (const key of ['Q', 'E']) ch.shen.cards[key].desc += '造成伤害时回复 <b>30/40/50</b> 点能量。';
    }
    if (ch.zed) {
      for (const key of ['W', 'R']) {
        ch.zed.cards[key].desc += '本回合和下一回合有影分身，Q 或 E 命中时按 W 等级回复 <b>30/35/40/45/50</b> 点能量，每次施放限一次。';
      }
    }
    const healthCosts = {
      briar: Object.fromEntries(['Q', 'W', 'E', 'R'].map((key) => [key, { currentPct: 6 }])),
      drmundo: { Q: { flat: [50, 60, 70, 80, 90] }, W: { currentPct: 8 }, E: { flat: [10, 25, 40, 55, 70] } },
      vladimir: { W: { currentPct: 15 }, E: { maxPct: 4 } },
      zac: { Q: { currentPct: 8 }, W: { currentPct: 4 }, E: { currentPct: 4 } },
      soraka: { W: { maxPct: 10 } },
    };
    for (const [id, slots] of Object.entries(healthCosts)) {
      if (!ch[id]) continue;
      for (const [key, cost] of Object.entries(slots)) {
        const card = ch[id].cards[key];
        card.healthCost = cost;
        // 生命代价不走伤害、护盾、吸血与反伤结算，也不能重复扣除。
        if (card.effects) card.effects = card.effects.filter((e) => e.type !== 'damage' || e.target !== 'self');
      }
    }
    if (ch.soraka) ch.soraka.cards.W.healthCost = { maxPct: 10 };
    if (ch.shyvana) {
      ch.shyvana.cards.R.powerCost = 100;
      ch.shyvana.passive.desc += '6 级起满龙怒开战，每回合自然恢复龙怒，普攻命中再获得 2 点。';
    }
    if (ch.tryndamere) {
      ch.tryndamere.cards.Q.powerCost = 'all';
      ch.tryndamere.passive.desc += '普攻命中获得 5 点怒气，暴击时改为 10 点，击杀额外获得 10 点。每次受伤获得 5 点怒气，单次损失每满 10% 最大生命再加 5 点，上限 100 点。';
      ch.tryndamere.cards.Q.desc = '消耗全部怒气为自己回复生命，每点怒气增加治疗量。额外获得 <b>20</b> 点攻击力，持续 2 回合。';
    }
    if (ch.sett) {
      ch.sett.cards.W.powerCost = 'all';
      ch.sett.cards.W.desc += '损失生命时积攒豪意，上限为最大生命的一半。每消耗 1 点豪意额外获得 1 点基础护盾。';
    }
    // 19 名无蓝条英雄的专属资源（血井 / 战意 / 热量 / 残暴值 / 符文充能等）。
    const schemes = root.POWER_SCHEMES || {};
    for (const [id, scheme] of Object.entries(schemes)) {
      const champ = ch[id];
      if (!champ || !scheme) continue;
      champ.resource = scheme.name;
      champ.powerScheme = scheme;
      delete champ.maxEnergy;
      delete champ.energyPerRound;
      for (const [key, card] of Object.entries(champ.cards || {})) {
        if (!card) continue;
        const cost = scheme.costs ? scheme.costs[key] : 0;
        if (cost === 'all') {
          card.powerCost = 'all';
          delete card.energyCosts;
        } else if (Array.isArray(cost)) {
          card.energyCosts = cost.slice();
          card.powerCost = 0;
        } else if (Number(cost) > 0) {
          card.energyCosts = Array.from({ length: key === 'R' ? 3 : 5 }, () => Number(cost));
          card.powerCost = 0;
        } else {
          delete card.energyCosts;
          card.powerCost = 0;
        }
      }
      const passive = champ.passive;
      if (passive) {
        if (scheme.removePassiveTriggers && Array.isArray(passive.triggers)) {
          passive.triggers = passive.triggers.filter((t) => !(t && t.on === 'basicAttack' && t.cond && t.cond.every));
        }
        if (scheme.replacePassiveDesc) passive.desc = scheme.replacePassiveDesc;
        else if (scheme.ruleText) {
          const base = String(passive.desc || '').trim();
          passive.desc = base + (/[。！？.!?]$/.test(base) ? '' : '。') + scheme.ruleText;
        }
      }
    }
  })(DATA);

  /* 2026-12-20 · 旧文案统一：迟滞已改为「每层使最大法力值降低 10%」，清理所有内嵌规则文本 */
  (function normalizeSlowText(root) {
    const SLOW_RULE = '迟滞每层使目标最大法力值降低10%（最多5层，持续到战斗结束），没有法力的英雄不受影响';
    const OLD_RE = /迟滞使目标下回合少获得\s*\d+\s*点(?:能量|法力)/g;
    const seen = new WeakSet();
    const walk = (node) => {
      if (typeof node === 'string') {
        if (node.indexOf('迟滞') === -1) return node;
        return node.replace(OLD_RE, SLOW_RULE);
      }
      if (!node || typeof node !== 'object') return node;
      if (seen.has(node)) return node;
      seen.add(node);
      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i += 1) {
          if (typeof node[i] === 'string') node[i] = walk(node[i]);
          else walk(node[i]);
        }
        return node;
      }
      for (const key of Object.keys(node)) {
        if (typeof node[key] === 'string') node[key] = walk(node[key]);
        else walk(node[key]);
      }
      return node;
    };
    walk(root);
    if (root.STATUSES && root.STATUSES.slow && !/最大法力值降低/.test(root.STATUSES.slow.desc || '')) {
      root.STATUSES.slow.desc = '每层使最大法力值降低 10%（最多 5 层，持续到战斗结束）。没有法力的英雄不受影响。';
    }
  })(DATA);

  /* 2026-12-20 · 应用「终极觉醒」R 技能强化表（data-hero-refit.js 中的 D.ULTIMATE_AWAKEN） */
  (function applyUltimateAwaken(root) {
    const table = root.ULTIMATE_AWAKEN || {};
    root.CHAMPIONS = root.CHAMPIONS || {};
    Object.keys(table).forEach((id) => {
      const champ = root.CHAMPIONS[id];
      const cfg = table[id];
      if (!champ || !champ.cards || !champ.cards.R || !cfg) return;
      const card = champ.cards.R;
      card.ultAwaken = cfg;
      champ.ultAwaken = cfg;
      if (cfg.execute) card.executeBelow = Math.max(card.executeBelow || 0, cfg.execute);
      if (cfg.desc && String(card.desc || '').indexOf('【终极觉醒') === -1) {
        const base = String(card.desc || '').trim();
        card.desc = base + (base && !/[。！？.!?]$/.test(base) ? '。' : '') + cfg.desc;
      }
    });
  })(DATA);

  const util = {
    // 数值边界：NaN 回退到下界、±Infinity 正常截断，避免异常数据污染后续计算。
    clamp(value, min, max) {
      const n = Number(value);
      const low = min == null ? -Infinity : Number(min);
      const high = max == null ? Infinity : Number(max);
      const lo = Number.isNaN(low) ? -Infinity : low;
      const hi = Number.isNaN(high) ? Infinity : high;
      if (lo > hi) return lo;
      if (Number.isNaN(n)) return Number.isFinite(lo) ? lo : 0;
      return Math.max(lo, Math.min(hi, n));
    },
    rand(min, max) {
      let lo = Number(min);
      let hi = Number(max);
      if (!Number.isFinite(lo)) lo = 0;
      if (!Number.isFinite(hi)) hi = lo;
      if (lo > hi) [lo, hi] = [hi, lo];
      return Math.floor(Math.random() * (hi - lo + 1)) + lo;
    },
    chance(value) {
      const p = Number(value);
      return Number.isFinite(p) ? Math.random() < p : false;
    },
    pick(list) {
      if (!Array.isArray(list) || !list.length) return null;
      return list[Math.floor(Math.random() * list.length)];
    },
    shuffle(list) {
      if (!Array.isArray(list)) return [];
      const copy = list.slice();
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    },
    deepClone(value) {
      if (value == null || typeof value !== 'object') return value;
      if (typeof global.structuredClone === 'function') {
        try { return global.structuredClone(value); } catch (error) { /* 含函数等不可克隆字段时退回 JSON */ }
      }
      try {
        return JSON.parse(JSON.stringify(value));
      } catch (error) {
        return Array.isArray(value) ? value.slice() : { ...value };
      }
    },
    sleep(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    },
    // 会话内唯一 ID：加入会话种子，避免刷新页面后 _uid 归零，
    // 导致新赛事复用旧赛事的 `tour-1:round` 名望去重键而漏发名望。
    uid(prefix = 'u') {
      if (!util._uidSession) {
        util._uidSession = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      }
      util._uid += 1;
      return `${prefix}-${util._uidSession}-${util._uid}`;
    },
    _uid: 0,
    _uidSession: '',
    escape(value) {
      return String(value == null ? '' : value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    pct(value, max) {
      const total = Number(max);
      const current = Number(value);
      if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(current)) return 0;
      return Math.max(0, Math.min(100, (current / total) * 100));
    },
    sum(list, fn) {
      if (!Array.isArray(list)) return 0;
      return list.reduce((total, item) => {
        const n = Number(fn ? fn(item) : item);
        return total + (Number.isFinite(n) ? n : 0);
      }, 0);
    },
    unique(list) {
      if (!Array.isArray(list)) return [];
      return Array.from(new Set(list));
    },
    roman(value) {
      return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][Math.max(0, Math.min(9, value - 1))] || String(value);
    },
    num(value) {
      const n = Math.round(Number(value) || 0);
      return n.toLocaleString('zh-CN');
    },
  };

  const bus = {
    on(event, handler) {
      if (typeof handler !== 'function') return () => {};
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(handler);
      return () => bus.off(event, handler);
    },
    off(event, handler) {
      if (listeners.has(event)) listeners.get(event).delete(handler);
    },
    emit(event, payload) {
      // 拷贝监听器列表：允许回调内部 on/off，也避免一次 emit 触发新注册的监听器。
      const set = listeners.get(event);
      if (set) Array.from(set).forEach((handler) => {
        try {
          handler(payload);
        } catch (error) {
          console.error(`[Arena] listener for ${event} failed`, error);
        }
      });
      const all = listeners.get('*');
      if (all) Array.from(all).forEach((handler) => {
        try { handler({ event, payload }); } catch (error) { console.error(error); }
      });
    },
  };

  const storage = {
    read(key, fallback) {
      try {
        const raw = global.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (error) {
        return fallback;
      }
    },
    // 返回是否写入成功，方便调用方在隐私模式/配额不足时做降级处理。
    write(key, value) {
      try {
        global.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        /* Local storage may be unavailable on file:// in some browsers. */
        return false;
      }
    },
    remove(key) {
      try { global.localStorage.removeItem(key); return true; } catch (error) { return false; }
    },
  };

  const authUser = global.ArenaAuth ? global.ArenaAuth.currentUser() : null;
  const accountProfileKey = authUser ? `soulArena.profile.v2.${authUser.id}` : 'soulArena.profile.v2';
  const saved = storage.read(accountProfileKey, null) || (!authUser ? storage.read('soulArena.profile.v2', null) : null) || {};
  const savedSettings = storage.read('soulArena.settings.v2', null) || {};

  const PLAYER_AVATAR = 'assets/profiles/5212.png';
  // 名望：每 4,500 名望升 1 级；首名 100，其余名次按名次递减。
  const PRESTIGE_PER_LEVEL = 4500;
  const PRESTIGE_BASE = 49734;
  const PRESTIGE_ROUND_REWARDS = [100, 85, 70, 55, 40, 25];
  const prestigeLevelOf = (prestige) => 1 + Math.floor(Math.max(0, Number(prestige) || 0) / PRESTIGE_PER_LEVEL);
  const prestigeRewardForRank = (rank) => {
    const idx = Math.max(0, Math.min(PRESTIGE_ROUND_REWARDS.length - 1, (Number(rank) || 6) - 1));
    return PRESTIGE_ROUND_REWARDS[idx];
  };
  const kdaOf = (stats) => ({
    kills: Math.max(0, Math.floor(Number(stats?.kills) || 0)),
    deaths: Math.max(0, Math.floor(Number(stats?.deaths) || 0)),
    assists: Math.max(0, Math.floor(Number(stats?.assists) || 0)),
  });

  // 旧存档仅保留能确认已结束的整局，缺失的队伍数据无法从单场战报还原。
  function matchHistory(entries, scoped) {
    const matches = new Map();
    for (const entry of Array.isArray(entries) ? entries : []) {
      if (!entry || typeof entry !== 'object' || !(entry.over || entry.place)) continue;
      const id = entry.tournamentId || String(entry.key || '').replace(/:\d+$/, '');
      if (!id || matches.has(id)) continue;
      const { rounds, ...final } = entry;
      matches.set(id, { ...final, tournamentId: id, kda: scoped ? entry.kda : null });
      if (matches.size === 5) break;
    }
    return Array.from(matches.values());
  }

  function normalizeRecord(raw) {
    const rec = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const prestige = Number.isFinite(Number(rec.prestige)) ? Math.max(0, Number(rec.prestige)) : PRESTIGE_BASE;
    const bestRaw = rec.bestPlacement == null ? null : Number(rec.bestPlacement);
    const bestPlacement = bestRaw != null && Number.isFinite(bestRaw) && bestRaw > 0 ? Math.round(bestRaw) : null;
    // kda 只代表当前这把斗魂竞技场的累计结果。旧版本把所有对局
    // 合并在同一个对象里，无法再准确表示单局数据，读取时直接迁移为空值。
    const scoped = rec.kdaScope === 'match';
    const kda = kdaOf(scoped && rec.kda);
    const lastMatchKda = kdaOf(rec.lastMatchKda);
    const history = matchHistory(rec.history, scoped);
    const roundKeys = rec.roundKeys && typeof rec.roundKeys === 'object' && !Array.isArray(rec.roundKeys)
      ? rec.roundKeys : {};
    return {
      ...rec,
      wins: Math.max(0, Math.floor(Number(rec.wins) || 0)),
      games: Math.max(0, Math.floor(Number(rec.games) || 0)),
      kda,
      lastMatchKda,
      kdaScope: 'match',
      activeMatchId: typeof rec.activeMatchId === 'string' ? rec.activeMatchId : '',
      history,
      roundKeys,
      bestPlacement,
      prestige,
      level: prestigeLevelOf(prestige),
      prestigeLog: rec.prestigeLog && typeof rec.prestigeLog === 'object' && !Array.isArray(rec.prestigeLog)
        ? rec.prestigeLog : {},
    };
  }
  const AVATAR_PATTERN = /^(?:assets\/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp)|data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+=*)$/;
  const playerAvatarOf = (avatar) => (
    typeof avatar === 'string' && AVATAR_PATTERN.test(avatar) ? avatar : PLAYER_AVATAR
  );
  const normalizeOwnedAvatars = (list) => Array.from(new Set(
    (Array.isArray(list) ? list : []).map((entry) => String(entry || '').trim()).filter((entry) => /^[a-z0-9_-]+$/i.test(entry)),
  ));

  const BLUE_REWARDS = Object.freeze([500, 400, 300, 220, 150, 100]);

  function walletOf(profile, account) {
    const blue = Number.isFinite(profile.blue) ? profile.blue : account?.blue;
    return {
      blue: Number.isSafeInteger(blue) && blue >= 0 ? blue : 0,
      // 只保留已保存的余额，忽略旧账号中的橙色精粹占位值。
      orange: Number.isSafeInteger(profile.orange) && profile.orange >= 0 ? profile.orange : 0,
      paidMatches: Array.isArray(profile.paidMatches) ? profile.paidMatches.slice(-128) : [],
    };
  }

  const avatarFrameOf = value => ['aurora', 'ember', 'orchid', 'solaris', 'abyss', 'seraph'].includes(value) ? value : '';

  function cosmeticsOf(profile) {
    const owned = Array.isArray(profile.ownedCosmetics) ? [...new Set(profile.ownedCosmetics.filter(id => typeof id === 'string'))] : [];
    return {
      ownedCosmetics: owned,
      avatarFrame: owned.includes(profile.avatarFrame) ? avatarFrameOf(profile.avatarFrame) : '',
      clickEffect: owned.includes(profile.clickEffect) ? profile.clickEffect : '',
    };
  }

  const state = {
    screen: 'login',
    player: {
      accountId: authUser ? authUser.id : null,
      name: (authUser && authUser.displayName) || saved.name || '破败之刃',
      tag: (authUser && authUser.tag) || saved.tag || 'CN1',
      level: (authUser && authUser.level) || saved.level || 88,
      avatar: playerAvatarOf((authUser && authUser.avatar) || saved.avatar),
      ...walletOf(saved, authUser),
      renameCards: Math.max(0, Number(saved.renameCards) || 0),
      ownedAvatars: normalizeOwnedAvatars(saved.ownedAvatars),
      ...cosmeticsOf(saved),
      rp: 0,
      rank: '斗魂王者',
    },
    modeId: 'arena',
    partnerId: (authUser && authUser.partnerId) || saved.partnerId || 'nova',
    settings: {
      sound: savedSettings.sound !== false,
      speed: savedSettings.speed || 1,
      reducedMotion: Boolean(savedSettings.reducedMotion),
    },
    draft: null,
    tournament: null,
    battle: null,
    lastResult: null,
    prepStep: null,
    record: normalizeRecord(storage.read(authUser ? `soulArena.record.v2.${authUser.id}` : 'soulArena.record.v2', {})),
  };

  function profileStorageKey() {
    return state.player.accountId ? `soulArena.profile.v2.${state.player.accountId}` : 'soulArena.profile.v2';
  }

  function recordStorageKey() {
    return state.player.accountId ? `soulArena.record.v2.${state.player.accountId}` : 'soulArena.record.v2';
  }

  function saveProfile() {
    const persisted = storage.write(profileStorageKey(), {
      name: state.player.name,
      tag: state.player.tag,
      level: state.player.level,
      avatar: state.player.avatar,
      blue: state.player.blue,
      orange: state.player.orange,
      paidMatches: state.player.paidMatches,
      renameCards: state.player.renameCards,
      ownedAvatars: state.player.ownedAvatars || [],
      ...cosmeticsOf(state.player),
      partnerId: state.partnerId,
    });
    storage.write('soulArena.settings.v2', state.settings);
    if (state.player.accountId && global.ArenaAuth) {
      global.ArenaAuth.updateProfile({ displayName: state.player.name, avatar: state.player.avatar });
    }
    return persisted;
  }

  function applyAccount(account) {
    if (!account || !account.id) return false;
    state.player.accountId = account.id;
    state.player.name = account.displayName;
    state.player.tag = account.tag || 'CN1';
    state.player.level = account.level || 1;
    state.player.avatar = playerAvatarOf(account.avatar);
    const profile = storage.read(profileStorageKey(), {});
    Object.assign(state.player, walletOf(profile, account));
    state.partnerId = profile.partnerId || account.partnerId || 'nova';
    state.player.renameCards = Math.max(0, Number(profile.renameCards) || 0);
    state.player.ownedAvatars = normalizeOwnedAvatars(profile.ownedAvatars);
    Object.assign(state.player, cosmeticsOf(profile));
    state.record = normalizeRecord(storage.read(recordStorageKey(), {}));
    saveProfile();
    bus.emit('player:changed', state.player);
    return true;
  }

  function clearAccount() {
    resetRun();
    state.player.accountId = null;
    state.player.name = '访客';
    state.player.tag = 'CN1';
    state.player.level = 1;
    state.player.avatar = PLAYER_AVATAR;
    state.player.renameCards = 0;
    state.player.ownedAvatars = [];
    Object.assign(state.player, cosmeticsOf({}), walletOf(storage.read(profileStorageKey(), {})));
    state.partnerId = 'nova';
    state.record = normalizeRecord({});
    room.slots = [{ kind: 'player' }, null, null];
    room.pendingOnline = {};
    bus.emit('player:changed', state.player);
  }

  function setPartner(id) {
    if (!DATA.BOT_PROFILES.some((bot) => bot.id === id)) return;
    state.partnerId = id;
    saveProfile();
    bus.emit('partner:changed', id);
  }

  function partner() {
    return DATA.BOT_PROFILES.find((bot) => bot.id === state.partnerId) || DATA.BOT_PROFILES[0];
  }

  function champion(id) {
    return DATA.CHAMPIONS[id] || null;
  }

  function champions() {
    return (DATA.CHAMPION_ORDER || []).map((id) => DATA.CHAMPIONS[id]).filter(Boolean);
  }

  function item(id) {
    return (DATA.ITEM_BY_ID || {})[id] || null;
  }

  function augment(id) {
    return (DATA.AUGMENT_BY_ID || {})[id] || null;
  }

  function city(id) {
    return (DATA.CITY_STATE_BY_ID || {})[id] || null;
  }

  function recordGame(result) {
    const info = result && typeof result === 'object' ? result : {};
    const record = state.record = normalizeRecord(state.record);
    const id = info.tournamentId;
    const rank = Number(info.placement);
    const player = state.player;
    const reward = Number.isInteger(rank) ? BLUE_REWARDS[rank - 1] || 0 : 0;
    if (id && player.paidMatches.includes(id)) return reward;
    if (id && record.lastMatchId === id) return 0;
    if (id && reward) {
      const previous = player.paidMatches;
      player.blue += reward;
      player.paidMatches = [...previous.slice(-127), id];
      if (!saveProfile()) {
        player.blue -= reward;
        player.paidMatches = previous;
        return -1;
      }
    }
    record.games += 1;
    if (info.champion) record.wins += 1;
    const placement = rank;
    if (Number.isFinite(placement) && placement > 0) {
      record.bestPlacement = record.bestPlacement == null
        ? placement
        : Math.min(record.bestPlacement, placement);
    }
    record.lastMatchKda = { ...record.kda };
    record.lastMatchId = info.tournamentId || record.activeMatchId || '';
    record.level = prestigeLevelOf(record.prestige);
    storage.write(recordStorageKey(), record);
    return id ? reward : 0;
  }

  // 开始一把新的斗魂竞技场时清零本局累计 KDA。账号历史仍由 history
  // 保存，每一把只拥有自己的累计值，不会把不同对局相加。
  function startMatchRecord(tournamentId) {
    const id = String(tournamentId || '').trim();
    if (!id) return null;
    const record = state.record = normalizeRecord(state.record);
    if (record.activeMatchId === id) return record.kda;
    record.activeMatchId = id;
    record.pendingReport = null;
    record.kda = { kills: 0, deaths: 0, assists: 0 };
    storage.write(recordStorageKey(), record);
    bus.emit('record:changed', record);
    return record.kda;
  }

  // 同一局只占一个位置。重看战报或重发同步消息时，直接返回已保存的回合。
  function recordRound(result) {
    const info = result || {};
    const round = Math.max(0, Math.floor(Number(info.round) || 0));
    if (!round) return null;
    const tournamentId = String(info.tournamentId || state.tournament?.id || 'local');
    const key = `${tournamentId}:${round}`;
    const record = state.record = normalizeRecord(state.record);
    const finished = record.history.find(entry => entry.tournamentId === tournamentId);
    const match = record.pendingReport?.tournamentId === tournamentId ? record.pendingReport : null;
    if (finished) return finished;
    if (record.roundKeys[key]) return match?.key === key ? match : null;
    if (match && match.round > round) return null;
    const snapshot = info.historySnapshot || {};
    const heroes = info.battle?.heroes || [];
    const linkedSeat = info.linkHeroes?.findIndex(hero => hero.isPlayer);
    const seat = linkedSeat >= 0 ? linkedSeat : heroes.find(hero => hero.side === 'ally' && hero.isPlayer)?.slot ?? 0;
    const previous = match ? [match.self, ...(match.teammates || []), ...(match.enemies || [])] : [];
    function lineup(side, slots = []) {
      const units = heroes.filter(hero => hero.side === side);
      return (units.length ? units : slots).map((hero, index) => {
        const slot = hero.slot ?? index;
        const gear = slots.find(s => s.slot === slot) || slots[slot] || {};
        const uid = hero.uid || gear.uid || `${side}-${slot}`;
        const prior = previous.find(h => h?.uid === uid)?.matchStats;
        const stats = kdaOf(hero);
        const matchStats = {};
        for (const field of ['kills', 'deaths', 'assists', 'damage', 'taken', 'healing', 'shielding']) {
          if (units.length) stats[field] = Math.max(0, Math.round(Number(hero[field]) || 0));
          // 联机以房主发来的整局快照为准。旧版房主只发单回合数字时，按席位补算。
          matchStats[field] = gear.matchStats?.[field] ?? ((prior?.[field] || 0) + (stats[field] || 0));
        }
        return {
          uid, slot, name: hero.name || gear.name || '', champId: hero.champId || gear.champId || '',
          ...stats, matchStats,
          items: (gear.items || []).slice(), prismatic: gear.prismatic || null,
          augments: (gear.augments || []).slice(), augmentLevels: { ...gear.augmentLevels },
          forgeBlade: Boolean(gear.forgeBlade),
        };
      });
    }
    const allies = lineup('ally', snapshot.allies);
    const enemies = lineup('enemy', snapshot.enemies);
    const self = allies.find(h => h.slot === seat) || allies[0] || match?.self;
    const teammates = allies.filter(h => h !== self);
    record.activeMatchId = tournamentId;
    record.kda = kdaOf(self?.matchStats || match?.kda);
    const entry = {
      key, tournamentId, at: Date.now(), round,
      outcome: info.bye ? 'bye' : info.won ? 'win' : info.surrendered ? 'surrender' : 'loss',
      over: Boolean(info.over || info.surrendered || info.champion),
      place: info.place || null,
      wins: info.player?.wins, losses: info.player?.losses,
      arena: info.arena?.name || '', opponentName: info.opponent?.name || '',
      self, teammates, enemies,
      kda: { ...record.kda }, roundKda: kdaOf(self),
    };
    if (entry.over) {
      const standings = info.standings || info.linkStandings || [];
      entry.teams = standings.map(row => ({
        rank: row.rank, id: row.id, name: row.name, hp: row.hp, isPlayer: row.isPlayer,
        wins: row.wins, losses: row.losses, surrendered: row.surrendered,
        heroes: row.heroes.map((hero, index) => ({
          ...hero, isSelf: row.isPlayer && (hero.slot ?? index) === seat,
        })),
      }));
      entry.place = entry.teams.find(team => team.isPlayer)?.rank || entry.place;
      record.history = [entry, ...record.history].slice(0, 5);
      record.pendingReport = null;
    } else {
      record.pendingReport = entry;
    }
    record.roundKeys[key] = true;
    const keys = Object.keys(record.roundKeys);
    if (keys.length > 600) keys.slice(0, keys.length - 600).forEach((oldKey) => { delete record.roundKeys[oldKey]; });
    storage.write(recordStorageKey(), record);
    bus.emit('record:changed', record);
    return entry;
  }

  // 每个回合结算后按本回合名次发放名望并刷新等级；以赛事 id + 回合去重，重看战报不重复发放。
  function awardRoundPrestige(tournamentId, round, rank) {
    if (!tournamentId || !round) return null;
    const record = state.record = normalizeRecord(state.record);
    const key = `${tournamentId}:${round}`;
    if (Object.prototype.hasOwnProperty.call(record.prestigeLog, key)) {
      return { ...record.prestigeLog[key], duplicate: true };
    }
    const beforeLevel = record.level;
    const gain = prestigeRewardForRank(rank);
    record.prestige += gain;
    record.level = prestigeLevelOf(record.prestige);
    const entry = {
      key, round: Number(round), rank: Number(rank) || 6, gain,
      beforeLevel, level: record.level, leveledUp: record.level > beforeLevel,
      at: Date.now(),
    };
    record.prestigeLog[key] = entry;
    const keys = Object.keys(record.prestigeLog);
    if (keys.length > 300) keys.slice(0, keys.length - 300).forEach((oldKey) => { delete record.prestigeLog[oldKey]; });
    storage.write(recordStorageKey(), record);
    bus.emit('record:changed', record);
    return entry;
  }

  function resetRun() {
    state.draft = null;
    state.tournament = null;
    state.battle = null;
    state.lastResult = null;
    state.prepStep = null;
  }

  /* ----------------------------------------------------------------------
     游戏模式 / 准备房间 / 好友社交 —— 全部在本地模拟
     room.slots 固定三位：[0] 玩家（队长），[1]、[2] 为好友或 AI 队友，空位为 null。
     ---------------------------------------------------------------------- */
  const roomTeams = () => DATA.TEAM_TEMPLATES || [];
  const firstTeamId = () => (roomTeams()[0] && roomTeams()[0].id) || 'scuttle';
  // 准备房间：room.slots 是当前所在小队的 3 个位置；otherSlots 保存被留在其他小队里的队友，
  // 这样玩家切换队伍/位置时不会把队友一起带走。
  const room = {
    slots: [{ kind: 'player' }, null, null],
    teamId: firstTeamId(),
    otherSlots: {},
    // 在线真人邀请在接受前只占用“待确认名额”，不会出现在房间座位中。
    pendingOnline: {},
  };
  const social = { friends: {}, timers: new Map() };

  (function initSocial() {
    (DATA.FRIENDS || []).forEach((friend) => {
      social.friends[friend.id] = { status: friend.status, invite: 'none', note: '' };
    });
  })();

  function modeOf(id) {
    return (DATA.MODES || []).find((mode) => mode.id === id) || null;
  }

  function setMode(id) {
    const mode = modeOf(id);
    if (!mode) return { ok: false, reason: '模式不存在' };
    if (!mode.open) return { ok: false, reason: `「${mode.name}」尚未开放，目前只开放斗魂竞技场` };
    state.modeId = id;
    bus.emit('mode:changed', id);
    return { ok: true, mode };
  }

  function friendById(id) {
    return (DATA.FRIENDS || []).find((friend) => friend.id === id) || null;
  }

  function friendRuntime(id) {
    return social.friends[id] || null;
  }

  function roomSlotOfFriend(id) {
    return room.slots.findIndex((slot) => slot && slot.kind === 'friend' && slot.id === id);
  }

  function roomSlotOfOnline(clientId) {
    return room.slots.findIndex((slot) => slot && slot.kind === 'online' && slot.clientId === clientId);
  }

  function roomOnlineInvitePending(clientId) {
    return Boolean(clientId && room.pendingOnline && room.pendingOnline[String(clientId)]);
  }

  function roomPendingInviteCount() {
    const online = room.pendingOnline ? Object.keys(room.pendingOnline).length : 0;
    const bots = Object.values(social.friends).filter((entry) => entry && entry.invite === 'pending').length;
    return online + bots;
  }

  function roomFreeSlots() {
    return Math.max(0, room.slots.filter((slot) => !slot).length - roomPendingInviteCount());
  }

  /** 联机真人队友的准备状态（被邀请者准备后房主才能开始匹配）。 */
  function roomSetOnlineReady(clientId, ready) {
    const index = roomSlotOfOnline(clientId);
    if (index < 0) return false;
    room.slots[index].ready = Boolean(ready);
    bus.emit('room:changed');
    return true;
  }

  /** 邀请被拒绝 / 队友离开时，把该在线玩家从队伍槽位移除。 */
  function roomRemoveOnline(clientId) {
    const index = roomSlotOfOnline(clientId);
    const pending = Boolean(clientId && room.pendingOnline && room.pendingOnline[String(clientId)]);
    if (index >= 0) room.slots[index] = null;
    if (clientId && room.pendingOnline) delete room.pendingOnline[String(clientId)];
    if (index < 0 && !pending) return false;
    bus.emit('room:changed');
    return true;
  }

  /** 邀请一位「服务器在线玩家」（真人）加入队伍；进入房间后即可开始匹配。 */
  function inviteOnlinePlayer(user) {
    if (!user || !user.clientId) return { ok: false, reason: '该玩家已离线' };
    const name = String(user.name || '').trim() || '在线玩家';
    if (roomSlotOfOnline(user.clientId) >= 0) return { ok: false, reason: `${name} 已经在房间中` };
    if (roomOnlineInvitePending(user.clientId)) return { ok: false, reason: `已向 ${name} 发出邀请，等待回应…` };
    if (Object.keys(room.pendingOnline).length || room.slots.some(slot => slot?.kind === 'online')) {
      return { ok: false, reason: '当前只能和一位真人组队，请先结束已有邀请或组队' };
    }
    if (roomFreeSlots() < 1) return { ok: false, reason: '房间已满，先移出一位队友再邀请' };
    room.pendingOnline[String(user.clientId)] = {
      clientId: String(user.clientId), name,
      avatar: playerAvatarOf(user.avatar), avatarFrame: avatarFrameOf(user.avatarFrame), level: Number(user.level) || 1,
      invitedAt: Date.now(),
    };
    bus.emit('room:changed');
    return { ok: true, pending: true, member: room.pendingOnline[String(user.clientId)] };
  }

  function roomAcceptOnline(peer) {
    if (!peer || !roomOnlineInvitePending(peer.clientId)) return false;
    const index = room.slots.indexOf(null);
    delete room.pendingOnline[peer.clientId];
    if (index >= 0) room.slots[index] = {
      kind: 'online', clientId: peer.clientId, name: peer.name || '在线玩家',
      avatar: playerAvatarOf(peer.avatar), avatarFrame: avatarFrameOf(peer.avatarFrame), level: Number(peer.level) || 1, ready: false,
    };
    bus.emit('room:changed');
    return index >= 0;
  }

  function inviteFriend(id) {
    const friend = friendById(id);
    const rt = social.friends[id];
    if (!friend || !rt) return { ok: false, reason: '找不到该好友' };
    if (roomSlotOfFriend(id) >= 0) return { ok: false, reason: `${friend.name} 已在房间中` };
    if (roomFreeSlots() < 1) return { ok: false, reason: '房间已满，先移出一位队友再邀请' };
    if (rt.status === 'ingame') return { ok: false, reason: `${friend.name} 正在对局中，无法邀请` };
    if (rt.status === 'offline') return { ok: false, reason: `${friend.name} 已离线` };
    if (rt.invite === 'pending') return { ok: false, reason: `已向 ${friend.name} 发出邀请，等待回应…` };
    rt.invite = 'pending';
    rt.note = '';
    const [min, max] = friend.reply || [1.5, 3];
    const delay = (min + Math.random() * (max - min)) * 1000;
    const timer = setTimeout(() => { social.timers.delete(id); resolveInvite(id); }, delay);
    social.timers.set(id, timer);
    bus.emit('friends:changed');
    bus.emit('friend:invited', id);
    return { ok: true, pending: true };
  }

  function resolveInvite(id) {
    const friend = friendById(id);
    const rt = social.friends[id];
    if (!friend || !rt || rt.invite !== 'pending') return;
    const rate = friend.acceptRate == null ? 0.8 : friend.acceptRate;
    if (Math.random() >= rate) {
      rt.invite = 'declined';
      rt.note = util.pick(DATA.FRIEND_DECLINE_LINES || ['这把先不来了']);
      bus.emit('friends:changed');
      bus.emit('friend:responded', { id, state: 'declined', note: rt.note });
      return;
    }
    const slot = room.slots.indexOf(null);
    if (slot < 0) {
      rt.invite = 'declined';
      rt.note = '房间已满';
      bus.emit('friends:changed');
      bus.emit('friend:responded', { id, state: 'declined', note: '房间已满，没能进来' });
      return;
    }
    room.slots[slot] = { kind: 'friend', id };
    rt.invite = 'accepted';
    rt.status = 'party';
    rt.note = util.pick(DATA.FRIEND_ACCEPT_LINES || ['来了']);
    bus.emit('friends:changed');
    bus.emit('room:changed');
    bus.emit('friend:responded', { id, state: 'accepted', note: rt.note });
  }

  function roomAddAi(botId) {
    const slot = room.slots.indexOf(null);
    if (slot < 0 || !roomFreeSlots()) return { ok: false, reason: '没有空位或正在等待邀请回应' };
    const used = new Set(room.slots.filter((s) => s && s.kind === 'ai').map((s) => s.id));
    const bot = DATA.BOT_PROFILES.find((b) => b.id === botId && !used.has(b.id))
      || DATA.BOT_PROFILES.find((b) => !used.has(b.id))
      || DATA.BOT_PROFILES[0];
    room.slots[slot] = { kind: 'ai', id: bot.id };
    if (state.partnerId !== bot.id) setPartner(bot.id);
    bus.emit('room:changed');
    return { ok: true, slot, bot };
  }

  function roomCycleAi(slotIndex) {
    const slot = room.slots[slotIndex];
    if (!slot || slot.kind !== 'ai') return;
    const used = new Set(room.slots.filter((s, i) => i !== slotIndex && s && s.kind === 'ai').map((s) => s.id));
    const current = DATA.BOT_PROFILES.findIndex((b) => b.id === slot.id);
    for (let step = 1; step <= DATA.BOT_PROFILES.length; step += 1) {
      const candidate = DATA.BOT_PROFILES[(current + step) % DATA.BOT_PROFILES.length];
      if (candidate.id !== slot.id && !used.has(candidate.id)) {
        room.slots[slotIndex] = { kind: 'ai', id: candidate.id };
        setPartner(candidate.id);
        bus.emit('room:changed');
        return candidate;
      }
    }
    return null;
  }

  function roomRemove(slotIndex) {
    const slot = room.slots[slotIndex];
    if (!slot || slot.kind === 'player') return false;
    if (slot.kind === 'friend') {
      const rt = social.friends[slot.id];
      if (rt) {
        rt.invite = 'none';
        rt.note = '';
        rt.status = 'online';
        bus.emit('friends:changed');
      }
    }
    room.slots[slotIndex] = null;
    bus.emit('room:changed');
    return true;
  }

  function resolveSlot(slot) {
    if (!slot) return null;
    if (slot.kind === 'player') {
      return {
        kind: 'player', id: 'player', name: state.player.name, tag: state.player.tag, avatar: state.player.avatar, avatarFrame: state.player.avatarFrame,
        level: state.player.level, rank: state.player.rank, preferRoles: ['fighter', 'mage', 'support'], isLeader: true,
      };
    }
    if (slot.kind === 'ai') {
      const bot = DATA.BOT_PROFILES.find((b) => b.id === slot.id) || DATA.BOT_PROFILES[0];
      return {
        kind: 'ai', id: bot.id, name: bot.name, callsign: bot.callsign, title: bot.title, style: bot.style,
        avatar: bot.avatar, profile: bot, preferRoles: bot.preferRoles, level: 30, rank: 'AI',
      };
    }
    if (slot.kind === 'friend') {
      const friend = friendById(slot.id);
      if (!friend) return null;
      return {
        kind: 'friend', id: friend.id, name: friend.name, tag: friend.tag, avatar: friend.avatar,
        level: friend.level, rank: friend.rank, preferRoles: friend.preferRoles,
        profile: { aggression: friend.aggression, protection: friend.protection, greed: 0.5, preferRoles: friend.preferRoles },
      };
    }
    if (slot.kind === 'online') {
      return {
        kind: 'online', id: `online:${slot.clientId}`, clientId: slot.clientId, name: slot.name,
        avatar: playerAvatarOf(slot.avatar), avatarFrame: avatarFrameOf(slot.avatarFrame), level: slot.level || 1, rank: '在线玩家',
        preferRoles: ['fighter', 'mage', 'support'],
        profile: { aggression: 0.55, protection: 0.5, greed: 0.5, preferRoles: ['fighter', 'mage', 'support'] },
      };
    }
    return null;
  }

  function roomMembers() {
    return room.slots.map(resolveSlot);
  }

  // 只能移动到空位。
  function roomMoveSlot(fromIndex, toIndex) {
    const from = Number(fromIndex);
    const to = Number(toIndex);
    if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < 0 || from >= room.slots.length || to >= room.slots.length) return false;
    if (from === to) return true;
    if (!room.slots[from] || room.slots[from].kind !== 'player') return false;
    if (room.slots[to]) return false;
    room.slots[to] = room.slots[from];
    room.slots[from] = null;
    bus.emit('room:changed');
    return true;
  }

  function roomSize() {
    return roomMembers().filter(Boolean).length;
  }

  function roomTeamId() {
    return room.teamId || firstTeamId();
  }

  // 返回指定队伍的 3 个位置（当前小队实时解析；其他小队返回留在那里的队友）。
  function roomTeamSlots(teamId){ 
    const activeId = roomTeamId();
    if (!teamId || teamId === activeId) return roomMembers();
    const saved = room.otherSlots[teamId] || [];
    return [0, 1, 2].map((index) => resolveSlot(saved[index] || null));
  }

  // 切换队伍 / 位置：只移动玩家自己，队友留在原队伍的位置上。
  function roomSwitchTeam(teamId, targetSlot) {
    const teams = roomTeams();
    if (!teamId || (teams.length && !teams.some((team) => team.id === teamId))) {
      return { ok: false, reason: '找不到这个小队' };
    }
    const slot = Number(targetSlot);
    if (!Number.isInteger(slot) || slot < 0 || slot > 2) return { ok: false, reason: '位置不存在' };
    const activeId = roomTeamId();
    const from = room.slots.findIndex((member) => member && member.kind === 'player');
    if (from < 0) return { ok: false, reason: '房间中没有玩家' };
    if (teamId === activeId) {
      if (from === slot) return { ok: true, slot };
      if (room.slots[slot]) return { ok: false, reason: '这个位置已经有人，不能换位' };
      room.slots[slot] = room.slots[from];
      room.slots[from] = null;
      bus.emit('room:changed');
      return { ok: true, slot, teamId: activeId };
    }
    if (room.slots.some(member => member?.kind === 'online') || roomPendingInviteCount()) {
      return { ok: false, reason: '联机组队或等待邀请时只能移动到本队空位' };
    }
    const previous = room.otherSlots[teamId];
    const nextSlots = [0, 1, 2].map((index) => (previous && previous[index] ? { ...previous[index] } : null));
    // 已有人或 AI 的位置不能被交换，只能进入明确的空位。
    if (nextSlots[slot]) return { ok: false, reason: '这个位置已经有人，不能换位' };
    nextSlots[slot] = { kind: 'player' };
    // 把当前小队的非玩家队友原地留下（玩家的旧位置留空）。
    room.otherSlots[activeId] = room.slots.map((member) => (
      member && member.kind !== 'player' ? { ...member } : null
    ));
    delete room.otherSlots[teamId];
    room.slots = nextSlots;
    room.teamId = teamId;
    const landing = slot;
    bus.emit('room:changed');
    return { ok: true, slot: landing, teamId };
  }

  function roomResetDefault() {
    const teamId = firstTeamId();
    const positions = teamId === roomTeamId() ? room.slots : (room.otherSlots[teamId] || []);
    const slot = [0, 1, 2].find(index => !positions[index] || positions[index].kind === 'player');
    if (slot == null) return { ok: false, reason: '默认小队已满' };
    return roomSwitchTeam(teamId, slot);
  }

  function roomFillAi() {
    const added = [];
    while (room.slots.includes(null)) {
      const result = roomAddAi();
      if (!result.ok) break;
      added.push(result.bot);
    }
    return added;
  }

  function leaveRoom() {
    for (const timer of social.timers.values()) clearTimeout(timer);
    social.timers.clear();
    Object.values(social.friends).forEach((entry) => {
      if (entry && (entry.invite === 'pending' || entry.invite === 'accepted')) {
        entry.invite = 'none';
        entry.note = '';
        if (entry.status === 'party') entry.status = 'online';
      }
    });
    room.slots = [{ kind: 'player' }, null, null];
    room.otherSlots = {};
    room.teamId = firstTeamId();
    room.pendingOnline = {};
    room.guestReady = false;
    bus.emit('friends:changed');
    bus.emit('room:changed');
  }

  // 让好友列表有点人气：偶尔有人上线、下线或进对局
  function socialTick() {
    const candidates = (DATA.FRIENDS || []).filter((friend) => {
      const rt = social.friends[friend.id];
      return rt && rt.invite !== 'pending' && rt.status !== 'party';
    });
    const friend = util.pick(candidates);
    if (!friend) return null;
    const rt = social.friends[friend.id];
    const roll = Math.random();
    let event = null;
    if (rt.status === 'offline') {
      if (roll < 0.45) { rt.status = 'online'; event = { type: 'online', friend }; }
    } else if (rt.status === 'ingame') {
      if (roll < 0.5) { rt.status = 'online'; event = { type: 'back', friend }; }
    } else if (rt.status === 'away') {
      if (roll < 0.4) { rt.status = 'online'; event = { type: 'back', friend }; }
    } else if (roll < 0.16) {
      rt.status = 'ingame'; event = { type: 'ingame', friend };
    } else if (roll < 0.24) {
      rt.status = 'offline'; event = { type: 'offline', friend };
    } else if (roll < 0.3) {
      rt.status = 'away'; event = { type: 'away', friend };
    }
    if (event) bus.emit('friends:changed');
    return event;
  }

  // rules modules retain a reference to the runtime Arena object. Extend it
  // with client state instead of replacing it after the rules have loaded.
  global.Arena = Object.assign(global.Arena || {}, {
    data: DATA,
    util,
    bus,
    storage,
    state,
    saveProfile,
    applyAccount,
    clearAccount,
    setPartner,
    partner,
    champion,
    champions,
    item,
    augment,
    city,
    BLUE_REWARDS,
    recordGame,
    recordRound,
    startMatchRecord,
    awardRoundPrestige,
    prestigeLevelOf,
    prestigeRewardForRank,
    normalizeRecord,
    resetRun,
    PLAYER_AVATAR, avatarFrameOf,
    modeOf,
    setMode,
    room,
    social,
    friendById,
    friendRuntime,
    roomSlotOfFriend,
    roomSlotOfOnline,
    roomSetOnlineReady,
    roomRemoveOnline, roomAcceptOnline,
    roomOnlineInvitePending,
    roomPendingInviteCount,
    roomFreeSlots,
    inviteOnlinePlayer,
    inviteFriend,
    roomAddAi,
    roomCycleAi,
    roomRemove,
    roomMembers,
    roomMoveSlot,
    roomTeamId,
    roomTeamSlots,
    roomSwitchTeam,
    roomResetDefault,
    roomSize,
    roomFillAi,
    leaveRoom,
    socialTick,
  });
})(window);

/* 2026-12-20：core.js 完成旧字段迁移（如 ultCostReduce → ultManaReduce、移除急速）后，
   重新以最终 mods 回写全部装备 stats，保证商店展示与实际购买结算永远一致。 */
(function resyncItemStatsAfterCoreMigrations() {
  const D = window.ArenaData;
  if (!D || typeof D.syncItemStatsWithMods !== 'function') return;
  const seen = new Set();
  const all = [
    ...Object.values(D.ITEM_BY_ID || {}),
    ...(D.ARENA_ITEMS || []),
    ...(D.PRISMATIC_ITEMS || []),
  ];
  all.forEach((item) => {
    if (!item || typeof item !== 'object' || seen.has(item)) return;
    seen.add(item);
    D.syncItemStatsWithMods(item);
  });
  D.ITEM_STATS_SYNCED_FROM_MODS = true;
})();
