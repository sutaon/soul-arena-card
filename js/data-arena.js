/* ==========================================================================
   斗魂牌局 · 斗魂竞技场规则数据
   赛程 / 战败扣血 / 海克斯位阶 / 棱彩装备 / 城邦常驻文案 / 擂台与中立单位
   手写数据文件：在 data-overrides.js 之后、core.js 之前加载。
   ========================================================================== */
(function (global) {
  'use strict';

  const D = global.ArenaData;
  const A = (path) => `assets/${path}`;

  /* ------------------------------------------------------------------------
     基础数值
     ---------------------------------------------------------------------- */
  const HP_START = 100;        // 队伍生命
  const START_GOLD = 500;      // 第 1 回合发放
  const MONEY_GOLD = 2500;     // 发钱回合发放（= 一件成装的售价）
  const LEGENDARY_ANVIL_PRICE = 2250; // 随机传奇装备铁砧，不等于直接购买单件装备的价格
  const PRISMATIC_ANVIL_PRICE = 4000; // 棱彩装备铁砧标价；第 2 回合按赛程免费发放
  const COMPLETED_PRICE = LEGENDARY_ANVIL_PRICE; // 旧接口兼容
  const PRISMATIC_SELL_PRICE = 2000;
  const STAT_ANVIL_PRICE = 750;
  const SHOP_MAX_ITEM_PRICE = 2500; // 当前地图数据中的传奇装备最高直接购买价
  const STARTER_PRICE = 500;   // 兼容旧版本价格常量
  const REVIVE_ROUNDS = 3;     // 本地牌局保留的队友复活规则
  const MAX_GUESTS = 2;        // 第 2、8 回合各选出一位主宾
  // 每次击杀由击杀者本人获得个人金币。
  const KILL_GOLD = 250;

  /* ------------------------------------------------------------------------
     属性锻造器：每名英雄自行购买 750 金币属性铁砧后，从三种属性中选择一项。
     ---------------------------------------------------------------------- */
  const FORGE_TIERS = {
    silver: { name: '白银锻造器', en: 'SILVER STAT ANVIL', gem: '◆', color: '#c8d6e5', color2: '#5f7388', weight: 0.66, desc: '三项白银属性中选择一项，永久加给一名英雄。' },
    gold: { name: '黄金锻造器', en: 'GOLD STAT ANVIL', gem: '❖', color: '#e6c15a', color2: '#8a6a24', weight: 0.27, desc: '三项黄金属性中选择一项，永久加给一名英雄。' },
    prismatic: { name: '棱彩碎片', en: 'PRISMATIC SHARD', gem: '✦', color: '#d59bff', color2: '#6f3fb0', weight: 0.07, desc: '购买属性锻体时有概率出现；棱彩碎片会永久强化一名英雄。' },
  };

  const FORGE_SHARDS = [
    // 白银：小幅固定属性（数值按斗魂竞技场属性锻造器的实际强度校准）
    { id: 'fs_ad', name: '锋刃碎片', tier: 'silver', mods: { ad: 12 }, desc: '攻击力 +<b>12</b>。' },
    { id: 'fs_ap', name: '奥术碎片', tier: 'silver', mods: { ap: 22 }, desc: '法术强度 +<b>22</b>。' },
    { id: 'fs_armor', name: '铁壁碎片', tier: 'silver', mods: { armor: 15 }, desc: '护甲 +<b>15</b>。' },
    { id: 'fs_mr', name: '抗法碎片', tier: 'silver', mods: { mr: 15 }, desc: '魔抗 +<b>15</b>。' },
    { id: 'fs_hp', name: '血肉碎片', tier: 'silver', mods: { hp: 120 }, desc: '最大生命 +<b>120</b>。' },
    { id: 'fs_as', name: '疾风碎片', tier: 'silver', mods: { hit: 6 }, desc: '命中率 +<b>6%</b>。' },
    // 黄金：中幅固定属性
    { id: 'fg_ad', name: '巨力碎片', tier: 'gold', mods: { ad: 26 }, desc: '攻击力 +<b>26</b>。' },
    { id: 'fg_ap', name: '秘法碎片', tier: 'gold', mods: { ap: 50 }, desc: '法术强度 +<b>50</b>。' },
    { id: 'fg_armor', name: '重甲碎片', tier: 'gold', mods: { armor: 30 }, desc: '护甲 +<b>30</b>。' },
    { id: 'fg_mr', name: '龙鳞碎片', tier: 'gold', mods: { mr: 30 }, desc: '魔抗 +<b>30</b>。' },
    { id: 'fg_hp', name: '龙血碎片', tier: 'gold', mods: { hp: 260 }, desc: '最大生命 +<b>260</b>。' },
    { id: 'fg_as', name: '风暴碎片', tier: 'gold', mods: { hit: 12 }, desc: '命中率 +<b>12%</b>。' },
    { id: 'fg_crit', name: '致命碎片', tier: 'gold', mods: { crit: 15 }, desc: '暴击率 +<b>15%</b>。' },
    // 棱彩：百分比 / 特殊收益
    { id: 'fp_omnivamp', name: '嗜血棱片', tier: 'prismatic', mods: { omnivamp: 12 }, desc: '全能吸血 +<b>12%</b>。' },
    { id: 'fp_gold', name: '来财碎片', tier: 'prismatic', mods: { roundEndGold: 500 }, desc: '立即获得 <b>500</b> 金币，之后每个赛事回合结束再获得 <b>500</b> 金币。' },
    { id: 'fp_care', name: '关爱包裹', tier: 'prismatic', mods: {}, goldPerLoss: 500, desc: '领取时按队伍累计战败场次结算，每场一次性获得 <b>500</b> 金币。' },
    { id: 'fp_hp', name: '巨躯棱片', tier: 'prismatic', mods: { hpPct: 10 }, desc: '最大生命 +<b>10%</b>。' },
    { id: 'fp_armorpen', name: '破甲棱片', tier: 'prismatic', mods: { armorPenPct: 15 }, desc: '护甲穿透 +<b>15%</b>。' },
    { id: 'fp_magicpen', name: '法穿棱片', tier: 'prismatic', mods: { magicPenPct: 15 }, desc: '法术穿透 +<b>15%</b>。' },
    { id: 'fp_ad', name: '战意棱片', tier: 'prismatic', mods: { adPct: 15 }, desc: '攻击力 +<b>15%</b>。' },
    { id: 'fp_as', name: '迅捷棱片', tier: 'prismatic', mods: { asPct: 25 }, desc: '攻击速度 +<b>25%</b>。' },
  ];
  const FORGE_BY_ID = {};
  FORGE_SHARDS.forEach((shard) => { FORGE_BY_ID[shard.id] = shard; });

  // 只在付费锻体时单独抽取，数值保存在本次选项中，重开商店不会重掷。
  const FORGE_BLADE = {
    id: 'forge_blade', name: '碎片之刃', tier: 'prismatic',
    icon: A('forge-blade.svg'),
    chance: 0.20, // 每次付费锻体独立判定，不改变常规棱彩碎片的权重
    desc: '按领取时的比例永久提高全部战斗属性。此后无法购买装备，仍可锻体和购买消耗品。不占装备栏，无法出售。',
  };
  FORGE_BY_ID.fp_amp = {
    id: 'fp_amp', name: '属性增幅碎片', tier: 'prismatic', mods: {},
    desc: '获得碎片之刃，永久提高全部战斗属性 20%–100%，此后不能购买装备。',
  };

  const JUICES = [
    {
      id: '2142', name: '威能饮品', cost: 500, icon: A('items/2142.png'),
      desc: '战斗开始时自动激活。下个对战回合获得 30 点法术强度和额外 10% 法术强度，或 18 点攻击力和额外 10% 攻击力。每回合可购买一份。',
      choices: {
        ap: { label: '法术强度', mods: { ap: 30, apPct: 10 } },
        ad: { label: '攻击力', mods: { ad: 18, adPct: 10 } },
      },
    },
    {
      id: '2143', name: '活力饮品', cost: 500, icon: A('items/2143.png'),
      desc: '战斗开始时自动激活。下个对战回合获得 300 点生命值和额外 10% 生命值。每回合可购买一份。',
      mods: { hp: 300, hpPct: 10 },
    },
  ];
  const JUICE_BY_ID = {};
  JUICES.forEach((juice) => { JUICE_BY_ID[juice.id] = juice; });

  /* 固定药剂栏：每回合战备阶段用个人金币补满，进入战斗后无论轮到谁行动都可使用。
     每回合重置库存，避免跨回合囤积；固定共 4 格（生命 ×2、法力 ×2）。 */
  const POTIONS = {
    health: {
      id: 'health', name: '生命药剂', icon: A('items/2003.png'),
      cost: 150, max: 2, healPct: 0.30,
      desc: '立即回复 30% 最大生命值。不消耗行动，不属于自己回合也可使用。',
    },
    mana: {
      id: 'mana', name: '法力药剂', icon: A('items/2142.png'),
      cost: 100, max: 2, restorePct: 0.35,
      desc: '立即回复 35% 最大法力值。不消耗行动，不属于自己回合也可使用。',
    },
  };
  const POTION_SLOTS = ['health', 'health', 'mana', 'mana'];
  const POTION_ORDER = ['health', 'mana'];
  const SECONDS_PER_ROUND = 10;

  // Arena 败场伤害，队伍生命归零即淘汰。
  const LOSS_TABLE = [[4, 15], [8, 20], [12, 30], [16, 35], [20, 45], [Infinity, 55]];
  function lossFor(round) {
    for (let i = 0; i < LOSS_TABLE.length; i += 1) {
      if (round <= LOSS_TABLE[i][0]) return LOSS_TABLE[i][1];
    }
    return HP_START;
  }

  /* ------------------------------------------------------------------------
     六队三人赛程。以 26.9 的 3×6 赛程为底，并覆盖 26.13 对第 15 回合的后续修改。
     ---------------------------------------------------------------------- */
  const SCHEDULE = {
    1: { augment: true, gold: START_GOLD, shop: 'anvils', battle: true },
    2: { vote: true, prismatic: true, shop: 'anvils', battle: true },
    3: { augment: true, shop: 'anvils', battle: true },
    4: { gold: MONEY_GOLD, shop: 'anvils', battle: true },
    5: { augment: true, shop: 'anvils', battle: true },
    6: { gold: MONEY_GOLD, shop: 'anvils', battle: true },
    7: { augment: true, shop: 'anvils', battle: true },
    8: { vote: true, craft: true, shop: 'anvils', battle: true },
    9: { gold: MONEY_GOLD, shop: 'anvils', battle: true },
    10: { augment: true, shop: 'anvils', battle: true },
    11: { gold: MONEY_GOLD, shop: 'anvils', battle: true },
    12: { augment: true, shop: 'anvils', battle: true },
    13: { gold: MONEY_GOLD, shop: 'anvils', battle: true },
    14: { augment: true, shop: 'anvils', battle: true },
    15: { augment: true, shop: 'anvils', battle: true },
  };
  const TAIL = [{ augment: true, shop: 'anvils', battle: true }];

  const ROUND_LEVELS = [3, 5, 7, 9, 11, 12, 13, 14, 15, 16, 17, 18];

  // 补给商店已经从战备流程里独立出去（由界面上的商店面板随时打开），
  // 所以 steps 只保留真正的流程步骤；plan.shop 仍表示本回合商店开放。
  const STEP_ORDER = ['city', 'craft', 'augment', 'match', 'next'];

  function roundPlan(round) {
    const n = Math.max(1, Math.round(Number(round) || 1));
    const base = SCHEDULE[n] || TAIL[(n - 16) % TAIL.length];
    const plan = { round: n, battle: false };
    Object.keys(base).forEach((key) => { plan[key] = base[key]; });
    plan.steps = [];
    if (plan.vote) plan.steps.push('city');
    if (plan.craft) plan.steps.push('craft');
    if (plan.augment) plan.steps.push('augment');
    if (plan.prismatic) plan.steps.push('prismatic');
    plan.steps.push(plan.battle ? 'match' : 'next');
    plan.title = [];
    if (plan.augment) plan.title.push('海克斯');
    if (plan.vote) plan.title.push('主宾投票');
    if (plan.craft) plan.title.push('锻体制作');
    if (plan.prismatic) plan.title.push('棱彩装备铁砧');
    if (plan.gold) plan.title.push('发钱');
    plan.level = ROUND_LEVELS[Math.min(n, ROUND_LEVELS.length) - 1] || 18;
    plan.levelUp = n === 1 ? 3 : plan.level > (ROUND_LEVELS[Math.min(n - 1, ROUND_LEVELS.length) - 1] || 18);
    plan.title.push(`英雄等级 Lv.${plan.level}`);
    plan.title.push(plan.battle ? '对战' : '休整');
    return plan;
  }

  const STEP_META = {
    city: {
      label: '主宾', en: 'GUEST OF HONOR', title: '主宾投票', kicker: 'GUEST OF HONOR',
      sub: '第 2、8 回合由存活参赛者投票。系统随机抽取一张已投出的票，票数越多的主宾被选中的概率越高。',
      next: '确认投票',
    },
    craft: {
      label: '制作', en: 'CRAFT', title: '锻体制作回合', kicker: 'CRAFTING ROUND',
      sub: '选定方案后无法更换。选择棱彩属性铁砧可从三块棱彩碎片中领取一块。',
      next: '完成制作',
    },
    augment: {
      label: '海克斯', en: 'AUGMENT', title: '海克斯强化', kicker: 'HEXTECH AUGMENT',
      sub: '位阶与选项由系统决定；强化只会加给你操控的英雄。',
      next: '确认强化',
    },
    prismatic: {
      label: '棱彩', en: 'PRISMATIC', title: '棱彩装备', kicker: 'PRISMATIC ITEMS',
      sub: '每名英雄获得一次棱彩装备选择。选中的装备占用一个装备栏位。',
      next: '确认装备',
    },
    shop: {
      label: '补给', en: 'SUPPLY', title: '装备补给', kicker: 'GOLD & GEAR',
      sub: '仅用你的个人金币购买装备或属性锻造器，未使用的金币留到下一回合。',
      next: '完成购买',
    },
    match: {
      label: '对战', en: 'BATTLE', title: '本场对手', kicker: 'NEXT MATCH',
      sub: '战败不会直接淘汰，而是按回合数扣除队伍生命；生命扣完才出局。',
      next: '进入斗魂擂台',
    },
    next: {
      label: '休整', en: 'REST', title: '回合休整', kicker: 'ROUND BREAK',
      sub: '本回合没有战斗。检查阵容后进入下一回合。',
      next: '进入下一回合',
    },
  };

  /* ------------------------------------------------------------------------
     海克斯位阶
     ---------------------------------------------------------------------- */
  const TIERS = {
    silver: { name: '白银', en: 'SILVER', color: '#c8d6e5', color2: '#5f7388', gem: '◆', desc: '稳健的小幅强化，适合把基础打扎实。' },
    gold: { name: '黄金', en: 'GOLD', color: '#e6c15a', color2: '#8a6a24', gem: '❖', desc: '改变打法的强化，强度与泛用性更上一层。' },
    prismatic: { name: '棱彩', en: 'PRISMATIC', color: '#d59bff', color2: '#6f3fb0', gem: '✦', desc: '强力而夸张的强化，能把一套构筑直接盘活。' },
  };
  // AI 队伍的位阶偏好（随回合推进）
  function tierWeights(round) {
    if (round <= 1) return { silver: 0.6, gold: 0.4, prismatic: 0 };
    if (round <= 3) return { silver: 0.35, gold: 0.5, prismatic: 0.15 };
    if (round <= 6) return { silver: 0.15, gold: 0.5, prismatic: 0.35 };
    return { silver: 0.05, gold: 0.35, prismatic: 0.6 };
  }

  /* ------------------------------------------------------------------------
     棱彩装备（第二回合由系统发放，占装备格并可出售）
     ---------------------------------------------------------------------- */
  // 地图 30 的棱彩成装。原素材只区分起始鞋和成装，用装备 ID 划分池，避免因价格变化混入传奇装备。
  const PRISMATIC_IDS = new Set([
    '226630', '226693', '443054', '443055', '443056', '443058', '443059', '443060',
    '443061', '443062', '443063', '443064', '443069', '443079', '443081', '443083',
    '443090', '443193', '444636', '444637', '444644', '446632', '446656', '446667',
    '446671', '446691', '447100', '447101', '447102', '447103', '447104', '447105',
    '447106', '447107', '447108', '447109', '447110', '447112', '447113', '447114',
    '447115', '447116', '447118', '447119', '447120', '447121', '447122', '447123',
  ]);
  const PRISMATIC_ITEMS = (D.ARENA_ITEMS || []).filter((item) => PRISMATIC_IDS.has(item.id));
  PRISMATIC_ITEMS.forEach((item) => {
    item.tier = 'prismatic';
    item.sell = PRISMATIC_SELL_PRICE;
  });
  const PRISMATIC_BY_ID = Object.fromEntries(PRISMATIC_ITEMS.map((item) => [item.id, item]));

  /* ------------------------------------------------------------------------
     召唤师技能牌：由雪球类海克斯（mods.summonerCard）每回合免费发到手中。
     - 卡牌结构沿用普通技能牌，额外字段 summoner / freeAction / oncePerRound 供战斗与界面区分；
     - 不进入抽牌堆、不消耗能量、不占「每回合 2 张技能牌」上限；
     - random_summoner 不直接出现在手牌：每回合注入时从 randomPool 里随机挑一张真正的召唤师技能。
     ---------------------------------------------------------------------- */
  const SUMMONER_CARDS = {
    snowball: {
      id: 'snowball', key: 'S', name: '雪球', icon: A('augments/1334.png'), cost: 0,
      type: 'attack', target: 'enemy', summoner: true, freeAction: true, oncePerRound: true,
      dmg: { base: [90], ap: 0.6, type: 'magic' },
      desc: '造成 <b>90</b> 点魔法伤害（+<b>60%</b> 法术强度），并施加 <b>1</b> 层虚弱。',
      effects: [{ type: 'status', status: 'weak', stacks: 1, target: 'enemy' }],
    },
    giant_snowball: {
      id: 'giant_snowball', key: 'S', name: '巨型雪球', icon: A('augments/1329.png'), cost: 0,
      type: 'attack', target: 'enemy', summoner: true, freeAction: true, oncePerRound: true,
      dmg: { base: [150], ap: 0.8, type: 'magic' },
      desc: '造成 <b>150</b> 点魔法伤害（+<b>80%</b> 法术强度），并晕眩目标 <b>1</b> 回合。',
      effects: [{ type: 'status', status: 'stun', stacks: 1, target: 'enemy' }],
    },
    holy_snowball: {
      id: 'holy_snowball', key: 'S', name: '神圣雪球', icon: A('augments/1392.png'), cost: 0,
      type: 'attack', target: 'enemy', summoner: true, freeAction: true, oncePerRound: true,
      dmg: { base: [70], ap: 0.4, type: 'magic' },
      shield: { base: [60], target: 'self' },
      desc: '造成 <b>70</b> 点魔法伤害（+<b>40%</b> 法术强度），并为自己提供 <b>60</b> 点护盾。',
      effects: [],
    },
    // 以下为其它明确「获得召唤师技能牌 / 新技能」的海克斯对应的可释放技能。
    blade_waltz: {
      id: 'blade_waltz', key: 'S', name: '利刃华尔兹', icon: A('augments/6.png'), cost: 0,
      type: 'attack', target: 'enemy', summoner: true, freeAction: true, oncePerRound: true,
      dmg: { base: [35], type: 'physical', hits: 4 },
      desc: '化作刀光连续斩击 <b>4</b> 次，每次造成 <b>35</b> 点物理伤害。',
      effects: [],
    },
    castle: {
      id: 'castle', key: 'S', name: '王车易位', icon: A('augments/12.png'), cost: 0,
      type: 'guard', target: 'self', summoner: true, freeAction: true, oncePerRound: true,
      desc: '与友军共享增益：所有友军获得 <b>60</b> 点护盾，你获得 <b>15%</b> 伤害减免，持续 <b>1</b> 回合。',
      effects: [
        { type: 'shield', target: 'allAllies', amount: 60 },
        { type: 'buff', stat: 'dmgReducePct', amount: 15, turns: 1 },
      ],
    },
    frozen_ground: {
      id: 'frozen_ground', key: 'S', name: '冰封地基', icon: A('augments/40.png'), cost: 0,
      type: 'control', target: 'allEnemies', summoner: true, freeAction: true, oncePerRound: true,
      desc: '使所有敌人迟滞 <b>1</b> 回合，并为自己提供 <b>20</b> 点护甲，持续 <b>1</b> 回合。',
      effects: [
        { type: 'status', status: 'slow', stacks: 1, target: 'allEnemies' },
        { type: 'buff', stat: 'armor', amount: 20, turns: 1 },
      ],
    },
    warmup: {
      id: 'warmup', key: 'S', name: '热身动作', icon: A('augments/93.png'), cost: 0,
      type: 'utility', target: 'self', summoner: true, freeAction: true, oncePerRound: true,
      desc: '本回合你每打出一张牌，造成的伤害提高 <b>4%</b>（可叠加）。',
      effects: [{ type: 'buff', stat: 'dmgAmp', amount: 0.04, turns: 1 }],
    },
    poltergeist: {
      id: 'poltergeist', key: 'S', name: '吵闹鬼', icon: A('augments/1347.png'), cost: 0,
      type: 'guard', target: 'self', summoner: true, freeAction: true, oncePerRound: true,
      desc: '同时获得屏障与幽灵疾步：为自己提供 <b>60</b> 点护盾，受到的伤害降低 <b>20%</b>，持续 <b>1</b> 回合。',
      effects: [
        { type: 'shield', target: 'self', amount: 60 },
        { type: 'buff', stat: 'dmgReducePct', amount: 20, turns: 1 },
      ],
    },
    dodge: {
      id: 'dodge', key: 'S', name: '闪避', icon: A('augments/1348.png'), cost: 0,
      type: 'utility', target: 'self', summoner: true, freeAction: true, oncePerRound: true,
      desc: '获得一张闪避牌：受到的伤害降低 <b>30%</b>，持续 <b>1</b> 回合，并抽 <b>1</b> 张牌。',
      effects: [
        { type: 'buff', stat: 'dmgReducePct', amount: 30, turns: 1 },
        { type: 'draw', amount: 1 },
      ],
    },
    growth_spurt: {
      id: 'growth_spurt', key: 'S', name: '生机迸发', icon: A('augments/1401.png'), cost: 0,
      type: 'control', target: 'allEnemies', summoner: true, freeAction: true, oncePerRound: true,
      desc: '体型暴涨：回复 <b>20%</b> 最大生命值，并眩晕所有敌人 <b>1</b> 回合。',
      effects: [
        { type: 'status', status: 'stun', stacks: 1, target: 'allEnemies' },
        { type: 'heal', target: 'self', scale: { hp: 0.2 } },
      ],
    },
    // 不直接进手牌：注入时从 randomPool 随机替换为上面的召唤师技能之一。
    random_summoner: {
      id: 'random_summoner', key: 'S', name: '随机召唤师技能', icon: A('augments/223.png'), cost: 0,
      type: 'attack', target: 'enemy', summoner: true, freeAction: true, oncePerRound: true,
      randomPool: ['snowball', 'giant_snowball', 'holy_snowball', 'blade_waltz', 'castle', 'frozen_ground', 'warmup', 'poltergeist', 'dodge', 'growth_spurt'],
      desc: '每回合随机获得一个召唤师技能牌（雪球、王车易位、冰封地基、利刃华尔兹等）。',
      effects: [],
    },
  };
  const SUMMONER_CARD_IDS = Object.keys(SUMMONER_CARDS);

  /* 海克斯 → 召唤师技能牌：保留原 mods，只额外挂上 summonerCard 字段。
     （每回合开始由 battle 的 beginTurn 注入一张对应召唤师技能牌） */
  const SUMMONER_AUGMENT_CARDS = {
    aug_6: 'blade_waltz',        // 利刃华尔兹
    aug_12: 'castle',            // 王车易位
    aug_40: 'frozen_ground',     // 冰封地基
    aug_93: 'warmup',            // 热身动作
    aug_123: 'random_summoner',  // 召唤师峡谷的轮盘
    aug_176: 'snowball',         // 雪球大战！
    aug_223: 'random_summoner',  // 召唤师革新
    aug_1329: 'giant_snowball',  // 史上最大雪球
    aug_1334: 'snowball',        // 升级：雪球
    aug_1342: 'snowball',        // 雪球扭蛋机
    aug_1347: 'poltergeist',     // 吵闹鬼
    aug_1348: 'dodge',           // 闪闪现现（第二张闪避牌）
    aug_1392: 'holy_snowball',   // 神圣雪球
    aug_1401: 'growth_spurt',    // 生机迸发
  };
  Object.keys(SUMMONER_AUGMENT_CARDS).forEach((augId) => {
    const aug = D.AUGMENT_BY_ID ? D.AUGMENT_BY_ID[augId] : null;
    if (!aug) return;
    const cardId = SUMMONER_AUGMENT_CARDS[augId];
    const card = SUMMONER_CARDS[cardId];
    aug.mods = Object.assign({}, aug.mods, { summonerCard: cardId });
    // 「热身动作」改为每回合免费发的召唤师技能牌，不再额外塞进牌组，避免重复出现两张。
    if (cardId === 'warmup') delete aug.mods.extraCard;
    if (card) {
      aug.desc = `${aug.desc}<br><b>召唤师技能</b>：每回合额外获得一张可免费释放的召唤师技能牌【${card.name}】。`;
    }
  });

  /* ------------------------------------------------------------------------
     第三批官方海克斯规则覆盖：
     - 位移魔术：进入虚无空间并召唤带嘲讽的自身复制人（无法攻击）
     - 防护面纱：每回合开始生成护盾抵挡技能伤害
     - 逃跑计划：血量低于 35% 时获得巨额护盾
     - 升级：XX 类海克斯：必须装备对应成装才会生效
     ---------------------------------------------------------------------- */
  const AUGMENT_RULE_OVERRIDES = {
    aug_43: () => {
      const aug = D.AUGMENT_BY_ID.aug_43;
      if (!aug) return;
      aug.mods = { voidClone: true };
      aug.triggers = [];
      aug.desc = '战斗开始时你进入<b>虚无空间</b>，并召唤一个拥有你全部属性的复制人：复制人无法攻击，但带有<b>嘲讽</b>，敌人必须优先攻击它。';
    },
    aug_1034: () => {
      const aug = D.AUGMENT_BY_ID.aug_1034;
      if (!aug) return;
      aug.desc = '每回合开始时生成 <b>30</b> 点护盾，用来抵挡技能伤害；你的护盾效果提高 <b>8%</b>。';
      (aug.triggers || []).forEach((trigger) => {
        if (trigger.on === 'roundStart') (trigger.effects || []).forEach((effect) => { effect.amount = 30; });
      });
    },
    aug_1333: () => {
      const aug = D.AUGMENT_BY_ID.aug_1333;
      if (!aug) return;
      aug.mods = Object.assign({}, aug.mods, { escapePlan: { below: 0.35, shieldPct: 0.4 } });
      aug.triggers = [];
      aug.desc = '获得 <b>60</b> 点最大生命；生命值首次降至 <b>35%</b> 以下时，获得相当于 <b>40%</b> 最大生命值的巨额护盾，持续到战斗结束。';
    },
    // 2026-12-20 回蓝改版：每回合固定回蓝按新回蓝量级重标（原 1 旧能量 +100 法力 → +20 法力）。
    aug_311: () => {
      const aug = D.AUGMENT_BY_ID.aug_311;
      if (!aug) return;
      delete aug.mods.roundEnergy;
      aug.mods.roundMana = -20;
      aug.desc = aug.desc.replace(/每回合获得的能量减少 <b>1<\/b> 点|每回合获得的法力回复减少 <b>100<\/b> 点/,
        '每回合获得的法力回复减少 <b>20</b> 点');
    },
    aug_45: () => {
      const aug = D.AUGMENT_BY_ID.aug_45;
      if (!aug) return;
      delete aug.mods.roundEnergy;
      aug.mods.roundMana = 20;
      aug.desc = aug.desc.replace(/每回合额外获得 <b>1<\/b> 点能量|每回合额外获得 <b>100<\/b> 点法力/,
        '每回合额外获得 <b>20</b> 点法力');
    },
    aug_123: () => {
      const aug = D.AUGMENT_BY_ID.aug_123;
      if (!aug) return;
      delete aug.mods.roundEnergy;
      aug.mods.roundMana = 20;
      aug.desc = aug.desc.replace(/获得 <b>1<\/b> 点能量|获得 <b>100<\/b> 点法力/, '获得 <b>20</b> 点法力');
    },
    aug_2123: () => {
      const aug = D.AUGMENT_BY_ID.aug_2123;
      if (!aug) return;
      delete aug.mods.roundEnergy;
      aug.mods.roundMana = 20;
      aug.desc = aug.desc.replace(/额外获得 <b>1<\/b> 点能量|额外获得 <b>100<\/b> 点法力/, '额外获得 <b>20</b> 点法力');
    },
  };
  Object.keys(AUGMENT_RULE_OVERRIDES).forEach((augId) => AUGMENT_RULE_OVERRIDES[augId]());

  /* 「升级：XX」需要持有对应成装才生效：数据侧绑定所需装备 id，战斗侧读取 requiresItem。 */
  const UPGRADE_AUGMENT_ITEMS = {
    aug_1411: '荆棘之甲',
    aug_2157: '死亡之舞',
    aug_2140: '贪欲九头蛇',
    aug_2143: '焚天',
    aug_3150: '风暴狂涌',
    aug_7007: '冥火之拥',
    aug_7009: '激发之匣',
    aug_1340: '米凯尔的祝福',
    aug_1379: '花晓之剑',
  };
  Object.keys(UPGRADE_AUGMENT_ITEMS).forEach((augId) => {
    const aug = D.AUGMENT_BY_ID[augId];
    if (!aug) return;
    const itemName = UPGRADE_AUGMENT_ITEMS[augId];
    const item = Object.values(D.ITEM_BY_ID || {}).find((entry) => entry && entry.name === itemName);
    if (!item) return;
    aug.requiresItem = item.id;
    aug.desc = `${aug.desc}<br><b>需求</b>：装备【${item.name}】。`;
  });

  /* ------------------------------------------------------------------------
     主宾：官方投票池与规则说明
     城邦地区是符文之地背景资料，斗魂竞技场使用主宾规则，不使用地区属性。
     地图、位移與空间机制保留原规则说明，不转换成卡牌属性。
     ---------------------------------------------------------------------- */
  const GUEST_RULES = {
    poppy: { title: '正义持有者', rounds: [2], desc: '投票通过时，所有存活队伍立刻为每位英雄补上一件适配的棱彩装备；本局不再额外发放棱彩装备铁砧。' },
    atakhan: { title: '绝对杀戮', rounds: [2, 8], desc: '队伍每累计击杀 3 / 6 / 9 / 12 / 15 名敌方英雄，依次触发：全队白银属性锻造器 → 全队棱彩属性锻造器 → 全队海克斯等级 +1 → 每位英雄 500 金币 → 全队伤害 +15%。击败两连胜以上的队伍（最近两场）击杀数 +2，加快进度。' },
    fiddlesticks: { title: '无害的稻草人', rounds: [2, 8], desc: '每次选择海克斯时，额外附带一个随机效果：+200 金币、攻击力 +8、法术强度 +12、最大生命 +80、护甲与魔抗 +6、暴击率 +4%、闪避率 +3% 或命中率 +4%（由该英雄永久获得）。' },
    evelynn: { title: '轻轻一抛', rounds: [2], desc: '投票通过时，所有存活队伍的生命值降至最多 75 点（只降不升）；此后每次海克斯强化阶段可进行两次三选一：先出现三枚同阶选项，选定后再出现三枚新的同阶选项，共获得两枚海克斯。' },
    ornn: { title: '炉乡之神', rounds: [2], desc: '第 2 回合起，每逢偶数回合在商店开放奥恩熔炉：3 件棱彩装备，首件 2750 金币，每购买一件后续价格 +500 金币，下一回合刷新货架。' },
    shaco: { title: '绝对混乱', rounds: [2], desc: '海克斯选项不受当前位阶限制，可混合出现白银、黄金或棱彩位阶。' },
    tahmkench: { title: '黑暗交易', rounds: [2], desc: '备战期每 3 回合可进行一次恶魔交易：队伍生命高于 8 时支付 8 点队伍生命，换取每位英雄 500 金币或一件随机属性锻造器。' },
    kayle: { title: '神圣飞升', rounds: [2], desc: '投票通过时，所有存活队伍获得一次免于战败扣血的护佑。护佑被打破（挡下战败）时按守护时长结算奖励：满 2 回合每位英雄 500 金币，满 6 回合全队黄金属性锻造器，满 10 回合随机海克斯等级 +2。' },
    hwei: { title: '空白画布', rounds: [2], desc: '每次选择海克斯时，额外附带一项随机属性加成：攻击力 +5、法术强度 +8、最大生命 +60、护甲与魔抗 +4、暴击率 +3%、闪避率 +2% 或命中率 +3%（由该英雄永久获得）。' },
    nilah: { title: '欢欣愉悦', rounds: [2], desc: '传奇装备价格降低 500 金币；处于连胜状态时，每回合额外获得 1 次商店免费刷新。' },
    yone: { title: '内心恶魔', rounds: [2], desc: '选择路线：恶魔路线每经过 1 回合全队伤害 +2%（最多 +16%）；猎手路线每赢下 1 场战斗全队伤害 +4%（最多 +20%）。' },
    locke: { title: '灵魂解放', rounds: [2], desc: '每轮海克斯选项中出现一枚高一阶的破碎强化，可直接领取。它两次战败后会碎裂为属性锻造器；若在碎裂前赢下三场战斗，则恢复完整并提升 1 级。' },
    garen: { title: '坚忍不拔', rounds: [8], desc: '投票通过时，队伍生命不高于 50 的队伍回复 20 点队伍生命（不超过上限 100）。' },
    swain: { title: '恶魔升华', rounds: [8], desc: '存活队伍只剩半数（3 支）时，所有存活队伍每位英雄获得一枚棱彩属性锻造器（每局一次）。' },
    vayne: { title: '猎手工具', rounds: [8], desc: '选择一件猎手工具：猎手弩箭（全队伤害 +12%）、穿甲重矢（全队护甲与法术穿透 +15%）或悬赏令（每次击杀额外获得 150 金币）。' },
    kindred: { title: '死亡与重生', rounds: [8], desc: '选择路线：狼灵路线对生命低于 35% 的敌人伤害 +25%；羊灵路线在队伍生命首次归零时复活并回复至 15 点（每局一次）。' },
    jarvaniv: { title: '沉重王冠', rounds: [8], desc: '存活队伍中生命值最低的队伍（并列取编号靠前者）获得王冠：全队造成伤害 +15%、受到伤害 -15%；王冠随最低生命队伍变化自动转移。' },
    thresh: { title: '暗影乘客', rounds: [8], desc: '每名英雄每场战斗首次受到致命伤害时接住暗影灯笼：回复至 25% 最大生命，并获得 15% 最大生命护盾，继续战斗。' },
    katarina: { title: '贪欲之舞', rounds: [8], desc: '第 4 回合后，每轮海克斯选项额外出现一枚高一阶的贪欲强化；选择它需要牺牲当前位阶最低的一枚已有强化。' },
    lux: { title: '德玛西亚之光', rounds: [8], desc: '每次战败积攒 1 层光辉（最多 5 层），每层让全队开战时获得 5% 最大生命护盾；赢下一场战斗后层数清零。' },
    ivern: { title: '森林供养', rounds: [8], desc: '每次战败后竞技场生长 1 片草丛（最多 5 片，不会消失），每片草丛让全队开战时获得 5% 最大生命护盾。' },
    annie: { title: '火焰之环', rounds: [8], desc: '每回合结束时火焰之环收缩，对所有存活英雄造成真实伤害：第 1 回合为 2% 最大生命，此后每回合 +0.5%，最高 6%。' },
    taric: { title: '无畏先锋', rounds: [8], desc: '选择庇护方式：无敌壁垒——每 3 回合获得 1 层壁垒（最多 2 层），抵挡一次致命伤害并回复至 25% 生命、获得 10% 最大生命护盾；守护圣盾——全队每场战斗开始获得 12% 最大生命护盾。' },
    nocturne: { title: '黑暗', rounds: [8], desc: '黑暗笼罩牌局：全队闪避率 +12%、命中率 +10%、护甲穿透 +10% 与法术穿透 +10%。' },
    morgana: { title: '受折磨的暗影', rounds: [8], desc: '任意英雄阵亡时化作受折磨的暗影，对其敌方全体存活英雄造成 5% 最大生命魔法伤害。' },
    senna: { title: '幽魂行者', rounds: [8], desc: '全队每场战斗开始获得 8% 最大生命护盾；每名英雄每场战斗首次施放技能牌时，返还该牌的 法力消耗。' },
  };
  const GUESTS_BY_ROUND = {
    2: ['poppy', 'atakhan', 'fiddlesticks', 'evelynn', 'ornn', 'shaco', 'tahmkench', 'kayle', 'hwei', 'nilah', 'yone', 'locke'],
    8: ['garen', 'swain', 'vayne', 'kindred', 'jarvaniv', 'thresh', 'katarina', 'lux', 'ivern', 'annie', 'taric', 'nocturne', 'morgana', 'senna', 'atakhan', 'fiddlesticks'],
  };
  const GUEST_COLORS = ['#bd6d4f', '#7d68cf', '#d0a649', '#63a89e', '#d7688a', '#4a90d9'];
  const GUEST_ART_FALLBACK = {
    atakhan: { name: '阿塔坎', alias: 'ATAKHAN', splash: 'assets/guests/atakhan.jpg', portrait: 'assets/guests/atakhan_icon.png' },
    locke: { name: '洛克', alias: 'LOCKE', splash: '', portrait: '' },
  };
  const GUESTS = Array.from(new Set(Object.values(GUESTS_BY_ROUND).flat())).map((champId, index) => {
    const champion = D.CHAMPIONS[champId] || {};
    const fallback = GUEST_ART_FALLBACK[champId] || {};
    const rule = GUEST_RULES[champId];
    if (!rule) return null;
    const icon = champion.portrait || fallback.portrait || '';
    return {
      id: `guest_${champId}`, champId, name: champion.name || fallback.name || '未知主宾',
      en: champion.alias || fallback.alias || String(champId || '').toUpperCase(),
      subtitle: rule.title, color: GUEST_COLORS[index % GUEST_COLORS.length],
      color2: '#201b28', glyph: icon ? '✦' : '✦', art: champion.splash || fallback.splash || A('maps/reckoner-arena.jpg'),
      icon, vote: '主宾规则', rounds: rule.rounds.slice(),
      desc: rule.desc, effectDescription: rule.desc,
      mods: {},
    };
  }).filter(Boolean);
  const GUEST_BY_ID = Object.fromEntries(GUESTS.map((guest) => [guest.id, guest]));
  Object.keys(GUESTS_BY_ROUND).forEach((round) => {
    GUESTS_BY_ROUND[round] = GUESTS_BY_ROUND[round]
      .map((champId) => `guest_${champId}`)
      .filter((guestId) => GUEST_BY_ID[guestId]);
  });
  // 仅为旧档案读取提供空映射。地区属性不参与斗魂竞技场战斗。
  const CITY_ARENA = {};

  /* ------------------------------------------------------------------------
     擂台：每场战斗随机一座，与城邦投票相互独立；neutral = 'flower' 的擂台会刷新能量花卉
     cityId 只用来取该擂台的城邦原画与标识
     ---------------------------------------------------------------------- */
  const ARENA_MAPS = [
    { id: 'ancestral', name: '先祖树林', cityId: 'ionia', art: A('maps/ancestral-woods.jpg'), neutral: 'flower', note: '粉樱覆盖的环形擂台。' },
    { id: 'oasis', name: '沙漠绿洲', cityId: 'shurima', art: A('maps/desert-oasis.jpg'), neutral: 'flower', note: '沙海中央的绿洲竞技场。' },
    { id: 'frost', name: '霜冻灌木丛', cityId: 'freljord', art: A('maps/frostbite-thicket.jpg'), neutral: null, note: '漂浮在寒云中的冰霜擂台。' },
    { id: 'magma', name: '熔岩裂隙', cityId: 'noxus', art: A('maps/magma-chamber.jpg'), neutral: null, note: '暗岩与熔火环绕的斗场。' },
    { id: 'koi', name: '锦鲤池', cityId: 'ionia', art: A('maps/koi-pond.jpg'), neutral: 'flower', note: '庭园、锦鲤池与巨型莲花构成的双环擂台。' },
    { id: 'reckoner', name: '裁决者竞技场', cityId: 'noxus', art: A('maps/reckoner-arena.jpg'), neutral: null, note: '沙地与观众席围成的角斗场。' },
    { id: 'petricite', name: '石英林', cityId: 'demacia', art: A('maps/petricite-grove.jpg'), neutral: null, note: '石英石柱围绕的德玛西亚擂台。' },
  ];
  /* ------------------------------------------------------------------------
     能量花卉（中立单位）
     普通攻击可以打花：回复最大生命、获得护盾（持续到本回合结束），并且返还这次普通攻击。
     花卉共有 hpMax 格，打空后经过 regrow 个战斗回合重新绽放；每名英雄每次绽放只能汲取一次。
     ---------------------------------------------------------------------- */
  const FLOWER = {
    name: '能量花卉', hpMax: 3, healPct: 0.06, shieldPct: 0.08, mana: 100, regrow: 3, hitPerHero: 1,
    desc: '普通攻击能量花卉：回复 6% 最大生命，获得 8% 最大生命的护盾（持续到回合结束），回复 100 法力，并返还这次普通攻击。花卉共 3 格，打空后 3 个战斗回合后重新绽放。',
  };

  /* ------------------------------------------------------------------------
     商店
     ---------------------------------------------------------------------- */
  const SHOP_EXCLUDE = ['4643', '4403'];            // 警觉眼石、金铲铲
  const START_EXCLUDE = [
    '1083', '1090', '1091', '1092', '1093', '1094', '1101', '1102', '1103', '1105', '1106', '1107',
    '2003', '2031', '2055', '2141', '3330', '3340', '3350', '3363', '3364', '3599', '3600',
    '3865', '3869', '3870', '3871', '3876', '3877',
  ];
  const SHOP_BLOCKED = /consumable|vision|trinket|jungle/i;

  /* ------------------------------------------------------------------------
     斗魂竞技场海克斯白名单
     来源：CommunityDragon「arena/zh_cn.json」的官方 Arena 强化列表（225 条，
     含 25 条 event 特殊强化；event 会被引擎的位阶过滤自动排除）。
     只允许这些 ID 进入斗魂竞技场池，彻底剔除被客户端错标成 arena 的
     海克斯大乱斗 / 其他模式强化，例如「王中王，靴中靴」(aug_1343)。
     AUGMENT_EXCLUDE 保留作兼容与手动兜底。
     ---------------------------------------------------------------------- */
  const ARENA_AUGMENT_IDS = new Set([
    'aug_93', 'aug_89', 'aug_347', 'aug_359', 'aug_323', 'aug_340', 'aug_87', 'aug_108', 'aug_120', 'aug_327',
    'aug_66', 'aug_23', 'aug_21', 'aug_243', 'aug_14', 'aug_129', 'aug_231', 'aug_351', 'aug_318', 'aug_6',
    'aug_94', 'aug_308', 'aug_223', 'aug_44', 'aug_214', 'aug_5', 'aug_80', 'aug_342', 'aug_97', 'aug_154',
    'aug_369', 'aug_90', 'aug_348', 'aug_28', 'aug_226', 'aug_54', 'aug_51', 'aug_72', 'aug_136', 'aug_133',
    'aug_135', 'aug_193', 'aug_65', 'aug_180', 'aug_92', 'aug_10', 'aug_233', 'aug_310', 'aug_251', 'aug_362',
    'aug_322', 'aug_53', 'aug_57', 'aug_88', 'aug_236', 'aug_171', 'aug_39', 'aug_79', 'aug_86', 'aug_30',
    'aug_60', 'aug_321', 'aug_15', 'aug_156', 'aug_27', 'aug_103', 'aug_82', 'aug_76', 'aug_354', 'aug_107',
    'aug_239', 'aug_13', 'aug_324', 'aug_150', 'aug_98', 'aug_349', 'aug_34', 'aug_198', 'aug_311', 'aug_35',
    'aug_42', 'aug_9', 'aug_125', 'aug_63', 'aug_26', 'aug_372', 'aug_73', 'aug_316', 'aug_45', 'aug_361',
    'aug_205', 'aug_4', 'aug_224', 'aug_110', 'aug_102', 'aug_368', 'aug_77', 'aug_234', 'aug_301', 'aug_84',
    'aug_151', 'aug_149', 'aug_317', 'aug_33', 'aug_75', 'aug_24', 'aug_404', 'aug_373', 'aug_225', 'aug_405',
    'aug_78', 'aug_350', 'aug_217', 'aug_192', 'aug_17', 'aug_138', 'aug_330', 'aug_312', 'aug_333', 'aug_37',
    'aug_61', 'aug_357', 'aug_338', 'aug_319', 'aug_49', 'aug_115', 'aug_232', 'aug_216', 'aug_204', 'aug_206',
    'aug_194', 'aug_36', 'aug_219', 'aug_116', 'aug_177', 'aug_81', 'aug_220', 'aug_364', 'aug_85', 'aug_104',
    'aug_392', 'aug_313', 'aug_341', 'aug_29', 'aug_62', 'aug_20', 'aug_356', 'aug_207', 'aug_38', 'aug_335',
    'aug_240', 'aug_11', 'aug_47', 'aug_200', 'aug_112', 'aug_68', 'aug_228', 'aug_22', 'aug_41', 'aug_367',
    'aug_305', 'aug_221', 'aug_1', 'aug_343', 'aug_208', 'aug_344', 'aug_365', 'aug_58', 'aug_105', 'aug_3',
    'aug_241', 'aug_181', 'aug_67', 'aug_195', 'aug_238', 'aug_370', 'aug_371', 'aug_118', 'aug_237', 'aug_2',
    'aug_172', 'aug_345', 'aug_218', 'aug_141', 'aug_50', 'aug_174', 'aug_227', 'aug_19', 'aug_229', 'aug_52',
    'aug_314', 'aug_69', 'aug_113', 'aug_175', 'aug_165', 'aug_134', 'aug_70', 'aug_25', 'aug_303', 'aug_7',
    'aug_346', 'aug_109', 'aug_336', 'aug_355', 'aug_358', 'aug_366', 'aug_123', 'aug_302', 'aug_74', 'aug_12',
    'aug_152', 'aug_32', 'aug_18', 'aug_222', 'aug_46', 'aug_16', 'aug_215', 'aug_56', 'aug_211', 'aug_96',
    'aug_304', 'aug_43', 'aug_64', 'aug_48', 'aug_309',
  ]);

  // 尚无通用任务进度系统。将明确要求任务目标的强化暂时移出抽取池，
  // 避免选取时提前发放部分奖励，让玩家误以为目标与完成奖励已生效。
  const UNIMPLEMENTED_TASK_AUGMENTS = [
    'aug_152', 'aug_154', 'aug_156', 'aug_192', 'aug_318',
    'aug_319', 'aug_333', 'aug_393', 'aug_1337', 'aug_2141',
  ];
  // aug_1343 为其他模式强化；3059 / 3176 由数据校验排除。
  const AUGMENT_EXCLUDE = ['aug_1343', 'aug_3059', 'aug_3176', ...UNIMPLEMENTED_TASK_AUGMENTS];

  /* ------------------------------------------------------------------------
     献祭海克斯：保留官方的三回合延迟奖励。
     本地牌局没有跨战斗持续生命值，因此不把当前生命代价伪装成最大生命属性。
     ---------------------------------------------------------------------- */
  const SACRIFICE_AUGMENTS = {
    aug_302: { rounds: 3, tier: 'silver' },
    aug_303: { rounds: 3, tier: 'gold' },
    aug_304: { rounds: 3, tier: 'prismatic' },
  };
  Object.keys(SACRIFICE_AUGMENTS).forEach((augId) => {
    const aug = D.AUGMENT_BY_ID ? D.AUGMENT_BY_ID[augId] : null;
    if (!aug) return;
    aug.sacrifice = { ...SACRIFICE_AUGMENTS[augId] };
    aug.mods = {};
    aug.triggers = [];
  });

  // 赛程奖励、选取规则与战斗技能共用这些配置，避免提示与实际结算分离。
  const AUGMENT_RULES = {
    aug_180: {
      desc: '每个战斗回合开始时获得相当于法术强度 <b>300%</b> 的护盾；升至 <b>2</b> 级后提高至 <b>400%</b>。',
      mods: {},
      triggers: [{ on: 'roundStart', text: '法强转化为护盾', effects: [{ type: 'shield', amount: 0, scale: { ap: 3 }, target: 'self' }] }],
      levelTriggers: [{ on: 'roundStart', effects: [{ type: 'shield', amount: 0, scale: { ap: 1 }, target: 'self' }] }],
    },
    aug_237: { desc: '立即从黄金阶强化池随机获得 <b>1</b> 枚尚未拥有且适用于你的海克斯，可额外占用一格。', mods: { extraAugment: 1 }, rewardTier: 'gold' },
    aug_238: { desc: '立即从棱彩阶强化池随机获得 <b>1</b> 枚尚未拥有且适用于你的海克斯，可额外占用一格。', mods: { extraAugment: 1 }, rewardTier: 'prismatic' },
    aug_243: { desc: '立即从白银、黄金和棱彩各阶的适用强化中随机获得 <b>2</b> 枚不同且尚未拥有的海克斯，可额外占用两格。', mods: { extraAugment: 2 }, rewardTier: 'any' },
    aug_378: { desc: '用随机白银阶海克斯填满当前空余强化栏。每枚强化都须适用于你，且不会重复。', mods: { extraAugment: 1 }, rewardTier: 'silver', fillsAugmentSlots: true },
    aug_381: {
      desc: '战胜对方小队时，从对方英雄身上随机夺取一枚你能使用且未拥有的海克斯，保留其等级。没有可夺取的强化时获得 <b>1000</b> 金币。战败或轮空时不触发。',
      mods: {}, scavengerGold: 1000,
    },
    aug_387: {
      desc: '仅希瓦娜可选。以满额龙怒和<b>魔龙形态</b>开战，龙怒在本场不衰减。施放【焚焰打击】时追加最后一段，对目标造成相当于该牌单段基础伤害与属性加成合计 <b>150%</b> 的真实伤害。',
      mods: { permanentDragon: true }, championIds: ['shyvana'],
    },
    aug_1384: { desc: '选择这枚强化时，立即向你的个人钱包发放 <b>3000</b> 金币。', mods: { startGold: 3000 } },
    aug_229: {
      desc: '获得时立刻出售你装备栏中的所有装备，每件按其标价返还 <b>100%</b> 金币。',
      mods: {}, liquidateEquipment: true,
    },
    aug_227: {
      desc: '立刻获得 <b>1500</b> 金币，可购买两座属性锻造器。额外获得 <b>110</b> 最大生命值和 <b>20</b> 护甲。',
      mods: { hp: 110, armor: 20, startGold: 1500 },
    },
    aug_234: {
      desc: '立即获得 <b>1000</b> 金币。随机装备锻造器和属性锻造器的购买价格降低 <b>25%</b>。',
      mods: { startGold: 1000, anvilDiscount: 25 },
    },
    aug_242: {
      desc: '饮品价格降低 <b>20%</b>。威能饮品额外提供 <b>10%</b> 对应穿透、活力饮品额外提供 <b>15%</b> 治疗与护盾强度。仅在饮用对应饮品的战斗生效。',
      mods: { juiceDiscount: 20, juiceBoost: true },
    },
    aug_1391: {
      desc: '每个对战回合的战备开始时，自动领取一份红包，随机获得 <b>250–750</b> 金币。',
      mods: {}, goldEnvelope: [250, 750],
    },
    aug_2128: {
      desc: '普通攻击使目标获得 <b>16</b> 层灼烧。你施加的灼烧每对敌人造成 <b>1</b> 点持续伤害，为你赚取 <b>2</b> 金币。',
      mods: { basicBurn: 16, burnGoldRatio: 2 },
    },
    aug_1335: {
      desc: '每第三次攻击或技能伤害命中，追加 <b>55 + 25% 法强</b> 的魔法伤害，并获得 <b>75</b> 金币。',
      mods: {},
      triggers: [{
        on: 'damageDealt', cond: { every: 3 },
        effects: [{ type: 'damage', amount: 55, dmgType: 'magic', target: 'enemy', scale: { ap: 0.25 } }, { type: 'gold', amount: 75 }],
        text: '夺金：战利品',
      }],
    },
  };
  Object.entries(AUGMENT_RULES).forEach(([id, rule]) => {
    const augment = D.AUGMENT_BY_ID[id];
    if (augment) Object.assign(augment, { triggers: [], ...rule });
  });

  D.ARENA = {
    HP_START, START_GOLD, MONEY_GOLD, LEGENDARY_ANVIL_PRICE, PRISMATIC_ANVIL_PRICE, COMPLETED_PRICE, PRISMATIC_SELL_PRICE, STAT_ANVIL_PRICE, STARTER_PRICE, SHOP_MAX_ITEM_PRICE, REVIVE_ROUNDS, MAX_GUESTS, MAX_CITIES: MAX_GUESTS, KILL_GOLD, FIRST_KILL_GOLD: KILL_GOLD,
    AUGMENT_MAX_LEVELS: global.ArenaAugmentMaxLevels || {},
    augmentAtLevel: global.arenaAugmentAtLevel,
    FORGE_TIERS, FORGE_SHARDS, FORGE_BY_ID, FORGE_BLADE, JUICES, JUICE_BY_ID,
    POTIONS, POTION_SLOTS, POTION_ORDER, SECONDS_PER_ROUND,
    lossFor, SCHEDULE, TAIL, ROUND_LEVELS, STEP_ORDER, roundPlan, STEP_META,
    TIERS, tierWeights,
    PRISMATIC_ITEMS, PRISMATIC_BY_ID,
    SUMMONER_CARDS, SUMMONER_CARD_IDS, SUMMONER_AUGMENT_CARDS,
    CITY_ARENA, GUEST_RULES, GUESTS, GUEST_BY_ID, GUESTS_BY_ROUND, ARENA_MAPS, FLOWER,
    SHOP_EXCLUDE, START_EXCLUDE, SHOP_BLOCKED, AUGMENT_EXCLUDE, ARENA_AUGMENT_IDS, UNIMPLEMENTED_TASK_AUGMENTS,
  };

  // 召唤师技能牌也挂到 ArenaData 顶层，方便界面/AI 直接读取。
  D.SUMMONER_CARDS = SUMMONER_CARDS;
  D.SUMMONER_CARD_IDS = SUMMONER_CARD_IDS;
  D.SUMMONER_AUGMENT_CARDS = SUMMONER_AUGMENT_CARDS;

  D.PRISMATIC_ITEMS = PRISMATIC_ITEMS;
  D.PRISMATIC_BY_ID = PRISMATIC_BY_ID;
})(typeof window !== 'undefined' ? window : globalThis);

