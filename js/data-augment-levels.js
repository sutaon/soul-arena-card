/* Arena maximum Augment levels from the installed League of Legends arena data. */
(function (global) {
  global.ArenaAugmentMaxLevels = {"aug_1":3,"aug_10":1,"aug_102":1,"aug_103":2,"aug_104":2,"aug_105":2,"aug_107":2,"aug_108":2,"aug_109":1,"aug_11":1,"aug_110":2,"aug_112":2,"aug_113":1,"aug_115":3,"aug_116":2,"aug_118":2,"aug_12":2,"aug_120":2,"aug_123":2,"aug_125":2,"aug_129":2,"aug_13":3,"aug_133":2,"aug_134":3,"aug_135":2,"aug_136":2,"aug_138":2,"aug_14":2,"aug_141":2,"aug_149":1,"aug_15":2,"aug_150":2,"aug_151":2,"aug_152":1,"aug_154":2,"aug_156":1,"aug_16":1,"aug_165":2,"aug_17":2,"aug_171":2,"aug_172":2,"aug_174":2,"aug_175":2,"aug_177":3,"aug_18":3,"aug_180":2,"aug_181":2,"aug_19":2,"aug_192":1,"aug_193":3,"aug_194":1,"aug_195":3,"aug_198":2,"aug_2":2,"aug_20":2,"aug_200":1,"aug_204":1,"aug_205":2,"aug_206":2,"aug_207":1,"aug_208":2,"aug_21":2,"aug_211":3,"aug_214":2,"aug_215":2,"aug_216":3,"aug_217":2,"aug_218":2,"aug_219":3,"aug_22":3,"aug_220":2,"aug_221":2,"aug_222":2,"aug_223":2,"aug_224":1,"aug_225":3,"aug_226":3,"aug_227":3,"aug_228":3,"aug_229":1,"aug_23":1,"aug_231":2,"aug_232":2,"aug_233":1,"aug_234":1,"aug_236":2,"aug_237":1,"aug_238":1,"aug_239":1,"aug_24":1,"aug_240":1,"aug_241":1,"aug_243":1,"aug_25":2,"aug_251":2,"aug_26":2,"aug_27":2,"aug_28":2,"aug_29":3,"aug_3":1,"aug_30":3,"aug_301":2,"aug_302":1,"aug_303":1,"aug_304":1,"aug_305":2,"aug_308":1,"aug_309":2,"aug_310":1,"aug_311":2,"aug_312":2,"aug_313":2,"aug_314":1,"aug_316":1,"aug_317":1,"aug_318":1,"aug_319":1,"aug_32":2,"aug_321":1,"aug_322":3,"aug_323":1,"aug_324":2,"aug_327":1,"aug_33":2,"aug_330":1,"aug_333":1,"aug_335":2,"aug_336":2,"aug_338":3,"aug_34":2,"aug_340":1,"aug_341":1,"aug_342":1,"aug_343":3,"aug_344":2,"aug_345":3,"aug_346":3,"aug_347":1,"aug_348":1,"aug_349":1,"aug_35":1,"aug_350":1,"aug_351":1,"aug_354":1,"aug_355":1,"aug_356":3,"aug_357":3,"aug_358":1,"aug_359":1,"aug_36":2,"aug_361":1,"aug_362":1,"aug_364":1,"aug_365":1,"aug_366":1,"aug_367":1,"aug_368":1,"aug_369":1,"aug_37":2,"aug_370":1,"aug_371":1,"aug_372":1,"aug_373":1,"aug_38":1,"aug_39":1,"aug_392":1,"aug_4":3,"aug_404":1,"aug_405":1,"aug_41":3,"aug_42":2,"aug_43":2,"aug_44":2,"aug_45":3,"aug_46":1,"aug_47":2,"aug_48":3,"aug_49":2,"aug_5":2,"aug_50":1,"aug_51":3,"aug_52":2,"aug_53":2,"aug_54":1,"aug_56":2,"aug_57":1,"aug_58":1,"aug_6":3,"aug_60":1,"aug_61":2,"aug_62":3,"aug_63":2,"aug_64":2,"aug_65":3,"aug_66":3,"aug_67":2,"aug_68":3,"aug_69":2,"aug_7":2,"aug_70":2,"aug_72":2,"aug_73":2,"aug_74":2,"aug_75":3,"aug_76":2,"aug_77":2,"aug_78":3,"aug_79":1,"aug_80":2,"aug_81":2,"aug_82":2,"aug_84":3,"aug_85":3,"aug_86":3,"aug_87":2,"aug_88":2,"aug_89":2,"aug_9":2,"aug_90":3,"aug_92":2,"aug_93":2,"aug_94":2,"aug_96":3,"aug_97":3,"aug_98":2};


  // 牌局使用自己的单位和回合制效果。每条只调整指定属性或触发量，保留条件、
  // 代价、触发频率和其余一级效果。构造时读取已完成资源迁移的一级数据。
  const display = (value, percent = false) => Number(value.toFixed(1)) + (percent ? '%' : '');
  function updateNumber(aug, from, to, percent = false) {
    const before = '<b>' + display(from, percent) + '</b>';
    const after = '<b>' + display(to, percent) + '</b>';
    // 排除说明末尾的固定伤害系数和状态规则。
    const [main, ...notes] = aug.desc.split(/(?= 伤害成长| 状态规则|<br>)/);
    aug.desc = main.replaceAll(before, after) + notes.join('');
  }
  function stat(keys, second, third) {
    return (aug, level) => {
      const fields = keys.split(' ');
      const key = fields[0];
      const from = aug.mods[key];
      const to = level === 2 ? second : third;
      const percent = ['shopDiscount','hit','dodge','crit','critDmg','dmgAmp','magicAmp','lowHpAmp',
        'dmgReducePct','armorPenPct','magicPenPct','hpPct','adPct','healPower','shieldPower','omnivamp','revivePct'].includes(key);
      const units = value => percent && Math.abs(value) < 1 ? value * 100 : value;
      updateNumber(aug, units(from), units(to), percent);
      fields.forEach(field => { aug.mods[field] = to; });
    };
  }
  function proc(types, second, third) {
    return (aug, level) => {
      const effects = aug.triggers.flatMap(t => t.effects).filter(e => types.split(' ').includes(e.stat || e.status || e.type));
      const key = effects[0].type === 'status' ? 'stacks' : 'amount';
      const from = effects[0][key], to = level === 2 ? second : third;
      const factor = types === 'dmgAmp' ? 100 : 1;
      updateNumber(aug, from * factor, to * factor, factor > 1 || types === 'hit');
      effects.forEach(effect => { effect[key] = to; });
    };
  }
  const damage = (second, third) => proc('damage', second, third);
  const shield = (second, third) => proc('shield', second, third);
  const heal = (second, third) => proc('heal', second, third);
  const bonus = (second, third) => stat('basicBonus', second, third);
  const growth = {
    1: proc('dmgAmp', .20, .25), 2: stat('shopDiscount', 25),
    4(aug, level) {
      const value = [30, 40, 50][level - 1];
      updateNumber(aug, 30, value, true);
      Object.assign(aug.mods, { dmgAmp: value / 100, healPower: value, shieldPower: value });
    },
    5: shield(75),
    6(aug, level) {
      const hits = 2 + level * 2;
      const trigger = aug.triggers[0];
      trigger.effects = Array.from({ length: hits }, () => ({ ...trigger.effects[0] }));
      updateNumber(aug, 4, hits);
    },
    7: stat('ad', 20), 9: stat('basicBurn', 10), 12: shield(50), 13: stat('hpPct', 26, 35),
    14: shield(100), 15: damage(50), 17: stat('goldPerKill', 16), 18: shield(90, 120),
    19: proc('mana', 150), 20: proc('shield heal', 75), 21: proc('shield heal', 75),
    22: bonus(5, 8), 25: damage(30), 26: proc('dmgAmp', .07), 27: damage(65),
    28: stat('armorPenPct magicPenPct', 14), 29: damage(33, 44), 30: stat('ap', 60, 85),
    32: stat('lowHpAmp', .15), 33: damage(40), 34: stat('startShield', 90),
    36: damage(36), 37: shield(50), 41: stat('hpPct', 40, 50), 42: heal(50),
    43(aug) {
      aug.mods.cloneShieldPct = .30;
      aug.desc += '复制人登场时额外获得相当于自身最大生命值 <b>30%</b> 的护盾。';
    },
    44: proc('slow', 2), 45: proc('burn', 2, 3), 47: stat('critDmg', 25),
    48: stat('crit critDmg', 40, 50), 49: heal(50), 51: damage(22, 30),
    52: bonus(14), 53: shield(100), 56: stat('hpPct', 15), 61: damage(40),
    62: proc('shield heal', 85, 110), 63: proc('armor mr', 6),
    64: heal(75), 65: proc('ap', 6, 8), 66: damage(55, 80), 67: heal(70),
    68: proc('draw', 2, 3), 69: damage(30), 70: heal(70), 72: stat('dmgAmp', .16),
    73: shield(50),
    74(aug) {
      proc('weak', 2)(aug, 2);
      aug.desc = '普通攻击施加 <b>2</b> 层虚弱。两层共降低 <b>43.75%</b> 物理和魔法伤害，回合结束时减少一层。';
    },
    75: proc('burn', 3, 4), 76: damage(25), 77: heal(75), 78: heal(90, 120),
    80: stat('crit', 14), 81: stat('hit', 12), 82: stat('ad', 18),
    84: stat('armorPenPct magicPenPct', 24, 32), 85: proc('burn', 3, 4),
    86: damage(70, 95), 87: damage(27), 88: stat('ultManaReduce', 300),
    89: shield(80), 90: proc('ad', 22, 30), 92: stat('critDmg', 25),
    93: proc('dmgAmp', .04), 94: shield(75), 96: proc('maxhp', 90, 120),
    97: proc('ap', 4, 6), 98: stat('dodge', 3), 103: damage(40), 104: stat('roundDamage', 22),
    105: stat('startShield', 90), 107: bonus(24), 108: damage(30), 110: damage(28),
    112: shield(55), 115: damage(90, 120), 116: shield(80),
    118(aug) {
      aug.mods.healPower = aug.mods.shieldPower = 25;
      aug.desc = aug.desc.replace('效果提高 <b>15%', '效果提高 <b>25%');
    },
    120: stat('revivePct', .55), 123: stat('roundMana', 32), 125: damage(85),
    129: bonus(28), 133: damage(35), 134: stat('adPct', 40, 50), 135: damage(65),
    136: bonus(14), 138: stat('omnivamp', 14), 141: proc('mana', 160),
    150: damage(40), 151: damage(40), 154: stat('dmgAmp', .25), 165: proc('mana', 175),
    171: proc('ad ap', 7), 172: shield(55), 174: damage(65), 175: shield(75),
    177: stat('revivePct', .70, .90),
    180(aug) {
      aug.triggers[0].effects[0].scale.ap = 4;
      aug.desc = '每个战斗回合开始时获得相当于法术强度 <b>400%</b> 的护盾。';
    },
    181: bonus(8), 193: damage(55, 75), 195: stat('dmgAmp', 40, 50),
    198: proc('burn', 3), 205: stat('ap', 40), 206: stat('ad', 28),
    208: damage(100), 211: damage(40, 60), 214: damage(36), 215: proc('ap', 4),
    216: proc('maxhp', 30, 45), 217: damage(38), 218: proc('armor mr', 7),
    219: proc('ad ap', 9, 12), 220: damage(48), 221: stat('basicBurn', 3),
    222: stat('goldPerRound', 16),
    223(aug) {
      aug.mods.roundDraw = 1;
      aug.desc += '每个行动回合额外抽 <b>1</b> 张牌。';
    },
    225: damage(45, 60), 226: stat('hp', 100, 150), 227: stat('hp', 165, 220),
    228: stat('hp', 320, 440), 231: shield(75), 232: damage(28), 236: damage(42),
    251: stat('armor mr', 14), 301: shield(75), 305: stat('dmgReducePct', .1),
    309: damage(50), 311(aug) {
      Object.assign(aug.mods, { dmgAmp: .25, healPower: 25, shieldPower: 25 });
      updateNumber(aug, 15, 25, true);
    },
    312: heal(80), 313: stat('hpPct', 25), 322: proc('dmgAmp', .05, .07),
    324: stat('startGold', 350), 335: stat('revivePct', .50), 336: damage(40),
    338: damage(45, 60), 343: damage(45, 60), 344: damage(28), 345: shield(90, 125),
    346: proc('hit', 5.5, 7.5), 356: stat('dmgAmp', .15, .20),
    357: proc('ad', 18, 24),
  };

  const cache = new Map();
  global.arenaAugmentAtLevel = function (id, requested = 1) {
    const base = global.ArenaData.AUGMENT_BY_ID[id];
    if (!base) return null;
    const maxLevel = global.ArenaAugmentMaxLevels[id] || 1;
    const level = Math.max(1, Math.min(maxLevel, Math.floor(Number(requested)) || 1));
    const key = id + ':' + level;
    const cached = cache.get(key);
    if (cached && cached.mods === base.mods && cached.triggers === base.triggers && cached.desc === base.desc) return cached.aug;
    const aug = { ...base, level, maxLevel, mods: { ...base.mods },
      triggers: JSON.parse(JSON.stringify(base.triggers || [])) };
    if (id === 'aug_64') aug.desc = '每回合结束时回复 <b>10</b> 点生命。若生命值不高于 <b>50%</b>，额外回复 <b>45</b> 点生命。';
    if (id === 'aug_180') aug.desc = '每个战斗回合开始时获得相当于法术强度 <b>300%</b> 的护盾。';
    if (id === 'aug_324') aug.desc = '获得一枚额外强化和 <b>100</b> 金币。升级只补发金币差额。';
    if (id === 'aug_356') aug.desc = '你的伤害提高 <b>10%</b>。';
    if (level > 1) growth[id.slice(4)](aug, level);
    if (id === 'aug_6') {
      aug.hits = aug.triggers[0].effects.length;
      aug.desc += '主动施放同样随机斩击 <b>' + aug.hits + '</b> 次。';
    }
    cache.set(key, { mods: base.mods, triggers: base.triggers, desc: base.desc, aug });
    return aug;
  };
})(typeof window !== 'undefined' ? window : globalThis);
