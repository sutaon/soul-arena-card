/* ==========================================================================
   斗魂牌局 · SOUL ARENA v2 — 启动
   ========================================================================== */
(function (global) {
  'use strict';

  function boot() {
    try {
      global.ArenaUI.init();
    } catch (error) {
      console.error('[Arena] init failed', error);
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = '初始化失败，请打开控制台查看错误。';
        toast.classList.add('is-active');
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