/* ==========================================================================
   2026-12-20 · 斗魂竞技场「海克斯 / 装备 / 英雄共鸣」重制层
   - 海克斯 = 强力武器：精选 21 枚强化重做数值与机制（保留原名）
   - 装备 = 18 件经典传奇装备重做（保留原名与核心特性，补强触发与成长）
   - 英雄共鸣：特定英雄拿到特定海克斯 / 装备时触发额外词条（AUGMENT_SYNERGIES / ITEM_SYNERGIES）
   - 所有改动都在数据层落盘，引擎通过 hero.mods / hero.triggers 直接结算
   ========================================================================== */
(function (global) {
  'use strict';
  const D = global.ArenaData;
  if (!D) return;

  /* ------------------------------------------------------------------------
     临时开关：标准传奇装备使用「原版 LoL 数值」
     true  → 95 件商店传奇装备及对应基础 ID 使用 data-items.js/data-overrides.js
             中的原版 LoL 属性、原始被动与文案；不再套用 4.5/4.8 的自定义重制。
     false → 恢复 4.5 装备重制 / 4.8 特色补强的自定义数值。
     价格、英雄装备共鸣与 48 件棱彩装备不在此开关影响范围内。
     ---------------------------------------------------------------------- */
  const USE_LOL_ORIGINAL_ITEM_VALUES = true;
  const LOL_BASE_ITEM_SNAPSHOT = {};
  if (USE_LOL_ORIGINAL_ITEM_VALUES) {
    (D.ARENA_ITEMS || []).forEach((entry) => {
      if (entry.tier !== 'legendary') return;
      const rawId = String(entry.id || '');
      if (!/^22\d{4}$/.test(rawId)) return;
      const base = D.ITEM_BY_ID && D.ITEM_BY_ID[rawId.slice(2)];
      if (!base) return;
      LOL_BASE_ITEM_SNAPSHOT[rawId.slice(2)] = JSON.parse(JSON.stringify({
        stats: base.stats || {},
        mods: base.mods || {},
        triggers: base.triggers || [],
        desc: base.desc || '',
        passiveName: base.passiveName || '',
        passive: base.passive,
      }));
    });
    // 少数基础 4 位装备（如 3083 狂徒铠甲）在竞技场商店中以棱彩 443083 出售，
    // 没有对应的 22xxxx 传奇副本；仍需为它们单独留一份原版快照。
    Object.keys(D.ITEM_BY_ID || {}).forEach((baseId) => {
      if (!/^\d{4}$/.test(baseId) || LOL_BASE_ITEM_SNAPSHOT[baseId]) return;
      const base = D.ITEM_BY_ID[baseId];
      if (!base || base.tier !== 'legendary') return;
      LOL_BASE_ITEM_SNAPSHOT[baseId] = JSON.parse(JSON.stringify({
        stats: base.stats || {},
        mods: base.mods || {},
        triggers: base.triggers || [],
        desc: base.desc || '',
        passiveName: base.passiveName || '',
        passive: base.passive,
      }));
    });
    // 4 件在原版 LoL 数据中改号/未收入 data-items 的标准传奇装备：
    // 以官方原版 LoL 数值覆盖基础属性，同时保留本作已给的专属被动。
    const patchLolExtra = (arenaId, baseId, patch) => {
      const item = D.ITEM_BY_ID && D.ITEM_BY_ID[arenaId];
      if (!item) return;
      const snap = JSON.parse(JSON.stringify({
        stats: item.stats || {},
        mods: item.mods || {},
        triggers: item.triggers || [],
        desc: item.desc || '',
        passiveName: item.passiveName || '',
      }));
      if (patch.stats) snap.stats = { ...snap.stats, ...patch.stats };
      if (patch.mods) snap.mods = { ...snap.mods, ...patch.mods };
      if (patch.desc) snap.desc = patch.desc;
      LOL_BASE_ITEM_SNAPSHOT[baseId] = snap;
    };
    patchLolExtra('226701', '6701', {
      stats: { ad: 55, lethality: 18 }, mods: { ad: 55, lethality: 18 },
      desc: '装备后获得 <b>55</b> 点攻击力与 <b>18</b> 点穿甲。 专属被动：目标生命低于 <b>50%</b> 时，打出技能牌后目标受到 <b>18</b> 点物理伤害，额外附加攻击力的 <b>15%</b>，目标获得 <b>1</b> 层易伤。 状态规则：易伤使目标受到的伤害提高30%，持续至回合结束。',
    });
    patchLolExtra('228001', '8001', {});
    patchLolExtra('228020', '8020', {
      stats: { hp: 350, mr: 45 }, mods: { hp: 350, mr: 45 },
      desc: '装备后获得 <b>45</b> 点魔法抗性、<b>350</b> 点最大生命值。 专属被动：受到伤害后目标受到 <b>16</b> 点魔法伤害，额外附加法术强度的 <b>12%</b>，目标获得 <b>1</b> 层虚弱。 状态规则：虚弱使目标造成的伤害降低25%，持续至回合结束。',
    });
    patchLolExtra('447111', '7111', {
      stats: { hp: 550, ad: 40 }, mods: { hp: 550, ad: 40 },
      desc: '装备后获得 <b>550</b> 点最大生命值、<b>40</b> 点攻击力。 专属被动：每场战斗首次生命值低于 <b>40%</b> 时，生命值降至阈值时攻击力提高 <b>24</b> 点，生命偷取提高 <b>12%</b>。',
    });
  }

  /* ------------------------------ 海克斯重制 ------------------------------ */
  const AUG_REFIT = {
    // —— 白银阶 ——
    aug_7: {
      desc: '战斗开始时获得 <b>15</b> 点攻击力与 <b>60</b> 点最大生命；普通攻击命中时额外造成 <b>6</b> 点物理伤害。',
      mods: { ad: 15, hp: 60, basicBonus: 6 }, triggers: [],
    },
    aug_26: {
      desc: '你造成的伤害提高 <b>10%</b>；每当你打出一张攻击牌，本回合造成的伤害再提高 <b>5%</b>（可叠加）。',
      mods: { dmgAmp: 0.10 },
      triggers: [{ on: 'cardPlayed', cond: { cardType: 'attack' }, effects: [{ type: 'buff', stat: 'dmgAmp', amount: 0.05, turns: 1, target: 'self' }], text: '唯快不破：抢攻' }],
    },
    aug_32: {
      desc: '对生命值低于 <b>40%</b> 的敌人，你造成的所有伤害提高 <b>12%</b>；参与击杀后抽 <b>1</b> 张牌。',
      mods: { lowHpAmp: 0.12, lowHpBelow: 0.4, crit: 10 },
      triggers: [{ on: 'kill', effects: [{ type: 'draw', amount: 1 }], text: '裁决使：刷新基础技能' }],
    },
    aug_138: {
      desc: '整场牌局获得 <b>12%</b> 全能吸血与 <b>25</b> 点每回合生命回复；每当你击杀一名敌人，回复 <b>5%</b> 最大生命。',
      mods: { omnivamp: 12, hpRegen: 25 },
      triggers: [{ on: 'kill', effects: [{ type: 'heal', amount: 0, scale: { hp: 0.05 }, target: 'self' }], text: '渴血：嗜血回复' }],
    },
    aug_316: {
      desc: '你对敌人造成伤害时施加 <b>1</b> 层重伤；每第 <b>2</b> 次对敌人造成伤害，额外施加 <b>2</b> 层灼烧。',
      mods: { statusOnHit: 'healcut' },
      triggers: [{ on: 'damageDealt', cond: { every: 2 }, effects: [{ type: 'status', status: 'burn', stacks: 2, target: 'enemy' }], text: '烈性毒液：腐蚀' }],
    },
    aug_344: {
      desc: '你造成的伤害提高 <b>8%</b>；每 <b>3</b> 次普通攻击触发盈能，发射魔法飞弹造成 <b>25</b> 点真实伤害。',
      mods: { dmgAmp: 0.08 },
      triggers: [{ on: 'basicAttack', cond: { every: 3 }, effects: [{ type: 'damage', amount: 25, dmgType: 'true', target: 'enemy' }], text: '能量充沛：盈能飞弹' }],
    },
    // —— 黄金阶 ——
    aug_47: {
      desc: '获得 <b>25%</b> 暴击几率，暴击伤害额外提高 <b>25%</b>；每当你打出暴击，对目标追加 <b>25 + 5% 攻击力 / 法强</b> 的真实伤害。',
      mods: { crit: 25, critDmg: 25 },
      triggers: [{ on: 'crit', effects: [{ type: 'damage', amount: 25, dmgType: 'true', target: 'enemy', scale: { ad: 0.05, ap: 0.05 } }], text: '关键暴击：致命一击' }],
    },
    aug_64: {
      desc: '每回合结束时回复 <b>15</b> 点生命；若生命值低于 <b>50%</b>，额外再回复 <b>30</b> 点。',
      mods: { roundHeal: 15 },
      triggers: [{ on: 'turnEnd', cond: { lowHp: 0.5 }, effects: [{ type: 'heal', amount: 30, target: 'self' }], text: '坚韧：绝境回春' }],
    },
    aug_72: {
      desc: '获得 <b>25</b> 点法术强度，造成的伤害提高 <b>12%</b>；每当你打出攻击牌，使目标获得 <b>1</b> 层易伤（受到伤害提高 30%），持续到回合结束。',
      mods: { ap: 25, dmgAmp: 0.12 },
      triggers: [{ on: 'cardPlayed', cond: { cardType: 'attack' }, effects: [{ type: 'status', status: 'vulnerable', stacks: 1, target: 'enemy' }], text: '炽烈黎明：破晓印记' }],
    },
    aug_103: {
      desc: '你的 Q 技能牌法力消耗降低 <b>40</b>；每当你打出 Q 技能牌，额外造成 <b>25 + 20% 法强</b> 的魔法伤害并回复 <b>10</b> 点法力。',
      mods: { qManaReduce: 40 },
      triggers: [{ on: 'cardPlayed', cond: { slot: 'Q' }, effects: [{ type: 'damage', amount: 25, dmgType: 'magic', target: 'enemy', scale: { ap: 0.20 } }, { type: 'mana', amount: 10 }], text: '面包和黄油：热腾腾的Q' }],
    },
    aug_133: {
      desc: '每当你打出攻击牌，魔法飞弹会对目标发射 <b>2</b> 枚飞弹，每枚造成 <b>12 + 10% 攻击力 / 法强</b> 的真实伤害；你造成的伤害提高 <b>5%</b>。',
      mods: { dmgAmp: 0.05 },
      triggers: [{ on: 'cardPlayed', cond: { cardType: 'attack' }, effects: [{ type: 'damage', amount: 12, dmgType: 'true', target: 'enemy', hits: 2, scale: { ad: 0.10, ap: 0.10 } }], text: '魔法飞弹：齐射' }],
    },
    aug_314: {
      desc: '你的终极技能牌法力消耗降低 <b>60</b>，伤害提高 <b>15%</b>；每当你打出终极技能牌，抽 <b>1</b> 张牌。',
      mods: { ultManaReduce: 60, ultDraw: 1, ultAmpPct: 0.15 }, triggers: [],
    },
    aug_311: {
      desc: '获得 <b>250</b> 点最大法力与 <b>150</b> 点最大生命；技能牌伤害、治疗与护盾效果提高 <b>18%</b>；每回合额外回复 <b>25</b> 点法力。',
      mods: { maxMana: 250, hp: 150, dmgAmp: 0.18, healPower: 20, shieldPower: 20, roundMana: 25 }, triggers: [],
    },
    // —— 棱彩阶 ——
    aug_48: {
      desc: '获得 <b>35%</b> 暴击几率与 <b>40%</b> 暴击伤害；你的技能牌伤害可以暴击，且暴击时额外造成 <b>30 + 10% 法强</b> 的魔法伤害。',
      mods: { spellCrit: true, crit: 35, critDmg: 40 },
      triggers: [{ on: 'crit', effects: [{ type: 'damage', amount: 30, dmgType: 'magic', target: 'enemy', scale: { ap: 0.10 } }], text: '珠光护手：珠光爆裂' }],
    },
    aug_86: {
      desc: '你造成的伤害提高 <b>20%</b>；每 <b>2</b> 次对敌人造成伤害，额外发射一道精准弹幕，造成 <b>60 + 15% 法强</b> 的魔法伤害。',
      mods: { dmgAmp: 0.20 },
      triggers: [{ on: 'damageDealt', cond: { every: 2 }, effects: [{ type: 'damage', amount: 60, dmgType: 'magic', target: 'enemy', scale: { ap: 0.15 } }], text: '精准奇才：狙击弹幕' }],
    },
    aug_88: {
      desc: '你的终极技能牌伤害提高 <b>20%</b>，法力消耗降低 <b>100</b>，且战斗中的第一张终极技能牌免费；每当你打出终极技能牌，抽 <b>1</b> 张牌并回复 <b>30</b> 点法力。',
      mods: { firstUltFree: true, ultManaReduce: 100, ultAmpPct: 0.20 },
      triggers: [{ on: 'cardPlayed', cond: { slot: 'R' }, effects: [{ type: 'draw', amount: 1 }, { type: 'mana', amount: 30 }], text: '终极刷新：再次准备' }],
    },
    aug_135: {
      desc: '你的魔法伤害提高 <b>20%</b>；每当你打出技能牌，额外生成一道震波，对目标造成 <b>55 + 15% 法强</b> 的魔法伤害。',
      mods: { magicAmp: 20 },
      triggers: [{ on: 'cardPlayed', effects: [{ type: 'damage', amount: 55, dmgType: 'magic', target: 'enemy', scale: { ap: 0.15 } }], text: '法术苏醒：震波' }],
    },
    aug_233: {
      desc: '你的终极技能牌伤害提高 <b>25%</b>，法力消耗降低 <b>80</b>，每场战斗第一张终极技能免费；每次施放终极技能后，抽 <b>1</b> 张牌并获得 <b>60</b> 点护盾。',
      mods: { ultManaReduce: 80, firstUltFree: true, ultAmpPct: 0.25 },
      triggers: [{ on: 'cardPlayed', cond: { slot: 'R' }, effects: [{ type: 'draw', amount: 1 }, { type: 'shield', amount: 60, target: 'self' }], text: '终极转盘：转盘转动' }],
    },
    aug_343: {
      desc: '你造成的伤害提高 <b>15%</b>；每当你打出第 <b>2</b> 张牌，正义之怒降下审判，对随机敌人造成 <b>45 + 10% 攻击力 / 法强</b> 的真实伤害。',
      mods: { dmgAmp: 0.15 },
      triggers: [{ on: 'cardPlayed', cond: { every: 2 }, effects: [{ type: 'damage', amount: 45, dmgType: 'true', target: 'randomEnemy', scale: { ad: 0.10, ap: 0.10 } }], text: '正义之怒：审判' }],
    },
    aug_75: {
      desc: '获得 <b>250</b> 点最大生命，造成的伤害提高 <b>10%</b>；每回合开始时对所有敌人施加 <b>3</b> 层灼烧，并造成 <b>20 + 2% 最大生命</b> 的魔法伤害。',
      mods: { dmgAmp: 0.10, hp: 250 },
      triggers: [{ on: 'turnStart', effects: [{ type: 'status', status: 'burn', stacks: 3, target: 'allEnemies' }, { type: 'damage', amount: 20, dmgType: 'magic', target: 'allEnemies', scale: { hp: 0.02 } }], text: '慢炖：文火加热' }],
    },
    aug_195: {
      desc: '你造成的伤害提高 <b>30%</b>，暴击伤害提高 <b>20%</b>；每当你击杀一个敌人，永久再获得 <b>6%</b> 伤害增幅，持续到战斗结束。',
      mods: { dmgAmp: 0.30, critDmg: 20 },
      triggers: [{ on: 'kill', effects: [{ type: 'buff', stat: 'dmgAmp', amount: 6, turns: 99, target: 'self' }], text: '巨人杀手：越大越该杀' }],
    },
  };

  Object.keys(AUG_REFIT).forEach((id) => {
    const aug = D.AUGMENT_BY_ID && D.AUGMENT_BY_ID[id];
    if (!aug) return;
    const rule = AUG_REFIT[id];
    aug.desc = rule.desc;
    aug.mods = { ...(rule.mods || {}) };
    aug.triggers = rule.triggers ? rule.triggers.map((t) => ({ ...t })) : [];
  });

  /* ------------------------------ 装备重制 ------------------------------ */
  const ITEM_REFIT = {
    '3031': { // 无尽之刃
      stats: { ad: 85, crit: 30, critDmg: 40 },
      mods: { ad: 85, crit: 30, critDmg: 40 },
      triggers: [{ on: 'crit', effects: [{ type: 'damage', amount: 45, dmgType: 'true', target: 'enemy', scale: { ad: 0.06, ap: 0.06 } }] }],
      desc: '战斗开始时，你的攻击力提高 <b>85</b> 点、暴击几率提高 <b>30%</b>，暴击伤害提高 <b>40%</b>；每当你打出暴击，无尽之刃额外造成 <b>45 + 6% 攻击力 / 法强</b> 的真实伤害。',
    },
    '3089': { // 灭世者的死亡之帽
      stats: { ap: 150 },
      mods: { ap: 150, dmgAmp: 0.18, ultAmpPct: 0.10 },
      triggers: [],
      desc: '获得 <b>150</b> 点法术强度；魔法乐章让你造成的所有伤害提高 <b>18%</b>，终极技能伤害再提高 <b>10%</b>。',
    },
    '3072': { // 饮血剑
      stats: { ad: 85, lifesteal: 18 },
      mods: { ad: 85, lifesteal: 18, startShield: 120, omnivamp: 6 },
      triggers: [],
      desc: '战斗开始时，你的攻击力提高 <b>85</b> 点、生命偷取提高 <b>18%</b>、全能吸血提高 <b>6%</b>，并获得 <b>120</b> 点护盾。',
    },
    '3157': { // 中娅沙漏
      stats: { ap: 115, armor: 55 },
      mods: { ap: 115, armor: 55, startShield: 60 },
      triggers: [{ on: 'lowHp', cond: { lowHp: 0.35, once: true }, effects: [{ type: 'shield', amount: 160, target: 'self' }, { type: 'buff', stat: 'dmgReducePct', amount: 0.25, turns: 1, target: 'self' }] }],
      desc: '装备时获得 <b>115</b> 点法术强度、<b>55</b> 点护甲与 <b>60</b> 点开场护盾；生命值首次低于 <b>35%</b> 时，你凝滞自身并获得 <b>160</b> 点护盾与 <b>25%</b> 伤害减免，持续 1 回合（每场战斗 1 次）。',
    },
    '3083': { // 狂徒铠甲
      stats: { hp: 1100, hpRegen: 10 },
      mods: { hp: 1100, roundHeal: 90, hpPct: 8 },
      triggers: [],
      desc: '你的生命上限提高 <b>1100</b> 点并额外提高 <b>8%</b> 最大生命。每回合结束时，狂徒之心会为你回复 <b>90</b> 点生命。',
    },
    '3075': { // 荆棘之甲
      stats: { hp: 200, armor: 85 },
      mods: { hp: 200, armor: 85, thorns: 35 },
      triggers: [{ on: 'damaged', effects: [{ type: 'status', status: 'healcut', stacks: 1 }, { type: 'status', status: 'burn', stacks: 1 }] }],
      desc: '获得 <b>200</b> 点最大生命与 <b>85</b> 点护甲。每次受到伤害时，荆棘对伤害来源造成 <b>35</b> 点魔法伤害，并施加 <b>1</b> 层重伤与 <b>1</b> 层灼烧。',
    },
    '3068': { // 日炎圣盾
      stats: { hp: 400, armor: 55 },
      mods: { hp: 400, armor: 55 },
      triggers: [{ on: 'turnEnd', effects: [{ type: 'damage', amount: 40, dmgType: 'magic', target: 'allEnemies', scale: { hp: 0.02, ap: 0.1 } }, { type: 'status', status: 'burn', stacks: 2, target: 'allEnemies' }] }],
      desc: '战斗开始时，你的最大生命值提高 <b>400</b> 点、护甲提高 <b>55</b> 点；每回合结束时，献祭之火灼烧敌方全体，造成 <b>40 + 2% 最大生命 + 10% 法强</b> 的魔法伤害并施加 <b>2</b> 层灼烧。',
    },
    '3124': { // 鬼索的狂暴之刃
      stats: { ad: 35, ap: 35 },
      mods: { ad: 35, ap: 35, basicBonus: 10 },
      triggers: [{ on: 'basicAttack', effects: [{ type: 'damage', amount: 35, dmgType: 'magic', scale: { ap: 0.12 } }, { type: 'buff', stat: 'dmgAmp', amount: 4, turns: 2, target: 'self' }] }],
      desc: '获得 <b>35</b> 点攻击力、<b>35</b> 点法术强度与 <b>10</b> 点普攻附伤。每次普通攻击额外造成 <b>35 + 12% 法强</b> 的魔法伤害，并使造成的伤害提高 <b>4%</b>，持续 2 回合（可叠加）。',
    },
    '3135': { // 虚空之杖
      stats: { ap: 105, magicPenPct: 45 },
      mods: { ap: 105, magicPenPct: 0.45, dmgAmp: 0.08 },
      triggers: [],
      desc: '装备时获得 <b>105</b> 点法术强度，使你的法术穿透提高 <b>45%</b>、造成的伤害提高 <b>8%</b>。',
    },
    '3036': { // 多米尼克领主的致意
      stats: { ad: 45, crit: 30, armorPenPct: 40 },
      mods: { ad: 45, crit: 30, armorPenPct: 0.40, dmgAmp: 0.12, critDmg: 15 },
      triggers: [],
      desc: '战斗开始时，你的攻击力提高 <b>45</b> 点、暴击几率提高 <b>30%</b>，护甲穿透提高 <b>40%</b>，暴击伤害提高 <b>15%</b>；你造成的伤害提高 <b>12%</b>。',
    },
    '6333': { // 死亡之舞
      stats: { ad: 70, armor: 55 },
      mods: { ad: 70, armor: 55, dmgReducePct: 0.14, healOnKill: 40 },
      triggers: [{ on: 'kill', effects: [{ type: 'heal', amount: 110, target: 'self' }] }],
      desc: '装备时获得 <b>70</b> 点攻击力与 <b>55</b> 点护甲；你受到的伤害降低 <b>14%</b>，每当你击杀一名敌人，蔑视之血涌动，回复 <b>110</b> 点生命并额外回复 <b>40</b> 点生命。',
    },
    '3153': { // 破败王者之刃
      stats: { ad: 50, lifesteal: 12 },
      mods: { ad: 50, lifesteal: 12, basicBonus: 12 },
      triggers: [
        { on: 'basicAttack', effects: [{ type: 'damage', amount: 45, dmgType: 'physical', scale: { ad: 0.12, targetMaxHp: 0.03 } }] },
        { on: 'basicAttack', cond: { every: 2 }, effects: [{ type: 'status', status: 'slow', stacks: 1 }, { type: 'status', status: 'healcut', stacks: 1 }] },
      ],
      desc: '装备时获得 <b>50</b> 点攻击力、<b>12%</b> 生命偷取与 <b>12</b> 点普攻附伤；每次普通攻击额外造成 <b>45 + 12% 攻击力 + 3% 目标最大生命</b> 的物理伤害，每 <b>2</b> 次普通攻击使目标迟滞 1 层并重伤 1 层。',
    },
    '3084': { // 心之钢
      stats: { hp: 1000, hpRegen: 12 },
      mods: { hp: 1000, hpRegen: 12, hpPct: 5 },
      triggers: [{ on: 'kill', effects: [{ type: 'maxhp', value: 25 }, { type: 'heal', amount: 90, target: 'self' }] }],
      desc: '你的生命上限提高 <b>1000</b> 点并额外提高 <b>5%</b> 最大生命。每当你击杀一名敌人，庞然吞食会永久为你增加 <b>25</b> 点最大生命，并回复 <b>90</b> 点生命。',
    },
    '6672': { // 海妖杀手
      stats: { ad: 55, crit: 15 },
      mods: { ad: 55, crit: 15, basicBonus: 8 },
      triggers: [{ on: 'basicAttack', cond: { every: 3 }, effects: [{ type: 'damage', amount: 55, dmgType: 'physical', lowHpBonus: { below: 0.5, amount: 25 }, scale: { ad: 0.15 } }] }],
      desc: '装备时获得 <b>55</b> 点攻击力与 <b>15%</b> 暴击几率；每第 <b>3</b> 次普通攻击会额外造成 <b>55 + 15% 攻击力</b> 的物理伤害，目标生命值低于 <b>50%</b> 时这一击再提高 <b>25</b> 点。',
    },
    '6655': { // 卢登的回声
      stats: { mp: 650, ap: 115 },
      mods: { mp: 650, ap: 115, firstCardBonus: 45, mpRegen: 15 },
      triggers: [],
      desc: '装备时获得 <b>650</b> 点法力、<b>115</b> 点法术强度与每回合 <b>15</b> 点回蓝；每回合打出的第一张技能牌会激起回声，额外造成 <b>45</b> 点魔法伤害。',
    },
    '6653': { // 兰德里的折磨
      stats: { hp: 350, ap: 70 },
      mods: { hp: 350, ap: 70, dmgAmp: 0.08, magicAmp: 0.10 },
      triggers: [{ on: 'cardPlayed', effects: [{ type: 'status', status: 'burn', stacks: 3, target: 'enemy' }] }],
      desc: '装备时获得 <b>350</b> 点生命值和 <b>70</b> 点法术强度；你造成的伤害提高 <b>8%</b>，魔法伤害再提高 <b>10%</b>；每当你打出技能牌，折磨之火缠上目标，施加 <b>3</b> 层灼烧。',
    },
    '6692': { // 星蚀
      stats: { ad: 65, armor: 15 },
      mods: { ad: 65, armor: 15, omnivamp: 8 },
      triggers: [{ on: 'damageDealt', cond: { every: 2 }, effects: [{ type: 'shield', amount: 110, target: 'self' }, { type: 'heal', amount: 0, scale: { ad: 0.08 }, target: 'self' }] }],
      desc: '装备时获得 <b>65</b> 点攻击力、<b>15</b> 点护甲与 <b>8%</b> 全能吸血；每累计命中 <b>2</b> 次，永升之月为你展开 <b>110</b> 点护盾，并回复 <b>8% 攻击力</b> 的生命。',
    },
    '3053': { // 斯特拉克的挑战护手
      stats: { hp: 450, ad: 45 },
      mods: { hp: 450, ad: 45, hpPct: 5 },
      triggers: [{ on: 'damaged', cond: { lowHp: 0.35, once: true }, effects: [{ type: 'shield', amount: 0, scale: { hp: 0.28 }, target: 'self' }, { type: 'buff', stat: 'adPct', amount: 15, turns: 2, target: 'self' }] }],
      desc: '战斗开始时，你的最大生命值提高 <b>450</b> 点并额外提高 <b>5%</b>，攻击力提高 <b>45</b> 点；生命值首次跌到 <b>35%</b> 以下时，救主灵刃爆发，为你提供 <b>28% 最大生命</b> 的护盾，并使攻击力提高 <b>15%</b>，持续 2 回合。',
    },
  };

  Object.keys(ITEM_REFIT).forEach((id) => {
    const item = D.ITEM_BY_ID && D.ITEM_BY_ID[id];
    if (!item) return;
    const rule = ITEM_REFIT[id];
    item.stats = { ...(rule.stats || item.stats || {}) };
    item.mods = { ...(rule.mods || {}) };
    item.triggers = rule.triggers ? rule.triggers.map((t) => ({ ...t })) : [];
    if (rule.desc) item.desc = rule.desc;
  });

  /* ------------------------------ 英雄共鸣已移除 ------------------------------ */
  // 海克斯与装备不再为特定英雄追加【英雄共鸣】词条或额外战斗效果。
  const AUGMENT_SYNERGIES = {};
  const ITEM_SYNERGIES = {};
  D.AUGMENT_SYNERGIES = AUGMENT_SYNERGIES;
  D.ITEM_SYNERGIES = ITEM_SYNERGIES;

  // ARENA_ITEMS 是商店/导目录使用的副本（id 带 22 前缀），把重制后的数值与描述同步过去。
  (D.ARENA_ITEMS || []).forEach((entry) => {
    const src = D.ITEM_BY_ID && (D.ITEM_BY_ID[entry.id]
      || (String(entry.id).startsWith('22') && D.ITEM_BY_ID[String(entry.id).slice(2)]));
    if (!src || !src.desc) return;
    entry.stats = { ...(src.stats || entry.stats || {}) };
    entry.mods = { ...(src.mods || {}) };
    entry.triggers = (src.triggers || []).map((t) => ({ ...t }));
    entry.desc = src.desc;
  });

  // 重制海克斯的等级成长兜底：旧成长表按旧结构编写，若某枚重制海克斯升级后数值/描述未变化，
  // 按 Lv.2 +50%、Lv.3 +100% 统一放大数值与触发效果，并追加等级说明。
  if (D.ARENA && typeof D.ARENA.augmentAtLevel === 'function') {
    const origAtLevel = D.ARENA.augmentAtLevel;
    const scaleNumber = (value, mult, integer) => {
      const scaled = value * mult;
      return integer ? Math.max(1, Math.round(scaled)) : Math.round(scaled * 100) / 100;
    };
    D.ARENA.augmentAtLevel = function (id, requested) {
      const aug = origAtLevel(id, requested);
      if (!aug || !AUG_REFIT[id]) return aug;
      const lv = aug.level || 1;
      if (lv <= 1) return aug;
      const base = origAtLevel(id, 1);
      const sameMT = JSON.stringify(aug.mods) === JSON.stringify(base.mods)
        && JSON.stringify(aug.triggers) === JSON.stringify(base.triggers);
      if (!sameMT) {
        if (aug.desc === base.desc) aug.desc = `${aug.desc}（Lv.${lv} 强化：效果进一步提升）`;
        return aug;
      }
      const mult = 1 + 0.5 * (lv - 1);
      Object.keys(aug.mods || {}).forEach((key) => {
        if (typeof aug.mods[key] === 'number' && aug.mods[key] > 0) aug.mods[key] = scaleNumber(aug.mods[key], mult, false);
      });
      (aug.triggers || []).forEach((trig) => {
        (trig.effects || []).forEach((eff) => {
          if (typeof eff.amount === 'number' && eff.amount > 0) eff.amount = scaleNumber(eff.amount, mult, false);
          if (typeof eff.value === 'number' && eff.value > 0) eff.value = scaleNumber(eff.value, mult, false);
          if (typeof eff.stacks === 'number' && eff.stacks > 0) eff.stacks = scaleNumber(eff.stacks, mult, true);
          if (eff.scale) {
            Object.keys(eff.scale).forEach((key) => {
              if (typeof eff.scale[key] === 'number' && eff.scale[key] > 0) eff.scale[key] = scaleNumber(eff.scale[key], mult, false);
            });
          }
        });
      });
      aug.desc = `${aug.desc}（Lv.${lv} 强化：数值与触发效果提高 ${Math.round((mult - 1) * 100)}%）`;
      return aug;
    };
  }

  /* ========================================================================
     2026-12-20 第二轮改版：
     1) 任务型海克斯通用数据结构（TASK_AUGMENTS）与金铲铲自动获取；
     2) 金铲铲从商店彻底下架（基础 ID 与 22 前缀副本 ID 双向匹配）；
     3) 48 件棱彩装备逐件重制；龙心改为百分比全属性增幅；
     4) 海克斯死字段修复（瞄准镜、冰寒、榨汁机、多功能工具）。
     ======================================================================== */

  // —— 4.1 任务型海克斯 ——
  // metric 说明：
  //   takedowns      参与击杀次数（敌方倒下时存活即计入，队友击杀也算）
  //   healShield     为友方（含自身）提供的实际治疗/护盾累计值
  //   hats           单场战斗打出 3 张技能牌并在战斗结束时存活
  //   items          同时持有 requiresItems 中全部装备
  //   heartsteel     持有心之钢并累计 heartsteelLayers >= target
  //   anvilPurchases 购买并选取随机传奇装备锻造器次数
  //   legendaryWin   装备一件传说级装备并赢下一回合
  //   skillHits      技能牌命中敌人累计次数
  const TASK_AUGMENTS = {
    aug_152: {
      name: '任务：钢化你心', shortName: '钢化你心', tier: 'gold', metric: 'heartsteel',
      requiresItems: ['3084'], target: 30,
      reward: { heartsteelDouble: true, mods: {}, triggers: [] },
      rewardDesc: '心之钢层数翻倍，且每层使每回合回复 0.2% 最大生命值',
      desc: '任务：持有【心之钢】并累计 <b>30</b> 层（心之钢每次击杀叠 <b>10</b> 层，每层 +2.5 最大生命，跨回合保留）。任务期间最大生命值提高 <b>200</b>，每回合回复 <b>15</b> 点生命。奖励：心之钢层数翻倍，且每层使你在回合结束时回复 <b>0.2%</b> 最大生命值。',
    },
    aug_154: {
      name: '任务：海牛阿福的勇士', shortName: '海牛阿福的勇士', tier: 'gold', metric: 'takedowns', target: 10,
      reward: { item: '224403', mods: {}, triggers: [] },
      rewardDesc: '获得任务装备【金铲铲】',
      desc: '任务：参与击杀 <b>10</b> 次（敌方英雄倒下时你存活即可计入，队友击杀同样算参与）。<br>奖励：自动获得任务装备【金铲铲】',
    },
    aug_192: {
      name: '任务：惩戒天使', shortName: '惩戒天使', tier: 'gold', metric: 'healShield', target: 300,
      reward: { mods: { hit: 5 }, triggers: [{ on: 'basicAttack', text: '惩戒天使：圣光弹', effects: [{ type: 'damage', amount: 12, dmgType: 'magic', target: 'enemy', scale: { ap: 0.12 } }] }] },
      rewardDesc: '命中率 +5%，普通攻击额外造成 12（+12% 法强）魔法伤害',
      desc: '任务：累计为友方英雄（含自身）提供 <b>300</b> 点治疗或护盾，可跨回合累计。奖励：获得 <b>5%</b> 命中率；普通攻击额外造成 <b>12</b> 点魔法伤害（+12% 法强）。',
    },
    aug_318: {
      name: '任务：疯狂帽子人', shortName: '疯狂帽子人', tier: 'gold', metric: 'hats', target: 3,
      reward: { mods: { ap: 24, armor: 24, mr: 24, dmgAmp: 0.10 }, triggers: [] },
      rewardDesc: '每顶帽子 +8 法强/+8 护甲/+8 魔抗，并额外获得 10% 伤害提高',
      desc: '任务：单场战斗打出至少 <b>3</b> 张技能牌，并在战斗结束时保持存活（每张技能牌视为戴上 1 顶疯狂帽子）。奖励：每顶帽子提供 <b>8</b> 点法术强度、<b>8</b> 点护甲与 <b>8</b> 点魔法抗性（共 +24/+24/+24），并额外使你造成的伤害提高 <b>10%</b>。',
    },
    aug_319: {
      name: '任务：三圣宝', shortName: '三圣宝', tier: 'gold', metric: 'items',
      requiresItems: ['3031', '4015', '3146'], grantItems: ['224015'],
      reward: {
        mods: { dmgAmp: 0.15 },
        triggers: [{ on: 'basicAttack', text: '三圣宝：激光', effects: [
          { type: 'damage', amount: 20, dmgType: 'physical', target: 'enemy' },
          { type: 'damage', amount: 20, dmgType: 'magic', target: 'enemy', scale: { ap: 0.12 } },
        ] }],
      },
      rewardDesc: '普通攻击替换为激光：额外造成 20 物理 + 20（+12% 法强）魔法伤害，伤害提高 15%',
      desc: '任务：持有【无尽之刃】、【困惑】与【海克斯科技枪刃】。接取时自动获得任务信物【困惑】（仅能由此任务获得，不在商店出售，占用一个装备格）。奖励：普通攻击被替换为激光，额外造成 <b>20</b> 点物理伤害与 <b>20</b> 点魔法伤害（+12% 法强），并使你造成的伤害提高 <b>15%</b>。',
    },
    aug_156: {
      name: '任务：沃格勒特的巫师帽', shortName: '沃格勒特的巫师帽', tier: 'prismatic', metric: 'items',
      requiresItems: ['3089', '3157'],
      reward: { mods: { ap: 60, magicAmp: 0.20 }, triggers: [] },
      rewardDesc: '合成沃格勒特的巫师帽：额外 +60 法强与 20% 魔法伤害提高',
      desc: '接取时立刻获得 <b>40</b> 点法术强度。任务：持有【灭世者的死亡之帽】与【中娅沙漏】。奖励：合成【沃格勒特的巫师帽】，额外获得 <b>60</b> 点法术强度与 <b>20%</b> 魔法伤害提高。',
    },
    aug_333: {
      name: '任务：熔铸之神的仪式', shortName: '熔铸之神的仪式', tier: 'prismatic', metric: 'anvilPurchases', target: 3,
      reward: { masterwork: true, mods: { dmgAmp: 0.10 }, triggers: [] },
      rewardDesc: '所有装备升级为杰作（属性 +25%），伤害提高 10%',
      desc: '任务期间商店装备价格降低 <b>15%</b>。任务：购买 <b>3</b> 个装备锻造器（即 2250 金币的随机传奇装备锻造器，需完成选择）。奖励：你装备的所有装备升级为杰作，属性提高 <b>25%</b>，并额外使你造成的伤害提高 <b>10%</b>。',
    },
    aug_393: {
      name: '艾卡西亚的陷落', shortName: '艾卡西亚的陷落', tier: 'prismatic', metric: 'items',
      requiresItems: ['3068', '6664'],
      reward: { mods: {}, triggers: [{ on: 'roundStart', cond: { every: 2 }, text: '虚空献祭：烈焰灼烧', effects: [{ type: 'damage', amount: 30, dmgType: 'magic', target: 'allEnemies', scale: { ap: 0.12 } }] }] },
      rewardDesc: '合成虚空献祭：每 2 回合开始对全体敌人造成 30（+12% 法强）魔法伤害',
      desc: '接取时立刻获得 <b>150</b> 点最大生命值。任务：购买并持有【日炎圣盾】与【璀璨回响】。奖励：合成【虚空献祭】，每 <b>2</b> 个回合开始时对所有敌人造成 <b>30</b> 点魔法伤害（+12% 法强）。',
    },
    aug_1337: {
      name: '尊我为王', shortName: '尊我为王', tier: 'prismatic', metric: 'legendaryWin', target: 1,
      reward: { gold: 100, prismaticAugment: true, itemBoost: true, mods: { dmgAmp: 0.10 }, triggers: [] },
      rewardDesc: '获得 1 枚随机棱彩强化、100 金币、伤害 +10%，并将第一件传说装备属性提高 25%',
      desc: '任务：装备一件传说级装备并赢下一个回合（【金铲铲】与任务信物【困惑】不计入）。奖励：立刻获得 <b>1</b> 枚随机棱彩阶强化、<b>100</b> 金币，造成的伤害提高 <b>10%</b>，并将你装备栏中的第一件传说装备属性提高 <b>25%</b>。',
    },
    aug_2141: {
      name: '终极九头蛇', shortName: '终极九头蛇', tier: 'prismatic', metric: 'skillHits', target: 5,
      reward: {
        mods: { ad: 20 },
        triggers: [{ on: 'basicAttack', text: '终极九头蛇：横扫', effects: [{ type: 'damage', amount: 30, dmgType: 'physical', target: 'allEnemies', scale: { ad: 0.15 } }] }],
      },
      rewardDesc: '获得 20 攻击力；普通攻击横扫全体敌人，额外造成 30（+15% 攻击力）物理伤害',
      desc: '任务：用技能牌命中敌人累计 <b>5</b> 次（群体技能每命中一名敌人计 1 次）。奖励：获得 <b>20</b> 点攻击力；普通攻击横扫敌方全体，额外造成 <b>30</b> 点物理伤害（+15% 攻击力）。',
    },
  };
  D.TASK_AUGMENTS = TASK_AUGMENTS;
  // 任务海克斯奖励与任务进度绑定，不参与官方海克斯等级成长表（否则升级会提前读取已移入 reward 的字段）。
  if (global.ArenaAugmentMaxLevels) global.ArenaAugmentMaxLevels['aug_154'] = 1;

  // 任务海克斯基础属性：只保留任务期间生效的即时部分；奖励全部移入 reward，
  // 未完成任务前不会提前生效（修复此前选取即获得部分奖励的问题）。
  const TASK_BASE = {
    aug_152: { mods: { hp: 200, roundHeal: 15 } },
    aug_154: { mods: {} },
    aug_156: { mods: { ap: 40 } },
    aug_192: { mods: {} },
    aug_318: { mods: {} },
    aug_319: { mods: {} },
    aug_333: { mods: { shopDiscount: 15 } },
    aug_393: { mods: { hp: 150 } },
    aug_1337: { mods: {} },
    aug_2141: { mods: {} },
  };
  const TASK_IDS = Object.keys(TASK_AUGMENTS);
  TASK_IDS.forEach((id) => {
    const aug = D.AUGMENT_BY_ID && D.AUGMENT_BY_ID[id];
    if (!aug) return;
    aug.mods = { ...(TASK_BASE[id].mods || {}) };
    aug.triggers = [];
    aug.desc = TASK_AUGMENTS[id].desc;
    aug.isTask = true;
    if (!Array.isArray(aug.modes)) aug.modes = ['arena'];
    if (!aug.modes.includes('arena')) aug.modes.push('arena');
    if (D.ARENA && D.ARENA.ARENA_AUGMENT_IDS) D.ARENA.ARENA_AUGMENT_IDS.add(id);
  });
  // 任务框架已经实装：从排除列表释放全部 10 枚任务海克斯。
  // 注：aug_1343「王中王，靴中靴」仍按官方白名单策略排除在竞技场池外。
  if (D.ARENA) {
    // 多功能工具（aug_331）原被官方白名单误拦，但其额外装备栏与 5 选 1 机制已实装，
    // 作为本地特色海克斯放回斗魂池（王中王靴中靴 aug_1343 仍保持排除）。
    if (D.ARENA.ARENA_AUGMENT_IDS) D.ARENA.ARENA_AUGMENT_IDS.add('aug_331');
    if (Array.isArray(D.ARENA.UNIMPLEMENTED_TASK_AUGMENTS)) D.ARENA.UNIMPLEMENTED_TASK_AUGMENTS.splice(0);
    const prevExclude = Array.isArray(D.ARENA.AUGMENT_EXCLUDE) ? D.ARENA.AUGMENT_EXCLUDE : [];
    TASK_IDS.forEach((id) => {
      let idx = prevExclude.indexOf(id);
      while (idx >= 0) { prevExclude.splice(idx, 1); idx = prevExclude.indexOf(id); }
    });
    D.ARENA.AUGMENT_EXCLUDE = prevExclude;
    // 商店排除表补全带 22 前缀的副本 ID，修复金铲铲排除失效的问题。
    const prevShopExclude = Array.isArray(D.ARENA.SHOP_EXCLUDE) ? D.ARENA.SHOP_EXCLUDE.slice() : [];
    ['4403', '224403', '4643', '224643'].forEach((id) => { if (!prevShopExclude.includes(id)) prevShopExclude.push(id); });
    D.ARENA.SHOP_EXCLUDE = prevShopExclude;
  }

  // —— 4.2 任务信物【困惑】（224015）与任务装备【金铲铲】 ——
  const baseKunhuo = (D.ITEMS || []).find((it) => String(it.id) === '4015');
  if (D.ITEM_BY_ID && !D.ITEM_BY_ID['224015']) {
    D.ITEM_BY_ID['224015'] = {
      ...(baseKunhuo || {}),
      id: '224015', name: '困惑', tier: 'legendary', cost: 2750, sell: 2000,
      icon: (baseKunhuo && baseKunhuo.icon) || 'assets/items/4015.png',
      arena: true,
      storeCategories: ['SpellDamage', 'MagicPenetration', 'ArmorPenetration'],
      passiveName: '三圣信物',
      mods: { ap: 60, armorPenPct: 0.22, magicPenPct: 0.30, dmgAmp: 0.12, dodge: 1.6 },
      triggers: [],
      desc: '任务信物：只能通过海克斯「任务：三圣宝」获得，不会出现在商店中。装备后获得 <b>60</b> 点法术强度、<b>22%</b> 护甲穿透、<b>30%</b> 法术穿透、<b>12%</b> 伤害提高与 <b>1.6%</b> 闪避率。',
    };
  }
  const GOLDEN_SPATULA_MODS = {
    hp: 250, mp: 250, ad: 70, ap: 120, armor: 30, mr: 30,
    crit: 25, hit: 12.5, dodge: 4, lifesteal: 10, hpRegen: 15, mpRegen: 15, dmgAmp: 0.25,
  };
  const GOLDEN_SPATULA_TRIGGERS = [{
    on: 'turnStart', text: '正在搞事：金铲铲裁决',
    effects: [{ type: 'damage', amount: 40, dmgType: 'true', target: 'allEnemies', scale: { ad: 0.04, ap: 0.04 } }],
  }];
  const GOLDEN_SPATULA_DESC = '唯一任务装备：只能通过海克斯「任务：海牛阿福的勇士」获得，不在商店出售。装备后获得 <b>250</b> 最大生命、<b>250</b> 法力、<b>70</b> 攻击力、<b>120</b> 法术强度、<b>30</b> 护甲、<b>30</b> 魔抗、<b>25%</b> 暴击、<b>12.5%</b> 命中率、<b>4%</b> 闪避率、<b>10%</b> 生命偷取，每回合回复 <b>15</b> 点生命与 <b>15</b> 点法力，造成的伤害提高 <b>25%</b>。专属被动·<b>正在搞事</b>：每回合开始时对所有敌人造成 <b>40</b> 点真实伤害（+4% 攻击力，+4% 法强）。';
  ['4403', '224403'].forEach((id) => {
    const item = D.ITEM_BY_ID && D.ITEM_BY_ID[id];
    if (!item) return;
    item.tier = 'legendary';
    item.arena = true;
    item.passiveName = '正在搞事';
    item.mods = { ...GOLDEN_SPATULA_MODS };
    item.triggers = JSON.parse(JSON.stringify(GOLDEN_SPATULA_TRIGGERS));
    item.desc = GOLDEN_SPATULA_DESC;
    item.taskOnly = true;
  });
  (D.ARENA_ITEMS || []).forEach((entry) => {
    if (String(entry.id) !== '224403') return;
    entry.tier = 'legendary';
    entry.passiveName = '正在搞事';
    entry.mods = { ...GOLDEN_SPATULA_MODS };
    entry.triggers = JSON.parse(JSON.stringify(GOLDEN_SPATULA_TRIGGERS));
    entry.desc = GOLDEN_SPATULA_DESC;
    entry.taskOnly = true;
  });

  // —— 4.3 死字段海克斯修复 ——
  const fixAug = (id, mods, desc) => {
    const aug = D.AUGMENT_BY_ID && D.AUGMENT_BY_ID[id];
    if (!aug) return;
    if (mods) {
      ['range', 'asPct', 'msPct', 'haste'].forEach((key) => { delete aug.mods[key]; });
      Object.assign(aug.mods, mods);
    }
    if (desc) aug.desc = desc;
  };
  fixAug('aug_170', { hit: 6 }, '整场牌局中，你获得 <b>6%</b> 命中率；你的攻击与技能牌造成的伤害提高 <b>8%</b>。');
  fixAug('aug_71', { hit: 8 }, '获得 <b>8%</b> 命中率；你的普通攻击额外造成 <b>12</b> 点魔法伤害（+12% 法强）。');
  fixAug('aug_2119', { hit: 5 }, '你的技能牌造成的伤害提高 <b>10%</b>，并获得 <b>5%</b> 命中率；每当你打出技能牌，延伸的弹道会在目标身上炸开，额外造成 <b>15</b> 点魔法伤害（+12% 法强）。');
  fixAug('aug_242', null, '饮品价格降低 <b>20%</b>。威能饮品额外提供 <b>10%</b> 攻击力或法术强度增幅，活力饮品额外提供 <b>10%</b> 最大生命增幅（仅在该饮品生效的战斗中生效）。');
  fixAug('aug_331', { extraItemSlot: 1, shopDiscount: 15 }, '你获得 <b>1</b> 个额外装备栏；所有商店价格降低 <b>15%</b>；你的随机传奇装备锻造器改为从 <b>5</b> 件随机装备中任选 <b>1</b> 件。');

  // —— 4.4 海克斯/装备通用死字段修补（旧数据里残留的攻击距离词条） ——
  const REPAIR_ITEM_RANGE = {
    '223094': { hit: 5, descExtra: '用 5% 命中率替代原先无实际作用的攻击距离词条。' },
    '2523': { hit: 5, descExtra: '用 5% 命中率替代原先无实际作用的攻击距离词条。' },
    '3094': { hit: 5, descExtra: '用 5% 命中率替代原先无实际作用的攻击距离词条。' },
    '3363': { dodge: 2, descExtra: '用 2% 闪避率替代原先无实际作用的攻击距离词条。' },
  };
  Object.keys(REPAIR_ITEM_RANGE).forEach((id) => {
    const item = D.ITEM_BY_ID && (D.ITEM_BY_ID[id] || D.ITEM_BY_ID['22' + id]);
    if (!item || !item.mods) return;
    if (item.mods.range != null) {
      const rangeValue = Number(item.mods.range) || 0;
      delete item.mods.range;
      Object.assign(item.mods, REPAIR_ITEM_RANGE[id].hit ? { hit: REPAIR_ITEM_RANGE[id].hit } : { dodge: REPAIR_ITEM_RANGE[id].dodge });
      if (item.desc) item.desc = `${item.desc}<br><i>版本修缮：原攻击距离 +${rangeValue} 在卡牌对局中无实际作用，已按定位折算为生存/命中属性。</i>`;
    }
  });

  // —— 4.5 棱彩装备逐件重制（48 件） ——
  const PRISMATIC_REFIT = {
    '226630': {
      passive: '饥渴斩击', mods: { hp: 400, ad: 55, omnivamp: 10 },
      triggers: [
        { on: 'basicAttack', text: '渴血战斧：普攻吸取', effects: [
          { type: 'damage', amount: 18, dmgType: 'physical', target: 'enemy', scale: { ad: 0.10 } },
          { type: 'heal', amount: 18, target: 'self', scale: { hp: 0.02 } },
        ] },
        { on: 'lowHp', cond: { once: true, lowHp: 0.5 }, text: '渴血战斧：饥渴斩击', effects: [
          { type: 'damage', amount: 80, dmgType: 'physical', target: 'allEnemies', scale: { ad: 0.15 } },
          { type: 'heal', amount: 0, target: 'self', scale: { hp: 0.12 } },
        ] },
      ],
      desc: '装备后获得 <b>400</b> 最大生命、<b>55</b> 攻击力与 <b>10%</b> 全能吸血。普通攻击附加 <b>18</b> 物理伤害（+10% 攻击力）并回复 2% 最大生命。生命首次低于 50% 时释放「饥渴斩击」：对敌方全体造成 <b>80</b> 物理伤害（+15% 攻击力），并回复 12% 最大生命。',
    },
    '226693': {
      passive: '穿心之爪', mods: { ad: 55, armorPenPct: 0.15 },
      triggers: [
        { on: 'basicAttack', cond: { every: 3 }, text: '暗行者之爪：穿心', effects: [
          { type: 'damage', amount: 24, dmgType: 'physical', target: 'enemy', scale: { ad: 0.15 } },
          { type: 'status', status: 'weak', stacks: 1, target: 'enemy' },
          { type: 'buff', stat: 'dmgAmp', amount: 18, turns: 2, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>55</b> 攻击力与 <b>15%</b> 护甲穿透。每第 <b>3</b> 次普通攻击造成 <b>24</b> 物理伤害（+15% 攻击力）、施加 1 层虚弱，并使你造成的伤害提高 <b>18%</b>，持续 2 回合。',
    },
    '443054': {
      passive: '钢铁反击', mods: { armor: 55, hit: 12.5, dodge: 3 },
      triggers: [
        { on: 'damaged', cond: { every: 2 }, text: '暗钢利爪：反击', effects: [
          { type: 'damage', amount: 20, dmgType: 'physical', target: 'enemy', scale: { armor: 0.8 } },
          { type: 'status', status: 'bleed', stacks: 1, target: 'enemy' },
        ] },
      ],
      desc: '装备后获得 <b>55</b> 护甲、<b>12.5%</b> 命中率与 <b>3%</b> 闪避率。每第 <b>2</b> 次受到伤害时，用利爪反击攻击者，造成 <b>20</b> 物理伤害（+80% 护甲）并施加 1 层流血。',
    },
    '443055': {
      passive: '爆鸣弹头', mods: { ad: 55, hit: 12.5, dodge: 4, crit: 20 },
      triggers: [
        { on: 'crit', text: '爆鸣：暴击引爆', effects: [
          { type: 'damage', amount: 30, dmgType: 'physical', target: 'enemy', scale: { ad: 0.20 } },
        ] },
      ],
      desc: '装备后获得 <b>55</b> 攻击力、<b>20%</b> 暴击率、<b>12.5%</b> 命中率与 <b>4%</b> 闪避率。暴击时引爆弹头，对目标造成 <b>30</b> 物理伤害（+20% 攻击力）。',
    },
    '443056': {
      passive: '致命王权', mods: { allStatsPct: 0.06, crit: 15, critDmg: 20 },
      triggers: [
        { on: 'crit', text: '魔王之冕：王权裁决', effects: [
          { type: 'damage', amount: 25, dmgType: 'true', target: 'enemy', scale: { ad: 0.10, ap: 0.10 } },
        ] },
      ],
      desc: '装备后最大生命、攻击力、法术强度、护甲与魔法抗性全部提高 <b>6%</b>，并获得 <b>15%</b> 暴击率与 <b>20%</b> 暴击伤害。暴击时以王权裁决目标，造成 <b>25</b> 真实伤害（+10% 攻击力，+10% 法强）。',
    },
    '443058': {
      passive: '熔岩壁垒', mods: { hp: 300, armor: 100 },
      triggers: [
        { on: 'lowHp', cond: { once: true, lowHp: 0.4 }, text: '熔石之盾：壁垒', effects: [
          { type: 'shield', amount: 0, target: 'self', scale: { hp: 0.20 } },
          { type: 'buff', stat: 'armorPct', amount: 25, turns: 2, target: 'self' },
        ] },
        { on: 'damaged', cond: { every: 3 }, text: '熔石之盾：熔火喷发', effects: [
          { type: 'damage', amount: 25, dmgType: 'magic', target: 'enemy', scale: { armor: 0.6 } },
        ] },
      ],
      desc: '装备后获得 <b>300</b> 最大生命与 <b>100</b> 护甲。生命首次低于 40% 时获得 20% 最大生命护盾，并使护甲提高 <b>25%</b>，持续 2 回合。每第 <b>3</b> 次受到伤害时熔火喷发，对攻击者造成 <b>25</b> 魔法伤害（+60% 护甲）。',
    },
    '443059': {
      passive: '星夜庇护', mods: { mr: 100, hp: 300, shieldPower: 0.15 },
      triggers: [
        { on: 'battleStart', text: '星夜斗篷：庇护', effects: [
          { type: 'shield', amount: 35, target: 'self', scale: { hp: 0.12 }, magicOnly: true },
          { type: 'cleanse', target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>100</b> 魔抗、<b>300</b> 最大生命与 <b>15%</b> 护盾强度。战斗开始时获得 <b>35</b> + 12% 最大生命的魔法护盾，并净化自身全部控制与减益。',
    },
    '443060': {
      passive: '圣裁之剑', mods: { crit: 50, ad: 25 },
      triggers: [
        { on: 'crit', text: '神圣之剑：圣裁', effects: [
          { type: 'damage', amount: 25, dmgType: 'physical', target: 'enemy', scale: { ad: 0.15 }, lowHpBonus: { below: 0.4, amount: 20 } },
        ] },
      ],
      desc: '装备后获得 <b>50%</b> 暴击率与 <b>25</b> 攻击力。暴击时降下圣裁，造成 <b>25</b> 物理伤害（+15% 攻击力）；若目标生命低于 40%，额外造成 <b>20</b> 物理伤害。',
    },
    '443061': {
      passive: '熵能逆转', mods: { hp: 900, crit: 25 },
      triggers: [
        { on: 'lowHp', cond: { once: true, lowHp: 0.4 }, text: '熵之力：逆转', effects: [
          { type: 'heal', amount: 0, target: 'self', scale: { hp: 0.15 } },
          { type: 'buff', stat: 'critDmg', amount: 30, turns: 2, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>900</b> 最大生命与 <b>25%</b> 暴击率。生命首次低于 40% 时逆转熵增，回复 <b>15%</b> 最大生命，并使暴击伤害提高 <b>30%</b>，持续 2 回合。',
    },
    '443062': {
      passive: '鲜血馈赠', mods: { ap: 80, omnivamp: 5 },
      triggers: [
        { on: 'cardPlayed', cond: { every: 2 }, text: '血色赠礼：鲜血涌流', effects: [
          { type: 'buff', stat: 'omnivamp', amount: 8, turns: 2, target: 'self' },
          { type: 'buff', stat: 'apPct', amount: 6, turns: 2, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>80</b> 法术强度与 <b>5%</b> 全能吸血。每打出 <b>2</b> 张牌，使全能吸血提高 <b>8%</b>、法术强度提高 <b>6%</b>，持续 2 回合。',
    },
    '443063': {
      passive: '奇迹回响', mods: { armor: 50, mr: 50, hp: 200 },
      triggers: [
        { on: 'battleStart', text: '艾莉莎的奇迹：开场庇护', effects: [
          { type: 'shield', amount: 45, target: 'self', scale: { hp: 0.06 } },
          { type: 'cleanse', target: 'self' },
        ] },
        { on: 'shieldGain', cond: { every: 2 }, text: '艾莉莎的奇迹：回响', effects: [
          { type: 'buff', stat: 'armor', amount: 10, turns: 2, target: 'self' },
          { type: 'buff', stat: 'mr', amount: 10, turns: 2, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>50</b> 护甲、<b>50</b> 魔抗与 <b>200</b> 最大生命。战斗开始时获得 <b>45</b> + 6% 最大生命护盾并净化自身。每获得 <b>2</b> 次护盾，护甲与魔抗提高 <b>10</b> 点，持续 2 回合。',
    },
    '443064': {
      passive: '飞升祝福', mods: { ap: 30, hp: 250, armor: 20, mr: 20, healPower: 0.15, shieldPower: 0.15 },
      triggers: [
        { on: 'turnStart', text: '飞升护符：团队恩泽', effects: [
          { type: 'heal', amount: 20, target: 'lowestAlly', scale: { ap: 0.08, hp: 0.01 } },
          { type: 'shield', amount: 20, target: 'lowestAlly', scale: { ap: 0.08, hp: 0.01 } },
        ] },
        { on: 'battleStart', text: '飞升护符：飞升', effects: [
          { type: 'buff', stat: 'dmgAmp', amount: 8, turns: 2, target: 'allAllies' },
        ] },
      ],
      desc: '装备后获得 <b>30</b> 法术强度、<b>250</b> 最大生命、<b>20</b> 护甲、<b>20</b> 魔抗以及 <b>15%</b> 治疗与护盾强度。每回合开始为生命比例最低的友军回复 <b>20</b> 生命并提供 <b>20</b> 护盾（+8% 法强，+1% 最大生命）。战斗开始时使全队伤害提高 <b>8%</b>，持续 2 回合。',
    },
    '443069': {
      passive: '断筋', mods: { crit: 25, ad: 45, hit: 10 },
      triggers: [
        { on: 'basicAttack', cond: { every: 2 }, text: '断筋者：割裂', effects: [
          { type: 'damage', amount: 20, dmgType: 'physical', target: 'enemy', scale: { ad: 0.16 } },
          { type: 'status', status: 'bleed', stacks: 2, target: 'enemy' },
        ] },
      ],
      desc: '装备后获得 <b>45</b> 攻击力、<b>25%</b> 暴击率与 <b>10%</b> 命中率。每第 <b>2</b> 次普通攻击割裂目标，造成 <b>20</b> 物理伤害（+16% 攻击力）并施加 2 层流血。',
    },
    '443079': {
      passive: '涡轮增压', mods: { hp: 600, armor: 25 },
      triggers: [
        { on: 'roundStart', text: '涡轮炼金罐：护盾', effects: [
          { type: 'shield', amount: 0, target: 'self', scale: { hp: 0.14 } },
        ] },
        { on: 'battleStart', text: '涡轮炼金罐：减伤', effects: [
          { type: 'buff', stat: 'dmgReducePct', amount: 12, turns: 2, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>600</b> 最大生命与 <b>25</b> 护甲。每回合开始获得 <b>14%</b> 最大生命护盾；战斗开始时伤害减免提高 <b>12%</b>，持续 2 回合。',
    },
    '443081': {
      passive: '弹丸齐射', mods: { ad: 70, hit: 15, dodge: 2, crit: 15 },
      triggers: [
        { on: 'basicAttack', cond: { every: 3 }, text: '海克斯弹丸配枪：齐射', effects: [
          { type: 'damage', amount: 20, dmgType: 'physical', target: 'randomEnemy', scale: { ad: 0.08 }, hits: 2 },
        ] },
      ],
      desc: '装备后获得 <b>70</b> 攻击力、<b>15%</b> 命中率、<b>15%</b> 暴击率与 <b>2%</b> 闪避率。每第 <b>3</b> 次普通攻击发射两枚追踪弹丸，每枚对随机敌人造成 <b>20</b> 物理伤害（+8% 攻击力）。',
    },
    '443083': {
      passive: '狂徒之心', mods: { hp: 1100, hpPct: 0.10, roundHeal: 60, hpRegenPct: 0.015 },
      triggers: [
        { on: 'roundStart', cond: { every: 2 }, text: '狂徒铠甲：振奋护盾', effects: [
          { type: 'shield', amount: 0, target: 'self', scale: { hp: 0.08 } },
        ] },
      ],
      desc: '装备后获得 <b>1100</b> 最大生命与 <b>10%</b> 最大生命提高；每回合结束回复 <b>60</b> + 1.5% 最大生命。每 <b>2</b> 个回合开始时获得 <b>8%</b> 最大生命护盾。',
    },
    '443090': {
      passive: '过路费', mods: { hit: 12.5, dodge: 2.5, goldPerKill: 120 },
      triggers: [
        { on: 'kill', text: '收割者的过路费：战利品', effects: [
          { type: 'buff', stat: 'adPct', amount: 5, turns: 99, target: 'self' },
          { type: 'buff', stat: 'apPct', amount: 5, turns: 99, target: 'self' },
          { type: 'buff', stat: 'dmgAmp', amount: 5, turns: 99, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>12.5%</b> 命中率与 <b>2.5%</b> 闪避率。每次击杀敌人获得 <b>120</b> 金币，并使攻击力、法术强度各提高 <b>5%</b>、伤害提高 <b>5%</b>，持续到本场战斗结束。',
    },
    '443193': {
      passive: '石像鬼叠甲', mods: { mr: 65, armor: 65, dodge: 3 },
      triggers: [
        { on: 'turnStart', text: '石像鬼石板甲：石化增殖', effects: [
          { type: 'buff', stat: 'armor', amount: 8, turns: 99, target: 'self' },
          { type: 'buff', stat: 'mr', amount: 8, turns: 99, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>65</b> 护甲、<b>65</b> 魔抗与 <b>3%</b> 闪避率。每回合开始时护甲与魔抗各提高 <b>8</b> 点，持续到本场战斗结束（越战越硬）。',
    },
    '444636': {
      passive: '暗夜收割', mods: { hp: 300, ap: 90 },
      triggers: [
        { on: 'cardPlayed', cond: { every: 3 }, text: '暗夜收割者：夜袭', effects: [
          { type: 'damage', amount: 30, dmgType: 'magic', target: 'allEnemies', scale: { ap: 0.20 } },
        ] },
      ],
      desc: '装备后获得 <b>300</b> 最大生命与 <b>90</b> 法术强度。每打出 <b>3</b> 张牌，召唤暗夜能量收割敌方全体，造成 <b>30</b> 魔法伤害（+20% 法强）。',
    },
    '444637': {
      passive: '恶魔之拥', mods: { hp: 700, ap: 80 },
      triggers: [
        { on: 'roundStart', cond: { every: 2 }, text: '恶魔之拥：地狱火', effects: [
          { type: 'damage', amount: 15, dmgType: 'magic', target: 'allEnemies', scale: { ap: 0.10, hp: 0.01 } },
          { type: 'status', status: 'burn', stacks: 1, target: 'allEnemies' },
        ] },
      ],
      desc: '装备后获得 <b>700</b> 最大生命与 <b>80</b> 法术强度。每 <b>2</b> 个回合开始时以地狱火灼烧敌方全体，造成 <b>15</b> 魔法伤害（+10% 法强，+1% 最大生命）并施加 1 层灼烧。',
    },
    '444644': {
      passive: '王后回响', mods: { mp: 600, hp: 350, ap: 85 },
      triggers: [
        { on: 'battleStart', text: '破碎王后之冕：王后威仪', effects: [
          { type: 'buff', stat: 'dmgReducePct', amount: 18, turns: 2, target: 'self' },
          { type: 'shield', amount: 25, target: 'self', scale: { ap: 0.10 } },
        ] },
        { on: 'cardPlayed', cond: { every: 3 }, text: '破碎王后之冕：魔力回流', effects: [
          { type: 'mana', amount: 30, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>600</b> 法力、<b>350</b> 最大生命与 <b>85</b> 法术强度。战斗开始时伤害减免提高 <b>18%</b>（2 回合）并获得 <b>25</b> + 10% 法强护盾；每打出 <b>3</b> 张牌回复 <b>30</b> 点法力。',
    },
    '446632': {
      passive: '咒刃回春', mods: { hp: 350, ad: 55 },
      triggers: [
        { on: 'basicAttack', cond: { every: 3 }, text: '神圣分离者：咒刃', effects: [
          { type: 'damage', amount: 30, dmgType: 'physical', target: 'enemy', scale: { ad: 0.20 } },
          { type: 'heal', amount: 25, target: 'self', scale: { hp: 0.03 } },
        ] },
      ],
      desc: '装备后获得 <b>350</b> 最大生命与 <b>55</b> 攻击力。每第 <b>3</b> 次普通攻击触发咒刃，造成 <b>30</b> 物理伤害（+20% 攻击力）并回复 <b>25</b> 生命（+3% 最大生命）。',
    },
    '446656': {
      passive: '永霜禁锢', mods: { mp: 600, hp: 250, ap: 100 },
      triggers: [
        { on: 'battleStart', text: '永霜：霜寒领域', effects: [
          { type: 'status', status: 'slow', stacks: 1, target: 'allEnemies' },
        ] },
        { on: 'cardPlayed', cond: { every: 3 }, text: '永霜：冰封', effects: [
          { type: 'damage', amount: 20, dmgType: 'magic', target: 'enemy', scale: { ap: 0.14 } },
          { type: 'status', status: 'stun', stacks: 1, target: 'enemy' },
        ] },
      ],
      desc: '装备后获得 <b>600</b> 法力、<b>250</b> 最大生命与 <b>100</b> 法术强度。战斗开始时对敌方全体施加 1 层迟滞；每打出 <b>3</b> 张牌冰封目标，造成 <b>20</b> 魔法伤害（+14% 法强）并眩晕 1 回合。',
    },
    '446667': {
      passive: '辉耀守护', mods: { hp: 400, armor: 35, mr: 35, healPower: 0.15, shieldPower: 0.15 },
      triggers: [
        { on: 'roundStart', cond: { every: 2 }, text: '辉耀美德：群体愈合', effects: [
          { type: 'heal', amount: 20, target: 'allAllies', scale: { hp: 0.015, ap: 0.10 } },
        ] },
        { on: 'battleStart', text: '辉耀美德：庇护', effects: [
          { type: 'buff', stat: 'dmgReducePct', amount: 8, turns: 2, target: 'allAllies' },
        ] },
      ],
      desc: '装备后获得 <b>400</b> 最大生命、<b>35</b> 护甲、<b>35</b> 魔抗以及 <b>15%</b> 治疗与护盾强度。每 <b>2</b> 个回合开始为全体友军回复 <b>20</b> 生命（+1.5% 自身最大生命，+10% 法强）。战斗开始时全队伤害减免提高 <b>8%</b>，持续 2 回合。',
    },
    '446671': {
      passive: '狂风斩', mods: { crit: 25, ad: 65, hit: 7.5, dodge: 3 },
      triggers: [
        { on: 'basicAttack', cond: { every: 3 }, text: '狂风之力：斩击', effects: [
          { type: 'damage', amount: 30, dmgType: 'physical', target: 'allEnemies', scale: { ad: 0.25 } },
        ] },
      ],
      desc: '装备后获得 <b>65</b> 攻击力、<b>25%</b> 暴击率、<b>7.5%</b> 命中率与 <b>3%</b> 闪避率。每第 <b>3</b> 次普通攻击卷起狂风，对敌方全体造成 <b>30</b> 物理伤害（+25% 攻击力）。',
    },
    '446691': {
      passive: '暮刃收割', mods: { ad: 50, armorPenPct: 0.20 },
      triggers: [
        { on: 'cardPlayed', cond: { targetLowHp: 0.25 }, text: '德拉克萨的暮刃：处决', effects: [
          { type: 'execute', target: 'enemy', value: 0.25 },
        ] },
        { on: 'kill', text: '德拉克萨的暮刃：夜行者', effects: [
          { type: 'buff', stat: 'dmgAmp', amount: 15, turns: 2, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>50</b> 攻击力与 <b>20%</b> 护甲穿透。打出技能牌命中生命低于 25% 的敌人时直接处决；每次击杀后伤害提高 <b>15%</b>，持续 2 回合。',
    },
    '447100': {
      passive: '幻境残影', mods: { hit: 15, dodge: 3 },
      triggers: [
        { on: 'basicAttack', cond: { every: 2 }, text: '幻境之刃：残影连击', effects: [
          { type: 'damage', amount: 25, dmgType: 'physical', target: 'enemy', scale: { ad: 0.12 } },
          { type: 'shield', amount: 30, target: 'self', scale: { ad: 0.05 } },
        ] },
      ],
      desc: '装备后获得 <b>15%</b> 命中率与 <b>3%</b> 闪避率。每第 <b>2</b> 次普通攻击唤出幻境残影，追加 <b>25</b> 物理伤害（+12% 攻击力）并获得 <b>30</b> 点护盾（+5% 攻击力）。',
    },
    '447101': {
      passive: '投机得手', mods: { hit: 17.5, dodge: 3, goldPerKill: 150, crit: 20 },
      triggers: [
        { on: 'crit', text: '投机者之刃：暴利', effects: [
          { type: 'damage', amount: 20, dmgType: 'physical', target: 'enemy', scale: { ad: 0.10 } },
          { type: 'gold', amount: 30, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>17.5%</b> 命中率、<b>3%</b> 闪避率与 <b>20%</b> 暴击率。每次击杀获得 <b>150</b> 金币；暴击时追加 <b>20</b> 物理伤害（+10% 攻击力）并额外获得 <b>30</b> 金币。',
    },
    '447102': {
      passive: '实界裂缝', mods: { hp: 300, ap: 80, hit: 10 },
      triggers: [
        { on: 'cardPlayed', cond: { slot: 'E' }, text: '实界裂缝：E技能裂隙', effects: [
          { type: 'damage', amount: 22, dmgType: 'magic', target: 'enemy', scale: { ap: 0.15, ad: 0.08 } },
          { type: 'buff', stat: 'dmgAmp', amount: 8, turns: 1, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>300</b> 最大生命、<b>80</b> 法术强度与 <b>10%</b> 命中率。每当打出 E 技能牌，撕开实界裂缝追加 <b>22</b> 魔法伤害（+15% 法强，+8% 攻击力），并使你造成的伤害提高 <b>8%</b>，持续 1 回合。',
    },
    '447103': {
      passive: '血术印记', mods: { ad: 70, omnivamp: 8 },
      triggers: [
        { on: 'basicAttack', cond: { every: 2 }, text: '血术师之盔：血印', effects: [
          { type: 'damage', amount: 24, dmgType: 'physical', target: 'enemy', scale: { ad: 0.16 } },
          { type: 'status', status: 'vulnerable', stacks: 1, target: 'enemy' },
        ] },
      ],
      desc: '装备后获得 <b>70</b> 攻击力与 <b>8%</b> 全能吸血。每第 <b>2</b> 次普通攻击附加血术印记，造成 <b>24</b> 物理伤害（+16% 攻击力）并施加 1 层易伤。',
    },
    '447104': {
      passive: '激发回响', mods: { hp: 200, ap: 70, shieldPower: 0.20 },
      triggers: [
        { on: 'roundStart', text: '激发之匣：预设护盾', effects: [
          { type: 'shield', amount: 0, target: 'self', scale: { hp: 0.10 } },
        ] },
        { on: 'shieldGain', text: '激发之匣：激发', effects: [
          { type: 'heal', amount: 20, target: 'self', scale: { ap: 0.05 } },
          { type: 'buff', stat: 'ap', amount: 10, turns: 2, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>200</b> 最大生命、<b>70</b> 法术强度与 <b>20%</b> 护盾强度。每回合开始获得 <b>10%</b> 最大生命护盾；每当你获得护盾，回复 <b>20</b> 生命（+5% 法强）并使法术强度提高 <b>10</b>，持续 2 回合。',
    },
    '447105': {
      passive: '至高天诺言', mods: { ap: 70, ultAmpPct: 0.15 },
      triggers: [
        { on: 'cardPlayed', cond: { slot: 'R' }, text: '至高天诺言：终极回响', effects: [
          { type: 'damage', amount: 32, dmgType: 'magic', target: 'allEnemies', scale: { ap: 0.20, ad: 0.08 } },
          { type: 'buff', stat: 'dmgAmp', amount: 10, turns: 1, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>70</b> 法术强度，终极技能伤害提高 <b>15%</b>。每当打出 R 终极技能牌，对敌方全体追加 <b>32</b> 魔法伤害（+20% 法强，+8% 攻击力），并使你造成的伤害提高 <b>10%</b>，持续 1 回合。',
    },
    '447106': {
      passive: '龙魂觉醒', mods: { allStatsPct: 0.08, hpRegenPct: 0.015 },
      triggers: [
        { on: 'roundStart', cond: { every: 2 }, text: '龙心：龙魂觉醒', effects: [
          { type: 'buff', stat: 'allStatsPct', amount: 2, turns: 99, target: 'self' },
        ] },
      ],
      desc: '装备后<strong>最大生命、攻击力、法术强度、护甲与魔法抗性全部提高 <b>8%</b></strong>，并且每回合回复 <b>1.5%</b> 最大生命。每 <b>2</b> 个回合开始时觉醒一枚龙魂，使全属性百分比增幅再提高 <b>2%</b>，持续到本场战斗结束（可叠加）。',
    },
    '447107': {
      passive: '斩首处决', mods: { hit: 12.5, dodge: 4, ad: 35, armorPenPct: 0.15 },
      triggers: [
        { on: 'basicAttack', cond: { targetLowHp: 0.45 }, text: '斩首者：处决', effects: [
          { type: 'damage', amount: 35, dmgType: 'physical', target: 'enemy', scale: { ad: 0.20 }, executeBelow: 0.25 },
        ] },
      ],
      desc: '装备后获得 <b>35</b> 攻击力、<b>15%</b> 护甲穿透、<b>12.5%</b> 命中率与 <b>4%</b> 闪避率。普通攻击命中生命低于 45% 的敌人时追加 <b>35</b> 物理伤害（+20% 攻击力），并可直接处决生命低于 25% 的目标。',
    },
    '447108': {
      passive: '符文雕刻', mods: { ap: 80, dodge: 2, mp: 300 },
      triggers: [
        { on: 'cardPlayed', cond: { every: 2 }, text: '符文雕刻者：刻印', effects: [
          { type: 'damage', amount: 25, dmgType: 'magic', target: 'enemy', scale: { ap: 0.18 } },
          { type: 'mana', amount: 20, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>80</b> 法术强度、<b>300</b> 法力与 <b>2%</b> 闪避率。每打出 <b>2</b> 张牌雕刻一道符文，造成 <b>25</b> 魔法伤害（+18% 法强）并回复 <b>20</b> 点法力。',
    },
    '447109': {
      passive: '残忍反击', mods: { ap: 80, armor: 30, mr: 30 },
      triggers: [
        { on: 'damaged', text: '残忍：痛楚回击', effects: [
          { type: 'buff', stat: 'armor', amount: 8, turns: 2, target: 'self' },
          { type: 'buff', stat: 'mr', amount: 8, turns: 2, target: 'self' },
          { type: 'damage', amount: 15, dmgType: 'magic', target: 'enemy', scale: { ap: 0.08 } },
        ] },
      ],
      desc: '装备后获得 <b>80</b> 法术强度、<b>30</b> 护甲与 <b>30</b> 魔抗。每次受到伤害时，护甲与魔抗各提高 <b>8</b> 点（持续 2 回合），并对攻击者造成 <b>15</b> 魔法伤害（+8% 法强）。',
    },
    '447110': {
      passive: '月华咒刃', mods: { hp: 400, ap: 85 },
      triggers: [
        { on: 'cardPlayed', cond: { every: 2 }, text: '月华咒刃：月蚀', effects: [
          { type: 'damage', amount: 25, dmgType: 'magic', target: 'enemy', scale: { ap: 0.18 }, bonus: { status: 'slow', amount: 15 } },
          { type: 'status', status: 'slow', stacks: 1, target: 'enemy' },
        ] },
      ],
      desc: '装备后获得 <b>400</b> 最大生命与 <b>85</b> 法术强度。每打出 <b>2</b> 张牌释放月华咒刃，造成 <b>25</b> 魔法伤害（+18% 法强）并施加 1 层迟滞；若目标已被迟滞，额外造成 <b>15</b> 魔法伤害。',
    },
    '447112': {
      passive: '食肉盛宴', mods: { hp: 500, ad: 35 },
      triggers: [
        { on: 'kill', text: '食肉斧剑：盛宴', effects: [
          { type: 'heal', amount: 0, target: 'self', scale: { hp: 0.12 } },
          { type: 'buff', stat: 'ad', amount: 12, turns: 99, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>500</b> 最大生命与 <b>35</b> 攻击力。每次击杀敌人回复 <b>12%</b> 最大生命，并使攻击力永久提高 <b>12</b> 点（持续到本场战斗结束，可叠加）。',
    },
    '447113': {
      passive: '爆炸回响', mods: { mp: 600, ap: 90, mpRegen: 20 },
      triggers: [
        { on: 'cardPlayed', cond: { every: 3 }, text: '爆炸之球：奥术爆炸', effects: [
          { type: 'damage', amount: 32, dmgType: 'magic', target: 'allEnemies', scale: { ap: 0.18 } },
          { type: 'status', status: 'burn', stacks: 1, target: 'allEnemies' },
        ] },
        { on: 'cardPlayed', cond: { every: 2, counter: 'orbMana' }, text: '爆炸之球：回响', effects: [
          { type: 'mana', amount: 20, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>600</b> 法力、<b>90</b> 法术强度与每回合 <b>20</b> 点回蓝。每打出 <b>3</b> 张牌引爆奥术能量，对敌方全体造成 <b>32</b> 魔法伤害（+18% 法强）并施加 1 层灼烧；每打出 <b>2</b> 张牌回复 <b>20</b> 点法力。',
    },
    '447114': {
      passive: '混响震颤', mods: { mr: 35, armor: 35, hit: 10 },
      triggers: [
        { on: 'basicAttack', cond: { every: 3 }, text: '混响之刃：削弱', effects: [
          { type: 'damage', amount: 25, dmgType: 'physical', target: 'enemy', scale: { ad: 0.16 } },
          { type: 'status', status: 'weak', stacks: 1, target: 'enemy' },
        ] },
        { on: 'damaged', cond: { every: 2 }, text: '混响之刃：震荡', effects: [
          { type: 'status', status: 'healcut', stacks: 1, target: 'enemy' },
          { type: 'status', status: 'weak', stacks: 1, target: 'enemy' },
        ] },
      ],
      desc: '装备后获得 <b>35</b> 护甲、<b>35</b> 魔抗与 <b>10%</b> 命中率。每第 <b>3</b> 次普通攻击造成 <b>25</b> 物理伤害（+16% 攻击力）并施加 1 层虚弱；每第 <b>2</b> 次受到伤害时震颤攻击者，施加 1 层重伤与 1 层虚弱。',
    },
    '447115': {
      passive: '弑王斩', mods: { ad: 60, dodge: 3, armorPenPct: 0.15 },
      triggers: [
        { on: 'basicAttack', text: '弑王：巨首斩', effects: [
          { type: 'damage', amount: 15, dmgType: 'physical', target: 'enemy', scale: { ad: 0.08, targetMaxHp: 0.03 } },
        ] },
      ],
      desc: '装备后获得 <b>60</b> 攻击力、<b>15%</b> 护甲穿透与 <b>3%</b> 闪避率。每次普通攻击额外造成 <b>15</b> 物理伤害（+8% 攻击力，+3% 目标最大生命），对高生命目标尤为致命。',
    },
    '447116': {
      passive: '均衡守护', mods: { hp: 400, armor: 20, mr: 20 },
      triggers: [
        { on: 'lowHp', cond: { once: true, lowHp: 0.4 }, text: '均衡十手：绝境守护', effects: [
          { type: 'cleanse', target: 'self' },
          { type: 'shield', amount: 0, target: 'self', scale: { hp: 0.16 } },
          { type: 'heal', amount: 0, target: 'self', scale: { hp: 0.10 } },
          { type: 'buff', stat: 'dmgReducePct', amount: 15, turns: 1, target: 'self' },
        ] },
      ],
      desc: '装备后获得 <b>400</b> 最大生命、<b>20</b> 护甲与 <b>20</b> 魔抗。生命首次低于 40% 时净化自身，获得 <b>16%</b> 最大生命护盾并回复 <b>10%</b> 最大生命，同时伤害减免提高 <b>15%</b>，持续 1 回合。',
    },
    '447118': {
      passive: '炎术光环', mods: { hp: 400, ap: 40 },
      triggers: [
        { on: 'roundStart', text: '炎术师的披风：灼热光环', effects: [
          { type: 'damage', amount: 15, dmgType: 'magic', target: 'allEnemies', scale: { ap: 0.10, hp: 0.01 } },
          { type: 'status', status: 'burn', stacks: 1, target: 'allEnemies' },
        ] },
      ],
      desc: '装备后获得 <b>400</b> 最大生命与 <b>40</b> 法术强度。每回合开始时释放灼热光环，对敌方全体造成 <b>15</b> 魔法伤害（+10% 法强，+1% 最大生命）并施加 1 层灼烧。',
    },
    '447119': {
      passive: '闪电回击', mods: { hp: 500, mr: 30, armor: 30 },
      triggers: [
        { on: 'damaged', text: '闪电杖：电弧', effects: [
          { type: 'damage', amount: 15, dmgType: 'magic', target: 'enemy', scale: { armor: 0.08, mr: 0.08 } },
        ] },
        { on: 'damaged', cond: { every: 3, counter: 'lightningStun' }, text: '闪电杖：麻痹', effects: [
          { type: 'status', status: 'stun', stacks: 1, target: 'enemy' },
        ] },
      ],
      desc: '装备后获得 <b>500</b> 最大生命、<b>30</b> 护甲与 <b>30</b> 魔抗。每次受到伤害时释放电弧，对攻击者造成 <b>15</b> 魔法伤害（+8% 护甲，+8% 魔抗）。每第 <b>3</b> 次受到伤害时麻痹攻击者，眩晕 1 回合。',
    },
    '447120': {
      passive: '钻头破甲', mods: { hit: 10, ad: 45, armorPenPct: 0.10 },
      triggers: [
        { on: 'basicAttack', cond: { every: 3 }, text: '钻头长矛：破甲', effects: [
          { type: 'damage', amount: 30, dmgType: 'physical', target: 'enemy', scale: { ad: 0.20 } },
          { type: 'buff', stat: 'armor', amount: -18, turns: 2, target: 'enemy' },
        ] },
      ],
      desc: '装备后获得 <b>45</b> 攻击力、<b>10%</b> 护甲穿透与 <b>10%</b> 命中率。每第 <b>3</b> 次普通攻击钻穿目标护甲，造成 <b>30</b> 物理伤害（+20% 攻击力）并使其护甲降低 <b>18</b> 点，持续 2 回合。',
    },
    '447121': {
      passive: '暮色斩', mods: { ap: 100, ad: 70 },
      triggers: [
        { on: 'cardPlayed', cond: { every: 2 }, text: '暮色之锋：双刃斩', effects: [
          { type: 'damage', amount: 28, dmgType: 'magic', target: 'enemy', scale: { ad: 0.12, ap: 0.12 } },
          { type: 'status', status: 'vulnerable', stacks: 1, target: 'enemy' },
        ] },
      ],
      desc: '装备后获得 <b>100</b> 法术强度与 <b>70</b> 攻击力。每打出 <b>2</b> 张牌挥出暮色双刃，造成 <b>28</b> 魔法伤害（+12% 攻击力，+12% 法强）并施加 1 层易伤。',
    },
    '447122': {
      passive: '黑洞引力', mods: { hp: 900, armor: 20 },
      triggers: [
        { on: 'damaged', cond: { every: 2 }, text: '黑洞护手：引力护盾', effects: [
          { type: 'shield', amount: 0, target: 'self', scale: { hp: 0.06 } },
          { type: 'buff', stat: 'dmgReducePct', amount: 8, turns: 1, target: 'self' },
        ] },
        { on: 'lowHp', cond: { once: true, lowHp: 0.3 }, text: '黑洞护手：奇点', effects: [
          { type: 'shield', amount: 0, target: 'self', scale: { hp: 0.15 } },
        ] },
      ],
      desc: '装备后获得 <b>900</b> 最大生命与 <b>20</b> 护甲。每第 <b>2</b> 次受到伤害时获得 <b>6%</b> 最大生命护盾，并使伤害减免提高 <b>8%</b>，持续 1 回合。生命首次低于 30% 时展开奇点，额外获得 <b>15%</b> 最大生命护盾。',
    },
    '447123': {
      passive: '傀儡丝线', mods: { hit: 7.5, ap: 75 },
      triggers: [
        { on: 'turnStart', cond: { every: 2 }, text: '傀儡操纵器：毒偶', effects: [
          { type: 'damage', amount: 14, dmgType: 'magic', target: 'randomEnemy', scale: { ap: 0.10 } },
          { type: 'status', status: 'poison', stacks: 1, target: 'randomEnemy' },
        ] },
        { on: 'cardPlayed', cond: { every: 2 }, text: '傀儡操纵器：丝线', effects: [
          { type: 'damage', amount: 18, dmgType: 'magic', target: 'randomEnemy', scale: { ap: 0.10 } },
          { type: 'status', status: 'poison', stacks: 1, target: 'randomEnemy' },
        ] },
      ],
      desc: '装备后获得 <b>75</b> 法术强度与 <b>7.5%</b> 命中率。每 <b>2</b> 个回合开始时操纵毒偶，对随机敌人造成 <b>14</b> 魔法伤害（+10% 法强）并施加 1 层中毒；每打出 <b>2</b> 张牌牵动丝线，追加 <b>18</b> 魔法伤害（+10% 法强）并施加 1 层中毒。',
    },
  };

  const prismCount = Object.keys(PRISMATIC_REFIT || {}).length;
  Object.keys(PRISMATIC_REFIT).forEach((id) => {
    const refit = PRISMATIC_REFIT[id];
    const targets = [
      D.PRISMATIC_BY_ID && D.PRISMATIC_BY_ID[id],
      D.ITEM_BY_ID && D.ITEM_BY_ID[id],
      ...((D.ARENA_ITEMS || []).filter((entry) => String(entry.id) === id)),
      ...((D.PRISMATIC_ITEMS || []).filter((entry) => String(entry.id) === id)),
    ].filter(Boolean);
    const unique = Array.from(new Set(targets));
    unique.forEach((item) => {
      item.tier = 'prismatic';
      item.passiveName = refit.passive;
      item.mods = { ...refit.mods };
      item.triggers = JSON.parse(JSON.stringify(refit.triggers));
      item.desc = refit.desc;
    });
  });
  // —— 4.6 棱彩装备平衡微调（依据 tools/balance_after.json 第一轮审计） ——
  // 过强件回调、弱势件补强，保持 48 件棱彩在“三件同装”压力测试下均值 75%~85% 区间。
  const PRISMATIC_TUNE = {
    '443083': { passive: '狂徒之心', mods: { hp: 900, hpPct: 0.08, roundHeal: 45, hpRegenPct: 0.01 },
      triggers: [{ on: 'roundStart', cond: { every: 2 }, text: '狂徒铠甲：振奋护盾', effects: [{ type: 'shield', amount: 0, target: 'self', scale: { hp: 0.06 } }] }],
      desc: '装备后获得 <b>900</b> 最大生命与 <b>8%</b> 最大生命提高；每回合结束回复 <b>45</b> + 1% 最大生命。每 <b>2</b> 个回合开始时获得 <b>6%</b> 最大生命护盾。' },
    '447119': { passive: '闪电回击', mods: { hp: 400, mr: 25, armor: 25 },
      triggers: [
        { on: 'damaged', text: '闪电杖：电弧', effects: [{ type: 'damage', amount: 10, dmgType: 'magic', target: 'enemy', scale: { armor: 0.05, mr: 0.05 } }] },
        { on: 'damaged', cond: { every: 4, counter: 'lightningStun' }, text: '闪电杖：麻痹', effects: [{ type: 'status', status: 'stun', stacks: 1, target: 'enemy' }] },
      ],
      desc: '装备后获得 <b>400</b> 最大生命、<b>25</b> 护甲与 <b>25</b> 魔抗。每次受到伤害时释放电弧，对攻击者造成 <b>10</b> 魔法伤害（+5% 护甲，+5% 魔抗）。每第 <b>4</b> 次受到伤害时麻痹攻击者，眩晕 1 回合。' },
    '443058': { passive: '熔岩壁垒', mods: { hp: 300, armor: 80 },
      triggers: [
        { on: 'lowHp', cond: { once: true, lowHp: 0.4 }, text: '熔石之盾：壁垒', effects: [{ type: 'shield', amount: 0, target: 'self', scale: { hp: 0.16 } }, { type: 'buff', stat: 'armorPct', amount: 20, turns: 2, target: 'self' }] },
        { on: 'damaged', cond: { every: 3 }, text: '熔石之盾：熔火喷发', effects: [{ type: 'damage', amount: 20, dmgType: 'magic', target: 'enemy', scale: { armor: 0.5 } }] },
      ],
      desc: '装备后获得 <b>300</b> 最大生命与 <b>80</b> 护甲。生命首次低于 40% 时获得 16% 最大生命护盾，并使护甲提高 <b>20%</b>，持续 2 回合。每第 <b>3</b> 次受到伤害时熔火喷发，对攻击者造成 <b>20</b> 魔法伤害（+50% 护甲）。' },
    '446656': { passive: '永霜禁锢', mods: { mp: 600, hp: 250, ap: 90 },
      triggers: [
        { on: 'battleStart', text: '永霜：霜寒领域', effects: [{ type: 'status', status: 'slow', stacks: 1, target: 'allEnemies' }] },
        { on: 'cardPlayed', cond: { every: 4 }, text: '永霜：冰封', effects: [{ type: 'damage', amount: 18, dmgType: 'magic', target: 'enemy', scale: { ap: 0.12 } }, { type: 'status', status: 'stun', stacks: 1, target: 'enemy' }] },
      ],
      desc: '装备后获得 <b>600</b> 法力、<b>250</b> 最大生命与 <b>90</b> 法术强度。战斗开始时对敌方全体施加 1 层迟滞；每打出 <b>4</b> 张牌冰封目标，造成 <b>18</b> 魔法伤害（+12% 法强）并眩晕 1 回合。' },
    '447109': { passive: '残忍反击', mods: { ap: 70, armor: 25, mr: 25 },
      triggers: [{ on: 'damaged', text: '残忍：痛楚回击', effects: [{ type: 'buff', stat: 'armor', amount: 5, turns: 2, target: 'self' }, { type: 'buff', stat: 'mr', amount: 5, turns: 2, target: 'self' }, { type: 'damage', amount: 12, dmgType: 'magic', target: 'enemy', scale: { ap: 0.06 } }] }],
      desc: '装备后获得 <b>70</b> 法术强度、<b>25</b> 护甲与 <b>25</b> 魔抗。每次受到伤害时，护甲与魔抗各提高 <b>5</b> 点（持续 2 回合），并对攻击者造成 <b>12</b> 魔法伤害（+6% 法强）。' },
    '447114': { passive: '混响震颤', mods: { mr: 35, armor: 35, hit: 10 },
      triggers: [
        { on: 'basicAttack', cond: { every: 3 }, text: '混响之刃：削弱', effects: [{ type: 'damage', amount: 22, dmgType: 'physical', target: 'enemy', scale: { ad: 0.14 } }, { type: 'status', status: 'weak', stacks: 1, target: 'enemy' }] },
        { on: 'damaged', cond: { every: 3 }, text: '混响之刃：震荡', effects: [{ type: 'status', status: 'healcut', stacks: 1, target: 'enemy' }, { type: 'status', status: 'weak', stacks: 1, target: 'enemy' }] },
      ],
      desc: '装备后获得 <b>35</b> 护甲、<b>35</b> 魔抗与 <b>10%</b> 命中率。每第 <b>3</b> 次普通攻击造成 <b>22</b> 物理伤害（+14% 攻击力）并施加 1 层虚弱；每第 <b>3</b> 次受到伤害时震颤攻击者，施加 1 层重伤与 1 层虚弱。' },
    '226630': { passive: '饥渴斩击', mods: { hp: 350, ad: 50, omnivamp: 8 },
      triggers: [
        { on: 'basicAttack', text: '渴血战斧：普攻吸取', effects: [{ type: 'damage', amount: 15, dmgType: 'physical', target: 'enemy', scale: { ad: 0.08 } }, { type: 'heal', amount: 14, target: 'self', scale: { hp: 0.015 } }] },
        { on: 'lowHp', cond: { once: true, lowHp: 0.5 }, text: '渴血战斧：饥渴斩击', effects: [{ type: 'damage', amount: 65, dmgType: 'physical', target: 'allEnemies', scale: { ad: 0.12 } }, { type: 'heal', amount: 0, target: 'self', scale: { hp: 0.10 } }] },
      ],
      desc: '装备后获得 <b>350</b> 最大生命、<b>50</b> 攻击力与 <b>8%</b> 全能吸血。普通攻击附加 <b>15</b> 物理伤害（+8% 攻击力）并回复 1.5% 最大生命。生命首次低于 50% 时释放「饥渴斩击」：对敌方全体造成 <b>65</b> 物理伤害（+12% 攻击力），并回复 10% 最大生命。' },
    '443061': { passive: '熵能逆转', mods: { hp: 800, crit: 20 },
      triggers: [{ on: 'lowHp', cond: { once: true, lowHp: 0.4 }, text: '熵之力：逆转', effects: [{ type: 'heal', amount: 0, target: 'self', scale: { hp: 0.12 } }, { type: 'buff', stat: 'critDmg', amount: 25, turns: 2, target: 'self' }] }],
      desc: '装备后获得 <b>800</b> 最大生命与 <b>20%</b> 暴击率。生命首次低于 40% 时逆转熵增，回复 <b>12%</b> 最大生命，并使暴击伤害提高 <b>25%</b>，持续 2 回合。' },
    '446667': { passive: '辉耀守护', mods: { hp: 350, armor: 25, mr: 25, healPower: 0.10, shieldPower: 0.10 },
      triggers: [
        { on: 'roundStart', cond: { every: 2 }, text: '辉耀美德：群体愈合', effects: [{ type: 'heal', amount: 15, target: 'allAllies', scale: { hp: 0.01, ap: 0.06 } }] },
        { on: 'battleStart', text: '辉耀美德：庇护', effects: [{ type: 'buff', stat: 'dmgReducePct', amount: 6, turns: 2, target: 'allAllies' }] },
      ],
      desc: '装备后获得 <b>350</b> 最大生命、<b>25</b> 护甲、<b>25</b> 魔抗以及 <b>10%</b> 治疗与护盾强度。每 <b>2</b> 个回合开始为全体友军回复 <b>15</b> 生命（+1% 自身最大生命，+6% 法强）。战斗开始时全队伤害减免提高 <b>6%</b>，持续 2 回合。' },
    '447116': { passive: '均衡守护', mods: { hp: 350, armor: 15, mr: 15 },
      triggers: [{ on: 'lowHp', cond: { once: true, lowHp: 0.4 }, text: '均衡十手：绝境守护', effects: [{ type: 'cleanse', target: 'self' }, { type: 'shield', amount: 0, target: 'self', scale: { hp: 0.14 } }, { type: 'heal', amount: 0, target: 'self', scale: { hp: 0.08 } }, { type: 'buff', stat: 'dmgReducePct', amount: 10, turns: 1, target: 'self' }] }],
      desc: '装备后获得 <b>350</b> 最大生命、<b>15</b> 护甲与 <b>15</b> 魔抗。生命首次低于 40% 时净化自身，获得 <b>14%</b> 最大生命护盾并回复 <b>8%</b> 最大生命，同时伤害减免提高 <b>10%</b>，持续 1 回合。' },
    '447121': { passive: '暮色斩', mods: { ap: 85, ad: 60 },
      triggers: [{ on: 'cardPlayed', cond: { every: 3 }, text: '暮色之锋：双刃斩', effects: [{ type: 'damage', amount: 24, dmgType: 'magic', target: 'enemy', scale: { ad: 0.10, ap: 0.10 } }, { type: 'status', status: 'vulnerable', stacks: 1, target: 'enemy' }] }],
      desc: '装备后获得 <b>85</b> 法术强度与 <b>60</b> 攻击力。每打出 <b>3</b> 张牌挥出暮色双刃，造成 <b>24</b> 魔法伤害（+10% 攻击力，+10% 法强）并施加 1 层易伤。' },
    '447122': { passive: '黑洞引力', mods: { hp: 750, armor: 15 },
      triggers: [
        { on: 'damaged', cond: { every: 2 }, text: '黑洞护手：引力护盾', effects: [{ type: 'shield', amount: 0, target: 'self', scale: { hp: 0.05 } }, { type: 'buff', stat: 'dmgReducePct', amount: 6, turns: 1, target: 'self' }] },
        { on: 'lowHp', cond: { once: true, lowHp: 0.3 }, text: '黑洞护手：奇点', effects: [{ type: 'shield', amount: 0, target: 'self', scale: { hp: 0.12 } }] },
      ],
      desc: '装备后获得 <b>750</b> 最大生命与 <b>15</b> 护甲。每第 <b>2</b> 次受到伤害时获得 <b>5%</b> 最大生命护盾，并使伤害减免提高 <b>6%</b>，持续 1 回合。生命首次低于 30% 时展开奇点，额外获得 <b>12%</b> 最大生命护盾。' },
    '443064': { passive: '飞升祝福', mods: { ap: 30, hp: 200, armor: 15, mr: 15, healPower: 0.10, shieldPower: 0.10 },
      triggers: [
        { on: 'turnStart', text: '飞升护符：团队恩泽', effects: [{ type: 'heal', amount: 15, target: 'lowestAlly', scale: { ap: 0.06, hp: 0.008 } }, { type: 'shield', amount: 15, target: 'lowestAlly', scale: { ap: 0.06, hp: 0.008 } }] },
        { on: 'battleStart', text: '飞升护符：飞升', effects: [{ type: 'buff', stat: 'dmgAmp', amount: 6, turns: 2, target: 'allAllies' }] },
      ],
      desc: '装备后获得 <b>30</b> 法术强度、<b>200</b> 最大生命、<b>15</b> 护甲、<b>15</b> 魔抗以及 <b>10%</b> 治疗与护盾强度。每回合开始为生命比例最低的友军回复 <b>15</b> 生命并提供 <b>15</b> 护盾（+6% 法强，+0.8% 最大生命）。战斗开始时使全队伤害提高 <b>6%</b>，持续 2 回合。' },
    '443193': { passive: '石像鬼叠甲', mods: { mr: 55, armor: 55, dodge: 3 },
      triggers: [{ on: 'turnStart', text: '石像鬼石板甲：石化增殖', effects: [{ type: 'buff', stat: 'armor', amount: 6, turns: 99, target: 'self' }, { type: 'buff', stat: 'mr', amount: 6, turns: 99, target: 'self' }] }],
      desc: '装备后获得 <b>55</b> 护甲、<b>55</b> 魔抗与 <b>3%</b> 闪避率。每回合开始时护甲与魔抗各提高 <b>6</b> 点，持续到本场战斗结束（越战越硬）。' },
    '444637': { passive: '恶魔之拥', mods: { hp: 600, ap: 70 },
      triggers: [{ on: 'roundStart', cond: { every: 2 }, text: '恶魔之拥：地狱火', effects: [{ type: 'damage', amount: 12, dmgType: 'magic', target: 'allEnemies', scale: { ap: 0.08, hp: 0.008 } }, { type: 'status', status: 'burn', stacks: 1, target: 'allEnemies' }] }],
      desc: '装备后获得 <b>600</b> 最大生命与 <b>70</b> 法术强度。每 <b>2</b> 个回合开始时以地狱火灼烧敌方全体，造成 <b>12</b> 魔法伤害（+8% 法强，+0.8% 最大生命）并施加 1 层灼烧。' },
    '447103': { passive: '血术印记', mods: { ad: 60, omnivamp: 6 },
      triggers: [{ on: 'basicAttack', cond: { every: 3 }, text: '血术师之盔：血印', effects: [{ type: 'damage', amount: 20, dmgType: 'physical', target: 'enemy', scale: { ad: 0.14 } }, { type: 'status', status: 'vulnerable', stacks: 1, target: 'enemy' }] }],
      desc: '装备后获得 <b>60</b> 攻击力与 <b>6%</b> 全能吸血。每第 <b>3</b> 次普通攻击附加血术印记，造成 <b>20</b> 物理伤害（+14% 攻击力）并施加 1 层易伤。' },
    '447112': { passive: '食肉盛宴', mods: { hp: 450, ad: 30 },
      triggers: [{ on: 'kill', text: '食肉斧剑：盛宴', effects: [{ type: 'heal', amount: 0, target: 'self', scale: { hp: 0.10 } }, { type: 'buff', stat: 'ad', amount: 10, turns: 99, target: 'self' }] }],
      desc: '装备后获得 <b>450</b> 最大生命与 <b>30</b> 攻击力。每次击杀敌人回复 <b>10%</b> 最大生命，并使攻击力永久提高 <b>10</b> 点（持续到本场战斗结束，可叠加）。' },
    '443079': { passive: '涡轮增压', mods: { hp: 500, armor: 20 },
      triggers: [
        { on: 'roundStart', text: '涡轮炼金罐：护盾', effects: [{ type: 'shield', amount: 0, target: 'self', scale: { hp: 0.10 } }] },
        { on: 'battleStart', text: '涡轮炼金罐：减伤', effects: [{ type: 'buff', stat: 'dmgReducePct', amount: 10, turns: 2, target: 'self' }] },
      ],
      desc: '装备后获得 <b>500</b> 最大生命与 <b>20</b> 护甲。每回合开始获得 <b>10%</b> 最大生命护盾；战斗开始时伤害减免提高 <b>10%</b>，持续 2 回合。' },
    '447104': { passive: '激发回响', mods: { hp: 200, ap: 70, shieldPower: 0.15 },
      triggers: [
        { on: 'roundStart', text: '激发之匣：预设护盾', effects: [{ type: 'shield', amount: 0, target: 'self', scale: { hp: 0.08 } }] },
        { on: 'shieldGain', text: '激发之匣：激发', effects: [{ type: 'heal', amount: 15, target: 'self', scale: { ap: 0.04 } }, { type: 'buff', stat: 'ap', amount: 8, turns: 2, target: 'self' }] },
      ],
      desc: '装备后获得 <b>200</b> 最大生命、<b>70</b> 法术强度与 <b>15%</b> 护盾强度。每回合开始获得 <b>8%</b> 最大生命护盾；每当你获得护盾，回复 <b>15</b> 生命（+4% 法强）并使法术强度提高 <b>8</b>，持续 2 回合。' },
    // —— 弱势棱彩补强 ——
    '447101': { passive: '投机得手', mods: { ad: 35, hit: 17.5, dodge: 3, goldPerKill: 150, crit: 30 },
      triggers: [{ on: 'crit', text: '投机者之刃：暴利', effects: [{ type: 'damage', amount: 30, dmgType: 'physical', target: 'enemy', scale: { ad: 0.18 } }, { type: 'gold', amount: 40, target: 'self' }] }],
      desc: '装备后获得 <b>35</b> 攻击力、<b>30%</b> 暴击率、<b>17.5%</b> 命中率与 <b>3%</b> 闪避率。每次击杀获得 <b>150</b> 金币；暴击时追加 <b>30</b> 物理伤害（+18% 攻击力）并额外获得 <b>40</b> 金币。' },
    '447100': { passive: '幻境残影', mods: { ad: 35, hit: 15, dodge: 4 },
      triggers: [{ on: 'basicAttack', cond: { every: 2 }, text: '幻境之刃：残影连击', effects: [{ type: 'damage', amount: 30, dmgType: 'physical', target: 'enemy', scale: { ad: 0.18 } }, { type: 'shield', amount: 40, target: 'self', scale: { ad: 0.08 } }] }],
      desc: '装备后获得 <b>35</b> 攻击力、<b>15%</b> 命中率与 <b>4%</b> 闪避率。每第 <b>2</b> 次普通攻击唤出幻境残影，追加 <b>30</b> 物理伤害（+18% 攻击力）并获得 <b>40</b> 点护盾（+8% 攻击力）。' },
    '443090': { passive: '过路费', mods: { ad: 25, ap: 25, hit: 12.5, dodge: 2.5, goldPerKill: 150 },
      triggers: [{ on: 'kill', text: '收割者的过路费：战利品', effects: [{ type: 'buff', stat: 'adPct', amount: 6, turns: 99, target: 'self' }, { type: 'buff', stat: 'apPct', amount: 6, turns: 99, target: 'self' }, { type: 'buff', stat: 'dmgAmp', amount: 8, turns: 99, target: 'self' }] }],
      desc: '装备后获得 <b>25</b> 攻击力、<b>25</b> 法术强度、<b>12.5%</b> 命中率与 <b>2.5%</b> 闪避率。每次击杀敌人获得 <b>150</b> 金币，并使攻击力、法术强度各提高 <b>6%</b>、伤害提高 <b>8%</b>，持续到本场战斗结束。' },
    '447120': { passive: '钻头破甲', mods: { hit: 12.5, ad: 55, armorPenPct: 0.15 },
      triggers: [{ on: 'basicAttack', cond: { every: 2 }, text: '钻头长矛：破甲', effects: [{ type: 'damage', amount: 26, dmgType: 'physical', target: 'enemy', scale: { ad: 0.18 } }, { type: 'buff', stat: 'armor', amount: -20, turns: 2, target: 'enemy' }] }],
      desc: '装备后获得 <b>55</b> 攻击力、<b>15%</b> 护甲穿透与 <b>12.5%</b> 命中率。每第 <b>2</b> 次普通攻击钻穿目标护甲，造成 <b>26</b> 物理伤害（+18% 攻击力）并使其护甲降低 <b>20</b> 点，持续 2 回合。' },
    '443060': { passive: '圣裁之剑', mods: { crit: 60, ad: 40 },
      triggers: [{ on: 'crit', text: '神圣之剑：圣裁', effects: [{ type: 'damage', amount: 30, dmgType: 'physical', target: 'enemy', scale: { ad: 0.20 }, lowHpBonus: { below: 0.4, amount: 30 } }] }],
      desc: '装备后获得 <b>60%</b> 暴击率与 <b>40</b> 攻击力。暴击时降下圣裁，造成 <b>30</b> 物理伤害（+20% 攻击力）；若目标生命低于 40%，额外造成 <b>30</b> 物理伤害。' },
    '447105': { passive: '至高天诺言', mods: { ap: 85, ultAmpPct: 0.25 },
      triggers: [{ on: 'cardPlayed', cond: { slot: 'R' }, text: '至高天诺言：终极回响', effects: [{ type: 'damage', amount: 40, dmgType: 'magic', target: 'allEnemies', scale: { ap: 0.25, ad: 0.10 } }, { type: 'buff', stat: 'dmgAmp', amount: 12, turns: 1, target: 'self' }] }],
      desc: '装备后获得 <b>85</b> 法术强度，终极技能伤害提高 <b>25%</b>。每当打出 R 终极技能牌，对敌方全体追加 <b>40</b> 魔法伤害（+25% 法强，+10% 攻击力），并使你造成的伤害提高 <b>12%</b>，持续 1 回合。' },
    '443056': { passive: '致命王权', mods: { allStatsPct: 0.08, crit: 20, critDmg: 25 },
      triggers: [{ on: 'crit', text: '魔王之冕：王权裁决', effects: [{ type: 'damage', amount: 30, dmgType: 'true', target: 'enemy', scale: { ad: 0.12, ap: 0.12 } }] }],
      desc: '装备后最大生命、攻击力、法术强度、护甲与魔法抗性全部提高 <b>8%</b>，并获得 <b>20%</b> 暴击率与 <b>25%</b> 暴击伤害。暴击时以王权裁决目标，造成 <b>30</b> 真实伤害（+12% 攻击力，+12% 法强）。' },
    '443069': { passive: '断筋', mods: { crit: 30, ad: 55, hit: 12.5 },
      triggers: [{ on: 'basicAttack', cond: { every: 2 }, text: '断筋者：割裂', effects: [{ type: 'damage', amount: 24, dmgType: 'physical', target: 'enemy', scale: { ad: 0.18 } }, { type: 'status', status: 'bleed', stacks: 2, target: 'enemy' }] }],
      desc: '装备后获得 <b>55</b> 攻击力、<b>30%</b> 暴击率与 <b>12.5%</b> 命中率。每第 <b>2</b> 次普通攻击割裂目标，造成 <b>24</b> 物理伤害（+18% 攻击力）并施加 2 层流血。' },
    '443081': { passive: '弹丸齐射', mods: { ad: 70, hit: 15, dodge: 2, crit: 15 },
      triggers: [{ on: 'basicAttack', cond: { every: 2 }, text: '海克斯弹丸配枪：齐射', effects: [{ type: 'damage', amount: 15, dmgType: 'physical', target: 'randomEnemy', scale: { ad: 0.06 }, hits: 2 }] }],
      desc: '装备后获得 <b>70</b> 攻击力、<b>15%</b> 命中率、<b>15%</b> 暴击率与 <b>2%</b> 闪避率。每第 <b>2</b> 次普通攻击发射两枚追踪弹丸，每枚对随机敌人造成 <b>15</b> 物理伤害（+6% 攻击力）。' },
  };
  Object.keys(PRISMATIC_TUNE || {}).forEach((id) => {
    const tune = PRISMATIC_TUNE[id];
    const targets = [
      D.PRISMATIC_BY_ID && D.PRISMATIC_BY_ID[id],
      D.ITEM_BY_ID && D.ITEM_BY_ID[id],
      ...((D.ARENA_ITEMS || []).filter((entry) => String(entry.id) === id)),
      ...((D.PRISMATIC_ITEMS || []).filter((entry) => String(entry.id) === id)),
    ].filter(Boolean);
    Array.from(new Set(targets)).forEach((item) => {
      item.passiveName = tune.passive;
      item.mods = { ...tune.mods };
      item.triggers = JSON.parse(JSON.stringify(tune.triggers));
      item.desc = tune.desc;
    });
    if (PRISMATIC_REFIT[id]) {
      Object.assign(PRISMATIC_REFIT[id], { passive: tune.passive, mods: { ...tune.mods }, triggers: JSON.parse(JSON.stringify(tune.triggers)), desc: tune.desc });
    }
  });
  D.ARENA.PRISMATIC_REFIT = PRISMATIC_REFIT;
  D.ARENA.TASK_AUGMENTS = TASK_AUGMENTS;

  // —— 4.7 已移除：不再做全英雄平衡缩放；保留原版/改版英雄的招牌数值与机制特色。
  // —— 4.8 特色补强：只补弱势装备/海克斯的独特机制，不再削弱强力项（依据 balance_after3） ——
  const LEGENDARY_TUNE = {
    // 弱势补强
    '223124': { mods: { ap: 35, ad: 30, hit: 8 },
      triggers: [{ on: 'basicAttack', cond: {}, effects: [{ type: 'damage', amount: 45, dmgType: 'magic', scale: { ap: 0.18 } }, { type: 'buff', stat: 'hit', turns: 2, target: 'self', amount: 3 }], text: '鬼索的狂暴之刃：狂暴' }],
      desc: '装备后获得 <b>35</b> 点法术强度、<b>30</b> 点攻击力、<b>8%</b> 命中率。专属被动：普通攻击命中后目标受到 <b>45</b> 点魔法伤害，额外附加法术强度的 <b>18%</b>，自身命中率提高 <b>3%</b>（持续 2 回合，可叠加）。' },
    '223153': { mods: { ad: 40, lifesteal: 12, hit: 6, hp: 150 },
      triggers: [{ on: 'basicAttack', cond: {}, effects: [{ type: 'damage', amount: 45, dmgType: 'physical', scale: { ad: 0.14 } }], text: '破败王者之刃：破败' },
        { on: 'basicAttack', cond: { every: 3 }, effects: [{ type: 'status', status: 'slow', stacks: 1, target: 'enemy' }], text: '破败王者之刃：迟滞' }],
      desc: '装备后获得 <b>40</b> 点攻击力、<b>150</b> 点最大生命、<b>6%</b> 命中率、<b>12%</b> 生命偷取。专属被动：普通攻击命中后目标受到 <b>45</b> 点物理伤害，额外附加攻击力的 <b>14%</b>；每第 <b>3</b> 次普通攻击命中时目标获得 1 层迟滞。' },
    '226675': { mods: { ad: 25, crit: 30, hit: 10, dodge: 2 },
      triggers: [{ on: 'basicAttack', cond: { every: 3 }, effects: [{ type: 'damage', amount: 50, dmgType: 'physical', scale: { ad: 0.15 } }, { type: 'buff', stat: 'crit', amount: 8, turns: 2, target: 'self' }], text: '纳沃利烁刃：连闪' }],
      desc: '装备后获得 <b>25</b> 点攻击力、<b>30%</b> 暴击几率、<b>10%</b> 命中率、<b>2%</b> 闪避率。专属被动：每第 <b>3</b> 次普通攻击造成 <b>50</b> 点额外物理伤害（+15% 攻击力），并使自身暴击几率提高 <b>8%</b>，持续 2 回合。' },
    '223046': { mods: { ad: 20, crit: 30, hit: 18, dodge: 8 },
      triggers: [{ on: 'basicAttack', cond: { every: 2 }, effects: [{ type: 'damage', amount: 30, dmgType: 'physical', scale: { ad: 0.1 } }], text: '幻影之舞：幽影连击' },
        { on: 'turnStart', cond: { lowHp: 0.5, once: true }, effects: [{ type: 'shield', amount: 180, target: 'self' }], text: '幻影之舞：舞步护盾' }],
      desc: '装备后获得 <b>20</b> 点攻击力、<b>30%</b> 暴击几率、<b>18%</b> 命中率、<b>8%</b> 闪避率。专属被动：每第 <b>2</b> 次普通攻击造成 <b>30</b> 点额外物理伤害（+10% 攻击力）；每场战斗首次生命值低于 50% 时，你的回合开始时获得 <b>180</b> 点护盾。' },
    '223085': { mods: { ad: 25, crit: 30, hit: 12, dodge: 3.2 },
      triggers: [{ on: 'basicAttack', cond: {}, effects: [{ type: 'damage', amount: 35, dmgType: 'physical', target: 'allEnemies', scale: { ad: 0.15 } }], text: '卢安娜的飓风：分裂箭' }],
      desc: '装备后获得 <b>25</b> 点攻击力、<b>30%</b> 暴击几率、<b>12%</b> 命中率、<b>3.2%</b> 闪避率。专属被动：普通攻击命中后，敌方全体受到 <b>35</b> 点物理伤害，额外附加攻击力的 <b>15%</b>。' },
    '226621': { mods: { ap: 60, healPower: 0.15, shieldPower: 0.15 },
      triggers: [{ on: 'roundStart', cond: { every: 2, counter: 'dawnCore' }, effects: [{ type: 'mana', amount: 100 }, { type: 'buff', stat: 'ap', amount: 12, turns: 2, target: 'self' }], text: '黎明核心：曙光灌注' }],
      desc: '装备后获得 <b>60</b> 点法术强度与 <b>15%</b> 治疗及护盾强度。专属被动：每第 <b>2</b> 次每回合开始时回复 <b>100</b> 点法力，法术强度提高 <b>12</b> 点，持续 2 回合。' },
    '223504': { mods: { ap: 50, healPower: 0.15, shieldPower: 0.15, hit: 5 },
      triggers: [{ on: 'shieldGain', cond: {}, effects: [{ type: 'buff', stat: 'hit', turns: 1, target: 'allAllies', amount: 10 }, { type: 'heal', amount: 35, target: 'lowestAlly', scale: { ap: 0.2 } }], text: '炽热香炉：圣光庇护' }],
      desc: '装备后获得 <b>50</b> 点法术强度、<b>5%</b> 命中率、<b>15%</b> 治疗强度、<b>15%</b> 护盾强度。专属被动：获得护盾时，全体友军命中率提高 <b>10%</b>（持续 1 回合），并为生命最低的友军回复 <b>35</b> 点生命（+20% 法强）。' },
    '223115': { mods: { ap: 70, hit: 12 },
      triggers: [{ on: 'basicAttack', cond: {}, effects: [{ type: 'damage', amount: 40, dmgType: 'magic', scale: { ap: 0.16 } }], text: '纳什之牙：腐化之咬' }],
      desc: '装备后获得 <b>70</b> 点法术强度、<b>12%</b> 命中率。专属被动：普通攻击命中后目标受到 <b>40</b> 点魔法伤害，额外附加法术强度的 <b>16%</b>。' },
    // 特色补强：原本只是“纯属性”的装备补上辨识度高的专属机制
    '223142': { mods: { ad: 60, lethality: 28, hit: 8 },
      triggers: [{ on: 'basicAttack', cond: { every: 3 }, effects: [{ type: 'damage', amount: 45, dmgType: 'physical', scale: { ad: 0.25 } }, { type: 'buff', stat: 'hit', amount: 8, turns: 1, target: 'self' }], text: '幽梦之灵：梦魇突袭' }],
      desc: '装备后获得 <b>60</b> 点攻击力、<b>28</b> 点穿甲、<b>8%</b> 命中率。专属被动：每第 <b>3</b> 次普通攻击造成 <b>45</b> 点额外物理伤害（+25% 攻击力），并使自身命中率提高 <b>8%</b>，持续 1 回合。' },
    '223161': { mods: { hp: 350, ad: 40, dmgAmp: 0.06 },
      triggers: [{ on: 'cardPlayed', effects: [{ type: 'mana', amount: 12, target: 'self' }], text: '朔极之矛：龙吟回响' }],
      desc: '装备后获得 <b>350</b> 点最大生命值、<b>40</b> 点攻击力，造成的伤害提高 <b>6%</b>。专属被动：每当你打出一张牌，回复 <b>12</b> 点法力。' },
    '223172': { mods: { hit: 12.5, dodge: 8, lifesteal: 5 },
      triggers: [{ on: 'roundStart', cond: { every: 2, counter: 'windForce' }, effects: [{ type: 'buff', stat: 'hit', amount: 8, turns: 2, target: 'self' }, { type: 'shield', amount: 60, target: 'self', scale: { ad: 0.4 } }], text: '灵风：御风而行' }],
      desc: '装备后获得 <b>12.5%</b> 命中率、<b>8%</b> 闪避率、<b>5%</b> 生命偷取。专属被动：每第 <b>2</b> 次每回合开始时获得 <b>60</b> 点护盾（+40% 攻击力），命中率提高 <b>8%</b>，持续 2 回合。' },
    '224401': { mods: { mr: 55, hp: 400 },
      triggers: [{ on: 'damaged', cond: { every: 2, counter: 'forceOfNature' }, effects: [{ type: 'buff', stat: 'mr', amount: 10, turns: 2, target: 'self' }, { type: 'heal', amount: 25, target: 'self', scale: { hp: 0.015 } }], text: '自然之力：风之脉动' }],
      desc: '装备后获得 <b>55</b> 点魔法抗性、<b>400</b> 点最大生命值。专属被动：每第 <b>2</b> 次受到伤害后，魔法抗性提高 <b>10</b> 点（持续 2 回合），并回复 <b>25</b> 点生命（+1.5% 最大生命）。' },
    '224629': { mods: { hp: 350, ap: 65 },
      triggers: [{ on: 'cardPlayed', cond: { every: 2, counter: 'cosmicDrive' }, effects: [{ type: 'buff', stat: 'ap', amount: 12, turns: 2, target: 'self' }, { type: 'mana', amount: 40, target: 'self' }], text: '星界驱驰：星轨加速' }],
      desc: '装备后获得 <b>350</b> 点最大生命值、<b>65</b> 点法术强度。专属被动：每当你打出第 <b>2</b> 张牌，法术强度提高 <b>12</b> 点（持续 2 回合）并回复 <b>40</b> 点法力。' },
    '224646': { mods: { ap: 90 },
      triggers: [{ on: 'cardPlayed', cond: { every: 2, counter: 'stormSurge' }, effects: [{ type: 'damage', amount: 35, dmgType: 'magic', target: 'enemy', scale: { ap: 0.15 } }, { type: 'status', status: 'vulnerable', stacks: 1, target: 'enemy' }], text: '风暴狂涌：风暴裂隙' }],
      desc: '装备后获得 <b>90</b> 点法术强度。专属被动：每当你打出第 <b>2</b> 张牌，召唤风暴裂隙对目标造成 <b>35</b> 点魔法伤害（+15% 法强）并施加 1 层易伤。' },
    '226672': { mods: { ad: 50, hit: 10 },
      triggers: [{ on: 'basicAttack', cond: { every: 3, counter: 'krakenSlayer' }, effects: [{ type: 'damage', amount: 50, dmgType: 'physical', scale: { ad: 0.25 }, lowHpBonus: { below: 0.5, amount: 30 }, target: 'enemy' }], text: '海妖杀手：深海三叉戟' }],
      desc: '装备后获得 <b>50</b> 点攻击力、<b>10%</b> 命中率。专属被动：每第 <b>3</b> 次普通攻击造成 <b>50</b> 点额外物理伤害（+25% 攻击力）；若目标生命低于 <b>50%</b>，额外提高 <b>30</b> 点。' },
  };
  function tuneSharedItem(id, tune) {
    const targets = [
      D.ITEM_BY_ID && D.ITEM_BY_ID[id],
      ...((D.ARENA_ITEMS || []).filter((entry) => String(entry.id) === id)),
      ...((D.PRISMATIC_ITEMS || []).filter((entry) => String(entry.id) === id)),
    ].filter(Boolean);
    Array.from(new Set(targets)).forEach((item) => {
      if (tune.mods) item.mods = { ...tune.mods };
      if (tune.triggers) item.triggers = JSON.parse(JSON.stringify(tune.triggers));
      if (tune.desc) item.desc = tune.desc;
      if (tune.passiveName) item.passiveName = tune.passiveName;
    });
  }
  Object.keys(LEGENDARY_TUNE).forEach((id) => tuneSharedItem(id, LEGENDARY_TUNE[id]));

  const AUG_BALANCE = {
    'aug_344': { mods: { dmgAmp: 0.12 },
      triggers: [{ on: 'basicAttack', cond: { every: 2 }, effects: [{ type: 'damage', amount: 45, dmgType: 'true', target: 'enemy' }], text: '能量充沛：盈能飞弹' }],
      desc: '你造成的伤害提高 12%；每 2 次普通攻击触发盈能，发射魔法飞弹造成 45 点真实伤害。' },
    'aug_233': { mods: { ultManaReduce: 100, firstUltFree: true, ultAmpPct: 0.35 },
      triggers: [{ on: 'cardPlayed', cond: { slot: 'R' }, effects: [{ type: 'draw', amount: 1 }, { type: 'shield', amount: 120, target: 'self' }], text: '终极转盘：转盘转动' }],
      desc: '你的终极技能牌伤害提高 35%，法力消耗降低 100，每场战斗第一张终极技能免费；每次施放终极技能后，抽 1 张牌并获得 120 点护盾。' },
    'aug_314': { mods: { ultManaReduce: 80, ultDraw: 1, ultAmpPct: 0.25 },
      desc: '你的终极技能牌法力消耗降低 80，伤害提高 25%；每当你打出终极技能牌，抽 1 张牌。' },
    'aug_133': { mods: { dmgAmp: 0.08 },
      triggers: [{ on: 'cardPlayed', cond: { cardType: 'attack' }, effects: [{ type: 'damage', amount: 28, dmgType: 'true', target: 'enemy', hits: 2, scale: { ad: 0.1, ap: 0.1 } }], text: '魔法飞弹：齐射' }],
      desc: '每当你打出攻击牌，魔法飞弹会对目标发射 2 枚飞弹，每枚造成 28 + 10% 攻击力 / 法强 的真实伤害；你造成的伤害提高 8%。' },
  };
  Object.keys(AUG_BALANCE).forEach((id) => {
    const aug = D.AUGMENT_BY_ID && D.AUGMENT_BY_ID[id];
    if (!aug) return;
    const tune = AUG_BALANCE[id];
    if (tune.mods) aug.mods = { ...tune.mods };
    if (tune.triggers) aug.triggers = JSON.parse(JSON.stringify(tune.triggers));
    if (tune.desc) aug.desc = tune.desc;
  });
  // 任务型海克斯奖励补强：提高接取后的即时参与感（基础 mods 仍保持为空，审计基础态偏低属预期）
  if (D.TASK_AUGMENTS) {
    const hydro = D.TASK_AUGMENTS.aug_2141;
    if (hydro && hydro.reward) {
      hydro.reward.mods = { ...(hydro.reward.mods || {}), ad: 35 };
      hydro.reward.triggers = [{ on: 'basicAttack', effects: [{ type: 'damage', amount: 45, dmgType: 'physical', target: 'allEnemies', scale: { ad: 0.20 } }], text: '终极九头蛇：横扫' }];
      hydro.desc = '任务：用技能牌命中敌人累计 5 次（群体技能每命中一名敌人计 1 次）。奖励：获得 35 点攻击力；普通攻击横扫敌方全体，额外造成 45 点物理伤害（+20% 攻击力）。';
      hydro.rewardDesc = '获得 35 攻击力；普通攻击横扫全体敌人，额外造成 45（+20% 攻击力）物理伤害';
      if (D.AUGMENT_BY_ID && D.AUGMENT_BY_ID.aug_2141) D.AUGMENT_BY_ID.aug_2141.desc = hydro.desc;
    }
    const angel = D.TASK_AUGMENTS.aug_192;
    if (angel && angel.reward) {
      angel.reward.mods = { ...(angel.reward.mods || {}), hit: 6 };
      if (Array.isArray(angel.reward.triggers)) {
        angel.reward.triggers.forEach((tr) => (tr.effects || []).forEach((effect) => {
          if (effect.type === 'damage') { effect.amount = 20; if (effect.scale) effect.scale.ap = 0.15; }
        }));
      }
      angel.desc = '任务：累计提供 300 点治疗或护盾。奖励：命中率提高 6%；普通攻击附加 20 点魔法伤害（+15% 法强）。';
      angel.rewardDesc = '命中率 +6%，普通攻击额外造成 20（+15% 法强）魔法伤害';
      if (D.AUGMENT_BY_ID && D.AUGMENT_BY_ID.aug_192) D.AUGMENT_BY_ID.aug_192.desc = angel.desc;
    }
  }

  // —— 4.9 招牌技能标识：确保每名英雄至少有一张「招牌」卡（34 名机制改版英雄补标） ——
  const HERO_SIGNATURE_SKILL = {
    annie: 'R', olaf: 'R', galio: 'R', twistedfate: 'W', xinzhao: 'R', urgot: 'R', leblanc: 'R', vladimir: 'W',
    fiddlesticks: 'R', kayle: 'R', masteryi: 'Q', alistar: 'Q', ryze: 'R', sion: 'R', sivir: 'Q', soraka: 'W',
    teemo: 'R', tristana: 'E', warwick: 'R', nunu: 'R', missfortune: 'R', ashe: 'R', tryndamere: 'R', jax: 'E',
    morgana: 'R', zilean: 'R', singed: 'Q', evelynn: 'R', twitch: 'R', karthus: 'R', chogath: 'R', amumu: 'R',
    rammus: 'Q', anivia: 'R',
  };
  Object.keys(HERO_SIGNATURE_SKILL).forEach((id) => {
    const champ = D.CHAMPIONS[id];
    const key = HERO_SIGNATURE_SKILL[id];
    if (champ && champ.cards && champ.cards[key]) champ.cards[key].signature = true;
  });
  /* ------------------------------------------------------------------------
     原版 LoL 装备数值覆盖（临时）
     必须在所有 4.5/4.8 自定义重制之后执行，才能真正覆盖商店使用的 22xxxx 副本。
     ---------------------------------------------------------------------- */
  if (USE_LOL_ORIGINAL_ITEM_VALUES) {
    Object.keys(LOL_BASE_ITEM_SNAPSHOT).forEach((baseId) => {
      const snap = LOL_BASE_ITEM_SNAPSHOT[baseId];
      const base = D.ITEM_BY_ID && D.ITEM_BY_ID[baseId];
      if (!base) return;
      base.stats = JSON.parse(JSON.stringify(snap.stats || {}));
      base.mods = JSON.parse(JSON.stringify(snap.mods || {}));
      base.triggers = JSON.parse(JSON.stringify(snap.triggers || []));
      base.desc = snap.desc || '';
      base.passiveName = snap.passiveName || '';
      if (snap.passive !== undefined) base.passive = snap.passive;
    });
    // 死亡之帽按原版 LoL 被动精确还原：130 法强 + 总法术强度提高 30%（不再用 15% 全伤害折算）。
    const deathcapBase = D.ITEM_BY_ID && D.ITEM_BY_ID['3089'];
    if (deathcapBase) {
      deathcapBase.stats = { ap: 130 };
      deathcapBase.mods = { ap: 130, apPct: 30 };
      deathcapBase.triggers = [];
      deathcapBase.desc = '获得 <b>130</b> 点法术强度；魔法乐章使你的总法术强度提升 <b>30%</b>。';
      deathcapBase.passiveName = '魔法乐章';
    }
    // 数值回到原版后，不再向装备追加「英雄共鸣」文案。
    // （ITEM_SYNERGIES 为空，装备描述仅保留装备本身效果。）
    // 把恢复后的基础装备（含共鸣文案）同步到 22xxxx 商店副本。
    (D.ARENA_ITEMS || []).forEach((entry) => {
      const rawId = String(entry.id || '');
      if (entry.tier !== 'legendary') return;
      const snap = LOL_BASE_ITEM_SNAPSHOT[rawId.slice(2)] || LOL_BASE_ITEM_SNAPSHOT[rawId];
      if (!snap) return;
      const base = D.ITEM_BY_ID && D.ITEM_BY_ID[rawId.slice(2)];
      const source = base || snap;
      entry.stats = JSON.parse(JSON.stringify(source.stats || {}));
      entry.mods = JSON.parse(JSON.stringify(source.mods || {}));
      entry.triggers = JSON.parse(JSON.stringify(source.triggers || []));
      entry.desc = source.desc || entry.desc;
      entry.passiveName = source.passiveName || '';
    });
    // 原版数据中的「攻击距离」在卡牌对局中无效：恢复原版数值后继续执行死词条折算。
    Object.keys(REPAIR_ITEM_RANGE).forEach((id) => {
      [D.ITEM_BY_ID && D.ITEM_BY_ID[id], D.ITEM_BY_ID && D.ITEM_BY_ID['22' + id]].filter(Boolean).forEach((item) => {
        if (!item.mods || item.mods.range == null) return;
        const rangeValue = Number(item.mods.range) || 0;
        delete item.mods.range;
        Object.assign(item.mods, REPAIR_ITEM_RANGE[id].hit ? { hit: REPAIR_ITEM_RANGE[id].hit } : { dodge: REPAIR_ITEM_RANGE[id].dodge });
        if (item.desc && !item.desc.includes('版本修缮：原攻击距离')) {
          item.desc = `${item.desc}<br><i>版本修缮：原攻击距离 +${rangeValue} 在卡牌对局中无实际作用，已按定位折算为生存/命中属性。</i>`;
        }
      });
    });
  }
  /* ------------------------------------------------------------------------
     商店属性全量同步：
     1) 以引擎实际结算的 mods 为唯一真实来源，补齐旧 stats 中缺失的属性；
     2) 把 mods 反写为商店面板展示用的 stats（百分比统一显示为百分点）。
     这样商店详情里看到的每条属性，购买后都会立即进入英雄面板。
     ---------------------------------------------------------------------- */
  const ITEM_MOD_RATIO_KEYS = new Set([
    'dmgAmp', 'physAmp', 'magicAmp', 'armorPenPct', 'magicPenPct', 'hpPct', 'adPct', 'apPct',
    'armorPct', 'mrPct', 'allStatsPct', 'hpRegenPct', 'shieldPower', 'healPower', 'lowHpAmp',
    'dmgReducePct', 'dmgReduceCrit', 'ultAmpPct',
  ]);
  const ITEM_STAT_RATIO_KEYS = new Set([
    ...ITEM_MOD_RATIO_KEYS, 'revivePct', 'executeBelow', 'firstAttackBonus', 'firstCardBonus',
  ]);
  // 旧 stats 里的过时字段名：若 mods 已有新版字段，就不再把它补回 mods（避免双算）。
  const ITEM_OBSOLETE_STAT_ALIASES = {
    ultCostReduce: 'ultManaReduce', rCostReduce: 'ultManaReduce',
    qCostReduce: 'qManaReduce', wCostReduce: 'wManaReduce', eCostReduce: 'eManaReduce',
    energyMax: 'maxMana', onKillEnergy: 'onKillMana', energyPenalty: 'manaRegenPenalty',
  };
  const syncItemStatsWithMods = (item) => {
    if (!item || typeof item !== 'object') return;
    const mods = { ...(item.mods || {}) };
    Object.keys(item.stats || {}).forEach((key) => {
      const raw = Number(item.stats[key]);
      if (!Number.isFinite(raw) || key === 'range' || mods[key] !== undefined) return;
      const canonical = ITEM_OBSOLETE_STAT_ALIASES[key];
      if (canonical && mods[canonical] !== undefined) return;
      // 旧 stats 里用百分点写的百分比，补进 mods 时换算为引擎使用的 0~1 小数。
      mods[key] = ITEM_MOD_RATIO_KEYS.has(key) && Math.abs(raw) > 1.5 ? raw / 100 : raw;
    });
    const stats = {};
    Object.keys(mods).forEach((key) => {
      const raw = mods[key];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw === 0) return;
      const display = ITEM_STAT_RATIO_KEYS.has(key) && Math.abs(raw) <= 1.5 ? raw * 100 : raw;
      stats[key] = Math.round(display * 1000) / 1000;
    });
    item.mods = mods;
    item.stats = stats;
  };
  const syncedItems = new Set();
  const syncItemOnce = (item) => {
    if (!item || typeof item !== 'object' || syncedItems.has(item)) return;
    syncedItems.add(item);
    syncItemStatsWithMods(item);
  };
  Object.keys(D.ITEM_BY_ID || {}).forEach((id) => syncItemOnce(D.ITEM_BY_ID[id]));
  (D.ARENA_ITEMS || []).forEach(syncItemOnce);
  (D.PRISMATIC_ITEMS || []).forEach(syncItemOnce);
  D.ITEM_STATS_SYNCED_FROM_MODS = true;
  D.syncItemStatsWithMods = syncItemStatsWithMods;

  /* ------------------------------------------------------------------------
     攻击特效联动元数据（2026-12-20）
     说明：
       - 带有 attackEffectCarry 的触发器本身会产生一次攻击特效，结算完自身后调用
         combat.js 的 fireAttackEffects()；攻击特效不会递归触发另一个攻击特效。
       - 普通攻击携带的效果由 combat.js 在 collectTriggers 中自动识别：无条件的
         basicAttack 命中触发器，以及目标残血/目标带状态/自身残血等命中条件触发器；
         “每第 N 次普通攻击”“每场首次普攻”“概率再攻击”等计数类效果不重复触发。
       - 物法皆修、破败王者之刃、纳什之牙、智慧末刃、鬼索的狂暴之刃、巨型九头蛇等
         都会在攻击特效中被再次结算。
     ---------------------------------------------------------------------- */
  const ATTACK_EFFECT_CARRIERS = { aug_225: [0], aug_29: [0], aug_2148: [0] };
  Object.keys(ATTACK_EFFECT_CARRIERS).forEach((id) => {
    const aug = D.AUGMENT_BY_ID && D.AUGMENT_BY_ID[id];
    if (!aug) return;
    aug.triggers = Array.isArray(aug.triggers) ? aug.triggers : [];
    ATTACK_EFFECT_CARRIERS[id].forEach((index) => {
      if (aug.triggers[index]) aug.triggers[index].attackEffectCarry = 1;
    });
  });
  // 接二连三：原数据只有 basicBonus 14 点伤害，没有“攻击特效再触发一次”的触发器；
  // 这里补一个空效果触发器，由引擎在每次普攻后释放一轮 attackEffect。
  const aug107 = D.AUGMENT_BY_ID && D.AUGMENT_BY_ID.aug_107;
  if (aug107) {
    aug107.triggers = Array.isArray(aug107.triggers) ? aug107.triggers : [];
    if (!aug107.triggers.some((trigger) => trigger && trigger.attackEffectCarry)) {
      aug107.triggers.push({
        on: 'basicAttack', effects: [], attackEffectCarry: 1,
        text: '接二连三：攻击特效回响',
      });
    }
  }
  // 双刀流实际命中率 = 原 30% 攻速按 0.25 折算后的 7.5%，同步修正卡面文案。
  const dualWield = D.AUGMENT_BY_ID && D.AUGMENT_BY_ID.aug_225;
  if (dualWield && dualWield.desc) {
    const hitRate = dualWield.mods && dualWield.mods.hit != null
      ? Number(dualWield.mods.hit)
      : Number((dualWield.mods || {}).asPct || 0) * 0.25;
    if (Number.isFinite(hitRate) && hitRate > 0) {
      const shown = Math.round(hitRate * 100) / 100;
      dualWield.desc = dualWield.desc.replace(
        /获得\s*<b>\d+(?:\.\d+)?%<\/b>\s*总?(?:命中率|攻击速度|攻速)/,
        `获得 <b>${shown}%</b> 总命中率`
      );
    }
  }
  // 第二批“技能牌附带攻击特效”的英雄：源自 LoL 中明确会施加 on-hit 的代表性技能。
  // 当前游戏这些英雄牌为单目标/主目标伤害牌，命中后触发一次攻击特效（不递归）。
  const EXTRA_CARD_ATTACK_EFFECTS = {
    ezreal: { keys: ['Q'], label: '秘术射击' },
    yasuo: { keys: ['Q'], label: '斩钢闪' },
    yone: { keys: ['Q'], label: '错玉切' },
    fiora: { keys: ['Q'], label: '破空斩' },
    volibear: { keys: ['W'], label: '暴怒撕咬' },
    irelia: { keys: ['Q'], label: '利刃冲击' },
    senna: { keys: ['Q'], label: '黑暗洞灭' },
    shyvana: { keys: ['Q'], label: '龙牙突刺' },
    masteryi: { keys: ['Q'], label: '阿尔法突袭' },
  };
  Object.keys(EXTRA_CARD_ATTACK_EFFECTS).forEach((champId) => {
    const champ = D.CHAMPIONS && D.CHAMPIONS[champId];
    if (!champ || !champ.cards) return;
    EXTRA_CARD_ATTACK_EFFECTS[champId].keys.forEach((key) => {
      const card = champ.cards[key];
      if (!card) return;
      if (card.desc && !card.desc.includes('攻击特效')) {
        card.desc = `${card.desc} <b>攻击特效：</b>命中时触发一次普通攻击携带的效果。`;
      }
    });
  });
  D.EXTRA_CARD_ATTACK_EFFECTS = EXTRA_CARD_ATTACK_EFFECTS;

  D.ATTACK_EFFECT_CARRIERS = {
    aug_225: '双刀流：副手弩箭附带攻击特效',
    aug_29: '虚幻武器：技能牌伤害视为一次攻击特效',
    aug_2148: '双重打击：每第3次普通攻击追加一次攻击特效',
    aug_107: '接二连三：每次普通攻击令攻击特效额外触发一次',
    'warwick:Q': '野兽之口触发一次攻击特效',
    'warwick:R': '无尽束缚第1/3/5段各触发一次攻击特效',
    'missfortune:Q': '一箭双雕每段命中触发攻击特效',
    'evelynn:E': '鞭笞命中触发攻击特效',
    'fizz:Q': '目标带流血时淘气打击触发攻击特效',
    'ashe:Q': '完整普攻只触发一次攻击特效',
    'ezreal:Q': '秘术射击命中触发一次攻击特效',
    'yasuo:Q': '斩钢闪命中触发一次攻击特效',
    'yone:Q': '错玉切命中触发一次攻击特效',
    'fiora:Q': '破空斩命中触发一次攻击特效',
    'volibear:W': '暴怒撕咬命中触发一次攻击特效',
    'irelia:Q': '利刃冲击命中触发一次攻击特效',
    'senna:Q': '黑暗洞灭命中触发一次攻击特效',
    'shyvana:Q': '龙牙突刺命中触发一次攻击特效',
  };

  D.USE_LOL_ORIGINAL_ITEM_VALUES = USE_LOL_ORIGINAL_ITEM_VALUES;
  D.LOL_BASE_ITEM_SNAPSHOT = LOL_BASE_ITEM_SNAPSHOT;

  void prismCount;
})(typeof window !== 'undefined' ? window : globalThis);
