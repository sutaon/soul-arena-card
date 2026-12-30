/* ==========================================================================
   斗魂牌局 · 34 名英雄机制改版（2026-12-18）
   依据：《英雄机制设计》
   法力消耗来自《英雄联盟资料大全》中各技能的「消耗」行；
   伤害、护盾、治疗等仍按牌局倍率 RULES.cardScale 结算。
   本文件在 data-overrides.js 之后、core.js 之前载入，只改写指定英雄。
   ========================================================================== */
(function (global) {
  'use strict';

  const D = global.ArenaData;
  const CH = D && D.CHAMPIONS;
  if (!CH) return;

  function passive(id, desc, mods, triggers) {
    const p = CH[id] && CH[id].passive;
    if (!p) return;
    p.desc = desc;
    p.mods = mods || {};
    p.triggers = triggers || [];
  }

  function card(id, key, patch) {
    const c = CH[id] && CH[id].cards && CH[id].cards[key];
    if (!c) return;
    ['dmg', 'shield', 'heal', 'effects', 'choiceModes', 'defaultChoice', 'special',
      'executeBelow', 'bonus', 'lowHpBonus', 'signature', 'hits'].forEach((prop) => delete c[prop]);
    Object.assign(c, patch);
  }

  /* ---------------------------------------------------------------------- */
  /* 1. 安妮                                                                 */
  /* ---------------------------------------------------------------------- */
  passive('annie',
    '【嗜火】开局与复起时带满 <b>4</b> 层。施放技能牌或普通攻击各叠 1 层；满层后，下一张伤害技能牌消耗全部层数，使命中的敌人晕眩 <b>1</b> 回合（跳过下次行动）。被动获得 <b>10% / 15% / 20%</b> 法术穿透（随 R 等级）。',
    {}, []);
  card('annie', 'Q', {
    type: 'attack', target: 'enemy', special: 'annie_fireball_refund',
    dmg: { base: [80, 125, 170, 215, 260], ap: 0.8, type: 'magic', hits: 1 },
    desc: '向目标投出火球，造成 <b>{{dmg}}</b> 点魔法伤害。若此牌击杀目标，返还本次法力消耗、把【碎裂之火】收回手牌，并退回本回合已用的技能牌次数。',
  });
  card('annie', 'W', {
    type: 'attack', target: 'allEnemies',
    dmg: { base: [60, 95, 130, 165, 200], ap: 0.7, type: 'magic', hits: 1 },
    desc: '向锥形区域施放烈焰，对所有敌人造成 <b>{{dmg}}</b> 点魔法伤害。',
  });
  card('annie', 'E', {
    type: 'guard', target: 'lowestAlly', special: 'annie_molten',
    shield: { base: [60, 95, 130, 165, 200], ap: 0.4, target: 'lowestAlly' },
    desc: '为生命比例最低的友方（含自己）提供 <b>{{shield}}</b> 点护盾。护盾存在时，每名敌人首次以攻击或技能命中持盾者，会受到 <b>{{reflect}}</b> 点魔法反伤。提伯斯被召唤时也会获得这层护盾。',
  });
  card('annie', 'R', {
    type: 'ultimate', target: 'allEnemies', special: 'annie_tibbers',
    dmg: { base: [120, 220, 320], ap: 0.65, type: 'magic', hits: 1 },
    desc: '召唤提伯斯，对目标区域所有敌人造成 <b>{{dmg}}</b> 点魔法伤害。提伯斯按 R 等级获得 <b>{{tibbersAd}}</b> 点攻击力，每回合可攻击 <b>2</b> 次并灼烧造成 <b>{{tibbersBurn}}</b> 点魔法伤害；提伯斯在以下情况下会变得暴怒：在被召唤出来时、在安妮晕眩一名敌方英雄时、以及在安妮阵亡时，暴怒时伤害提高 <b>25%</b>，每回合可攻击次数 <b>+3</b>。提伯斯拥有：<b>{{tibbersHp}}</b> 生命值、<b>{{tibbersResist}}</b> 护甲、<b>{{tibbersResist}}</b> 魔法抗性、<b>{{tibbersAd}}</b> 攻击力。',
  });

  /* ---------------------------------------------------------------------- */
  /* 2. 奥拉夫                                                                */
  /* ---------------------------------------------------------------------- */
  passive('olaf',
    '【狂战之怒】基于已损失生命值获得 <b>8%–25%</b> 生命偷取，在生命值降至 30% 时达到上限。被动获得 <b>10/15/20</b> 点护甲与魔抗（随 R 等级）。',
    { olafRage: true }, []);
  card('olaf', 'Q', {
    type: 'attack', target: 'allEnemies',
    dmg: { base: [70, 120, 170, 220, 270], ad: 1, type: 'physical', hits: 1 },
    effects: [
      { type: 'buff', stat: 'armorPct', amount: -20, turns: 3, target: 'allEnemies' },
      { type: 'buff', stat: 'hit', amount: -15, turns: 3, target: 'allEnemies' },
    ],
    desc: '掷出战斧，对所有敌人造成 <b>{{dmg}}</b> 点物理伤害。被命中的敌人护甲降低 <b>20%</b>、命中率降低 <b>15%</b>，持续 <b>3</b> 回合。',
  });
  card('olaf', 'W', {
    type: 'guard', target: 'self',
    shield: { base: [10, 40, 70, 100, 130], missingHp: 0.175, target: 'self' },
    effects: [{ type: 'buff', stat: 'lifesteal', amount: 35, turns: 6, target: 'self' }],
    desc: '获得 <b>{{shield}}</b> 点护盾（含已损失生命值加成）；生命偷取提高 <b>35%</b>，持续 <b>6</b> 回合。',
  });
  card('olaf', 'E', {
    type: 'attack', target: 'enemy', special: 'olaf_recoil',
    dmg: { base: [70, 115, 160, 205, 250], ad: 0.5, type: 'true', hits: 1 },
    desc: '对目标造成 <b>{{dmg}}</b> 点真实伤害，无视护甲与魔抗；自身受到相当于本次伤害 <b>3%</b> 的真实伤害反噬。攻击会使这个技能的卡牌充能增加 <b>10%</b>，达到 <b>100%</b> 的时候可以获得一张不消耗蓝量、不受卡牌次数限制的鲁莽挥击。',
  });
  card('olaf', 'R', {
    type: 'ultimate', target: 'self', special: 'olaf_r',
    effects: [
      { type: 'cleanse', target: 'self' },
      { type: 'buff', stat: 'adPct', amount: 25, turns: 3, target: 'self' },
    ],
    desc: '立刻净化自身控制效果，接下来 <b>3</b> 回合免疫新的控制。获得 <b>{{olafAd}}</b> 点攻击力，并额外获得 <b>25%</b> 攻击力；打出普通攻击时，免疫控制的持续时间延长 <b>0.25</b> 回合。',
  });

  /* ---------------------------------------------------------------------- */
  /* 3. 加里奥                                                                */
  /* ---------------------------------------------------------------------- */
  passive('galio',
    '【巨像重击】每回合的第一次普通攻击会横扫敌方全体，额外造成 <b>10–65</b>（随等级，+75% 攻击力 +30% 法强 +40% 额外魔抗）魔法伤害。若加里奥连续 <b>2</b> 回合没有受到伤害，则获得 <b>8% / 11% / 14% / 17% / 20%</b> 最大生命值的魔法护盾（随 Q 等级）。',
    {}, []);
  card('galio', 'Q', {
    type: 'attack', target: 'allEnemies', special: 'galio_wind',
    dmg: { base: [70, 105, 140, 175, 210], ap: 0.7, type: 'magic', hits: 2 },
    desc: '发射两道罡风，每道对敌方全体造成 <b>{{dmg}}</b> 点魔法伤害。罡风汇聚成龙卷风，随后 <b>2</b> 个回合结束时，对每名敌人造成其最大生命值 <b>{{wind}}%</b> 的魔法伤害。',
  });
  card('galio', 'W', {
    type: 'control', target: 'enemyAndTeammate', special: 'galio_w',
    desc: '开始蓄力（最多蓄力 <b>3</b> 回合）：加里奥使即将到来的魔法伤害降低（<b>{{galioMagicDr}}</b>），使即将到来的物理伤害降低（<b>{{galioPhysDr}}</b>）。释放（普通攻击或者使用技能）：加里奥嘲讽附近的敌方英雄 <b>1</b> 到 <b>3</b> 回合，造成（<b>{{galioWMin}}</b>）到（<b>{{galioWMax}}</b>）魔法伤害，并使伤害减免的持续时长延长 <b>1</b> 回合。嘲讽的持续时长、伤害取决于他的蓄力时长。',
  });
  card('galio', 'E', {
    type: 'attack', target: 'enemy',
    dmg: { base: [100, 135, 170, 205, 240], ap: 1, type: 'magic', hits: 1 },
    effects: [{ type: 'status', status: 'stun', stacks: 1, target: 'enemy' }],
    desc: '正义冲拳击飞目标，造成 <b>{{dmg}}</b> 点魔法伤害，并使其晕眩 <b>1</b> 回合。',
  });
  card('galio', 'R', {
    type: 'ultimate', target: 'self', special: 'galio_entry',
    effects: [
      { type: 'heal', amount: 0, scale: { hp: 0.25 }, target: 'self' },
      { type: 'status', status: 'stun', stacks: 1, target: 'allEnemies' },
    ],
    desc: '飞向生命比例最低的友方，为其提供其最大生命值 <b>{{galioShield}}%</b> 的魔法护盾（随 R 等级），击飞敌方全体 <b>1</b> 回合，并回复自身 <b>25%</b> 最大生命值。自身倒下时若仍有队友存活且手牌中有此牌、法力足够，会自动消耗此牌以 <b>25%</b> 生命返场；每场战斗限一次。',
  });

  /* ---------------------------------------------------------------------- */
  /* 4. 崔斯特                                                                */
  /* ---------------------------------------------------------------------- */
  passive('twistedfate',
    '【灌铅骰子】每次对敌方英雄造成实际伤害，都会按伤害量获得 <b>10–60</b> 枚个人金币（伤害越高金币越多）。每第 <b>4</b> 次普通攻击会触发【卡牌骗术】，追加 <b>65–165</b>（+20% 攻击力 +40% 法强）魔法伤害。',
    { loadedDiceTier: 60, stackedDeck: 4 }, []);
  card('twistedfate', 'Q', {
    type: 'attack', target: 'enemy', special: 'tf_three_cards',
    dmg: { base: [60, 105, 150, 195, 240], ad: 0.5, ap: 0.85, type: 'magic', hits: 1 },
    desc: '扔出三张万能牌，分别命中最多 <b>3</b> 名不同的敌人，每名受到 <b>{{dmg}}</b> 点魔法伤害；目标不足 3 人时不会重复命中。',
  });
  card('twistedfate', 'W', {
    type: 'utility', target: 'self', special: 'tf_pick', defaultChoice: 'blue',
    choiceModes: [
      {
        id: 'blue', name: '蓝牌 · 回蓝', desc: '下次普攻追加 <b>{{blue}}</b> 点魔法伤害，并回复 <b>{{blueMana}}</b> 法力，(可通过【暴击率】至多提升至25%)魔法伤害。',
      },
      {
        id: 'red', name: '红牌 · 范围与削弱', desc: '下次普攻对敌方全体追加 <b>{{red}}</b> 点魔法伤害，并使命中率降低 <b>50%</b>，持续 3 回合，(可通过【暴击率】至多提升至25%)魔法伤害。',
      },
      {
        id: 'yellow', name: '黄牌 · 晕眩', desc: '下次普攻追加 <b>{{yellow}}</b> 点魔法伤害，并晕眩目标 <b>{{ultRank}}</b> 回合（随 R 等级），(可通过【暴击率】至多提升至25%)魔法伤害。',
      },
    ],
    desc: '挑选红、黄、蓝牌中的一张，保留到下次命中的普通攻击：蓝牌伤害并回复法力；红牌群体伤害并降低敌人 <b>50%</b> 命中 <b>3</b> 回合；黄牌伤害并晕眩目标 <b>{{ultRank}}</b> 回合。再次选牌会替换保留的牌。',
  });
  card('twistedfate', 'E', {
    type: 'utility', target: 'self', special: 'tf_stack',
    desc: '被动：每第 <b>4</b> 次普通攻击追加 <b>{{stackedDeck}}</b> 点魔法伤害。主动：把卡牌骗术的计数补至 <b>3</b>，下一次命中的普攻立刻触发，然后重新计数。',
  });
  card('twistedfate', 'R', {
    type: 'ultimate', target: 'allEnemies', special: 'tf_destiny',
    dmg: { base: [100, 300, 500], ap: 0.3, type: 'magic', hits: 1 },
    effects: [{ type: 'buff', stat: 'hit', amount: 100, turns: 3, target: 'allAllies' }],
    desc: '先为敌方全体施加 <b>50%</b> 易伤，再造成 <b>{{dmg}}</b> 点魔法伤害；同时使己方全体命中率提高 <b>100%</b>，持续 <b>3</b> 回合。',
  });

  /* ---------------------------------------------------------------------- */
  /* 5. 赵信                                                                  */
  /* ---------------------------------------------------------------------- */
  passive('xinzhao',
    '【果决】每第 <b>3</b> 次普攻造成目标攻击力的 <b>15% / 30% / 45% / 60%</b> 与法强的 <b>5% / 10% / 15% / 20%</b> 额外物理伤害，并回复自身 <b>2% / 3.5% / 5%</b> 最大生命值与法强的 <b>40% / 50% / 70%</b>。对敌人造成伤害后会挑战最近的目标；被挑战者会被显形并承受强化冲锋。',
    { challenge: true }, []);
  card('xinzhao', 'Q', {
    type: 'utility', target: 'self', special: 'xin_claws',
    desc: '强化接下来的 <b>3</b> 次普通攻击：每次追加 <b>{{claw}}</b> 点物理伤害；第三次命中会击飞目标，使其晕眩 <b>1</b> 回合。剩余次数可跨回合保留，重打补满。',
  });
  card('xinzhao', 'W', {
    type: 'attack', target: 'enemy', special: 'xin_w',
    dmg: { base: [30, 40, 50, 60, 70], ad: 0.3, type: 'physical', hits: 1 },
    thrust: { base: [50, 85, 120, 155, 190], ad: 0.9, ap: 0.65 },
    effects: [{ type: 'buff', stat: 'hit', amount: -25, turns: 3, target: 'enemy' }],
    desc: '先斩击造成 <b>{{dmg}}</b> 点物理伤害，再突刺造成 <b>{{thrust}}</b> 点物理伤害。命中会挑战目标，并使命中率降低 <b>25%</b> 持续 <b>3</b> 回合。被这次刺击命中的英雄和大型野怪会被施加持续3秒的被挑战标记并且如果不在潜行状态还会被显形。  基于赵信的暴击几率，刺击伤害至多提升33.3%。两段攻击都会施加33%效能的生命偷取。对非英雄造成额外50%伤害。',
  });
  card('xinzhao', 'E', {
    type: 'attack', target: 'allEnemies', special: 'xin_charge',
    dmg: { base: [50, 75, 100, 125, 150], ap: 1.2, type: 'magic', hits: 1 },
    desc: '冲向目标并横扫附近敌人，造成 <b>{{dmg}}</b> 点魔法伤害；若目标已被挑战，本次伤害提高 <b>25%</b>。并获得额外的命中率（<b>{{chargeHit}}%</b>，持续 6 回合）。接下来的3回合赵信的普通攻击会连续攻击(【1/1/2/2/3】+1%每4%永久攻击<span></span>速度+10%每100【法术强度】）次。',
  });
  card('xinzhao', 'R', {
    type: 'ultimate', target: 'allEnemies', special: 'xinzhao_guard',
    dmg: { base: [75, 175, 275], ad: 1, ap: 1.1, currentHp: 0.15, type: 'physical', hits: 1 },
    desc: '横扫敌方全体，造成 <b>{{dmg}} </b>外加目标 <b>15%</b> 当前生命的物理伤害。挑战最近受击的敌人并使其他敌人无法直接伤害赵信，持续 <b>3</b> 回合。',
  });

  /* ---------------------------------------------------------------------- */
  /* 6. 厄加特                                                                */
  /* ---------------------------------------------------------------------- */
  passive('urgot',
    '【回响烈焰】六条腿各有一门加农炮（共 <b>6</b> 层）。普通攻击会发射一门腿炮，追加 <b>40%</b> 攻击力，并额外造成目标 <b>2%–6%</b> 最大生命值（随等级）的物理伤害。六门炮全部发射后需要 <b>3</b> 个战斗回合重新装填；净除射击也会发射腿炮。',
    { urgotLegs: true }, []);
  card('urgot', 'Q', {
    type: 'attack', target: 'enemy',
    dmg: { base: [25, 70, 115, 160, 205], ad: 0.7, type: 'physical', hits: 1 },
    effects: [{ type: 'buff', stat: 'hit', amount: -25, turns: 3, target: 'enemy' }],
    desc: '发射腐蚀电荷，对目标造成 <b>{{dmg}}</b> 点物理伤害，并使其命中率降低 <b>25%</b>，持续 <b>3</b> 回合。',
  });
  card('urgot', 'W', {
    type: 'attack', target: 'self', special: 'urgot_purge',
    desc: '开启净除并永久存入本场战斗的已用牌区（不再进入牌堆）：每回合结束时，无论是否轮到厄加特，都会用链枪发射 <b>3</b> 次，每次造成 <b>{{purge}}</b> 点物理伤害，优先攻击被标记的敌人。这些射击附带50%伤害的攻击特效。它们无法造成暴击。',
  });
  card('urgot', 'E', {
    type: 'guard', target: 'enemy',
    shield: { base: [55, 75, 95, 115, 135], ad: 1.35, hp: 0.135, target: 'self' },
    effects: [{ type: 'status', status: 'stun', stacks: 1, target: 'enemy' }],
    desc: '向目标冲锋并获得 <b>{{shield}}</b> 点护盾；命中的英雄晕眩 <b>1</b> 回合。',
  });
  card('urgot', 'R', {
    type: 'ultimate', target: 'enemy', special: 'urgot_mark', executeBelow: 0.25,
    dmg: { base: [100, 225, 350], ad: 0.5, type: 'physical', hits: 1 },
    desc: '发射炼金钻头，对目标造成 <b>{{dmg}}</b> 点物理伤害并标记 <b>5</b> 回合。被标记期间目标生命降至 <b>25%</b> 以下时立刻被处决，并使剩余敌人恐惧 <b>1</b> 回合。',
  });

  /* ---------------------------------------------------------------------- */
  /* 7. 乐芙兰                                                                */
  /* ---------------------------------------------------------------------- */
  passive('leblanc',
    '【镜花水月】生命值首次降至 <b>40%</b> 以下时隐入镜影：净化自身，获得 <b>1</b> 回合隐身（敌方单体伤害有 50% 概率转由幻像承受）。同时在战场生成一个复制自身属性、无法攻击的镜影，持续至被击破。',
    { mirrorImage: true }, []);
  card('leblanc', 'Q', {
    type: 'attack', target: 'enemy', special: 'leblanc_mark',
    dmg: { base: [65, 90, 115, 140, 165], ap: 0.35, type: 'magic', hits: 1 },
    desc: '对目标造成 <b>{{dmg}}</b> 点魔法伤害并施加魔印，持续 <b>3</b> 回合。乐芙兰用其它技能对被标记目标造成伤害时会引爆魔印，再次造成 <b>{{dmg}}</b> 点魔法伤害。若两段伤害中有任意一段击杀目标，返还此牌的法力消耗并把【恶意魔印】收回手牌。',
  });
  card('leblanc', 'W', {
    type: 'attack', target: 'allEnemies', special: 'leblanc_recast',
    dmg: { base: [75, 115, 155, 195, 235], ap: 0.9, type: 'magic', hits: 1 },
    desc: '对附近所有敌人造成 <b>{{dmg}}</b> 点魔法伤害。此牌可以释放 <b>2</b> 次；第一次释放后会把一张可再次施放的【魔影迷踪】加入手牌，这张卡牌无法触发再加入手牌的魔影迷踪机制。',
  });
  card('leblanc', 'E', {
    type: 'attack', target: 'enemy', special: 'leblanc_e',
    dmg: { base: [50, 70, 90, 110, 130], ap: 0.4, type: 'magic', hits: 1 },
    effects: [
      { type: 'status', status: 'vulnerable', turns: 3, target: 'enemy' },
      { type: 'status', status: 'root', stacks: 1, target: 'enemy' },
    ],
    desc: '抛出锁链造成 <b>{{dmg}}</b> 点魔法伤害并提共目标的真实视野(对该目标的攻击永远不会被闪避)，定身目标 <b>1</b> 回合（无法普通攻击），并使其受到的伤害提高 <b>30%</b>，持续 <b>3</b> 回合。',
  });
  card('leblanc', 'R', {
    type: 'ultimate', target: 'allEnemies', special: 'leblanc_mimic',
    dmg: { base: [150, 315, 480], ap: 0.9, type: 'magic', hits: 1 },
    desc: '重复上一个基础技能。当前将模仿【{{mimicName}}】，造成 <b>{{dmg}}</b> 点魔法伤害。{{mimicEffect}}',
  });

  /* ---------------------------------------------------------------------- */
  /* 8. 弗拉基米尔                                                            */
  /* ---------------------------------------------------------------------- */
  passive('vladimir',
    '【血色契约】每 <b>30</b> 点额外最大生命值提供 <b>1</b> 点法术强度；每 <b>1</b> 点法术强度提供 <b>1.6</b> 点最大生命值。契约自身产生的法强与生命不再互相递归计算。',
    { vladimirPact: true }, []);
  card('vladimir', 'Q', {
    type: 'attack', target: 'enemy', special: 'vladimir_transfusion',
    dmg: { base: [80, 100, 120, 140, 160], ap: 0.6, type: 'magic', hits: 1 },
    heal: { base: [20, 25, 30, 35, 40], ap: 0.35, target: 'self' },
    desc: '{{transfusion}}汲取目标生命，造成 <b>{{dmg}}</b> 点魔法伤害并回复 <b>{{heal}}</b> 点生命。每第 2 次施放获得强化(获得强化版卡牌)，伤害随等级和法强提高，治疗量还受已损失生命值影响。这个技能的强化版会造成(148-296【随等级提升】+111%【法术强度】)魔法伤害并回复额外的(30-200【随等级提升】)加上(5% +0.04%【法术强度】)已损失生命值。',
  });
  card('vladimir', 'W', {
    type: 'attack', target: 'allEnemies', special: 'vladimir_pool',
    dmg: { base: [80, 135, 190, 245, 300], hp: 0.15, type: 'magic', hits: 1 },
    desc: '化入血红之池，<b>3</b> 回合内无法被敌方选中，也不能普攻或使用其它技能。血池对附近所有敌人造成 <b>{{dmg}}</b> 点魔法伤害；每命中一名敌人回复 <b>{{poolHeal}}</b> 点生命。血之潮汐可在血红之池状态持续期间施放。不可被选取的单位不会受到敌人的攻击或技能的影响，除非在进入此状态前已被它们影响。',
  });
  card('vladimir', 'E', {
    type: 'attack', target: 'allEnemies', special: 'vladimir_tide',
    dmg: { base: [60, 90, 120, 150, 180], ap: 0.8, hp: 0.06, type: 'magic', hits: 1 },
    desc: '支付 <b>4%</b> 最大生命值积蓄血潮，对附近所有敌人造成 <b>{{dmg}}</b> 点魔法伤害。',
  });
  card('vladimir', 'R', {
    type: 'ultimate', target: 'allEnemies', special: 'vladimir_plague',
    dmg: { base: [150, 250, 350], ap: 0.7, type: 'magic', hits: 1 },
    heal: { base: [150, 250, 350], ap: 0.7, target: 'self' },
    effects: [{ type: 'status', status: 'vulnerable', turns: 3, rate: 0.1, target: 'allEnemies' }],
    desc: '使敌方全体受到的伤害提高 <b>10%</b>（持续 3 回合），并对他们造成 <b>{{dmg}}</b> 点魔法伤害。3回合后回复自身 <b>{{heal}}</b> 点生命；每多命中一名敌方英雄，额外回复 <b>{{plagueHeal}}</b>。',
  });

  /* ---------------------------------------------------------------------- */
  /* 9. 费德提克                                                              */
  /* ---------------------------------------------------------------------- */
  passive('fiddlesticks',
    '【巫骇草人】费德提克被攻击时会生成一个复制自身全部属性、无法攻击的草间人。敌人的攻击有 <b>20% / 28% / 36%</b> 概率由草间人承受（随 R 等级），草间人存活期间本体不受这次伤害；草间人被击破后，2回合后下次受击会再生成一个新的。',
    { fiddleEffigy: true }, []);
  card('fiddlesticks', 'Q', {
    type: 'control', target: 'enemy', special: 'fiddlesticks_q',
    dmg: { base: [0, 0, 0, 0, 0], ap: 0.03, type: 'magic', hits: 1 },
    descValues: { fearTurns: [1.2, 1.4, 1.6, 1.8, 2] },
    desc: '恐惧目标 【{{fearTurns}}】 回合，并造成其当前生命值 <b>{{fear}}%</b>的魔法伤害。若目标在最近 <b>3</b> 回合内被此牌恐惧过，伤害改为当前生命值的 <b>{{repeatFear}}%</b>。',
  });
  card('fiddlesticks', 'W', {
    type: 'attack', target: 'enemy', special: 'fiddlesticks_w',
    dmg: { base: [60, 90, 120, 150, 180], ap: 0.45, type: 'magic', hits: 1 },
    desc: '汲取目标灵魂持续3回合，每回合造成 <b>{{dmg}}</b> 点魔法伤害，并在结束时追加其 <b>{{drain}}%</b> 已损失生命值的魔法伤害；回复相当于这两段总伤害 <b>{{leech}}%</b> 的生命。',
  });
  card('fiddlesticks', 'E', {
    type: 'attack', target: 'allEnemies', special: 'fiddlesticks_e',
    dmg: { base: [70, 105, 140, 175, 210], ap: 0.5, type: 'magic', hits: 1 },
    effects: [{ type: 'status', status: 'silence', stacks: 1.5, target: 'enemy' }],
    descValues: { fiddleBleed: [30, 40, 50, 60, 70] },
    desc: '释放夜割，对所有敌人造成 <b>{{dmg}}</b> 点魔法伤害并造成流血效果，每回合扣除【{{fiddleBleed}}】生命值，持续3回合，并沉默处于区域正中的目标（当前选中的敌人）<b>1.5</b> 回合。',
  });
  card('fiddlesticks', 'R', {
    type: 'ultimate', target: 'allEnemies', special: 'fiddlesticks_r',
    dmg: { base: [750, 1250, 1750], ap: 2.5, type: 'magic', hits: 1 },
    desc: '费德提克引导2回合（可被控制，沉默等大打断），在3回合内共({{fiddleRTotal}})魔法伤害。（平均一下每回合受多少伤害。）',
  });

  /* ---------------------------------------------------------------------- */
  /* 10. 凯尔                                                                 */
  /* ---------------------------------------------------------------------- */
  passive('kayle',
    '【登神长阶】普通攻击附加 <b>15–35</b>（+20% 法强 +10% 攻击力）魔法伤害，并获得 1 层狂热（上限 5 层；每层 +6% 全能吸血，满层时伤害提高 10%）。达到 6 级时攻击力 +50，每回合可以攻击次数+（2% * 法术强度）次；达到 11 级时满层的普攻掀起焰浪，对附近敌人造成 <b>20–41</b>（随等级，+25% 法强 +10% 攻击力）魔法伤害；达到 16 级时永久保持满层，且攻击力再 +150，每次普通攻击和技能伤害造成额外（3% * 法术强度）次普通攻击，并且可以触发攻击特效。',
    {}, []);
  card('kayle', 'Q', {
    type: 'attack', target: 'allEnemies',
    dmg: { base: [60, 90, 120, 150, 180], extraAd: 0.6, ap: 0.5, type: 'magic', hits: 1 },
    effects: [
      { type: 'buff', stat: 'armorPct', amount: -15, turns: 4, target: 'allEnemies' },
      { type: 'buff', stat: 'mrPct', amount: -15, turns: 4, target: 'allEnemies' },
    ],
    desc: '掷出星界之剑，对所有敌人造成 <b>{{dmg}}</b> 点魔法伤害，并降低目标及其后方敌人的 <b>15%</b> 护甲与魔抗，持续 <b>4</b> 回合。',
  });
  card('kayle', 'W', {
    type: 'guard', target: 'allAllies',
    heal: { base: [55, 80, 105, 130, 155], ap: 0.25, target: 'allAllies' },
    effects: [{ type: 'buff', stat: 'dmgAmp', amount: 15, turns: 3, target: 'allAllies' }],
    desc: '为自己和全体友军回复 <b>{{heal}}</b> 点生命，并使其造成的伤害提高 <b>15%</b>，持续 <b>3</b> 回合。',
  });
  card('kayle', 'E', {
    type: 'utility', target: 'self', special: 'kayle_e',
    desc: '被动：攻击造成额外的(【15/20/25/30/35】+20%【法术强度】 +10%【额外攻击力】)魔法伤害。下次普通攻击造成额外的({{starfireText}})已损失生命值的魔法伤害。这个攻击会在凯尔到达11级时升级，使它可以在命中目标时爆炸，对附近敌人造成伤害。',
  });
  card('kayle', 'R', {
    type: 'ultimate', target: 'allEnemies', special: 'kayle_r',
    dmg: { base: [200, 300, 400], extraAd: 1, ap: 0.7, type: 'magic', hits: 1 },
    desc: '使生命比例最低的友方英雄（含自己）在接下来 <b>3</b> 回合免疫所有伤害并净化其负面状态；随后对附近所有敌人造成 <b>{{dmg}}</b> 点魔法伤害。',
  });

  /* ---------------------------------------------------------------------- */
  /* 11. 易                                                                   */
  /* ---------------------------------------------------------------------- */
  passive('masteryi',
    '【双重打击】每第 <b>4</b> 次普通攻击会追加一次 <b>50%</b> 攻击力的物理伤害，这次追加攻击按常规普通攻击结算。参与击杀后，重新获得所有 Q、W、E 技能牌，并增加1次卡牌使用次数（该回合生效）。双重打击的追加普通攻击可触发攻击特效。',
    { masterYiStrike: true }, []);
  card('masteryi', 'Q', {
    type: 'attack', target: 'allEnemies', special: 'masteryi_alpha',
    dmg: { base: [20, 40, 60, 80, 100], ad: 0.6, type: 'physical', hits: 1 },
    desc: '化为不可选取的剑影，快速打击敌方全体，各造成 <b>{{dmg}}</b> 点物理伤害。若只命中一名敌人，则再追加一次 <b>50%</b> 伤害的打击。最多可攻击4名敌人，优先攻击没有被攻击过的敌人。普通攻击可使这个技能的卡牌充能增加15%，达到100%后获得一次不消耗蓝量，不消耗出牌次数，并且伤害增加20%的强化版阿尔法突袭卡牌。该技能可触发攻击特效。',
  });
  card('masteryi', 'W', {
    type: 'guard', target: 'self', special: 'masteryi_w',
    heal: { base: [120, 200, 280, 360, 440], ap: 1, missingHpMax: 1, target: 'self' },
    desc: '冥想 <b>3</b> 回合：总共回复 <b>{{heal}}</b> 点生命，已计入当前损失生命值的治疗加成，并获得 <b>70%</b> 伤害减免。这个效果会在最初的1回合后每回合降低至【45%/47.5%/50%/52.5%/55%】。 易在引导时将获得双重打击的层数。',
  });
  card('masteryi', 'E', {
    type: 'utility', target: 'self', special: 'masteryi_e',
    desc: '接下来 <b>3</b> 回合，普通攻击额外造成 <b>{{wuju}}</b> 点真实伤害。',
  });
  card('masteryi', 'R', {
    type: 'ultimate', target: 'self', special: 'masteryi_r',
    desc: '接下来 <b>5</b> 回合，获得 <b>{{highlander}}%</b> 攻击力，且每次普通攻击都会触发双重打击与无极剑道（无需先开启 E）。参与击杀会使持续时间延长 <b>2</b> 回合。',
  });

  /* ---------------------------------------------------------------------- */
  /* 12. 阿利斯塔                                                             */
  /* ---------------------------------------------------------------------- */
  passive('alistar',
    '【凯旋怒吼】对敌方英雄造成晕眩或击飞，或附近有敌人阵亡时获得 <b>1</b> 层效果。达到 <b>4</b> 层时发出怒吼：治疗自身 <b>3%</b> 最大生命值，并治疗所有友方英雄各自 <b>3%</b> 最大生命值。',
    { alistarTriumph: true }, []);
  card('alistar', 'Q', {
    type: 'control', target: 'allEnemies',
    dmg: { base: [60, 100, 140, 180, 220], ap: 0.8, type: 'magic', hits: 1 },
    effects: [{ type: 'status', status: 'stun', stacks: 1, target: 'allEnemies' }],
    desc: '大地粉碎，击飞敌方全体并造成 <b>{{dmg}}</b> 点魔法伤害，使其晕眩 <b>1</b> 回合并叠 1 层【凯旋怒吼】。',
  });
  card('alistar', 'W', {
    type: 'attack', target: 'enemy',
    dmg: { base: [55, 110, 165, 220, 275], ap: 1, type: 'magic', hits: 1 },
    effects: [{ type: 'status', status: 'stun', stacks: 1, target: 'enemy' }],
    desc: '野蛮冲撞目标，造成 <b>{{dmg}}</b> 点魔法伤害并晕眩 <b>1</b> 回合，叠 1 层【凯旋怒吼】。',
  });
  card('alistar', 'E', {
    type: 'attack', target: 'allEnemies', special: 'alistar_e',
    dmg: { base: [80, 110, 140, 170, 200], ap: 0.7, type: 'magic', hits: 1 },
    desc: '践踏地面，立即对周围敌人造成 <b>{{dmg}}</b> 点魔法伤害，并在接下来 <b>4</b> 回合结束时再次践踏（每次为本次伤害的 25%）。每段命中至少一名敌方英雄便叠 1 层【凯旋怒吼】；下一张命中英雄的普攻在满 3 层时额外造成 <b>{{trample}}</b> 点魔法伤害并晕眩 <b>1</b> 回合。',
  });
  card('alistar', 'R', {
    type: 'ultimate', target: 'self', special: 'alistar_r',
    effects: [{ type: 'cleanse', target: 'self' }],
    desc: '立刻净化自身所有限制效果，并在 <b>4</b> 回合内获得 <b>{{unbreakable}}%</b> 伤害减免。',
  });

  /* ---------------------------------------------------------------------- */
  /* 13. 瑞兹                                                                 */
  /* ---------------------------------------------------------------------- */
  passive('ryze',
    '【奥术专精】每 <b>1</b> 点法术强度使最大法力值提高 <b>0.1%</b>。技能会按<b>额外法力值</b>追加伤害：超负荷 +2%、符文禁锢 +3%、法术涌动 +2%。',
    { ryzeArcane: true }, []);
  card('ryze', 'Q', {
    type: 'attack', target: 'enemy', special: 'ryze_q',
    dmg: { base: [75, 95, 115, 135, 155], ap: 0.55, mana: 0.02, type: 'magic', hits: 1 },
    desc: '向目标释放魔爆，造成 <b>{{dmg}}</b> 点魔法伤害。若目标带有【涌动】，消耗涌动并使此牌伤害提高 <b>{{flux}}%</b>，随后弹射至附近带有涌动的敌人。被动：施放 W 或 E 后重新获得一张【超负荷】可保留到下一回合。',
  });
  card('ryze', 'W', {
    type: 'attack', target: 'enemy', special: 'ryze_w',
    dmg: { base: [60, 90, 120, 150, 180], ap: 0.7, mana: 0.03, type: 'magic', hits: 1 },
    desc: '造成 <b>{{dmg}}</b> 点魔法伤害；若目标带有【涌动】，消耗涌动并将其禁锢 <b>1</b> 回合（无法普通攻击）。施放后重新获得一张【超负荷】可保留到下一回合。',
  });
  card('ryze', 'E', {
    type: 'attack', target: 'allEnemies', special: 'ryze_e',
    dmg: { base: [60, 90, 120, 150, 180], ap: 0.5, mana: 0.02, type: 'magic', hits: 1 },
    desc: '向目标发射法球，对敌方全体造成 <b>{{dmg}}</b> 点魔法伤害，并施加持续 <b>2</b> 回合的【涌动】。施放后重新获得一张【超负荷】可保留到下一回合。',
  });
  card('ryze', 'R', {
    type: 'ultimate', target: 'self', special: 'ryze_r',
    effects: [
      { type: 'cleanse', target: 'allAllies' },
      { type: 'buff', stat: 'dmgReducePct', amount: 50, turns: 2, target: 'allAllies' },
    ],
    desc: '开启曲境折跃：净化己方全体所有负面状态，并使其获得 <b>50%</b> 伤害减免，持续 <b>2</b> 回合，并给所有敌方英雄施加涌动状态。被动：超负荷对带有涌动目标的伤害加成提升至 <b>{{flux}}%</b>。',
  });

  /* ---------------------------------------------------------------------- */
  /* 14. 赛恩                                                                 */
  /* ---------------------------------------------------------------------- */
  passive('sion',
    '【死亡荣耀】赛恩每回合获得 <b>300</b> 最大生命值。首次阵亡后进入持续 <b>4</b> 回合的回光返照：可继续攻击，每回合衰减 <b>25%</b> 最大生命值，获得 <b>100%</b> 生命偷取，普攻额外造成目标 <b>10%</b> 最大生命值的物理伤害。他的所有技能都会被替换为【死亡冲动】卡牌，无任何效果。',
    { sionUndead: true }, []);
  card('sion', 'Q', {
    type: 'attack', target: 'enemy', special: 'sion_q',
    dmg: { base: [90, 155, 220, 285, 350], ad: 1.2, type: 'physical', hits: 1 },
    desc: '蓄力 <b>3</b> 回合后猛击目标，造成 <b>{{dmg}}</b> 点物理伤害，并击飞、晕眩目标 <b>2</b> 回合。蓄力期间若被控制则取消施放，并把【残虐猛击】返还手牌50%充能，达到100%重新获得该卡牌，但是不影响洗卡牌随机获取该卡牌。',
  });
  card('sion', 'W', {
    type: 'guard', target: 'self', special: 'sion_w',
    shield: { base: [60, 75, 90, 105, 120], ap: 0.4, hp: [0.08, 0.1, 0.12, 0.14, 0.16], target: 'self' },
    desc: '获得 <b>{{shield}}</b> 点护盾并保留至引爆。施放后的第 <b>3</b> 个回合结束时，若赛恩仍存活且护盾未被击破，则引爆护盾，对敌方全体造成 <b>{{explosion}}</b> 点魔法伤害。',
  });
  card('sion', 'E', {
    type: 'attack', target: 'enemy', special: 'sion_e',
    dmg: { base: [65, 100, 135, 170, 205], ap: 0.55, type: 'magic', hits: 1 },
    effects: [
      { type: 'buff', stat: 'hit', amount: -25, turns: 3, target: 'enemy' },
      { type: 'buff', stat: 'armorPct', amount: -25, turns: 3, target: 'enemy' },
    ],
    desc: '发射冲击波，对目标造成 <b>{{dmg}}</b> 点魔法伤害，并使其命中率与护甲各降低 <b>25%</b>，持续 <b>3</b> 回合。被命中的非英雄单位会被击退2回合。被击退的单位会在击中其他敌人时造成等额伤害和效果。',
  });
  card('sion', 'R', {
    type: 'ultimate', target: 'enemy', special: 'sion_r',
    dmg: { base: [400, 800, 1200], ad: 1.2, type: 'physical', hits: 1 },
    desc: '蛮横冲撞目标，造成 <b>{{dmg}}</b> 点物理伤害并晕眩 <b>1</b> 回合。该技能可以暴击，如果暴击，则对范围造成眩晕，主目标眩晕2回合，其他目标眩晕1回合。',
  });

  // 后续 20 名英雄由战斗核心的 Refit 模块结算。保留原始分级蓝耗和素材。
  function refit(id, text, cards) {
    passive(id, text, {}, []);
    Object.keys(cards).forEach((key) => card(id, key, { refit: true, ...cards[key] }));
  }
  const magic = (base, ap = 0) => ({ base, ap, type: 'magic' });
  const physical = (base, extraAd = 0, ap = 0) => ({ base, extraAd, ap, type: 'physical' });

  refit('sivir', '【敏锐疾行】攻击或技能伤害命中英雄时，刷新一层随等级提高的 <b>100–900</b> 护盾，持续 <b>3</b> 回合，同类护盾不叠加。', {
    Q: { type: 'attack', target: 'allEnemies', dmg: { ...physical([85,115,145,175,205], 0.9, 0.8), critScale: 0.4 }, desc: '回旋之刃对敌方全体造成 <b>{{dmg}}</b> 物理伤害，按暴击率与暴击伤害获得 <b>40%</b> 效能的稳定增伤。' },
    W: { type: 'utility', target: 'self', desc: '<b>4</b> 回合内增伤 <b>25%–45%</b>。普攻最多弹射 <b>8</b> 次，每目标最多3次，造成 <b>{{ricochet}}</b> 物理伤害，继承该次普攻暴击。' },
    E: { type: 'guard', target: 'self', desc: '获得持续 <b>3</b> 回合的法术屏障，格挡一整次敌方技能或装备效果。成功后回复 <b>{{spellShieldHeal}}</b> 生命，并刷新被动护盾。' },
    R: { type: 'ultimate', target: 'allAllies', desc: '全队增伤 <b>25%/30%/35%</b>，持续 <b>3/5/7</b> 回合。期间希维尔普攻命中英雄会收回 Q/W/E，近期伤害过的敌人阵亡时延长全队狩猎 <b>0.5</b> 回合。' },
  });
  refit('soraka', '【拯救】治疗生命低于 <b>40%</b> 的友方英雄时，治疗量提高 <b>50%</b>。祈愿的低血量增益另行相乘。', {
    Q: { type: 'attack', target: 'enemy', dmg: magic([85,120,155,190,225], 0.35), desc: '造成 <b>{{dmg}}</b> 魔法伤害。命中英雄后获得活力焕发，在 <b>3</b> 回合内共回复 <b>{{rejuvenation}}</b> 生命。' },
    W: { type: 'heal', target: 'allyOther', heal: { base: [90,110,130,150,170], ap: 0.5, target: 'allyOther' }, desc: '索拉卡给一名友方英雄回复(【90/110/130/150/170】+50%【法术强度】)生命值 。如果索拉卡带有活力焕发，那么生命值消耗会降低【80%/85%/90%/95%/100%】，并且目标也会获得活力焕发持续2.5回合。  这个技能在索拉卡低于(5%【生命值】)生命值时无法使用。' },
    E: { type: 'control', target: 'allEnemies', dmg: magic([70,95,120,145,170], 0.4), desc: '星体结界对敌方全体造成 <b>{{dmg}}</b> 魔法伤害并沉默 <b>3</b> 回合。<b>3</b> 回合后再次造成同额伤害并缚地 <b>1–5</b> 回合。' },
    R: { type: 'ultimate', target: 'allAllies', heal: { base: [150,250,350], ap: 0.5, target: 'allAllies' }, desc: '为全队回复 <b>{{heal}}</b> 生命。低于 <b>40%</b> 生命的目标获得 <b>1.5</b> 倍基础治疗，并触发拯救。' },
  });
  refit('teemo', '【游击队军备】 <b>1</b> 回合生命没有减少时进入隐形，不能被敌方单体选中。攻击或伤害技能会结束隐形。在离开隐形后，提莫下次攻击会造成额外50%的魔法伤害。', {
    Q: { type: 'control', target: 'enemy', dmg: magic([80,125,170,215,260], 0.7), desc: '造成 <b>{{dmg}}</b> 魔法伤害，并使目标接下来 <b>1/2/2/2/3</b> 回合的普攻致盲。' },
    W: { type: 'utility', target: 'self', desc: '本回合增伤 <b>12%–28%</b>，并在 <b>3</b> 个轮末各回复 <b>300/300/400/400/500</b> 生命。受伤不会移除此效果。' },
    E: { type: 'passive', target: 'self', passiveOnly: true, desc: '学会后常驻生效，不占抽牌。普攻附加 <b>{{toxicHit}}</b> 魔法伤害，并在 <b>4</b> 回合内共造成 <b>{{toxicDot}}</b> 毒伤。对召唤物伤害为 <b>160%</b>。' },
    R: { type: 'ultimate', target: 'allEnemies', dmg: magic([200,325,450], 0.5), desc: '埋下蘑菇。下次敌人行动前触发，对敌方全体在 <b>4</b> 回合内共造成 <b>{{dmg}}</b> 魔法伤害，并施加 <b>10%–30%</b> 易伤。' },
  });
  refit('tristana', '【瞄准】随等级获得 <b>30–185</b> 攻击力，并给爆炸火花和毁灭射击附加同额基础伤害。普攻会对其他敌人造成爆炸火花的溅射魔法伤害。', {
    Q: { type: 'utility', target: 'self', desc: '<b>3</b> 个轮末分别自动普攻 <b>1–5</b> 次，保留每回合的普通攻击机会。受控期间无法自动攻击。' },
    W: { type: 'attack', target: 'allEnemies', movement: true, dmg: { ...magic([70,105,140,175,210], 0.5), extraAd: 1 }, desc: '火箭跳跃造成 <b>{{dmg}}</b> 群体魔法伤害。近期伤害过的敌方英雄阵亡时收回此牌。' },
    E: { type: 'attack', target: 'enemy', dmg: { ...magic([45,60,75,90,105], 0.25), critScale: 0.4 }, desc: '给目标安装炸弹，<b>4</b> 回合后群爆，基础伤害 <b>{{dmg}}</b>。普攻或其他技能每命中一次叠一层，每层增伤 <b>25%</b>，<b>4</b> 层立即爆炸。伤害可通过暴击几率和暴击伤害，效能为40%。' },
    R: { type: 'ultimate', target: 'enemy', dmg: { ...magic([225,275,325], 1), extraAd: 0.7 }, desc: '造成 <b>{{dmg}}</b> 魔法伤害，并使敌方全体命中降低 <b>50%</b>、晕眩 <b>1/2/3</b> 回合。可叠加目标炸弹。' },
  });
  refit('warwick', '【血之饥渴】普攻附加 <b>6–55 +15% 额外 AD +10% AP</b> 魔法伤害。自身低于 <b>50%/25%</b> 生命时按该段实际伤害的 <b>100%/250%</b> 治疗。对低于 50% 生命的敌人增伤 <b>20%–60%</b>，敌人低于 25% 时此加成提高 <b>200%</b>。', {
    Q: { type: 'attack', target: 'enemy', movement: true, dmg: { base: [0,0,0,0,0], ad: 1.2, ap: 1, targetMaxHp: [0.06,0.07,0.08,0.09,0.1], type: 'magic' }, desc: '造成 <b>{{dmg}}</b> 加目标 <b>6%–10%</b> 最大生命的魔法伤害，按实际伤害的 <b>25%–75%</b> 治疗并触发一次攻击特效，无法暴击。' },
    W: { type: 'utility', target: 'enemy', desc: '被动：沃里克可以感知到低于50%生命值的英雄们，攻击这些英雄获得【35%/42.5%/50%/57.5%/65%】的命中率。主动：短暂显形敌方全体1回合。对选定目标的鲜血追猎增伤无视其生命比例，并且普通攻击的时候会连续攻击2次，持续 <b>5</b> 回合。' },
    E: { type: 'guard', target: 'self', desc: '<b>3</b> 回合内减伤 <b>35%–55%</b>。结束时对每名敌人独立判定 <b>50%</b> 概率恐惧 <b>1</b> 回合。' },
    R: { type: 'ultimate', target: 'enemy', movement: true, dmg: { ...magic([175,350,525]), extraAd: 1.67 }, desc: '压制目标 <b>1</b> 回合，进行 <b>5</b> 段合计 <b>{{dmg}}</b> 魔法伤害，按实际伤害 <b>100%</b> 治疗。第 1、3、5 段各触发一次攻击特效，无法暴击。' },
  });
  refit('nunu', '当努努和威朗普对英雄或者非英雄造成伤害后，自己和一名友方英雄获得 <b>18%</b> 双抗，持续 <b>3</b> 回合，重复触发刷新，持续时间可叠加。期间自己的普攻对其他敌人造成 <b>30% AD</b> 溅射伤害。', {
    Q: { type: 'attack', target: 'enemy', dmg: { ...magic([55,90,125,160,195], 0.6), bonusHp: 0.045 }, heal: { base: [39], baseByLevel: [39,111], ap: 0.54, bonusHp: 0.06, target: 'self' }, desc: '造成 <b>{{dmg}}</b> 魔法伤害并回复 <b>{{heal}}</b> 生命，基础治疗随英雄等级从 <b>39</b> 提升至 <b>111</b>。生命低于 <b>50%</b> 时治疗提高 <b>50%</b>。' },
    W: { type: 'control', target: 'allEnemies', movement: true, dmg: magic([150,190,235,275,315], 1.35), desc: '蓄力3回合：努努和威朗普生成一团雪球，雪球会随着他们的滚动而获得伤害增加和控制时长。释放：攻击进行提前释放。推动雪球造成最多 <b>{{dmg}}</b> 群体魔法伤害与 最低 <b>1</b>、最高 <b>3</b> 回合击飞。效果随最大生命提高，在 <b>4000</b> 最大生命时达到上限。' },
    E: { type: 'attack', target: 'enemy', dmg: magic([15,22.5,30,37.5,45], 0.12), desc: '使用后接下来的三回合每回合获得 雪球飞射-续 卡牌在此期间无法获得雪球飞射卡牌，每团造成 <b>{{dmg}}</b> 魔法伤害。三次使用到一名敌人身上时会施加 <b>30%–50%</b> 易伤 <b>1</b> 回合。<b>3</b> 回合后追加伤害并缚地该英雄。' },
    R: { type: 'ultimate', target: 'allEnemies', dmg: magic([600,900,1200], 2.6), shield: { base: [65,75,85], ap: 1.3, bonusHpByLevel: [0.22,0.38], target: 'self' }, desc: '引导最多 <b>3</b> 回合，获得 <b>{{shield}}</b> 衰减护盾，额外生命加成随英雄等级从 <b>22%</b> 提升至 <b>38%</b>。敌方命中降低从 <b>50%</b> 提升至 <b>95%</b>。完成时造成最多 <b>{{dmg}}</b> 群体魔法伤害。手中会出现可免费提前引爆的 R，期间无法普攻或使用其他技能。' },
  });
  refit('missfortune', '【厄运的眷顾】普攻切换目标时追加 <b>50%–100% AD</b> 物理伤害。大步流星学会后，连续 1/2 回合生命未减少时获得 <b>30–50 / 60–100</b> 攻击力。', {
    Q: { type: 'attack', target: 'enemy', dmg: { ...physical([20,45,70,95,120], 0, 0.35), ad: 1 }, desc: '依次射击两个不同目标，各造成 <b>{{dmg}}</b> 物理伤害并触发攻击特效。第二段可暴击，第一段击杀时第二段必暴击。' },
    W: { type: 'passive', target: 'self', passiveOnly: true, desc: '大步流星常驻生效，不占抽牌。连续 <b>1/2</b> 回合未掉血时获得 <b>30–50 / 60–100</b> 攻击力，生命受到伤害后移除。' },
    E: { type: 'attack', target: 'allEnemies', dmg: magic([45,60,75,90,105], 0.6), desc: '显形敌方全体，施加 <b>{{rainVulnerability}}%</b> 易伤，并在 <b>2</b> 个轮末各造成 <b>{{dmg}}</b> 魔法伤害。' },
    R: { type: 'ultimate', target: 'allEnemies', dmg: { ...physical([20,30,40], 0, 0.25), ad: 0.6 }, desc: '引导 <b>3</b> 回合，合计发射 <b>14/16/18</b> 波群体弹幕。每波造成 <b>{{dmg}}</b> 物理伤害，独立暴击时为 <b>145%</b> 伤害。受硬控或沉默会中断。' },
  });
  refit('ashe', '【冰霜射击】攻击和技能使命中目标的命中率降低 <b>20%–30%</b>，持续 <b>2</b> 回合。普攻按暴击率和暴击伤害稳定增伤，暴击只会强化冰霜。每次普攻叠一层专注，最多四层，保留四回合。', {
    Q: { type: 'utility', target: 'self', desc: '需要 <b>4</b> 层专注。<b>6</b> 回合内普攻造成 <b>{{rangerAttack}}</b> 伤害，并有 <b>20%–60%</b> 概率再攻击一次。每次完整攻击仅触发一次攻击特效。' },
    W: { type: 'attack', target: 'allEnemies', dmg: physical([60,95,130,165,200], 1), desc: '对敌方全体各造成一次 <b>{{dmg}}</b> 物理伤害，施加强化冰霜，无法因多支箭重复命中。' },
    E: { type: 'utility', target: 'allAllies', desc: '鹰击长空显形敌人，为全队提高 <b>50%</b> 命中率，持续 <b>5</b> 回合。' },
    R: { type: 'ultimate', target: 'enemy', dmg: magic([200,400,600], 1.2), desc: '造成 <b>{{dmg}}</b> 魔法伤害，按目标施放前的生命比例晕眩 <b>1–3.5</b> 回合，并给其他敌人施加冰霜。小数控制向上取整。' },
  });
  refit('tryndamere', '【战斗狂怒】普攻获得 <b>5</b> 怒气，暴击获得 <b>10</b>，击杀另加 <b>10</b>。每点怒气提供 <b>0.5%</b> 暴击。每损失 <b>1%</b> 生命按 Q 等级获得 <b>0.2/0.35/0.5/0.65/0.8</b> 攻击力，最多统计 <b>90%</b> 已损失生命，额外攻击力上限为 <b>20</b>。', {
    Q: { type: 'heal', target: 'self', powerCost: 'all', heal: { base: [30,40,50,60,70], ap: 0.3, target: 'self' }, desc: '消耗全部怒气，回复 <b>{{heal}}</b> 生命，包含每点怒气 <b>{{rageUnit}}</b> 的额外治疗。' },
    W: { type: 'control', target: 'allEnemies', desc: '敌方全体攻击力降低 <b>20–80</b>，持续 <b>4</b> 回合。当前生命低于泰达米尔的敌人额外降低 <b>30%–50%</b> 命中 <b>3</b> 回合。' },
    E: { type: 'attack', target: 'allEnemies', movement: true, dmg: physical([80,120,160,200,240], 1, 0.8), desc: '造成 <b>{{dmg}}</b> 群体物理伤害。每命中一个英雄获得 <b>5</b> 怒气，其他单位 <b>2</b>。每累计 <b>5</b> 次暴击收回此牌。' },
    R: { type: 'ultimate', target: 'self', desc: '<b>5</b> 回合内生命不会降至 <b>30/50/70</b> 以下，并立即获得 <b>50/75/100</b> 怒气。受控制时仍可施放，仍消耗一次技能出手机会。' },
  });
  refit('jax', '【无情连打】普攻叠加 <b>5%–12.5%</b> 攻击力与法强，最多 <b>8</b> 层，持续 <b>3</b> 回合。每三次攻击附加 <b>75/130/185 +60% AP</b> 魔法伤害，R 期间改为每两次。', {
    Q: { type: 'attack', target: 'enemy', movement: true, dmg: physical([65,105,145,185,225], 1), desc: '跳斩造成 <b>{{dmg}}</b> 物理伤害，能消耗蓄力一击并附加其伤害。' },
    W: { type: 'utility', target: 'self', desc: '强化下次命中的普攻或跳斩，追加 <b>{{empowerHit}}</b> 魔法伤害。' },
    E: { type: 'guard', target: 'self', dmg: { ...magic([40,70,100,130,160], 0.7), hp: 0.04 }, desc: '<b>2</b> 回合内闪避所有普攻，受到的群体技能伤害降低 <b>25%</b>。结束时造成 <b>{{dmg}}</b> 群体魔法伤害并晕眩一回合。每次闪避增伤 <b>20%</b>，最多翻倍。' },
    R: { type: 'ultimate', target: 'allEnemies', dmg: magic([100,175,250], 1), desc: '造成 <b>{{dmg}}</b> 群体魔法伤害。按命中的英雄数获得护甲与魔抗，持续 <b>8</b> 回合，期间每两次普攻触发一次被动附伤。' },
  });
  refit('morgana', '【灵魂吸取】技能对英雄造成实际生命伤害时，按 <b>18%</b> 治疗自身。每次实际触发治疗为 Q 充能 <b>10%</b>，满充后获得一张双倍伤害 Q。', {
    Q: { type: 'control', target: 'enemy', dmg: magic([80,135,190,245,300], 0.9), desc: '造成 <b>{{dmg}}</b> 魔法伤害并缚地 <b>2–3</b> 回合，小数向上取整。充能生成的 Q 伤害翻倍。' },
    W: { type: 'attack', target: 'allEnemies', dmg: magic([18,31,44,57,70], 0.2), desc: '<b>5</b> 个轮末造成 <b>{{dmg}}</b> 群体魔法伤害，目标生命越低伤害越高，最多为 <b>2</b> 倍。' },
    E: { type: 'guard', target: 'ally', shield: { base: [100,155,210,265,320], ap: 0.7, target: 'ally', magicOnly: true }, desc: '为选定友军提供 <b>{{shield}}</b> 魔法护盾，持续 <b>5</b> 回合。黑盾存在时免疫控制，物理伤害无法消耗黑盾。' },
    R: { type: 'ultimate', target: 'allEnemies', dmg: magic([200,275,350], 0.8), desc: '对敌方全体造成 <b>{{dmg}}</b> 魔法伤害。<b>3</b> 回合后未挣断锁链的目标再次受伤并晕眩 <b>2</b> 回合。每名敌人对莫甘娜累计造成 <b>500</b> 生命伤害可挣断自己的链。' },
  });
  refit('zilean', '【瓶中时光】等级上限为 <b>20</b>。每经过 <b>8</b> 个完整战斗回合升 <b>2</b> 级，按原有成长增加基础属性和生命法力上限。技能等级仍使用原有上限。', {
    Q: { type: 'attack', target: 'enemy', dmg: magic([70,105,150,200,250], 0.85), desc: '安装一颗 <b>3</b> 回合后爆炸的定时炸弹，群体伤害 <b>{{dmg}}</b>。重复安装立即引爆前一颗，并使敌方全体晕眩 <b>2</b> 回合。' },
    W: { type: 'utility', target: 'self', desc: '重新获得 Q 与 E，并重置本回合技能出手次数和普通攻击机会。每回合仅能通过穿梭未来重置一次。' },
    E: { type: 'utility', target: 'enemy', defaultChoice: 'slow', choiceModes: [{ id: 'slow', name: '时间减速', target: 'enemy', desc: '降低选定敌方命中率。' }, { id: 'haste', name: '时间加速', target: 'ally', desc: '提高选定友方命中率。' }], desc: '选择敌方降低命中，或友方提高命中，幅度 <b>40%–99%</b>，持续 <b>3</b> 回合。' },
    R: { type: 'ultimate', target: 'ally', heal: { base: [480,680,880], ap: 1.6, target: 'ally' }, desc: '为选定友军施加 <b>5</b> 回合保护符文。致命时消耗符文，清除负面状态并回复 <b>{{heal}}</b> 生命，保留本场已用的其他复活次数。' },
  });
  refit('singed', '【剧毒冲流】伤害使目标叠加中毒，每层每轮造成目标 <b>3%</b> 最大生命的魔法伤害，独立持续 <b>5</b> 回合。中毒自身不会继续叠毒。', {
    Q: { type: 'attack', target: 'allEnemies', dmg: magic([20,30,40,50,60], 0.425), desc: '留下剧毒踪迹，在 <b>5</b> 个轮末对敌方全体造成 <b>{{dmg}}</b> 魔法伤害，并触发剧毒冲流。疯狂药剂期间还会施加一回合 <b>40%</b> 重伤。' },
    W: { type: 'control', target: 'allEnemies', desc: '强力粘胶使敌方全体缚地并降低 <b>50%–70%</b> 命中率，持续 <b>3</b> 回合。缚地禁止位移技能，仍可普攻。' },
    E: { type: 'attack', target: 'enemy', dmg: { ...magic([50,60,70,80,90], 0.55), targetMaxHp: [0.06,0.065,0.07,0.075,0.08] }, desc: '造成 <b>{{dmg}}</b> 加目标 <b>6%–8%</b> 最大生命的魔法伤害。粘胶中的敌人额外缚地 <b>1–2</b> 回合。' },
    R: { type: 'ultimate', target: 'self', desc: '<b>10</b> 回合内增加 <b>25/55/85</b> 法强、双抗、每回合生命回复，并使每回合法力回复额外提高 <b>5/11/17</b>，移动速度按现有规则折算为闪避。' },
  });
  refit('evelynn', '【恶魔魅影】连续 <b>2</b> 回合未攻击或施法时进入伪装，无法被单体选中，受到英雄范围伤害会显形。低于 <b>250–590 +250% AP</b> 生命时每轮回复 <b>300–1000</b>。入隐刷新并强化 E。', {
    Q: { type: 'attack', target: 'enemy', dmg: magic([25,30,35,40,45], 0.25), desc: '造成 <b>{{dmg}}</b> 魔法伤害，标记目标，之后三次攻击或技能各追加 <b>{{hateSpike}}</b> 魔法伤害。初次施放后获得最多 <b>3</b> 张免费重施牌，重施造成群体伤害并消耗技能出手次数。' },
    W: { type: 'control', target: 'enemy', desc: '标记目标 <b>5</b> 回合，不打破伪装。下次命中返还 W 的法力费用，降低目标命中 <b>50%</b> 一回合，并魅惑 <b>2/2/2/2/3</b> 回合、削减 <b>35%–45%</b> 魔抗四回合。魅惑期间只能普攻伊芙琳。' },
    E: { type: 'attack', target: 'enemy', movement: true, dmg: magic([60,90,120,150,180]), desc: '造成 <b>{{dmg}}</b> 加目标 <b>{{whiplashPct}}%</b> 最大生命的魔法伤害，并触发攻击特效。隐形强化版对全体造成 <b>{{whiplashBase}} + 目标最大生命的 {{whiplashBonusPct}}%</b> 伤害。获得 <b>30%–50%</b> 闪避两回合。' },
    R: { type: 'ultimate', target: 'allEnemies', dmg: magic([125,250,375], 0.75), desc: '造成 <b>{{dmg}}</b> 群体魔法伤害，目标低于 <b>30%</b> 生命时为 <b>2.4</b> 倍。净化自身并不可选取至下回合，恶魔魅影最早两回合后重新触发。' },
  });
  refit('twitch', '【死亡毒液】普攻叠加最多 <b>6</b> 层毒液。每层每轮造成 <b>5–16 +7% AP</b> 真实伤害，独立持续 <b>6</b> 回合。携带自己毒液的敌方英雄阵亡时收回 Q。', {
    Q: { type: 'guard', target: 'self', desc: '生成快照生命的假人优先承受单体伤害，获得 <b>20%</b> 攻击力和 <b>45%</b> 减伤，持续 <b>3–7</b> 回合。攻击或主动结束伪装后，获得 <b>40%–60%</b> 命中与增伤，持续 <b>6</b> 回合。' },
    W: { type: 'control', target: 'allEnemies', desc: '给敌方全体施加一层毒液，留下 <b>5</b> 回合毒雾，每轮增加一层毒液并降低 <b>{{venomSlow}}%</b> 命中率。' },
    E: { type: 'attack', target: 'allEnemies', dmg: physical([20,30,40,50,60]), desc: '引爆所有感染目标，基础物理伤害 <b>{{dmg}}</b>，每层毒液另加 <b>{{venomPhysical}}</b> 物理伤害与 <b>{{venomMagic}}</b> 魔法伤害，保留毒液层数。' },
    R: { type: 'ultimate', target: 'self', desc: '<b>6</b> 回合内获得 <b>300</b> 攻击力与 <b>20%</b> 增伤，普攻穿透并攻击敌方全体，每名命中者均获得毒液。' },
  });
  refit('karthus', '【死亡契约】阵亡后获得 <b>4</b> 回合灵体施法，无法被攻击，技能无资源消耗且无法普攻。死亡仍正常计入击杀，灵体消散前继续参与胜负结算。', {
    Q: { type: 'attack', target: 'enemy', dmg: magic([65,90,115,140,165], 0.5), desc: '造成 <b>{{dmg}}</b> 魔法伤害。场上只有一个敌方单位时伤害翻倍。' },
    W: { type: 'control', target: 'allEnemies', desc: '痛苦之墙持续 <b>5</b> 回合，敌方魔抗降低 <b>25%</b>、命中降低 <b>40%–80%</b>，命中削减逐轮衰减。' },
    E: { type: 'attack', target: 'allEnemies', dmg: magic([45,75,105,135,165], 0.3), desc: '亵渎光环在 <b>5</b> 个轮末造成 <b>{{dmg}}</b> 群体魔法伤害。学会后击杀单位回复 <b>100–500</b> 法力。' },
    R: { type: 'ultimate', target: 'allEnemies', dmg: magic([260,420,580], 0.85), desc: '引导 <b>2</b> 回合后，对敌方所有英雄造成 <b>{{dmg}}</b> 魔法伤害。引导期间不能行动，受到硬控或沉默会中断。' },
  });
  refit('chogath', '【肉食者】每轮额外回复 <b>4–12</b> 生命和 <b>1–3</b> 法力。盛宴击杀获得的最大生命与层数永久保留，并强化恐惧之刺。', {
    Q: { type: 'control', target: 'enemy', dmg: magic([70,115,165,210,255], 0.9), desc: '破裂造成 <b>{{dmg}}</b> 魔法伤害并击飞 <b>1</b> 回合。' },
    W: { type: 'control', target: 'allEnemies', dmg: magic([70,110,155,200,245], 0.65), desc: '野性尖叫造成 <b>{{dmg}}</b> 群体魔法伤害，并沉默 <b>2</b> 回合。' },
    E: { type: 'utility', target: 'self', desc: '下 <b>3</b> 次普攻附加 <b>({{spikeBase}} + 目标最大生命的 {{spikePct}}%) × {{cardScale}}</b> 魔法伤害。每两层盛宴额外穿透一名敌人。' },
    R: { type: 'ultimate', target: 'enemy', dmg: { base: [240,380,520], ap: 0.5, bonusHp: 0.08, type: 'true' }, desc: '盛宴造成 <b>{{dmg}}</b> 真实伤害。成功击杀获得一层盛宴，并永久增加 <b>35/55/75</b> 最大生命。未击杀不增长。' },
  });
  refit('amumu', '【诅咒之触】普攻命中使目标被诅咒 <b>3</b> 回合。被诅咒者从所有来源受到魔法伤害时，额外承受其实际伤害的 <b>10%</b> 真实伤害，追加伤害不会重复触发。', {
    Q: { type: 'control', target: 'enemy', movement: true, dmg: magic([70,95,120,145,170], 0.85), desc: '绷带牵引造成 <b>{{dmg}}</b> 魔法伤害并晕眩 <b>1</b> 回合。' },
    W: { type: 'attack', target: 'allEnemies', desc: '<b>5</b> 个轮末对敌方全体造成 <b>(10 + 目标最大生命的 {{despairPct}}%) × {{cardScale}}</b> 魔法伤害，并刷新诅咒。' },
    E: { type: 'guard', target: 'allEnemies', dmg: magic([65,95,125,155,185], 0.5), desc: '造成 <b>{{dmg}}</b> 群体魔法伤害，受到普攻后累积的每层愤怒使本次伤害提高 <b>15%</b>。获得 <b>3</b> 回合物理固定减伤，数值为 <b>{{tantrumGuard}}</b>。' },
    R: { type: 'ultimate', target: 'allEnemies', dmg: magic([200,300,400], 0.8), desc: '木乃伊之咒造成 <b>{{dmg}}</b> 群体魔法伤害，晕眩 <b>2</b> 回合并施加诅咒。' },
  });
  refit('rammus', '【锥刺甲壳】获得相当于 <b>15% 护甲 +15% 魔抗</b> 的额外攻击力。', {
    Q: { type: 'utility', target: 'self', movement: true, desc: '开始持续 <b>6</b> 回合的动力冲刺，双抗逐轮提高，最大提升 <b>{{resist}}%</b>。下次普攻碰撞后结束冲刺，追加 <b>{{powerballHit}}</b> 群体魔法伤害并降低命中。' },
    W: { type: 'guard', target: 'self', desc: '<b>7</b> 回合内获得固定双抗与 <b>30%–50%</b> 双抗加成，遭受普攻时反弹 <b>{{curlReflect}}</b> 魔法伤害。反伤无法互相触发。' },
    E: { type: 'control', target: 'enemy', desc: '嘲讽一名敌方英雄 <b>3</b> 回合。目标必须普攻拉莫斯，期间其伤害提高 <b>30%</b>。' },
    R: { type: 'ultimate', target: 'allEnemies', movement: true, dmg: magic([150,250,350], 0.6), desc: '造成 <b>{{dmg}}</b> 群体魔法伤害并降低命中 <b>30%/40%/50%</b>，持续三回合。动力冲刺中追加 <b>{{slamHit}}</b> 伤害并击飞一回合。随后 <b>3</b> 个轮末各引发一次余震。' },
  });
  refit('anivia', '【寒霜涅槃】每场首次致命时化为满血凤凰蛋，双抗降低 <b>25–10</b>，不能行动。存活 <b>4</b> 回合后复生。蛋仍可被攻击和击破。', {
    Q: { type: 'attack', target: 'enemy', dmg: magic([80,110,140,170,200], 0.45), desc: '造成 <b>{{dmg}}</b> 魔法伤害，冰冻 <b>3</b> 回合并降低 <b>20%</b> 命中率。' },
    W: { type: 'guard', target: 'allAllies', desc: '召唤持续 <b>5</b> 回合的冰墙，阻挡敌方远程射手普攻及位移技能的伤害。' },
    E: { type: 'attack', target: 'enemy', dmg: magic([90,130,170,210,250], 0.75), desc: '造成 <b>{{dmg}}</b> 魔法伤害，对冰冻目标伤害翻倍。' },
    R: { type: 'ultimate', target: 'allEnemies', dmg: magic([45,70,95], 0.2), desc: '冰川风暴在 <b>5</b> 个轮末持续造成 <b>{{dmg}}</b> 魔法伤害并降低敌方命中 <b>20%/30%/40%</b>。经过两回合后伤害为三倍，施加冰冻，降低命中 <b>30%/45%/60%</b>。' },
  });

  // 次要数值与技能等级同步展示，条件决定的上下限保留明确文字说明。
  function describe(id, key, values, replacements) {
    const c = CH[id].cards[key];
    c.descValues = values;
    Object.entries(replacements).forEach(([from, to]) => { c.desc = c.desc.replace(from, to); });
  }
  describe('sivir', 'W', { amp: [25,30,35,40,45] }, { '25%–45%': '{{amp}}%' });
  describe('sivir', 'R', { amp: [25,30,35], turns: [3,5,7] }, { '25%/30%/35%': '{{amp}}%', '3/5/7': '{{turns}}' });
  describe('soraka', 'W', { discount: [80,85,90,95,100] }, { '80%–100%': '{{discount}}%' });
  describe('soraka', 'E', { root: [1,2,3,4,5] }, { '1–5': '{{root}}' });
  describe('teemo', 'Q', { blind: [1,2,2,2,3] }, { '1/2/2/2/3': '{{blind}}' });
  describe('teemo', 'W', { amp: [12,16,20,24,28], regen: [300,300,400,400,500] }, { '12%–28%': '{{amp}}%', '300/300/400/400/500': '{{regen}}' });
  describe('teemo', 'R', { amp: [10,20,30] }, { '10%–30%': '{{amp}}%' });
  describe('tristana', 'Q', { attacks: [1,2,3,4,5] }, { '1–5': '{{attacks}}' });
  describe('tristana', 'R', { stun: [1,2,3] }, { '1/2/3': '{{stun}}' });
  describe('warwick', 'Q', { hpPct: [6,7,8,9,10], drain: [25,37.5,50,62.5,75] }, { '6%–10%': '{{hpPct}}%', '25%–75%': '{{drain}}%' });
  describe('warwick', 'E', { reduction: [35,40,45,50,55] }, { '35%–55%': '{{reduction}}%' });
  describe('nunu', 'W', {}, { '<b>1–3</b>': '最低 <b>1</b>、最高 <b>3</b>' });
  describe('nunu', 'E', { amp: [30,35,40,45,50] }, { '30%–50%': '{{amp}}%' });
  describe('missfortune', 'W', {}, { '连续 <b>1/2</b> 回合未掉血时获得 <b>30–50 / 60–100</b> 攻击力': '连续 <b>1</b> 回合未掉血时获得 <b>{{first}}</b> 攻击力，连续 <b>2</b> 回合时提升至 <b>{{second}}</b>' });
  CH.missfortune.cards.W.descByLevel = { first: [30,50], second: [60,100] };
  describe('missfortune', 'R', { waves: [14,16,18] }, { '14/16/18': '{{waves}}' });
  describe('ashe', 'Q', { chance: [20,30,40,50,60] }, { '20%–60%': '{{chance}}%' });
  describe('ashe', 'R', {}, { '<b>1–3.5</b>': '最低 <b>1</b>、最高 <b>3.5</b>' });
  describe('tryndamere', 'W', { ad: [20,35,50,65,80], hit: [30,35,40,45,50] }, { '20–80': '{{ad}}', '30%–50%': '{{hit}}%' });
  describe('tryndamere', 'R', { floor: [30,50,70], rage: [50,75,100] }, { '30/50/70': '{{floor}}', '50/75/100': '{{rage}}' });
  describe('morgana', 'Q', { root: [2,3,3,3,3] }, { '2–3': '{{root}}' });
  describe('zilean', 'E', { hit: [40,55,70,85,99] }, { '40%–99%': '{{hit}}%' });
  describe('singed', 'W', { hit: [50,55,60,65,70] }, { '50%–70%': '{{hit}}%' });
  describe('singed', 'E', { hpPct: [6,6.5,7,7.5,8], root: [1,2,2,2,2] }, { '6%–8%': '{{hpPct}}%', '1–2': '{{root}}' });
  describe('singed', 'R', { stats: [25,55,85], manaRegen: [5,11,17] }, { '25/55/85': '{{stats}}', '5/11/17': '{{manaRegen}}' });
  describe('evelynn', 'W', { charm: [2,2,2,2,3], shred: [35,37.5,40,42.5,45] }, { '2/2/2/2/3': '{{charm}}', '35%–45%': '{{shred}}%' });
  describe('evelynn', 'E', { dodge: [30,35,40,45,50] }, { '30%–50%': '{{dodge}}%' });
  describe('twitch', 'Q', { turns: [3,4,5,6,7], amp: [40,45,50,55,60] }, { '3–7': '{{turns}}', '40%–60%': '{{amp}}%' });
  describe('karthus', 'W', { hit: [40,50,60,70,80] }, { '40%–80%': '{{hit}}%' });
  describe('karthus', 'E', { mana: [100,200,300,400,500] }, { '100–500': '{{mana}}' });
  describe('chogath', 'R', { growth: [35,55,75] }, { '35/55/75': '{{growth}}' });
  CH.rammus.cards.Q.descByLevel = { resist: [150,235] };
  describe('rammus', 'W', { resist: [30,35,40,45,50] }, { '30%–50%': '{{resist}}%' });
  describe('rammus', 'R', { hit: [30,40,50] }, { '30%/40%/50%': '{{hit}}%' });
  describe('anivia', 'R', { hit: [20,30,40], stronger: [30,45,60] }, { '20%/30%/40%': '{{hit}}%', '30%/45%/60%': '{{stronger}}%' });

  D.HERO_REFIT_IDS = ['annie', 'olaf', 'galio', 'twistedfate', 'xinzhao', 'urgot', 'leblanc',
    'vladimir', 'fiddlesticks', 'kayle', 'masteryi', 'alistar', 'ryze', 'sion',
    'sivir', 'soraka', 'teemo', 'tristana', 'warwick', 'nunu', 'missfortune', 'ashe',
    'tryndamere', 'jax', 'morgana', 'zilean', 'singed', 'evelynn', 'twitch', 'karthus',
    'chogath', 'amumu', 'rammus', 'anivia'];
})(typeof window !== 'undefined' ? window : globalThis);

