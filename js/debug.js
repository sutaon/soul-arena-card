/* ==========================================================================
   斗魂牌局 · 内置修改器
   仅用于本地测试：隐蔽按钮 / Ctrl+Shift+D 唤出，修改英雄最终属性、当前战斗状态、
   个人金币与队伍生命。修改会写回队伍英雄槽位，从下一场战斗起继续生效。
   ========================================================================== */
(function (global) {
  'use strict';

  const A = global.Arena;
  const D = global.ArenaData;
  const E = global.ArenaEngine;
  const C = global.ArenaCombat;
  const U = A.util;
  const clamp = U.clamp;
  const esc = U.escape;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const state = () => A.state;
  const HP_MAX = () => Number((D.ARENA && D.ARENA.HP_START) || 100);
  const PCT_KEYS = new Set(['crit', 'lifesteal', 'omnivamp', 'hit', 'dodge', 'armorPenPct', 'magicPenPct']);

  const STAT_DEFS = [
    { key: 'maxHp', label: '最大生命', step: 1 },
    { key: 'ad', label: '攻击力', step: 1 },
    { key: 'ap', label: '法术强度', step: 1 },
    { key: 'armor', label: '护甲', step: 1 },
    { key: 'mr', label: '魔法抗性', step: 1 },
    { key: 'crit', label: '暴击率 %', step: 1 },
    { key: 'critDmg', label: '暴击伤害 %', step: 1 },
    { key: 'lifesteal', label: '生命偷取 %', step: 1 },
    { key: 'omnivamp', label: '全能吸血 %', step: 1 },
    { key: 'hit', label: '命中率 %', step: 1 },
    { key: 'dodge', label: '闪避率 %', step: 1 },
    { key: 'armorPenPct', label: '护甲穿透 %', step: 1 },
    { key: 'magicPenPct', label: '法术穿透 %', step: 1 },
    { key: 'range', label: '攻击距离', step: 1 },
    { key: 'maxMana', label: '最大法力', step: 1 },
  ];

  let panel = null;
  let trigger = null;
  let currentTarget = '';
  let dirty = false;
  let liveTimer = null;

  /* ----------------------------------------------------------------------
     对局上下文
     ---------------------------------------------------------------------- */
  function tournament() {
    return state().tournament;
  }

  function activeBattle() {
    const battle = state().battle;
    return state().screen === 'battle' && battle ? battle : null;
  }

  function battleHeroes() {
    const battle = activeBattle();
    return battle ? (battle.allies || []).concat(battle.enemies || []) : [];
  }

  function playerTeam() {
    const t = tournament();
    return t ? E.playerTeam(t) : null;
  }

  function teamById(id) {
    const t = tournament();
    if (!t || !id) return null;
    return E.teamById(t, id) || (id === t.playerTeamId ? E.playerTeam(t) : null);
  }

  function slotOfHero(hero) {
    const team = teamById(hero && hero.teamId);
    return team && hero.slot != null ? team.heroes[hero.slot] || null : null;
  }

  function champName(slot) {
    const champ = slot && D.CHAMPIONS ? D.CHAMPIONS[slot.champId] : null;
    return champ ? champ.name : (slot && slot.champId) || '未知英雄';
  }

  function targetEntries() {
    const battle = activeBattle();
    if (battle) {
      return battleHeroes().map((hero) => ({
        value: `battle:${hero.uid}`,
        label: `${hero.side === 'ally' ? '我方' : '敌方'} · ${hero.name}${hero.isPlayer ? ' · 你' : ''} · LV.${hero.level}`,
      }));
    }
    const me = playerTeam();
    if (!me) return [];
    return me.heroes.map((slot, index) => ({
      value: `slot:${me.id}:${index}`,
      label: `我方 · ${champName(slot)}${index === 0 ? ' · 你' : ''} · 槽位 ${index + 1}`,
    }));
  }

  function defaultTargetValue() {
    const battle = activeBattle();
    if (battle) {
      const mine = (battle.allies || []).find((hero) => hero.isPlayer) || (battle.allies || [])[0];
      if (mine) return `battle:${mine.uid}`;
    }
    const me = playerTeam();
    if (me && me.heroes[0]) return `slot:${me.id}:0`;
    return '';
  }

  function resolveTarget(value) {
    const t = tournament();
    if (!t || !value) return null;
    if (value.indexOf('battle:') === 0) {
      const battle = activeBattle();
      if (!battle) return null;
      const uid = value.slice(7);
      const hero = battleHeroes().find((item) => item.uid === uid);
      if (!hero) return null;
      const team = teamById(hero.teamId);
      return { hero, team, slot: team ? team.heroes[hero.slot] || null : null, battle: true };
    }
    if (value.indexOf('slot:') === 0) {
      const parts = value.split(':');
      const team = teamById(parts[1]);
      const index = Number(parts[2]);
      if (!team || !team.heroes[index]) return null;
      const built = E.buildTeamHeroes(t, team);
      return { hero: built[index], team, slot: team.heroes[index], battle: false };
    }
    return null;
  }

  function normalizeTarget(entries) {
    if (!entries.length) {
      currentTarget = '';
      return null;
    }
    if (!entries.some((entry) => entry.value === currentTarget)) {
      currentTarget = defaultTargetValue();
    }
    if (!entries.some((entry) => entry.value === currentTarget)) currentTarget = entries[0].value;
    return resolveTarget(currentTarget);
  }

  /* ----------------------------------------------------------------------
     数值格式化
     ---------------------------------------------------------------------- */
  function displayValue(hero, key) {
    const value = Number(hero && hero[key]);
    if (!Number.isFinite(value)) return '';
    if (key === 'critDmg') return Math.round(value * 1000) / 10;
    if (PCT_KEYS.has(key)) return Math.round(value * 1000) / 10;
    return Math.round(value);
  }

  function isModified(target) {
    if (!target) return false;
    const heroStats = target.hero && target.hero.debugStats;
    const slotStats = target.slot && target.slot.debugStats;
    return Boolean((heroStats && Object.keys(heroStats).length) || (slotStats && Object.keys(slotStats).length));
  }

  function sideLabel(hero) {
    return hero && hero.side === 'ally' ? '我方' : '敌方';
  }

  /* ----------------------------------------------------------------------
     面板 HTML
     ---------------------------------------------------------------------- */
  function statField(def, hero) {
    return `<label class="dbg-field">
      <span>${def.label}</span>
      <input type="number" inputmode="decimal" step="${def.step || 1}" data-dbg-stat="${def.key}" value="${displayValue(hero, def.key)}">
    </label>`;
  }

  function liveField(key, label, value, step = 1) {
    return `<label class="dbg-field">
      <span>${label}</span>
      <input type="number" inputmode="decimal" step="${step}" data-dbg-live="${key}" value="${Math.max(0, Math.round(Number(value) || 0))}">
    </label>`;
  }

  function targetMetaHtml(target) {
    const hero = target.hero;
    return `<div class="dbg-target-meta">
      <span class="dbg-side ${hero.side === 'ally' ? 'is-ally' : 'is-enemy'}">${sideLabel(hero)}</span>
      <b>${esc(hero.name)}</b>
      <span>${esc((hero.champ && hero.champ.title) || '')} · LV.${hero.level}</span>
      ${isModified(target) ? '<em class="dbg-modified">已修改</em>' : ''}
    </div>`;
  }

  function resourceHtml(me) {
    if (!me) return '<p class="dbg-empty">进入对局后可修改个人金币与队伍生命。</p>';
    const gold = me.heroes[0] ? Math.round(Number(me.heroes[0].gold) || 0) : 0;
    return `<section class="dbg-section">
      <div class="dbg-section-head"><h3>资源 / 战局</h3><small>只影响玩家队伍</small></div>
      <div class="dbg-resource-row">
        <label for="dbg-gold">个人金币</label>
        <input id="dbg-gold" type="number" inputmode="numeric" step="50" value="${gold}">
        <button type="button" class="dbg-mini" data-dbg-gold>设置</button>
      </div>
      <div class="dbg-resource-row">
        <label for="dbg-team-hp">队伍生命</label>
        <input id="dbg-team-hp" type="number" inputmode="numeric" step="1" min="1" max="${HP_MAX()}" value="${Math.max(0, Math.round(Number(me.hp) || 0))}">
        <button type="button" class="dbg-mini" data-dbg-team-hp>设置</button>
      </div>
      <p class="dbg-note">队伍生命范围 1–${HP_MAX()}；修改后下一次战败扣血按新值计算。</p>
      <button type="button" class="dbg-btn is-danger" data-dbg-reset-all>清除所有英雄的属性修改</button>
    </section>`;
  }

  function panelHtml(entries, target) {
    const t = tournament();
    const me = playerTeam();
    const battle = activeBattle();
    const context = battle
      ? `战斗中 · 第 ${battle.round} 回合 · 修改实时生效并写回英雄`
      : t
        ? `战备阶段 · 第 ${t.round} 回合 · 修改会保留到后续战斗`
        : '未进入对局';
    const options = entries.map((entry) => `<option value="${esc(entry.value)}">${esc(entry.label)}</option>`).join('');
    const liveHtml = target && target.battle && target.hero.alive
      ? `<div class="dbg-live-head">当前战斗状态</div>
         <div class="dbg-grid dbg-live-grid">
           ${liveField('hp', '当前生命', target.hero.hp)}
           ${liveField('shield', '护盾', target.hero.shield)}
           ${liveField('mana', '当前法力', target.hero.mana)}
         </div>`
      : target && target.battle && !target.hero.alive
        ? '<p class="dbg-note">该英雄已倒下；属性修改会在下一场战斗生效，当前状态不可编辑。</p>'
        : '';

    return `<header class="dbg-head">
      <div><span class="dbg-kicker">SOUL ARENA · DEBUG</span><h2>内置修改器</h2></div>
      <div class="dbg-head-actions">
        <button type="button" class="dbg-icon" data-dbg-refresh title="刷新数值" aria-label="刷新数值">↻</button>
        <button type="button" class="dbg-icon dbg-close" data-dbg-close title="关闭" aria-label="关闭">✕</button>
      </div>
    </header>
    <p class="dbg-context" id="dbg-context">${esc(context)}</p>
    ${options ? `<label class="dbg-target"><span>修改目标</span><select id="dbg-target">${options}</select></label>` : ''}
    ${target ? targetMetaHtml(target) : '<p class="dbg-empty">先完成选人并进入战备/战斗，才能修改英雄属性。</p>'}
    ${target ? `<section class="dbg-section">
      <div class="dbg-section-head"><h3>最终属性</h3><small>覆盖计算并写回英雄 · 后续战斗继续生效</small></div>
      <div class="dbg-grid">${STAT_DEFS.map((def) => statField(def, target.hero)).join('')}</div>
      ${liveHtml}
      <div class="dbg-actions">
        <button type="button" class="dbg-btn is-gold" data-dbg-apply>应用属性</button>
        ${target.battle && target.hero.alive ? '<button type="button" class="dbg-btn" data-dbg-full>回满生命/法力</button>' : ''}
        <button type="button" class="dbg-btn is-ghost" data-dbg-clear>清除本英雄修改</button>
      </div>
    </section>` : ''}
    ${resourceHtml(me)}
    <footer class="dbg-foot">右下角微光 ✦ 可随时开关 · <b>Ctrl+Shift+D</b></footer>`;
  }

  /* ----------------------------------------------------------------------
     渲染与交互
     ---------------------------------------------------------------------- */
  function render() {
    if (!panel || panel.hidden) return;
    const entries = targetEntries();
    const target = normalizeTarget(entries);
    panel.innerHTML = panelHtml(entries, target);
    const select = $('#dbg-target', panel);
    if (select && currentTarget) select.value = currentTarget;
  }

  function notify(text) {
    if (global.ArenaUI && typeof global.ArenaUI.toast === 'function') {
      global.ArenaUI.toast(text, 2200);
    } else {
      console.log(`[ArenaDebug] ${text}`);
    }
  }

  function refreshSurface() {
    const ui = global.ArenaUI;
    if (!ui || !ui.debug) return;
    if (state().screen === 'prep' && typeof ui.debug.refreshPrep === 'function') ui.debug.refreshPrep();
    else if (state().screen === 'battle' && typeof ui.debug.renderBattle === 'function') ui.debug.renderBattle();
  }

  function readInput(selector) {
    const input = $(selector, panel);
    if (!input) return null;
    const value = Number(input.value);
    return Number.isFinite(value) ? value : null;
  }

  function applyAttributes() {
    const target = resolveTarget(currentTarget);
    if (!target) {
      notify('当前没有可修改的英雄');
      return;
    }
    const stats = {};
    $$('[data-dbg-stat]', panel).forEach((input) => {
      const value = Number(input.value);
      if (Number.isFinite(value)) stats[input.dataset.dbgStat] = value;
    });
    if (!Object.keys(stats).length) {
      notify('没有可应用的属性');
      return;
    }
    target.hero.debugStats = Object.assign({}, target.hero.debugStats || {}, stats);
    if (target.slot) target.slot.debugStats = Object.assign({}, target.slot.debugStats || {}, stats);
    C.applyDebugStats(target.hero);

    if (target.battle) {
      const hp = readInput('[data-dbg-live="hp"]');
      const shield = readInput('[data-dbg-live="shield"]');
      const mana = readInput('[data-dbg-live="mana"]');
      if (hp != null) target.hero.hp = clamp(hp, 1, target.hero.maxHp);
      if (shield != null) target.hero.shield = Math.max(0, shield);
      if (mana != null) target.hero.mana = clamp(mana, 0, target.hero.maxMana);
      target.hero.hp = Math.min(target.hero.hp, target.hero.maxHp);
    }

    dirty = false;
    refreshSurface();
    render();
    notify(`已应用 ${target.hero.name} 的属性修改`);
  }

  function fullHeal() {
    const target = resolveTarget(currentTarget);
    if (!target || !target.battle || !target.hero.alive) return;
    target.hero.hp = target.hero.maxHp;
    target.hero.mana = target.hero.maxMana;
    dirty = false;
    refreshSurface();
    render();
    notify(`${target.hero.name} 已回满生命与法力`);
  }

  function clearTarget() {
    const target = resolveTarget(currentTarget);
    if (!target) return;
    if (target.slot) delete target.slot.debugStats;
    if (target.hero) delete target.hero.debugStats;
    if (target.battle) {
      C.recomputeStats(target.hero, { full: false });
      target.hero.hp = Math.min(target.hero.hp, target.hero.maxHp);
      target.hero.mana = Math.min(target.hero.mana, target.hero.maxMana);
    }
    dirty = false;
    refreshSurface();
    render();
    notify(`${target.hero.name} 已恢复原始属性`);
  }

  function resetAll() {
    const t = tournament();
    if (!t) return;
    t.teams.forEach((team) => team.heroes.forEach((slot) => { delete slot.debugStats; }));
    battleHeroes().forEach((hero) => {
      delete hero.debugStats;
      C.recomputeStats(hero, { full: false });
      hero.hp = Math.min(hero.hp, hero.maxHp);
      hero.mana = Math.min(hero.mana, hero.maxMana);
    });
    dirty = false;
    refreshSurface();
    render();
    notify('已清除所有英雄的属性修改');
  }

  function setGold() {
    const me = playerTeam();
    const input = $('#dbg-gold', panel);
    if (!me || !me.heroes[0] || !input) return;
    const value = Math.max(0, Math.min(99999999, Math.round(Number(input.value) || 0)));
    me.heroes[0].gold = value;
    me.gold = me.heroes.reduce((sum, hero) => sum + Math.max(0, Number(hero.gold) || 0), 0);
    dirty = false;
    refreshSurface();
    notify(`个人金币已设置为 ${value}`);
  }

  function setTeamHp() {
    const me = playerTeam();
    const input = $('#dbg-team-hp', panel);
    if (!me || !input) return;
    const value = clamp(Math.round(Number(input.value) || 0), 1, HP_MAX());
    me.hp = value;
    input.value = me.hp;
    dirty = false;
    refreshSurface();
    notify(`队伍生命已设置为 ${me.hp}`);
  }

  function syncLive() {
    if (!panel || panel.hidden || dirty) return;
    const entries = targetEntries();
    const before = currentTarget;
    const target = normalizeTarget(entries);
    if (currentTarget !== before) {
      render();
      return;
    }
    if (!target) {
      if (entries.length) render();
      return;
    }
    const active = document.activeElement;
    const setValue = (selector, value) => {
      const input = $(selector, panel);
      if (input && input !== active) input.value = value;
    };
    if (target.battle && target.hero.alive) {
      setValue('[data-dbg-live="hp"]', Math.round(target.hero.hp));
      setValue('[data-dbg-live="shield"]', Math.round(target.hero.shield));
      setValue('[data-dbg-live="mana"]', Math.round(target.hero.mana));
    }
    const me = playerTeam();
    if (me) {
      setValue('#dbg-gold', me.heroes[0] ? Math.round(Number(me.heroes[0].gold) || 0) : 0);
      setValue('#dbg-team-hp', Math.max(0, Math.round(Number(me.hp) || 0)));
    }
    const context = $('#dbg-context', panel);
    if (context) {
      const battle = activeBattle();
      const t = tournament();
      context.textContent = battle
        ? `战斗中 · 第 ${battle.round} 回合 · 修改实时生效并写回英雄`
        : t ? `战备阶段 · 第 ${t.round} 回合 · 修改会保留到后续战斗` : '未进入对局';
    }
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || !panel.contains(button)) return;
    if (button.matches('[data-dbg-close]')) close();
    else if (button.matches('[data-dbg-refresh]')) { dirty = false; render(); }
    else if (button.matches('[data-dbg-apply]')) applyAttributes();
    else if (button.matches('[data-dbg-full]')) fullHeal();
    else if (button.matches('[data-dbg-clear]')) clearTarget();
    else if (button.matches('[data-dbg-reset-all]')) resetAll();
    else if (button.matches('[data-dbg-gold]')) setGold();
    else if (button.matches('[data-dbg-team-hp]')) setTeamHp();
  }

  function onInput(event) {
    if (event.target && event.target.matches('input')) dirty = true;
  }

  function onChange(event) {
    if (event.target && event.target.id === 'dbg-target') {
      currentTarget = event.target.value;
      dirty = false;
      render();
    }
  }

  function open() {
    if (!panel) return;
    const entries = targetEntries();
    if (!entries.some((entry) => entry.value === currentTarget)) currentTarget = defaultTargetValue();
    dirty = false;
    panel.hidden = false;
    render();
  }

  function close() {
    if (!panel) return;
    panel.hidden = true;
    dirty = false;
  }

  function toggle() {
    if (!panel) return;
    if (panel.hidden) open();
    else close();
  }

  function init() {
    trigger = document.getElementById('debug-trigger');
    panel = document.getElementById('debug-panel');
    if (!trigger || !panel) return;
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      toggle();
    });
    panel.addEventListener('click', onClick);
    panel.addEventListener('input', onInput);
    panel.addEventListener('change', onChange);
    document.addEventListener('keydown', (event) => {
      // 调试面板也只通过鼠标点击右下角入口开关；仅保留 Esc 收起。
      if (event.key === 'Escape' && !panel.hidden) {
        close();
      }
    });
    if (!liveTimer) liveTimer = setInterval(syncLive, 900);
  }

  global.ArenaDebug = {
    open,
    close,
    toggle,
    render,
    targets: targetEntries,
    clearAll: resetAll,
    panel: () => panel,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
