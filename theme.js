'use strict';
(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let mode = 'system';
  try {
    mode = localStorage.getItem('dp.theme') || mode;
  } catch {}
  if (!['system', 'light', 'dark'].includes(mode)) mode = 'system';
  function apply() {
    const dark = mode === 'dark' || (mode === 'system' && system.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    root.dataset.preference = mode;
    document.querySelector('meta[name="theme-color"]').content = dark ? '#151619' : '#f7f3eb';
    dispatchEvent(new Event('atelierlight'));
  }
  apply();
  system.addEventListener('change', apply);
  addEventListener('DOMContentLoaded', () => {
    const control = document.getElementById('lighting');
    control.value = mode;
    control.onchange = () => {
      mode = control.value;
      try {
        localStorage.setItem('dp.theme', mode);
      } catch {}
      apply();
    };
  });
})();
