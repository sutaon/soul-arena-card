/* ==========================================================================
   斗魂牌局 · 数据覆盖补丁（可选）
   本文件在逻辑层之后、ui.js 之前加载，用于覆盖英雄技能、装备、海克斯与状态词典。
   ========================================================================== */
(function (global) {
  'use strict';
  const D = global.ArenaData;
  if (!D) return;
  if (!D.EDITOR_PATCH) D.EDITOR_PATCH = { heroes: {}, items: {}, augments: {}, statuses: {} };
})(window);