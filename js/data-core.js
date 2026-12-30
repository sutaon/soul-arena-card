/* ==========================================================================
   斗魂牌局 · SOUL ARENA v2
   核心规则、状态、游戏模式、好友列表、AI 搭档、对手战队模板与提示。
   斗魂竞技场的赛程、扣血、棱彩装备与擂台见 data-arena.js。
   英雄 / 装备 / 海克斯 / 城邦数据分别位于 data-champions.js、data-items.js、
   data-augments.js、data-citystates.js。
   ========================================================================== */
(function (global) {
  'use strict';

  const A = (path) => `assets/${path}`;

  const RULES = {
    teams: 6,                 // 六队
    heroesPerTeam: 3,         // 3v3
    hpStart: 100,             // 队伍生命；战败扣血表、赛程与金币见 data-arena.js
    handSize: 5,
    keepLimit: 2,              // 普通回合可指定保留两张英雄技能
    passDraw: 1,               // 主动空过的下次行动多抽一张
    passPlays: 1,              // 仅下次行动多出一张技能
    sufferingFury: 5,          // 蛮王每次实际受到伤害的基础怒气
    maxCardsPerTurn: 2,   // 常规回合的技能牌上限，蓄力另加 passPlays
    cardScale: 1.8,           // 技能牌伤害/护盾/治疗的牌局倍率
    secondsPerRound: 10,      // 1 个战斗回合 = 10 秒；每秒回复 × 10 = 每回合回复
    legacyManaScale: 100,     // 旧 1 点能量 = 100 法力
    startLevel: 3,
    ultimateUnlockLevel: 6,
    ultimateHoldRounds: 3,     // 含抽到的战斗回合，自动保留，不占手动留牌名额
    ultimateRefreshChance: 0.10, // 每名英雄每个战斗回合只判定一次
    levelPerRound: 2,
    maxLevel: 18,
    startRound: 1,
    maxRounds: 12,            // 单场战斗最多 12 回合
    shrinkFromRound: 6,       // 灵魂之环开始收缩
    shrinkDamage: 45,
    basicAttackLimit: 1,
    itemSlots: 6,             // 六格装备栏，每位英雄分别拥有
    shopSlots: 3,
    augmentPicks: 1,          // 每次战备三选一
    maxAugments: 5,
    guestChoices: 3,
    cityChoices: 3, // 旧存档兼容字段，含义为主宾候选数量
  };

  const RANK_BY_LEVEL = (level) => Math.min(5, Math.max(1, Math.ceil(level / 4)));
  const ULT_RANK_BY_LEVEL = (level) => (level >= 16 ? 3 : level >= 11 ? 2 : 1);

  const STATUSES = {
    stun: { name: '晕眩', glyph: '晕', color: '#ffd37c', hard: true, desc: '跳过下一次行动。' },
    knockup: { name: '击飞', glyph: '飞', color: '#bde7ff', hard: true, desc: '跳过下一次行动。' },
    charm: { name: '魅惑', glyph: '魅', color: '#ff86c8', hard: true, desc: '跳过下一次行动。' },
    fear: { name: '恐惧', glyph: '惧', color: '#b48bff', hard: true, desc: '跳过下一次行动。' },
    taunt: { name: '嘲讽', glyph: '嘲', color: '#ffb36b', desc: '下一次行动必须攻击嘲讽来源。' },
    silence: { name: '沉默', glyph: '默', color: '#9fb4d8', desc: '无法打出技能牌，只能普通攻击。' },
    root: { name: '定身', glyph: '缚', color: '#7fd9c8', desc: '限制移动，仍可普通攻击。' },
    slow: { name: '迟滞', glyph: '滞', color: '#8fc7ff', desc: '每层使最大法力值降低 10%（最多 5 层，持续到战斗结束）。没有法力的英雄不受影响。' },
    blind: { name: '致盲', glyph: '盲', color: '#c9c9c9', desc: '下一次普通攻击必定落空。' },
    bleed: { name: '流血', glyph: '血', color: '#e26565', dot: true, damageType: 'physical', desc: '回合结束按层数造成物理伤害，然后减 1 层。' },
    burn: { name: '灼烧', glyph: '焰', color: '#ffad66', dot: true, damageType: 'magic', desc: '回合结束按层数造成魔法伤害，然后减 1 层。' },
    poison: { name: '中毒', glyph: '毒', color: '#9bd25a', dot: true, damageType: 'magic', desc: '回合结束按层数造成魔法伤害，然后减 1 层。' },
    vulnerable: { name: '易伤', glyph: '裂', color: '#ff9b8e', desc: '每层使受到的物理和魔法伤害提高 30%，技能另有说明时按技能数值计算。' },
    weak: { name: '虚弱', glyph: '弱', color: '#b9a5ff', desc: '每层使物理和魔法伤害降低 25%，按剩余伤害叠加。' },
    healcut: { name: '重伤', glyph: '伤', color: '#d98c5f', desc: '每层使受到的治疗降低 40%，按剩余治疗量叠加。' },
  };

  const STATUS_KEYS = Object.keys(STATUSES);
  const HARD_CC = STATUS_KEYS.filter((key) => STATUSES[key].hard);
  const DOTS = STATUS_KEYS.filter((key) => STATUSES[key].dot);

  const ROLE_LABEL = {
    mage: '法师', assassin: '刺客', marksman: '射手',
    support: '辅助', tank: '坦克', fighter: '战士',
  };

  const ROLE_ICON = {
    mage: '✦', assassin: '✧', marksman: '➶',
    support: '✚', tank: '⛨', fighter: '⚔',
  };

  /* AI 搭档：决定两名 AI 队友的打法与偏好 ---------------------------------- */
  const BOT_PROFILES = [
    {
      id: 'nova', name: 'NOVA-07', callsign: '微光', avatar: A('profiles/588.png'),
      title: '稳健辅助', color: '#7fd9ff',
      style: '护盾 · 治疗 · 跟随集火', aggression: 0.3, protection: 0.94, greed: 0.5,
      preferRoles: ['support', 'mage'],
      lines: {
        start: ['先站稳，再找机会。', '我盯着你们两个人的血线。', '别急着交底牌，先看他们怎么动。'],
        low: ['血线危险，护盾马上到。', '退半步，我补盾。'],
        kill: ['这个击杀很关键。', '节奏回来了。'],
      },
    },
    {
      id: 'rage', name: 'RAGE-11', callsign: '赤锋', avatar: A('profiles/4568.png'),
      title: '激进刺客', color: '#ff9b7a',
      style: '爆发 · 抢杀 · 追击', aggression: 0.92, protection: 0.32, greed: 0.9,
      preferRoles: ['assassin', 'fighter'],
      lines: {
        start: ['直接压后排，别磨蹭。', '我先手，你跟上。', '这局三回合结束。'],
        low: ['血越少，伤害越高。', '别给我护盾，给我人头。'],
        kill: ['就这？下一个。', '看到没有，这才叫切入。'],
      },
    },
    {
      id: 'bastion', name: 'BASTION-03', callsign: '铁壁', avatar: A('profiles/29.png'),
      title: '守护坦克', color: '#ffd07a',
      style: '嘲讽 · 承伤 · 反击', aggression: 0.5, protection: 0.82, greed: 0.38,
      preferRoles: ['tank', 'fighter'],
      lines: {
        start: ['我顶前面，你们找输出。', '阵型别乱，我先进场。', '让他们先交技能。'],
        low: ['我扛得住，继续打。', '这点伤不算什么。'],
        kill: ['突破点打开了。', '压上去。'],
      },
    },
  ];

  /* AI 对手队伍以英雄联盟野区生物与营地命名 ------------------------------ */
  const TEAM_TEMPLATES = [
    {
      id: 'neon', name: '迅捷蟹', tag: 'SCUTTLE', glyph: '✦',
      color: '#ff5c9d', color2: '#4b2c83', power: 1.0, aggression: 0.8,
      style: '混乱爆发', preferRoles: ['marksman', 'assassin', 'mage'],
      desc: '河道哨兵组成的机动战队，擅长抢占节奏。',
    },
    {
      id: 'noxus', name: '石甲虫营地', tag: 'KRUGS', glyph: '◆',
      color: '#f0735f', color2: '#6f2432', power: 1.06, aggression: 0.72,
      style: '流血斩杀', preferRoles: ['fighter', 'tank', 'assassin'],
      desc: '坚硬的前排配合持续输出，不轻易让出擂台。',
    },
    {
      id: 'crown', name: '锋喙鸟群', tag: 'RAPTORS', glyph: '♛',
      color: '#c7a96a', color2: '#3d4a3f', power: 1.14, aggression: 0.6, boss: true,
      style: '重装统治', preferRoles: ['tank', 'support', 'mage'],
      desc: '擅长拉扯与集火的强力鸟群。',
    },
    {
      id: 'frost', name: '魔沼蛙', tag: 'GROMP', glyph: '❄',
      color: '#9fd8ff', color2: '#2c5470', power: 1.03, aggression: 0.55,
      style: '控制消耗', preferRoles: ['mage', 'tank', 'support'],
      desc: '以厚实身板和持久作战见长。',
    },
    {
      id: 'shurima', name: '红蓝营地', tag: 'BUFF CAMP', glyph: '☀',
      color: '#f5c46b', color2: '#7a4a1c', power: 1.05, aggression: 0.7,
      style: '后期成长', preferRoles: ['fighter', 'mage', 'support'],
      desc: '蓝色增益与红色灼烧的组合，战局拖得越久越强。',
    },
    {
      id: 'shadow_wolves', name: '暗影狼群', tag: 'WOLVES', glyph: '☾',
      color: '#7f9bc1', color2: '#293a62', power: 1.02, aggression: 0.76,
      style: '迅捷游擊', preferRoles: ['assassin', 'marksman', 'fighter'],
      desc: '快速切入，围绕被孤立的目标展开追击。',
    },
  ];

  /* 游戏模式：目前只开放斗魂竞技场，其余仅作入口展示 ------------------------ */
  const MODES = [
    {
      id: 'arena', name: '斗魂竞技场', en: 'SOUL ARENA', open: true, tag: '轮换模式',
      format: '3V3V3V3V3V3', duration: '约 18 分钟', players: '6 队 · 18 人',
      art: A('maps/magma-chamber.jpg'), artPos: '50% 50%', glyph: '✦',
      desc: '六队十八人同场竞技。战败按回合扣血，生命扣完才出局，最后的队伍夺冠。',
      tags: ['173 位英雄', '479 个海克斯', '262 件装备', '单局约 18 分钟'],
    },
    {
      id: 'aram', name: '极地大乱斗', en: 'HOWLING ABYSS', open: false, tag: '经典模式',
      format: '5V5', duration: '约 25 分钟', players: '10 人',
      art: A('splash/ashe.jpg'), artPos: '50% 18%', glyph: '❄',
      desc: '一条被风雪覆盖的桥，一场没有退路的团战。',
    },
    {
      id: 'rift', name: '召唤师峡谷', en: "SUMMONER'S RIFT", open: false, tag: '排位模式',
      format: '5V5', duration: '约 35 分钟', players: '10 人',
      art: A('splash/garen.jpg'), artPos: '60% 18%', glyph: '♛',
      desc: '三条兵线与一座水晶，最经典的战场。',
    },
    {
      id: 'tft', name: '云顶之弈', en: 'TEAMFIGHT TACTICS', open: false, tag: '自走棋',
      format: '8 人', duration: '约 30 分钟', players: '8 人',
      art: A('splash/aurelionsol.jpg'), artPos: '50% 20%', glyph: '♜',
      desc: '买牌、布阵、看他们自己打完一整局。',
    },
    {
      id: 'coop', name: '人机对战', en: 'CO-OP VS AI', open: false, tag: '练习模式',
      format: '5V5', duration: '约 20 分钟', players: '10 人',
      art: A('splash/lux.jpg'), artPos: '55% 20%', glyph: '✚',
      desc: '和电脑打一场热身局，随便试英雄。',
    },
    {
      id: 'custom', name: '自定义对局', en: 'CUSTOM GAME', open: false, tag: '自定义',
      format: '自由', duration: '不限', players: '2 – 10 人',
      art: A('splash/twistedfate.jpg'), artPos: '55% 18%', glyph: '✧',
      desc: '自己定规则，自己拉人，自己开一局。',
    },
  ];

  /* 好友列表：状态会在本地被模拟（上线 / 进对局 / 回应邀请） -------------------- */
  const FRIEND_STATUS = {
    online: '在线 · 大厅',
    lobby: '在线 · 大厅',
    party: '组队中 · 你的房间',
    ingame: '游戏中 · 斗魂竞技场',
    away: '离开',
    offline: '离线',
  };

  const FRIEND_ACCEPT_LINES = ['来了来了', '等我两秒，这就进', '开开开', '行，这把我上'];
  const FRIEND_DECLINE_LINES = ['这把先不来了，下把叫我', '正在吃饭，稍后再说', '在等一个朋友，满了叫你', '今天只想打人机'];

  const FRIENDS = [
    {
      id: 'qingfeng', name: '青枫', tag: 'CN17', avatar: A('profiles/588.png'), level: 142, rank: '斗魂王者',
      status: 'online', preferRoles: ['assassin', 'fighter'], aggression: 0.86, protection: 0.3, acceptRate: 0.95, reply: [1.3, 2.4],
    },
    {
      id: 'tangtang', name: '糖糖不加糖', tag: 'CN23', avatar: A('profiles/4568.png'), level: 96, rank: '斗魂铂金',
      status: 'online', preferRoles: ['support', 'mage'], aggression: 0.35, protection: 0.92, acceptRate: 0.9, reply: [1.6, 2.8],
    },
    {
      id: 'shanding', name: '山顶洞人', tag: 'CN08', avatar: A('profiles/29.png'), level: 210, rank: '斗魂宗师',
      status: 'online', preferRoles: ['tank', 'fighter'], aggression: 0.5, protection: 0.82, acceptRate: 0.8, reply: [1.8, 3.2],
    },
    {
      id: 'ruibukedang', name: '锐不可当', tag: 'CN05', avatar: A('profiles/4569.png'), level: 77, rank: '斗魂黄金',
      status: 'online', preferRoles: ['marksman'], aggression: 0.78, protection: 0.35, acceptRate: 0.85, reply: [1.2, 2.2],
    },
    {
      id: 'suci', name: '苏辞', tag: 'CN40', avatar: A('profiles/4581.png'), level: 120, rank: '斗魂钻石',
      status: 'lobby', preferRoles: ['mage'], aggression: 0.6, protection: 0.5, acceptRate: 0.75, reply: [2.0, 3.6],
    },
    {
      id: 'yeyu', name: '夜雨声烦', tag: 'CN12', avatar: A('profiles/5212.png'), level: 188, rank: '斗魂大师',
      status: 'away', preferRoles: ['marksman', 'assassin'], aggression: 0.7, protection: 0.4, acceptRate: 0.4, reply: [5, 8],
    },
    {
      id: 'amu', name: '阿木', tag: 'CN31', avatar: A('profiles/907.png'), level: 65, rank: '斗魂白银',
      status: 'ingame', preferRoles: ['tank', 'support'], aggression: 0.4, protection: 0.8, acceptRate: 0, reply: [2, 3],
    },
    {
      id: 'moyu', name: '摸鱼大师', tag: 'CN02', avatar: A('profiles/29.png'), level: 54, rank: '斗魂青铜',
      status: 'offline', preferRoles: ['fighter'], aggression: 0.6, protection: 0.5, acceptRate: 0.7, reply: [2, 4],
    },
    {
      id: 'buzaichi', name: '不再犹豫', tag: 'CN66', avatar: A('profiles/588.png'), level: 133, rank: '斗魂黄金',
      status: 'offline', preferRoles: ['fighter', 'tank'], aggression: 0.65, protection: 0.5, acceptRate: 0.7, reply: [2, 4],
    },
    {
      id: 'liangcheng', name: '凉城旧梦', tag: 'CN19', avatar: A('profiles/4568.png'), level: 91, rank: '斗魂铂金',
      status: 'offline', preferRoles: ['mage'], aggression: 0.55, protection: 0.5, acceptRate: 0.7, reply: [2, 4],
    },
    {
      id: 'wuli', name: '雾里看花', tag: 'CN88', avatar: A('profiles/4569.png'), level: 47, rank: '斗魂白银',
      status: 'offline', preferRoles: ['support'], aggression: 0.3, protection: 0.8, acceptRate: 0.7, reply: [2, 4],
    },
    {
      id: 'yikou', name: '一口一个', tag: 'CN55', avatar: A('profiles/4581.png'), level: 160, rank: '斗魂翡翠',
      status: 'offline', preferRoles: ['tank', 'marksman'], aggression: 0.6, protection: 0.5, acceptRate: 0.7, reply: [2, 4],
    },
  ];

  const TIPS = [
    '技能按英雄消耗法力、能量、生命或专属资源。6 级起每回合有 10% 概率刷出 R，通常每回合可打出 2 张技能牌，蓄力后可打出 3 张。',
    '1 个战斗回合 = 10 秒：每回合开始按「每秒基础生命 / 法力回复 × 10」自然回复，装备与海克斯的回复也计入每回合数值。',
    '每名英雄有 2 格生命药剂，法力英雄另有 2 格法力药剂。战备时用个人金币购买，战斗中随时可用。',
    '点击手牌上的「留牌」可保留最多 2 张技能，仍可打出。主动空过且未指定时保留当前手牌，最多 5 张。召唤师牌不保留。',
    '本回合没有行动时直接结束，下次能施放技能的回合补到 6 张，可打 3 张技能。奖励不叠加，自动跳过无奖励。',
    '护甲减免物理伤害，魔抗减免魔法伤害。真实伤害无视双抗、增减伤和虚弱，通用护盾和无敌仍然有效。',
    '连续 5 次因硬控或沉默无法施放技能，立即清除控制，接下来 3 回合免控。',
    '每名英雄有自己的金币、装备、海克斯与锻体属性，购买和属性强化只影响本人。',
    '第 6 个战斗回合起灵魂之环开始收缩，所有英雄每回合受到越来越多真实伤害。',
    '队伍生命 100：第 1–4 回合战败扣 15，第 5–8 回合扣 20，第 9–12 回合扣 30，之后扣 35。',
    '第 1 回合发放 500 金币；第 4、6、9、11、13 回合发放 2500 金币。传奇装备铁砧统一收取 2250 金币，属性锻造器花费 750 金币。',
    '每个赛程回合对应固定英雄等级：3、5、7、9、11、12、13、14、15、16、17、18，之后保持 18 级。',
    '海克斯按官方赛程开放；第 2 回合投票选择主宾并领取棱彩装备铁砧，第 8 回合投票并进入制作回合。',
    '第 1 回合发 500 金币，第 4、6、9、11、13 回合各发 2500 金币；金币留存。城邦设定不提供斗魂竞技场属性。',
    '每名英雄每回合能发起一次复活，仍可正常行动。发起者存活 3 回合后，队友以 40% 生命重返战场。',
    '某些擂台上有能量花卉：普通攻击打花可以回血、获得护盾，并返还这次普攻。',
  ];

  const TIER_LABEL = { silver: '白银', gold: '黄金', prismatic: '棱彩', event: '事件' };
  const TIER_EN = { silver: 'SILVER', gold: 'GOLD', prismatic: 'PRISMATIC', event: 'EVENT' };
  const TIER_ORDER = ['silver', 'gold', 'prismatic', 'event'];

  const PATCH = '16.23.1';

  global.ArenaData = global.ArenaData || {};
  Object.assign(global.ArenaData, {
    RULES,
    RANK_BY_LEVEL,
    ULT_RANK_BY_LEVEL,
    STATUSES,
    STATUS_KEYS,
    HARD_CC,
    DOTS,
    ROLE_LABEL,
    ROLE_ICON,
    MODES,
    FRIENDS,
    FRIEND_STATUS,
    FRIEND_ACCEPT_LINES,
    FRIEND_DECLINE_LINES,
    BOT_PROFILES,
    TEAM_TEMPLATES,
    TIPS,
    TIER_LABEL,
    TIER_EN,
    TIER_ORDER,
    PATCH,
  });
})(window);
