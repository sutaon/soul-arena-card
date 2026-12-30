/* ==========================================================================
   斗魂牌局 · 数值平衡层
   在 core.js 完成速度属性迁移之后运行，对低到不合理的护盾 / 治疗 / 伤害
   做统一下限校准，并同步改写描述里的数字，避免出现「个位数护盾」。
   只抬高过低的数值，不削弱原本已经合理的卡牌，避免改变现有战斗节奏。
   ========================================================================== */
(function (global) {
  'use strict';

  const D = global.ArenaData;
  if (!D || D.__balanceNormalized) return;
  D.__balanceNormalized = true;
  D.BALANCE_VERSION = '2026-12-07';

  const AUGMENT_FLOOR = {
    silver: { shield: 30, heal: 30, damage: 15 },
    gold: { shield: 45, heal: 45, damage: 22 },
    prismatic: { shield: 60, heal: 60, damage: 30 },
  };
  const ITEM_FLOOR = { shield: 30, heal: 30, damage: 20 };
  const ITEM_MOD_FLOOR = { shield: 30, heal: 30, startShield: 50, shieldOnKill: 40, healOnKill: 40 };
  const CARD_FLOOR = { shield: 30, heal: 30, damage: 15 };

  // 只替换「数字 + 点 + 护盾/治疗/生命/伤害」这种真正的效果数值，
  // 不会碰冷却、持续回合、百分比、层数等其它数字。
  function replaceEffectNumber(desc, oldValue, newValue, type) {
    if (!desc || oldValue === newValue) return desc;
    const keyword = type === 'shield'
      ? '护盾'
      : type === 'heal'
        ? '(?:治疗|生命值?|生命)'
        : '伤害';
    const pattern = new RegExp(`(?<!\\d)(<b>)?${oldValue}(</b>)?(?!\\d)(\\s*点?\\s*(?:魔法|物理|真实)?(?:${keyword}))`, 'g');
    return desc.replace(pattern, (match) => match.replace(String(oldValue), String(newValue)));
  }

  function raiseEffect(holder, effect, floor, type, label, audit) {
    if (!effect || !floor) return;
    if (!['shield', 'heal', 'damage'].includes(type)) return;
    if (effect.type !== type) return;
    const oldValue = Number(effect.amount);
    if (!Number.isFinite(oldValue) || oldValue <= 0 || oldValue >= floor) return;
    effect.amount = floor;
    const before = holder.desc;
    holder.desc = replaceEffectNumber(before, oldValue, floor, type);
    audit.changed += 1;
    if (holder.desc !== before) audit.descChanged += 1;
    else audit.descMissing += 1;
    if (audit.examples.length < 20) audit.examples.push(`${label} ${type} ${oldValue}->${floor}${holder.desc !== before ? '' : '（描述未匹配）'}`);
  }

  function raiseEffects(holder, effects, floor, type, label, audit) {
    (effects || []).forEach((effect) => raiseEffect(holder, effect, floor, type, label, audit));
  }

  function raiseMods(holder, mods, floors, label, audit) {
    if (!mods) return;
    Object.keys(floors).forEach((key) => {
      const oldValue = Number(mods[key]);
      const floor = floors[key];
      if (!Number.isFinite(oldValue) || oldValue <= 0 || oldValue >= floor) return;
      mods[key] = floor;
      const type = key.toLowerCase().includes('shield') ? 'shield' : 'heal';
      const before = holder.desc;
      holder.desc = replaceEffectNumber(before, oldValue, floor, type);
      audit.changed += 1;
      if (holder.desc !== before) audit.descChanged += 1;
      else audit.descMissing += 1;
      if (audit.examples.length < 20) audit.examples.push(`${label} mods.${key} ${oldValue}->${floor}${holder.desc !== before ? '' : '（描述未匹配）'}`);
    });
  }

  const audit = { changed: 0, descChanged: 0, descMissing: 0, examples: [] };

  (D.AUGMENTS || []).forEach((aug) => {
    const floor = AUGMENT_FLOOR[aug.tier];
    if (!floor) return;
    raiseEffects(aug, aug.effects, floor.shield, 'shield', aug.name, audit);
    raiseEffects(aug, aug.effects, floor.heal, 'heal', aug.name, audit);
    raiseEffects(aug, aug.effects, floor.damage, 'damage', aug.name, audit);
    (aug.triggers || []).forEach((trigger) => {
      raiseEffects(aug, trigger.effects, floor.shield, 'shield', `${aug.name}.trigger`, audit);
      raiseEffects(aug, trigger.effects, floor.heal, 'heal', `${aug.name}.trigger`, audit);
      raiseEffects(aug, trigger.effects, floor.damage, 'damage', `${aug.name}.trigger`, audit);
    });
    raiseMods(aug, aug.mods, {
      shield: floor.shield,
      heal: floor.heal,
      startShield: Math.max(50, floor.shield),
      shieldOnKill: Math.max(40, floor.shield),
      healOnKill: Math.max(40, floor.heal),
    }, aug.name, audit);
  });

  (D.ITEMS || []).concat(D.ARENA_ITEMS || []).forEach((item) => {
    (item.triggers || []).forEach((trigger) => {
      raiseEffects(item, trigger.effects, ITEM_FLOOR.shield, 'shield', item.name, audit);
      raiseEffects(item, trigger.effects, ITEM_FLOOR.heal, 'heal', item.name, audit);
      if (!item.lolCalibrated) raiseEffects(item, trigger.effects, ITEM_FLOOR.damage, 'damage', item.name, audit);
    });
    raiseMods(item, item.mods, ITEM_MOD_FLOOR, item.name, audit);
  });

  Object.values(D.CHAMPIONS || {}).forEach((champ) => {
    Object.entries(champ.cards || {}).forEach(([key, card]) => {
      raiseEffects(card, card.effects, CARD_FLOOR.shield, 'shield', `${champ.name}.${key}`, audit);
      raiseEffects(card, card.effects, CARD_FLOOR.heal, 'heal', `${champ.name}.${key}`, audit);
      raiseEffects(card, card.effects, CARD_FLOOR.damage, 'damage', `${champ.name}.${key}`, audit);
      ['bonus', 'lowHpBonus'].forEach((field) => {
        const bonus = card[field];
        if (!bonus || Number(bonus.amount) <= 0 || Number(bonus.amount) >= CARD_FLOOR.damage) return;
        const oldValue = Number(bonus.amount);
        bonus.amount = CARD_FLOOR.damage;
        const before = card.desc;
        card.desc = replaceEffectNumber(before, oldValue, CARD_FLOOR.damage, 'damage');
        audit.changed += 1;
        if (card.desc !== before) audit.descChanged += 1;
        else audit.descMissing += 1;
      });
    });
  });

  D.BALANCE_AUDIT = audit;
})(window);

/* 2026-12-20：balance.js 完成护盾/治疗下限校准后，再把最终 mods 回写到商店 stats。 */
(function resyncItemStatsAfterBalance() {
  const D = (typeof window !== 'undefined' ? window : globalThis).ArenaData;
  if (!D || typeof D.syncItemStatsWithMods !== 'function') return;
  const seen = new Set();
  const all = [
    ...Object.values(D.ITEM_BY_ID || {}),
    ...(D.ITEMS || []),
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
