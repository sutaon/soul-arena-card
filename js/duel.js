// 浏览器和联机结算进程共用的战斗指令、计时及快照格式。
(function (global) {
  'use strict';
  const C = global.ArenaCombat;
  const U = global.Arena.util;
  const CHOICE_MS = 20000;
  const turnKey = b => [b.id, b.round, b.turnIndex, b.activeUid, b.actionVersion || 0].join('/');

  function applyBattleMove(battle, hero, action) {
    if (action.kind === 'playCard') return C.playCard(battle, hero, action.cardUid, action.primaryUid, action.choiceId);
    if (action.kind === 'basic') return C.basicAttack(battle, hero, action.targetUid);
    if (action.kind === 'flower') return C.basicAttack(battle, hero, 'flower');
    if (action.kind === 'revive') return C.startRevive(battle, hero, action.targetUid);
    if (action.kind === 'keep') return C.setKeep(battle, hero, action.cardUid, action.enabled);
    if (action.kind === 'potion') return C.usePotion(battle, hero, action.potionId);
    return { ok: action.kind === 'endTurn' };
  }

  function randomTurn(battle, hero) {
    // 只代打本回合。每次出招后重新计算合法手牌和目标，避免连续等待。
    for (let i = 0; i < 8 && hero.alive && !battle.result; i += 1) {
      const enemies = C.enemiesOf(battle, hero);
      const options = [];
      if (enemies.length && C.canBasicAttack(hero).ok) options.push({ kind: 'basic', targetUid: U.pick(enemies).uid });
      if (C.canHitFlower(battle, hero).ok) options.push({ kind: 'flower' });
      const revive = C.canRevive(battle, hero);
      if (revive.ok) options.push({ kind: 'revive', targetUid: U.pick(revive.targets).uid });
      for (const card of hero.hand) {
        if (!C.canPlay(hero, card).ok) continue;
        const choice = card.choiceModes?.length ? U.pick(card.choiceModes) : null;
        const target = choice?.target || card.target;
        const pool = ['ally', 'allyOther'].includes(target)
          ? C.alliesOf(battle, hero).filter(h => !h.isPet && !h.isClone && (target !== 'allyOther' || h !== hero)) : enemies;
        if (pool.length) options.push({ kind: 'playCard', cardUid: card.uid, choiceId: choice?.id, primaryUid: U.pick(pool).uid });
      }
      if (!U.shuffle(options).some(action => applyBattleMove(battle, hero, action)?.ok)) break;
    }
  }

  // 高频状态可以覆盖，伤害、治疗和弹道需要独立编号，轮询合并时保留最近几次动作。
  function captureFx(battle) {
    if (!battle.floats?.length) return;
    const batches = battle.fxBatches ||= [];
    batches.push({ seq: battle.fxSeq = (battle.fxSeq || 0) + 1, items: battle.floats.slice() });
    if (batches.length > 6) batches.shift();
  }

  function pack(battle, full = false) {
    function unit(hero) {
      const statusMeta = { ...hero.statusMeta };
      if (statusMeta.tauntSource) statusMeta.tauntSource = statusMeta.tauntSource.uid;
      const data = { ...hero, champ: undefined, statusMeta, champId: hero.champId || hero.champ?.id };
      if (!full) {
        data.drawPile = hero.drawPile?.length || 0;
        data.discardPile = hero.discardPile?.length || 0;
        data.profile = data.triggerCounts = undefined;
      }
      return data;
    }
    return {
      ...battle, playerHero: undefined, focusUid: undefined, selectedUid: undefined, floats: [],
      log: battle.log.filter(entry => entry.round == null || entry.round >= battle.round - 2),
      allies: battle.allies.map(unit), enemies: battle.enemies.map(unit),
      companions: battle.companions.map(unit), clones: battle.clones.map(unit),
    };
  }

  function restore(battle) {
    const units = battle.allies.concat(battle.enemies, battle.clones || [], battle.companions || []);
    const byId = new Map(units.map(unit => [unit.uid, unit]));
    for (const unit of units) {
      unit.champ = global.ArenaData.CHAMPIONS[unit.champId];
      if (typeof unit.drawPile === 'number') unit.drawPile = new Array(unit.drawPile);
      if (typeof unit.discardPile === 'number') unit.discardPile = new Array(unit.discardPile);
      if (typeof unit.statusMeta?.tauntSource === 'string') unit.statusMeta.tauntSource = byId.get(unit.statusMeta.tauntSource);
    }
  }

  global.ArenaDuel = { CHOICE_MS, turnKey, applyBattleMove, randomTurn, captureFx, pack, restore };
})(window);