/* ==========================================================================
   无蓝条英雄专属资源（2026-12-20）
   ——怒气 / 血井 / 虚空珊瑚 / 血怒 / 化学激素 / 战意 / 匕首 / 勇气 / 灵魂 /
     热量 / 残暴值 / 符文充能 / 怨魂 / 血契 / 剑意 / 灵刃 / 粘液 / 龙怒 / 豪意
   数值字段说明：
     max/start/perRound/perBasic/onDamaged/onKill/onSkill 可为基础值或函数；
     onDealDamagePct 为造成实际伤害时按比例转化资源；
     costs 为 Q/W/E/R 资源费用（数字或 'all'）；
     empowered 为资源达到阈值时的常驻强化（在 recomputeStats 统一结算）。
   ========================================================================== */
(function (global) {
  const D = global.ArenaData;
  if (!D) return;
  D.POWER_SCHEMES = {
    aatrox: {
      name: '血井', max: 100, start: 0, perRound: 0, perBasic: 10, onDamaged: 8, onDealDamagePct: 0.15, onKill: 0, onSkill: 0,
      costs: { Q: 25, W: 25, E: 20, R: 60 },
      empowered: { threshold: 50, dmgPct: 0.20 },
      ruleText: '【血井】上限 100 点，开局 0 点。普攻命中 +10，受伤 +8，造成实际伤害的 15% 注入血井。Q 消耗 25、W 消耗 25、E 消耗 20、R 消耗 60 点血井。血井达到 50 点后进入暗裔形态：造成的伤害提高 20%。',
    },
    belveth: {
      name: '虚空珊瑚', max: 100, start: 0, perRound: 8, perBasic: 12, onDamaged: 0, onDealDamagePct: 0.08, onKill: 25, onSkill: 6,
      costs: { Q: 20, W: 30, E: 25, R: 60 },
      empowered: { threshold: 60, dmgPct: 0.18 },
      ruleText: '【虚空珊瑚】上限 100 点，开局 0 点。每回合 +8，普攻命中 +12，每张技能牌 +6，造成实际伤害的 8% 凝结为珊瑚，击杀 +25。Q 消耗 20、W 消耗 30、E 消耗 25、R 消耗 60 点珊瑚。珊瑚达到 60 点后进入真实形态：造成的伤害提高 18%。',
    },
    briar: {
      name: '血怒', max: 100, start: 20, perRound: 0, perBasic: 15, onDamaged: 12, onDealDamagePct: 0.10, onKill: 0, onSkill: 0,
      costs: { Q: 25, W: 20, E: 30, R: 50 },
      empowered: { threshold: 60, dmgPct: 0.20, lifesteal: 0.12 },
      ruleText: '【血怒】上限 100 点，开局 20 点。普攻命中 +15，受伤 +12，造成实际伤害的 10% 转化为血怒。Q 消耗 25、W 消耗 20、E 消耗 30、R 消耗 50 点血怒。血怒达到 60 点后陷入猩红狂乱：造成的伤害提高 20%，并获得 12% 生命偷取。',
    },
    drmundo: {
      name: '化学激素', max: 100, start: 20, perRound: 10, perBasic: 8, onDamaged: 15, onDealDamagePct: 0, onKill: 0, onSkill: 8,
      costs: { Q: 20, W: 25, E: 20, R: 40 },
      empowered: { threshold: 60, dmgPct: 0.15, dmgReducePct: 0.08, healPower: 0.20 },
      ruleText: '【化学激素】上限 100 点，开局 20 点。每回合 +10，普攻命中 +8，受伤 +15，每张技能牌 +8。Q 消耗 20、W 消耗 25、E 消耗 20、R 消耗 40 点激素（技能原本的生命代价仍需支付）。激素达到 60 点后药物生效：造成的伤害提高 15%，受到的伤害降低 8%，治疗效果提高 20%。',
    },
    garen: {
      name: '战意', max: 100, start: 0, perRound: 5, perBasic: 20, onDamaged: 10, onDealDamagePct: 0, onKill: 15, onSkill: 0,
      costs: { Q: 25, W: 20, E: 25, R: 50 },
      empowered: { threshold: 60, dmgPct: 0.15, dmgReducePct: 0.10 },
      ruleText: '【战意】上限 100 点，开局 0 点。每回合 +5，普攻命中 +20，受伤 +10，击杀 +15。Q 消耗 25、W 消耗 20、E 消耗 25、R 消耗 50 点战意。战意达到 60 点后进入不灭之志：造成的伤害提高 15%，受到的伤害降低 10%。',
    },
    gnar: {
      name: '怒气', max: 100, start: 0, perRound: 10, perBasic: 20, onDamaged: 15, onDealDamagePct: 0, onKill: 0, onSkill: 6,
      costs: { Q: 20, W: 30, E: 20, R: 0 },
      replacePassiveDesc: '狂怒基因：纳尔在战斗中积攒怒气（上限 100，开局 0；每回合 +10，普攻命中 +20，受伤 +15，每张技能牌 +6）。怒气达到 100 时立刻变身为巨型纳尔并消耗全部怒气，持续 2 回合：获得 40 点护盾，对敌方全体造成 20 点物理伤害；巨型纳尔期间造成的伤害提高 20%，护甲与魔法抗性提高 15 点。Q 消耗 20、W 消耗 30、E 消耗 20 点怒气，R 不消耗怒气。',
      removePassiveTriggers: true,
    },
    katarina: {
      name: '匕首', max: 4, start: 0, perRound: 0, perBasic: 0, onDamaged: 0, onDealDamagePct: 0, onKill: 1, onSkill: 1, noSkillGainR: true,
      costs: { Q: 0, W: 0, E: 0, R: 'all' },
      ruleText: '【匕首】上限 4 把，开局 0 把。每打出一张 Q/W/E 技能牌获得 1 把，击杀 +1 把。Q/W/E 不消耗匕首；R【死亡莲华】消耗全部匕首，每消耗 1 把，额外对所有敌人造成 45 点魔法伤害并施加 1 层重伤。',
    },
    kled: {
      name: '勇气', max: 100, start: 10, perRound: 5, perBasic: 10, onDamaged: 18, onDealDamagePct: 0, onKill: 0, onSkill: 0,
      costs: { Q: 25, W: 20, E: 20, R: 50 },
      empowered: { threshold: 50, dmgPct: 0.15, dmgReducePct: 0.08 },
      ruleText: '【勇气】上限 100 点，开局 10 点。每回合 +5，普攻命中 +10，受伤 +18。Q 消耗 25、W 消耗 20、E 消耗 20、R 消耗 50 点勇气。勇气达到 50 点后斯嘎尔斗志昂扬：造成的伤害提高 15%，受到的伤害降低 8%。',
    },
    mordekaiser: {
      name: '灵魂', max: 100, start: 0, perRound: 5, perBasic: 10, onDamaged: 8, onDealDamagePct: 0.12, onKill: 0, onSkill: 0,
      costs: { Q: 25, W: 25, E: 25, R: 60 },
      empowered: { threshold: 50, dmgPct: 0.15, shieldPower: 0.30, healPower: 0.20 },
      ruleText: '【灵魂】上限 100 点，开局 0 点。每回合 +5，普攻命中 +10，受伤 +8，造成实际伤害的 12% 化作灵魂。Q/W/E 各消耗 25、R 消耗 60 点灵魂。灵魂达到 50 点后黑暗起兮：造成的伤害提高 15%，护盾效果提高 30%，治疗与回复效果提高 20%。',
    },
    reksai: {
      name: '怒气', max: 100, start: 0, perRound: 0, perBasic: 20, onDamaged: 12, onDealDamagePct: 0, onKill: 0, onSkill: 6,
      costs: { Q: 20, W: 25, E: 25, R: 50 },
      empowered: { threshold: 50, dmgPct: 0.18, lifesteal: 0.10 },
      ruleText: '【怒气】上限 100 点，开局 0 点。普攻命中 +20，受伤 +12，每张技能牌 +6。Q 消耗 20、W 消耗 25、E 消耗 25、R 消耗 50 点怒气。怒气达到 50 点后进入狂怒：造成的伤害提高 18%，并获得 10% 生命偷取。',
    },
    renekton: {
      name: '怒气', max: 100, start: 0, perRound: 0, perBasic: 15, onDamaged: 12, onDealDamagePct: 0, onKill: 10, onSkill: 4,
      costs: { Q: 20, W: 30, E: 20, R: 50 },
      empowered: { threshold: 50, dmgPct: 0.20, dmgReducePct: 0.06 },
      ruleText: '【怒气】上限 100 点，开局 0 点。普攻命中 +15，受伤 +12，每张技能牌 +4，击杀 +10。Q 消耗 20、W 消耗 30、E 消耗 20、R 消耗 50 点怒气。怒气达到 50 点后进入暴君姿态：造成的伤害提高 20%，受到的伤害降低 6%。',
    },
    rengar: {
      name: '残暴值', max: 4, start: 0, perRound: 0, perBasic: 1, onDamaged: 0, onDealDamagePct: 0, onKill: 0, onSkill: 1,
      costs: { Q: 0, W: 0, E: 0, R: 0 },
      ruleText: '【残暴值】上限 4 点，开局 0 点。普攻命中 +1，每张技能牌 +1。残暴值达到 4 点时，下一张 Q/W/E 技能牌自动消耗全部残暴值转化为强化技能：该技能造成的伤害与治疗提高 50%，Q 额外追加 25 点物理伤害，W 额外回复 20 点生命，E 额外晕眩目标 1 回合。',
    },
    riven: {
      name: '符文充能', max: 100, start: 20, perRound: 0, perBasic: 15, onDamaged: 10, onDealDamagePct: 0, onKill: 0, onSkill: 10,
      costs: { Q: 25, W: 25, E: 20, R: 50 },
      empowered: { threshold: 60, dmgPct: 0.08 },
      ruleText: '【符文充能】上限 100 点，开局 20 点。普攻命中 +15，受伤 +10，每张技能牌 +10。Q 消耗 25、W 消耗 25、E 消耗 20、R 消耗 50 点符文充能。符文充能达到 60 点后符文之刃完全充能：造成的伤害提高 8%。',
    },
    rumble: {
      name: '热量', max: 100, start: 20, perRound: 0, perBasic: 0, onDamaged: 0, onDealDamagePct: 0, onKill: 0, onSkill: 20,
      costs: { Q: 0, W: 0, E: 0, R: 0 },
      empowered: { threshold: 50, dmgPct: 0.25 },
      ruleText: '【热量】上限 100 点，开局 20 点。每打出一张技能牌 +20 热量，技能不消耗热量。热量达到 50 点后进入危险区域：造成的伤害提高 25%。热量达到 100 点后进入过热：本回合造成的伤害再提高 25%，回合结束时对敌方全体造成 25 点魔法伤害并施加 2 层灼烧，随后热量清零且下一回合无法打出技能牌（可正常普通攻击）。',
    },
    viego: {
      name: '怨魂', max: 100, start: 0, perRound: 5, perBasic: 10, onDamaged: 8, onDealDamagePct: 0.12, onKill: 25, onSkill: 0,
      costs: { Q: 20, W: 25, E: 20, R: 50 },
      empowered: { threshold: 50, dmgPct: 0.15, omnivamp: 0.10 },
      ruleText: '【怨魂】上限 100 点，开局 0 点。每回合 +5，普攻命中 +10，受伤 +8，造成实际伤害的 12% 凝聚为怨魂，击杀 +25。Q 消耗 20、W 消耗 25、E 消耗 20、R 消耗 50 点怨魂。怨魂达到 50 点后获得破败之力：造成的伤害提高 15%，并获得 10% 全能吸血。',
    },
    vladimir: {
      name: '血契', max: 100, start: 20, perRound: 5, perBasic: 8, onDamaged: 10, onDealDamagePct: 0.15, onKill: 0, onSkill: 5,
      costs: { Q: 20, W: 25, E: 20, R: 50 },
      empowered: { threshold: 50, dmgPct: 0.15, healPower: 0.20 },
      ruleText: '【血契】上限 100 点，开局 20 点。每回合 +5，普攻命中 +8，受伤 +10，每张技能牌 +5，造成实际伤害的 15% 凝成血契。Q 消耗 20、W 消耗 25、E 消耗 20、R 消耗 50 点血契（W/E 原本的生命代价仍需支付）。血契达到 50 点后血色沸腾：造成的伤害提高 15%，治疗效果提高 20%。',
    },
    yasuo: {
      name: '剑意', max: 100, start: 30, perRound: 5, perBasic: 20, onDamaged: 12, onDealDamagePct: 0, onKill: 0, onSkill: 5,
      costs: { Q: 20, W: 25, E: 20, R: 50 },
      empowered: { threshold: 50, dmgPct: 0.10, crit: 15 },
      ruleText: '【剑意】上限 100 点，开局 30 点。每回合 +5，普攻命中 +20，受伤 +12，每张技能牌 +5。Q 消耗 20、W 消耗 25、E 消耗 20、R 消耗 50 点剑意。剑意达到 50 点后剑心通明：造成的伤害提高 10%，暴击几率提高 15%。',
    },
    yone: {
      name: '灵刃', max: 100, start: 20, perRound: 5, perBasic: 15, onDamaged: 10, onDealDamagePct: 0, onKill: 0, onSkill: 8,
      costs: { Q: 20, W: 25, E: 20, R: 50 },
      empowered: { threshold: 50, dmgPct: 0.08, crit: 15, shieldPower: 0.30 },
      ruleText: '【灵刃】上限 100 点，开局 20 点。每回合 +5，普攻命中 +15，受伤 +10，每张技能牌 +8。Q 消耗 20、W 消耗 25、E 消耗 20、R 消耗 50 点灵刃。灵刃达到 50 点后双剑共鸣：造成的伤害提高 8%，暴击几率提高 15%，护盾效果提高 30%。',
    },
    zac: {
      name: '粘液', max: 100, start: 30, perRound: 8, perBasic: 8, onDamaged: 15, onDealDamagePct: 0, onKill: 0, onSkill: 5,
      costs: { Q: 20, W: 20, E: 25, R: 50 },
      empowered: { threshold: 50, healPower: 0.25, shieldPower: 0.25 },
      ruleText: '【粘液】上限 100 点，开局 30 点。每回合 +8，普攻命中 +8，受伤 +15，每张技能牌 +5。Q 消耗 20、W 消耗 20、E 消耗 25、R 消耗 50 点粘液。粘液达到 50 点后获得滋养：治疗效果提高 25%，护盾效果提高 25%。',
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* ==========================================================================
   终极觉醒 · 定胜负 / 绝地翻盘型 R 技能改版（2026-12-20）
   dmgAmp       R 造成的一切伤害（含效果伤害）提高比例
   execute      结算后对生命比例不高于该值的敌人直接处决（多目标 R 对所有敌人生效）
   refundPct    此牌击杀敌人后，返还 50%（等）最大法力 / 专属资源
   killDraw     此牌击杀敌人后抽牌数
   killMaxHp    每击杀 1 名敌人永久获得的最大生命
   clutchBelow / clutchHeal / clutchShield  自身生命不高于阈值时回复 / 获得护盾
   说明：仅作用于非改版英雄的数据牌 R，不改动「终极技能牌」的原始机制与名称。
   ========================================================================== */
(function (global) {
  const D = global.ArenaData;
  if (!D) return;
  D.ULTIMATE_AWAKEN = {
    darius: { dmgAmp: 0.35, execute: 0.40, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·断头台】断头台造成的伤害提高 35%，处决阈值提高到 40%；此牌击杀敌人后返还 50% 法力并抽 1 张牌。' },
    garen: { dmgAmp: 0.40, execute: 0.35, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·正义审判】德玛西亚正义造成的伤害提高 40%，生命低于 35% 的敌人被直接处决；此牌击杀敌人后返还 50% 战意并抽 1 张牌。' },
    katarina: { dmgAmp: 0.30, execute: 0.25, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·莲华绽放】死亡莲华造成的伤害提高 30%，生命低于 25% 的敌人被直接处决；此牌击杀敌人后返还 2 把匕首（50% 上限）并抽 1 张牌。' },
    akali: { dmgAmp: 0.35, execute: 0.35, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·表里杀缭乱】表里杀缭乱造成的伤害提高 35%，处决阈值提高到 35%；此牌击杀敌人后返还 50% 能量并抽 1 张牌。' },
    zed: { dmgAmp: 0.35, execute: 0.35, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·瞬狱影杀阵】瞬狱影杀阵造成的伤害提高 35%，处决阈值提高到 35%；此牌击杀敌人后返还 50% 能量并抽 1 张牌。' },
    ahri: { dmgAmp: 0.30, execute: 0.25, refundPct: 0.35, killDraw: 1,
      desc: '【终极觉醒·灵魄突袭】灵魄突袭造成的伤害提高 30%，生命低于 25% 的敌人被直接处决；此牌击杀敌人后返还 35% 法力并抽 1 张牌。' },
    yasuo: { dmgAmp: 0.35, execute: 0.30, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·狂风绝息斩】狂风绝息斩造成的伤害提高 35%，生命低于 30% 的敌人被直接处决；此牌击杀敌人后返还 50% 剑意并抽 1 张牌。' },
    yone: { dmgAmp: 0.35, execute: 0.25, refundPct: 0.40, killDraw: 1,
      desc: '【终极觉醒·封尘绝念斩】封尘绝念斩造成的伤害提高 35%，并对生命低于 25% 的所有敌人直接处决；此牌每击杀一名敌人返还 40% 灵刃，且至少抽 1 张牌。' },
    riven: { dmgAmp: 0.60, execute: 0.30, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·放逐之锋】疾风斩造成的伤害提高 60%，生命低于 30% 的敌人被直接处决；此牌击杀敌人后返还 50% 符文充能并抽 1 张牌。' },
    renekton: { dmgAmp: 0.30, execute: 0.25, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·终极统治】终极统治造成的伤害提高 30%，生命低于 25% 的敌人被直接处决；此牌击杀敌人后返还 50% 怒气并抽 1 张牌。' },
    reksai: { dmgAmp: 0.30, execute: 0.35, refundPct: 0.40, killDraw: 1,
      desc: '【终极觉醒·虚空猛冲】虚空猛冲造成的伤害提高 30%，处决阈值提高到 35%；此牌击杀敌人后返还 40% 怒气并抽 1 张牌。' },
    gnar: { dmgAmp: 0.35, execute: 0.25, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·呐啊！】呐啊！造成的伤害提高 35%，生命低于 25% 的敌人被直接处决；此牌击杀敌人后返还 50% 怒气并抽 1 张牌。' },
    rumble: { dmgAmp: 0.50, execute: 0.20, killDraw: 1,
      desc: '【终极觉醒·恒温灼烧】恒温灼烧造成的伤害提高 50%，生命低于 20% 的敌人被直接处决；此牌击杀敌人后抽 1 张牌。' },
    mordekaiser: { execute: 0.25, refundPct: 0.40, killDraw: 1,
      desc: '【终极觉醒·轮回绝境】被拖入轮回绝境且生命低于 25% 的敌人被直接处决；此牌击杀敌人后返还 40% 灵魂并抽 1 张牌。' },
    briar: { dmgAmp: 0.35, execute: 0.30, refundPct: 0.40, killDraw: 1,
      desc: '【终极觉醒·毙除】毙除造成的伤害提高 35%，生命低于 30% 的敌人被直接处决；此牌击杀敌人后返还 40% 血怒并抽 1 张牌。' },
    viego: { dmgAmp: 0.45, execute: 0.35, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·痛贯天灵】痛贯天灵造成的伤害提高 45%，处决阈值提高到 35%；此牌击杀敌人后返还 50% 怨魂并抽 1 张牌。' },
    belveth: { dmgAmp: 0.25, execute: 0.25, killMaxHp: 40,
      desc: '【终极觉醒·万载豪筵】万载豪筵造成的伤害提高 25%，生命低于 25% 的敌人被直接处决；每击杀一名敌人，永久获得 40 点最大生命。' },
    pyke: { dmgAmp: 0.30, execute: 0.35, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·涌泉之恨】涌泉之恨造成的伤害提高 30%，处决阈值提高到 35%；此牌击杀敌人后返还 50% 法力并抽 1 张牌。' },
    nocturne: { dmgAmp: 0.30, execute: 0.40, refundPct: 0.40, killDraw: 1,
      desc: '【终极觉醒·鬼影重重】鬼影重重造成的伤害提高 30%，处决阈值提高到 40%；此牌击杀敌人后返还 40% 法力并抽 1 张牌。' },
    syndra: { dmgAmp: 0.45, execute: 0.30, refundPct: 0.30, killDraw: 1,
      desc: '【终极觉醒·能量倾泻】能量倾泻造成的伤害提高 45%，生命低于 30% 的敌人被直接处决；此牌击杀敌人后返还 30% 法力并抽 1 张牌。' },
    velkoz: { dmgAmp: 0.60, execute: 0.25, refundPct: 0.40, killDraw: 1,
      desc: '【终极觉醒·生命形态瓦解射线】瓦解射线造成的伤害提高 60%，生命低于 25% 的敌人被直接处决；此牌击杀敌人后返还 40% 法力并抽 1 张牌。' },
    monkeyking: { dmgAmp: 0.35, execute: 0.20, refundPct: 0.40, killDraw: 1,
      desc: '【终极觉醒·大闹天宫】大闹天宫造成的伤害提高 35%，生命低于 20% 的敌人被直接处决；此牌击杀敌人后返还 40% 法力并抽 1 张牌。' },
    sett: { dmgAmp: 0.30, execute: 0.25, refundPct: 0.30, killDraw: 1, clutchBelow: 0.40, clutchShield: 0.20,
      desc: '【终极觉醒·叹为观止】叹为观止造成的伤害提高 30%，生命低于 25% 的敌人被直接处决；施放时若自身生命低于 40%，获得 20% 最大生命的护盾；此牌击杀敌人后返还 30% 豪意并抽 1 张牌。' },
    leesin: { dmgAmp: 0.35, execute: 0.25, refundPct: 0.50, killDraw: 1,
      desc: '【终极觉醒·猛龙摆尾】猛龙摆尾造成的伤害提高 35%，生命低于 25% 的敌人被直接处决；此牌击杀敌人后返还 50% 能量并抽 1 张牌。' },
    jinx: { dmgAmp: 0.35, execute: 0.35, refundPct: 0.40, killDraw: 1,
      desc: '【终极觉醒·超究极死神飞弹】死神飞弹造成的伤害提高 35%，处决阈值提高到 35%；此牌击杀敌人后返还 40% 法力并抽 1 张牌。' },
    lux: { dmgAmp: 0.35, execute: 0.25, refundPct: 0.30, killDraw: 1,
      desc: '【终极觉醒·终极闪光】终极闪光造成的伤害提高 35%，并对生命低于 25% 的所有敌人直接处决；此牌每击杀一名敌人返还 30% 法力，且至少抽 1 张牌。' },
    ezreal: { dmgAmp: 0.40, execute: 0.25, refundPct: 0.35, killDraw: 1,
      desc: '【终极觉醒·精准弹幕】精准弹幕造成的伤害提高 40%，生命低于 25% 的敌人被直接处决；此牌击杀敌人后返还 35% 法力并抽 1 张牌。' },
  };
})(typeof window !== 'undefined' ? window : globalThis);
