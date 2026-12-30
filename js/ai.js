/* ==========================================================================
   斗魂牌局 · SOUL ARENA v2 — 人机决策
   队友与敌人共用一套评分：伤害 / 治疗 / 护盾 / 控制 / 费用效率 + 性格权重。
   ========================================================================== */
(function (global) {
  'use strict';

  const Arena = global.Arena;
  const D = global.ArenaData;
  const U = Arena.util;
  const Combat = global.ArenaCombat;
  const R = D.RULES;

  function profileOf(hero) {
    if (hero.profile) return hero.profile;   // 房间成员自带性格（好友 / 指定 AI 搭档）
    const t = Arena.state.tournament;
    if (!t) return { aggression: 0.6, protection: 0.6, greed: 0.5 };
    const team = t.teams.find((entry) => entry.id === hero.teamId);
    if (team && team.isPlayer && t.partnerId) {
      return D.BOT_PROFILES.find((p) => p.id === t.partnerId) || D.BOT_PROFILES[0];
    }
    const champRole = (hero.champ.roles || [])[0] || 'fighter';
    const base = team ? team.aggression : 0.6;
    const defensive = champRole === 'tank' || champRole === 'support' ? 0.75 : 0.35;
    return { aggression: base, protection: defensive, greed: 0.5 };
  }

  function focusTarget(battle, hero) {
    const foes = Combat.enemiesOf(battle, hero).filter(foe => !foe.flags.refitHidden && !foe.flags.refitUntargetable);
    if (!foes.length) return null;
    if (hero.statuses.taunt > 0 && hero.statusMeta.tauntSource && hero.statusMeta.tauntSource.alive) {
      return hero.statusMeta.tauntSource;
    }
    const focus = battle.focusUid && foes.find((foe) => foe.uid === battle.focusUid);
    if (focus && hero.side === 'ally' && Math.random() < 0.8) return focus;
    // 优先能一击必杀的目标，其次最低有效生命
    const lethal = foes.find((foe) => {
      const best = bestDamageAgainst(battle, hero, foe);
      return best >= foe.hp + foe.shield;
    });
    if (lethal && Math.random() < 0.7) return lethal;
    return foes.slice().sort((a, b) => (a.hp + a.shield) / a.maxHp - (b.hp + b.shield) / b.maxHp)[0];
  }

  function bestDamageAgainst(battle, hero, target) {
    let best = 0;
    hero.hand.forEach((card) => {
      if (!card.dmg) return;
      if (!Combat.canPlay(hero, card).ok) return;
      const est = Combat.estimateCard(battle, hero, card, target);
      if (est.damage > best) best = est.damage;
    });
    const basic = Combat.canBasicAttack(hero).ok
      ? Combat.damageAfterDefense(hero, target, hero.ad + (hero.mods.basicBonus || 0), 'physical') : 0;
    return Math.max(best, basic);
  }

  function scoreCard(battle, hero, card, target, profile) {
    const est = Combat.estimateCard(battle, hero, card, target);
    const cost = Combat.cardCost(hero, card);
    let score = 0;

    // 伤害
    score += est.damage * (0.9 + profile.aggression * 0.5);
    score += est.kills * (220 + profile.aggression * 180);

    // 防御
    const missing = hero.maxHp - hero.hp;
    const selfMissing = Math.max(0, missing);
    const allyMissing = Combat.alliesOf(battle, hero).reduce((sum, ally) => sum + Math.max(0, ally.maxHp - ally.hp), 0);
    score += est.shield * (0.35 + profile.protection * 0.5);
    score += est.heal * (0.3 + profile.protection * 0.55) * (allyMissing > 0 ? 1.15 : 0.6);
    if (selfMissing / hero.maxHp > 0.5) score += est.heal * profile.protection * 0.2;

    // 控制
    est.statuses.forEach((effect) => {
      if (D.HARD_CC.includes(effect.status)) score += 105 + profile.aggression * 45;
      else if (effect.status === 'vulnerable') score += 42;
      else if (effect.status === 'weak') score += 34;
      else if (D.STATUSES[effect.status] && D.STATUSES[effect.status].dot) score += 26 * (effect.stacks || 1);
      else score += 16;
    });

    // 资源
    score += est.draws * 24;
    if (card.refit) {
      if (!card.dmg && !card.heal && !card.shield) score += 90;
      if (hero.champId === 'zilean' && card.key === 'R') score += 180 * (1 - (target || hero).hp / (target || hero).maxHp);
      if (hero.champId === 'tryndamere' && card.key === 'R') score *= hero.hp / hero.maxHp < 0.4 ? 6 : 0.15;
      if (card.refitDetonate) score *= (hero.flags.refitChannel?.age || 0) >= 2 || hero.hp < hero.maxHp * 0.25 ? 1 : 0.05;
      if (card.refitEndAmbush) score *= 0.2;
      if (card.heal && !(hero.champId === 'zilean' && card.key === 'R')) {
        const friend = card.heal.target === 'self' ? hero : target || hero;
        const effective = card.heal.target === 'allAllies' ? allyMissing : Math.max(0, friend.maxHp - friend.hp);
        score *= Math.min(1, effective / Math.max(1, est.heal));
      }
    }
    // 加里奥：杜朗护盾不直接造成伤害，蓄力中不重复开盾，等待普攻或技能释放。
    if (hero.champId === 'galio' && card.special === 'galio_w') {
      const charging = hero.flags.galioW && hero.flags.galioW.releaseRound == null;
      score = charging ? 0 : 78 + (hero.hp / hero.maxHp < 0.6 ? 46 : 0);
    }
    score += (card.effects || []).filter(effect => effect.type === 'buff').length * 35;

    // 法力效率：60–100 法力约等于旧版的 1 点费用，避免高消耗牌被除到永不选用。
    score /= (0.6 + cost / 60);

    // 低血量时更重视防守牌
    if (hero.hp / hero.maxHp < 0.4 && (est.shield > 0 || est.heal > 0)) score *= 1.25;

    // 性格抖动
    score *= 0.9 + Math.random() * 0.2;
    return score;
  }

  function chooseAction(battle, hero) {
    if (!hero || !hero.alive) return null;
    const profile = profileOf(hero);
    const target = focusTarget(battle, hero);

    // 复活每回合只决策一次，之后继续正常选择技能和普攻。
    const fallenMates = Combat.reviveTargets ? Combat.reviveTargets(battle, hero) : [];
    if (fallenMates.length && Combat.canRevive(battle, hero).ok && battle.activeUid === hero.uid && !hero.flags.reviveDeclined && !hero.flags.reviveStarted) {
      hero.flags.reviveDeclined = true;
      const mates = Combat.alliesOf(battle, hero).filter((mate) => mate !== hero);
      const chance = mates.length ? 0.85 : (hero.hp / hero.maxHp > 0.5 ? 0.45 : 0.12);
      if (Math.random() < chance) {
        const save = fallenMates.slice().sort((a, b) => b.maxHp - a.maxHp)[0];
        return { kind: 'revive', targetUid: save.uid };
      }
    }

    // 能量花卉：打花不消耗普攻次数（返还），血量越低越优先汲取
    if (!hero.basicUsed && !hero.flags.flowerSkip && Combat.flowerReady && Combat.flowerReady(battle) && Combat.canHitFlower(battle, hero).ok) {
      const missing = Math.max(0, 1 - (hero.hp + hero.shield) / hero.maxHp);
      if (Math.random() < 0.55 + missing * 0.45) return { kind: 'flower' };
    }

    let best = null;
    hero.hand.forEach((card) => {
      const check = Combat.canPlay(hero, card);
      if (!check.ok) return;
      if (hero.statuses.taunt > 0 && card.dmg == null && (card.shield || card.heal)) return;
      const modes = card.choiceModes?.length ? card.choiceModes : [null];
      modes.forEach(mode => {
        const targetMode = mode?.target || card.target || 'enemy';
        const friendly = ['ally', 'allyOther', 'lowestAlly', 'self', 'allAllies'].includes(targetMode);
        const cardTarget = friendly ? Combat.pickTargets(battle, hero, targetMode)[0]
          : Combat.pickTargets(battle, hero, targetMode, target)[0];
        if (!cardTarget) return;
        const score = scoreCard(battle, hero, { ...card, target: targetMode }, cardTarget, profile);
        if (!best || score > best.score) best = { score, card, targetUid: cardTarget.uid, choiceId: mode?.id };
      });
    });

    if (best && best.score > 18) {
      return { kind: 'card', cardUid: best.card.uid, targetUid: best.targetUid, choiceId: best.choiceId };
    }
    if (Combat.canBasicAttack(hero).ok && Combat.attackTarget(battle, hero, target?.uid)) {
      return { kind: 'basic', targetUid: target ? target.uid : null };
    }
    if (best) {
      return { kind: 'card', cardUid: best.card.uid, targetUid: best.targetUid, choiceId: best.choiceId };
    }
    return null;
  }

  /* ----------------------------------------------------------------------
     战备阶段：AI 选装备 / 选海克斯（简单评分）
     ---------------------------------------------------------------------- */
  function scoreAugmentForTeam(team, aug) {
    const mods = aug.mods || {};
    const roles = team.heroes.map((hero) => (D.CHAMPIONS[hero.champId] || {}).roles || []).flat();
    let score = 1;
    const offensive = roles.filter((role) => ['mage', 'assassin', 'marksman', 'fighter'].includes(role)).length;
    const defensive = roles.filter((role) => ['tank', 'support'].includes(role)).length;
    score += (mods.ap || 0) / 12 + (mods.ad || 0) / 8;
    score += (mods.dmgAmp || 0) * offensive * 6;
    score += (mods.armor || 0) / 12 + (mods.mr || 0) / 12 + (mods.hp || 0) / 90;
    score += (mods.startShield || 0) / 18 + (mods.healPower || 0) * 3 + (mods.shieldPower || 0) * 3;
    score += (mods.crit || 0) / 18 + (mods.goldPerRound || 0) / 220 + (mods.shopDiscount || 0) * 2.5;
    score += ((aug.triggers || []).length) * 0.7;
    if (defensive > offensive) {
      score += (mods.armor || 0) / 20 + (mods.hp || 0) / 120;
    }
    return score * (0.9 + Math.random() * 0.2);
  }

  function scoreItemForHero(hero, item) {
    const champ = D.CHAMPIONS[hero.champId];
    if (!champ || !item) return 0;
    const roles = champ.roles || [];
    // stats = 原始展示属性；mods = 引擎实际生效的数值（棱彩装备只有 mods）。两者合并后按定位评分。
    const stats = Object.assign({}, item.stats || {});
    Object.keys(item.mods || {}).forEach((key) => {
      const value = item.mods[key];
      if (typeof value === 'number') stats[key] = (stats[key] || 0) + value;
    });
    const of = (key) => stats[key] || 0;
    let score = 1;
    if (roles.includes('mage')) score += of('ap') / 12 + of('mp') / 300 + of('magicPenPct') / 6;
    if (roles.includes('marksman')) score += of('ad') / 10 + of('hit') / 8 + of('crit') / 8 + of('critDmg') / 12;
    if (roles.includes('assassin')) score += of('ad') / 9 + of('lethality') / 3 + of('crit') / 10;
    if (roles.includes('fighter')) score += of('ad') / 11 + of('hp') / 120 + of('omnivamp') / 4;
    if (roles.includes('tank')) score += of('armor') / 12 + of('mr') / 12 + of('hp') / 80 + of('hpPct') / 5;
    if (roles.includes('support')) score += of('healPower') * 3 + of('shieldPower') * 3 + of('ap') / 18;
    score += of('adPct') / 8 + of('dmgAmp') * 40 + of('lifesteal') / 5;
    score += ((item.triggers || []).length) * 0.8 + Object.keys(item.mods || {}).length * 0.25;
    return score;
  }

  global.ArenaAI = {
    chooseAction,
    focusTarget,
    profileOf,
    scoreCard,
    scoreAugmentForTeam,
    scoreItemForHero,
  };
})(window);
