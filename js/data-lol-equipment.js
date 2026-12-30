/* ==========================================================================
   斗魂牌局 · 关键装备 / 海克斯伤害回归原版 LOL 数值（16.23）
   仅校准直接伤害类被动：固定伤害、攻击力 / 法术强度 / 生命值加成，
   原有触发时机、目标、附加状态与机制保持不变；描述同步更新。
   同时覆盖图鉴装备（ITEMS / ITEM_BY_ID）与竞技场商店装备（ARENA_ITEMS）。
   加载顺序：data-arena.js → data-lol-equipment.js（必须晚于 data-arena.js）。
   ========================================================================== */
(function (global) {
  'use strict';
  const D = global.ArenaData;
  if (!D) return;

  function collectTargets(id, arenaId) {
    const out = [];
    const push = (it) => {
      if (it && typeof it === 'object' && out.indexOf(it) < 0) out.push(it);
    };
    [D.ITEMS, D.ITEM_BY_ID, D.PRISMATIC_ITEMS, D.PRISMATIC_BY_ID, D.ARENA_ITEMS].forEach((bag) => {
      if (!bag) return;
      if (Array.isArray(bag)) bag.forEach((it) => { if (it && String(it.id) === String(id)) push(it); });
      else Object.values(bag).forEach((it) => { if (it && String(it.id) === String(id)) push(it); });
    });
    const ids = [id, arenaId].filter(Boolean).map(String);
    (D.ARENA_ITEMS || []).forEach((it) => { if (it && ids.indexOf(String(it.id)) >= 0) push(it); });
    return out;
  }

  function replaceDesc(target, pairs) {
    if (!target || !target.desc) return;
    let desc = target.desc;
    pairs.forEach(([from, to]) => { desc = desc.split(from).join(to); });
    target.desc = desc;
  }

  function patchTriggerEffect(item, triggerIndex, effectIndex, patch) {
    const trigger = item && item.triggers && item.triggers[triggerIndex];
    const effect = trigger && trigger.effects && trigger.effects[effectIndex];
    if (!effect) return null;
    Object.assign(effect, patch);
    return effect;
  }

  // ------------------------------ 装备原版数值校准 ------------------------------
  const itemPatches = [
    {
      id: '3068', arenaId: '223068', // 日炎圣盾：每回合结束对敌方全体造成 15 (+1% 最大生命值) 魔法伤害并施加 1 层灼烧
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 15, scale: { hp: 0.01 } });
        replaceDesc(item, [
          ['造成 <b>25</b> 点魔法伤害', '造成 <b>15</b> 点（+<b>1%</b> 最大生命值）魔法伤害'],
          ['伤害成长：魔法触发伤害加成法术强度的 <b>10%</b>', '伤害成长：魔法触发伤害加成自身最大生命值的 <b>1%</b>'],
        ]);
      },
    },
    {
      id: '3153', arenaId: '223153', // 破败王者之刃：普攻附加 8% 目标最大生命值物理伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 0, scale: { targetMaxHp: 0.08 } });
        replaceDesc(item, [
          ['额外造成 <b>30</b> 点物理伤害', '额外造成相当于目标 <b>8%</b> 最大生命值的物理伤害'],
          ['伤害成长：物理触发伤害加成攻击力的 <b>10%</b>', '伤害成长：物理触发伤害加成目标最大生命值的 <b>8%</b>'],
        ]);
      },
    },
    {
      id: '3748', arenaId: '223748', // 巨型九头蛇：顺劈 1.5% 最大生命值 + 6% 攻击力物理伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 0, scale: { hp: 0.015, ad: 0.06 } });
        replaceDesc(item, [
          ['额外造成 <b>30</b> 点物理伤害', '额外造成 <b>1.5%</b> 最大生命值 + <b>6%</b> 攻击力的物理伤害'],
          ['伤害成长：物理触发伤害加成攻击力的 <b>10%</b>', '伤害成长：物理触发伤害加成 <b>1.5%</b> 最大生命值与 <b>6%</b> 攻击力'],
        ]);
      },
    },
    {
      id: '3074', arenaId: '223074', // 贪欲九头蛇：横扫 40% 攻击力物理伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 0, scale: { ad: 0.4 } });
        replaceDesc(item, [
          ['额外造成 <b>25</b> 点物理伤害', '额外造成 <b>40%</b> 攻击力的物理伤害'],
          ['伤害成长：物理触发伤害加成攻击力的 <b>10%</b>', '伤害成长：物理触发伤害加成攻击力的 <b>40%</b>'],
        ]);
      },
    },
    {
      id: '3077', // 提亚马特（图鉴）：溅射 25% 攻击力物理伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 0, scale: { ad: 0.25 } });
        replaceDesc(item, [
          ['额外造成 <b>20</b> 点物理伤害', '额外造成 <b>25%</b> 攻击力的物理伤害'],
          ['额外造成 <b>15</b> 点物理伤害', '额外造成 <b>25%</b> 攻击力的物理伤害'],
          ['伤害成长：物理触发伤害加成攻击力的 <b>10%</b>', '伤害成长：物理触发伤害加成攻击力的 <b>25%</b>'],
        ]);
      },
    },
    {
      id: '3085', arenaId: '223085', // 卢安娜的飓风：弩箭 55% 攻击力物理伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 0, scale: { ad: 0.55 } });
        replaceDesc(item, [
          ['额外造成 <b>20</b> 点物理伤害', '额外造成 <b>55%</b> 攻击力的物理伤害'],
          ['额外造成 <b>15</b> 点物理伤害', '额外造成 <b>55%</b> 攻击力的物理伤害'],
          ['伤害成长：物理触发伤害加成攻击力的 <b>10%</b>', '伤害成长：物理触发伤害加成攻击力的 <b>55%</b>'],
        ]);
      },
    },
    {
      id: '3100', arenaId: '223100', // 巫妖之祸：咒刃 100% 攻击力 + 50% 法术强度魔法伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 0, scale: { ad: 1.0, ap: 0.5 } });
        replaceDesc(item, [
          ['追加 <b>40</b> 点魔法伤害', '追加 <b>100%</b> 攻击力 + <b>50%</b> 法术强度的魔法伤害'],
          ['伤害成长：魔法触发伤害加成法术强度的 <b>10%</b>', '伤害成长：魔法触发伤害加成 <b>100%</b> 攻击力与 <b>50%</b> 法术强度'],
        ]);
      },
    },
    {
      id: '3057', // 耀光（图鉴）：咒刃 100% 攻击力物理伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 0, scale: { ad: 1.0 } });
        replaceDesc(item, [
          ['额外造成 <b>25</b> 点物理伤害', '额外造成 <b>100%</b> 攻击力的物理伤害'],
          ['伤害成长：物理触发伤害加成攻击力的 <b>10%</b>', '伤害成长：物理触发伤害加成攻击力的 <b>100%</b>'],
          ['战斗开始时，你的；', ''],
        ]);
      },
    },
    {
      id: '6672', arenaId: '226672', // 海妖杀手：每第 3 次普攻 90 (+65% 攻击力) 物理伤害，目标低血再提高 30
      apply(item) {
        const eff = patchTriggerEffect(item, 0, 0, { amount: 90, scale: { ad: 0.65 }, lowHpBonus: { below: 0.5, amount: 30 } });
        if (eff) eff.lowHpBonus = { below: 0.5, amount: 30 };
        replaceDesc(item, [
          ['额外造成 <b>30</b> 点物理伤害', '额外造成 <b>90</b> 点（+<b>65%</b> 攻击力）物理伤害'],
          ['再提高 <b>10</b> 点', '再提高 <b>30</b> 点'],
          ['伤害成长：物理触发伤害加成攻击力的 <b>10%</b>', '伤害成长：物理触发伤害加成攻击力的 <b>65%</b>'],
        ]);
      },
    },
    {
      id: '3087', arenaId: '223087', // 斯塔缇克电刃：连锁闪电 90 点魔法伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 90, scale: {} });
        replaceDesc(item, [
          ['造成 <b>40</b> 点魔法伤害', '造成 <b>90</b> 点魔法伤害'],
          ['伤害成长：魔法触发伤害加成法术强度的 <b>10%</b>', '伤害成长：原版连锁闪电为固定魔法伤害，不享受属性加成'],
        ]);
      },
    },
    {
      id: '3152', arenaId: '223152', // 海克斯科技火箭腰带：175 (+15% 法术强度) 魔法伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 175, scale: { ap: 0.15 } });
        replaceDesc(item, [
          ['造成 <b>40</b> 点魔法伤害', '造成 <b>175</b> 点（+<b>15%</b> 法术强度）魔法伤害'],
          ['伤害成长：魔法触发伤害加成法术强度的 <b>10%</b>', '伤害成长：魔法触发伤害加成法术强度的 <b>15%</b>'],
        ]);
      },
    },
    {
      id: '3115', arenaId: '223115', // 纳什之牙：普攻附带 15 (+20% 法术强度) 魔法伤害
      apply(item) {
        patchTriggerEffect(item, 0, 0, { amount: 15, scale: { ap: 0.2 } });
        replaceDesc(item, [
          ['附带 <b>25</b> 点魔法伤害', '附带 <b>15</b> 点（+<b>20%</b> 法术强度）魔法伤害'],
          ['伤害成长：魔法触发伤害加成法术强度的 <b>10%</b>', '伤害成长：魔法触发伤害加成法术强度的 <b>20%</b>'],
        ]);
      },
    },
  ];

  const appliedTargets = [];
  itemPatches.forEach((entry) => {
    collectTargets(entry.id, entry.arenaId).forEach((item) => {
      entry.apply(item);
      item.lolCalibrated = true; // 让 balance.js 的下限兜底跳过这些原版数值
      appliedTargets.push(String(item.id));
    });
  });

  // ------------------------------ 海克斯强化原版数值校准 ------------------------------
  // 俯冲轰炸：生命值首次降到 40% 以下时爆炸，对敌方全体造成目标 15% 最大生命值真实伤害。
  const aug25 = Object.values(D.AUGMENTS || {}).find((a) => a && a.id === 'aug_25');
  if (aug25 && aug25.triggers && aug25.triggers[0] && aug25.triggers[0].effects && aug25.triggers[0].effects[0]) {
    const eff = aug25.triggers[0].effects[0];
    eff.amount = 0;
    eff.dmgType = 'true';
    eff.target = 'allEnemies';
    eff.scale = { targetMaxHp: 0.15 };
    replaceDesc(aug25, [
      ['造成 <b>15</b> 点真实伤害', '造成相当于目标 <b>15%</b> 最大生命值的真实伤害'],
    ]);
    aug25.lolCalibrated = true;
  }

  D.LOL_EQUIPMENT_PATCH = {
    items: itemPatches.map((e) => e.id),
    arenaTargets: appliedTargets,
    augments: aug25 ? [aug25.id] : [],
  };
})(window);