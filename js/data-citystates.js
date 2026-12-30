/* ==========================================================================
   斗魂牌局 · 符文之地城邦设定资料
   斗魂竞技场使用 Guest of Honor 主宾投票，城邦条目用于地图背景、图鉴与城邦设定展示。
   这里保留城邦名称、颜色、原画、设定文案与风味文案，不提供局内属性。
   本文件由 tools/build_citystates.py 生成，请修改脚本后重新生成。
   ========================================================================== */
(function (global) {
  'use strict';

  const DATA = [
    {
      id: 'noxus',
      name: '诺克萨斯',
      subtitle: '征服者之城',
      color: '#c0392b',
      color2: '#3a1210',
      glyph: '⚔',
      art: 'assets/splash/darius.jpg',
      desc: '本回合所有英雄造成的伤害提高 <b>10%</b>；每次击杀额外获得 <b>40</b> 金币。',
      flavor: '力量不需要理由，只需要下一个对手。',
      lore: '诺克萨斯是瓦洛兰东部的扩张帝国，崇尚力量与野心。无论出身与血统，只要能在残酷的竞争中证明自己，就能在帝国中赢得一席之地。',
      vote: '伤害',
      mods: {
        teamAura: { dmgAmp: 0.1 },
        enemyAura: { dmgAmp: 0.1 },
        goldPerKill: 40,
      },
    },
    {
      id: 'bilgewater',
      name: '比尔吉沃特',
      subtitle: '赏金之港',
      color: '#d9a441',
      color2: '#0e2a2e',
      glyph: '⚓',
      art: 'assets/splash/missfortune.jpg',
      desc: '本回合所有英雄造成的伤害提高 <b>18%</b>，但最大生命降低 <b>10%</b>。',
      flavor: '潮水会带走尸体，也会带来赏金。',
      lore: '比尔吉沃特是蓝焰岛上的法外港口，海盗、赏金猎人与走私者在此交易。这里没有永久的律法，只有潮汐、悬赏与刀锋下的契约。',
      vote: '伤害',
      mods: {
        teamAura: { dmgAmp: 0.18, hpPct: -10 },
        enemyAura: { dmgAmp: 0.18, hpPct: -10 },
      },
    },
    {
      id: 'demacia',
      name: '德玛西亚',
      subtitle: '光明壁垒',
      color: '#4a90d9',
      color2: '#0c1b33',
      glyph: '🛡',
      art: 'assets/splash/lux.jpg',
      desc: '本回合所有英雄获得 <b>20</b> 点护甲与 <b>20</b> 点魔抗；你方英雄在每场战斗开始时额外获得 <b>30</b> 点护盾。',
      flavor: '城墙之内，光明永不熄灭。',
      lore: '德玛西亚以禁魔石城墙与骑士传统闻名，崇尚秩序、荣耀与守护。它对魔法心怀戒惧，也在荣耀与偏见之间寻找自己的道路。',
      vote: '防御',
      mods: {
        teamAura: { armor: 20, mr: 20, startShield: 30 },
        enemyAura: { armor: 20, mr: 20 },
      },
    },
    {
      id: 'freljord',
      name: '弗雷尔卓德',
      subtitle: '永冻荒原',
      color: '#6fc7e8',
      color2: '#0d2738',
      glyph: '❄',
      art: 'assets/splash/ashe.jpg',
      desc: '本回合所有英雄最大生命提高 <b>12%</b>；你方英雄受到攻击时，对攻击者造成 <b>8</b> 点真实伤害。',
      flavor: '在这里，冬天不是季节，是法则。',
      lore: '弗雷尔卓德是北方永冻的荒原，部族在风雪中争夺生存与统一。这里的人信奉严酷的试炼，只有最坚韧的战士才能带部族走过长夜。',
      vote: '防御',
      mods: {
        teamAura: { hpPct: 12, thorns: 8 },
        enemyAura: { hpPct: 12 },
      },
    },
    {
      id: 'zaun',
      name: '祖安',
      subtitle: '炼金地下城',
      color: '#7ed957',
      color2: '#122018',
      glyph: '☣',
      art: 'assets/splash/jinx.jpg',
      desc: '本回合所有队伍的商店价格降低 <b>20%</b>，并获得 <b>2</b> 次免费刷新。',
      flavor: '只要价钱合适，炼金术什么都能修好。',
      lore: '祖安是皮尔特沃夫地下的炼金之城，管道、霓虹与毒雾交织。这里的人相信知识不应受束缚，任何交易都可能在地下市场达成。',
      vote: '经济',
      mods: {
        shopDiscount: 20,
        freeRerolls: 2,
      },
    },
    {
      id: 'shurima',
      name: '恕瑞玛',
      subtitle: '黄沙帝国',
      color: '#e0b34a',
      color2: '#33240c',
      glyph: '☀',
      art: 'assets/splash/azir.jpg',
      desc: '本回合所有队伍获得 <b>100</b> 金币。',
      flavor: '太阳升起时，黄沙记得每一个帝国。',
      lore: '恕瑞玛曾是沙漠中央的太阳帝国，飞升者的传说与古老遗迹仍埋在黄沙之下。太阳圆盘再度升起，沉睡的帝国正试图重生。',
      vote: '经济',
      mods: {
        goldPerRound: 100,
      },
    },
    {
      id: 'ionia',
      name: '艾欧尼亚',
      subtitle: '灵境之岛',
      color: '#e08ac0',
      color2: '#331a33',
      glyph: '☯',
      art: 'assets/splash/yasuo.jpg',
      desc: '本回合所有英雄的终极技能费用降低 <b>1</b> 点；你方英雄每回合额外恢复 <b>1</b> 点能量。',
      flavor: '剑随心动，风随意起。',
      lore: '艾欧尼亚是东方的灵性群岛，元素、灵体与凡人在这里共同生活。它不设常备军，却有着守护家园与平衡的坚定意志。',
      vote: '能量',
      mods: {
        teamAura: { ultCostReduce: 1, roundEnergy: 1 },
        enemyAura: { ultCostReduce: 1 },
      },
    },
    {
      id: 'piltover',
      name: '皮尔特沃夫',
      subtitle: '进步之城',
      color: '#5fd3e0',
      color2: '#173039',
      glyph: '⚙',
      art: 'assets/splash/jayce.jpg',
      desc: '本回合所有英雄的能量上限提高 <b>1</b> 点。',
      flavor: '每一寸进步，都由齿轮与野心驱动。',
      lore: '皮尔特沃夫是海克斯科技之城，学者、工匠与商人在此追求进步。齿轮与海克斯水晶推动着城市的繁荣，也让它在浪潮中不断向前。',
      vote: '能量',
      mods: {
        teamAura: { energyMax: 1 },
        enemyAura: { energyMax: 1 },
      },
    },
    {
      id: 'ixtal',
      name: '以绪塔尔',
      subtitle: '元素密林',
      color: '#4fbf8f',
      color2: '#0d2a22',
      glyph: '❖',
      art: 'assets/splash/qiyana.jpg',
      desc: '本回合所有英雄的攻击速度提高 <b>15%</b>，暴击率提高 <b>15%</b>。',
      flavor: '密林不欢迎闯入者，元素也不。',
      lore: '以绪塔尔是隐藏在密林中的元素王国，元素魔法在此延续千年。与世隔绝的城邦对外来者保持警惕，也守护着古老的智慧。',
      vote: '暴击',
      mods: {
        teamAura: { asPct: 15, crit: 15 },
        enemyAura: { asPct: 15, crit: 15 },
      },
    },
    {
      id: 'void',
      name: '虚空',
      subtitle: '吞噬之域',
      color: '#9b6bd6',
      color2: '#1b1030',
      glyph: '◈',
      art: 'assets/splash/khazix.jpg',
      desc: '本回合所有英雄的暴击伤害提高 <b>20%</b>；你方英雄的暴击伤害提高至 <b>35%</b>，且对生命低于 <b>40%</b> 的敌人伤害提高 <b>15%</b>。',
      flavor: '虚空不憎恨你，它只是饿。',
      lore: '虚空是符文之地之外的异界，吞噬一切生命与希望。被虚空侵蚀的土地与生物，至今仍是大陆上最深的恐惧。',
      vote: '暴击',
      mods: {
        teamAura: { critDmg: 35, lowHpAmp: 0.15 },
        enemyAura: { critDmg: 20 },
      },
    },
    {
      id: 'targon',
      name: '巨神峰',
      subtitle: '星界之巅',
      color: '#9fb7ff',
      color2: '#161a3a',
      glyph: '✦',
      art: 'assets/splash/pantheon.jpg',
      desc: '本回合所有英雄的护盾值与治疗效果提高 <b>15%</b>；你方英雄提高至 <b>25%</b>，且每回合回复 <b>15</b> 点生命。',
      flavor: '星辰俯视凡人，也考验凡人。',
      lore: '巨神峰直插云霄，是星灵与凡人信仰交汇之地。经受住试炼的攀登者，可能获得星灵的力量，成为守护世界的飞升者。',
      vote: '治疗',
      mods: {
        teamAura: { healPower: 25, shieldPower: 25, roundHeal: 15 },
        enemyAura: { healPower: 15, shieldPower: 15 },
      },
    },
    {
      id: 'shadow_isles',
      name: '暗影岛',
      subtitle: '蚀魂群岛',
      color: '#5fd6a8',
      color2: '#0b1f1b',
      glyph: '☠',
      art: 'assets/splash/mordekaiser.jpg',
      desc: '本回合所有英雄获得一次以 <b>15%</b> 生命复生的机会；你方英雄以 <b>30%</b> 生命复生，并在每场战斗开始时获得 <b>35</b> 点护盾。',
      flavor: '死亡不是终点，只是另一种筹码。',
      lore: '暗影岛是西北海域的破碎群岛，曾因一场灾变被死亡魔法笼罩。亡者与怨灵在迷雾中游荡，生者鲜少踏足。',
      vote: '功能',
      mods: {
        teamAura: { reviveOnce: true, revivePct: 0.3, startShield: 35 },
        enemyAura: { reviveOnce: true, revivePct: 0.15 },
      },
    },
  ];

  /* ------------------------------------------------------------------------
     2026-12-20 · 城邦法则实装：每回合按 12 城邦轮换，法则对双方所有英雄生效。
     mods 字段全部为战斗/经济引擎已支持的键；旧版无效字段
     （teamAura / enemyAura / asPct / energyMax / ultCostReduce / roundEnergy / ms）已重写。
     ---------------------------------------------------------------------- */
  const CITY_RULES = {
    noxus: {
      vote: '伤害',
      desc: '诺克萨斯法则：所有英雄造成的伤害提高 <b>10%</b>；每次击杀额外获得 <b>40</b> 金币。',
      mods: { dmgAmp: 0.10, goldPerKill: 40 },
    },
    bilgewater: {
      vote: '伤害',
      desc: '比尔吉沃特法则：所有英雄造成的伤害提高 <b>18%</b>，但最大生命降低 <b>10%</b>，以血搏命。',
      mods: { dmgAmp: 0.18, hpPct: -10 },
    },
    demacia: {
      vote: '防御',
      desc: '德玛西亚法则：所有英雄护甲与魔抗各提高 <b>20</b> 点，并在每场战斗开始时获得 <b>30</b> 点护盾。',
      mods: { armor: 20, mr: 20, startShield: 30 },
    },
    freljord: {
      vote: '防御',
      desc: '弗雷尔卓德法则：所有英雄最大生命提高 <b>12%</b>；受到攻击时对攻击者反弹 <b>8</b> 点真实伤害。',
      mods: { hpPct: 12, thorns: 8 },
    },
    zaun: {
      vote: '经济',
      desc: '祖安法则：所有队伍商店价格降低 <b>20%</b>，并在战备阶段获得 <b>2</b> 次免费刷新。',
      mods: { shopDiscount: 20, freeRerolls: 2 },
    },
    shurima: {
      vote: '经济',
      desc: '恕瑞玛法则：所有队伍每回合额外获得 <b>100</b> 金币。',
      mods: { goldPerRound: 100 },
    },
    ionia: {
      vote: '能量',
      desc: '艾欧尼亚法则：所有英雄的终极技能伤害提高 <b>15%</b>；每回合额外回复 <b>30</b> 点法力，专属资源英雄额外回复 <b>15</b> 点资源。',
      mods: { roundMana: 30, roundPower: 15, ultAmpPct: 0.15 },
    },
    piltover: {
      vote: '能量',
      desc: '皮尔特沃夫法则：所有英雄终极技能法力消耗降低 <b>20</b>，每回合额外回复 <b>20</b> 点法力（专属资源英雄回复 <b>10</b> 点），战斗开始获得 <b>25</b> 点护盾。',
      mods: { roundMana: 20, roundPower: 10, startShield: 25, ultManaReduce: 20 },
    },
    ixtal: {
      vote: '暴击',
      desc: '以绪塔尔法则：所有英雄暴击几率提高 <b>15%</b>，暴击伤害提高 <b>15%</b>。',
      mods: { crit: 15, critDmg: 15 },
    },
    void: {
      vote: '暴击',
      desc: '虚空法则：所有英雄暴击伤害提高 <b>20%</b>；对生命低于 <b>40%</b> 的敌人造成的伤害提高 <b>15%</b>。',
      mods: { critDmg: 20, lowHpAmp: 0.15 },
    },
    targon: {
      vote: '治疗',
      desc: '巨神峰法则：所有英雄的护盾值与治疗效果提高 <b>25%</b>，并在每回合结束时回复 <b>15</b> 点生命。',
      mods: { healPower: 25, shieldPower: 25, roundHeal: 15 },
    },
    shadow_isles: {
      vote: '功能',
      desc: '暗影岛法则：所有英雄获得一次以 <b>25%</b> 生命复生的机会，并在每场战斗开始时获得 <b>35</b> 点护盾。',
      mods: { reviveOnce: true, revivePct: 0.25, startShield: 35 },
    },
  };

  DATA.forEach((region, index) => {
    region.order = index + 1;
    const rule = CITY_RULES[region.id];
    if (rule) {
      region.vote = rule.vote;
      region.desc = rule.desc;
      region.mods = rule.mods;
      if (rule.triggers) region.triggers = rule.triggers;
      else delete region.triggers;
    }
    region.active = true;
  });

  global.ArenaData = global.ArenaData || {};
  global.ArenaData.CITY_STATES = DATA;
  global.ArenaData.CITY_STATE_BY_ID = Object.fromEntries(DATA.map((x) => [x.id, x]));
  global.ArenaData.CITY_ROTATION = DATA.map((x) => x.id);
  // 第 N 回合的城邦法则：按 12 城邦顺序轮换，一局 12 回合正好走遍全部城邦。
  global.ArenaData.cityStateForRound = (round) => {
    const n = Math.max(1, Math.round(Number(round) || 1));
    return DATA[(n - 1) % DATA.length];
  };
})(typeof window !== 'undefined' ? window : globalThis);
