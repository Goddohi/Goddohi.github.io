// Color theme toggle: A (cream + orange, default) <-> B (beige + dark brown).
// The choice stays in this browser only (localStorage 'dohi-theme').
(() => {
  const root = document.documentElement;
  const buttons = [...document.querySelectorAll('.theme-toggle')];
  const current = () => (root.dataset.theme === 'b' ? 'b' : 'a');

  function sync() {
    const pressed = String(current() === 'b');
    for (const button of buttons) {
      button.setAttribute('aria-pressed', pressed);
      button.title = current() === 'b' ? '크림지·주황 테마로 바꾸기' : '베이지·진갈색 테마로 바꾸기';
    }
  }

  for (const button of buttons) {
    // Pressed = theme B is on, so the accessible name names theme B.
    button.setAttribute('aria-label', '베이지·진갈색 테마');
    if (!button.children.length) {
      button.innerHTML = '<span class="theme-toggle-swatch" aria-hidden="true"></span><span class="theme-toggle-text">테마</span>';
    }
    button.addEventListener('click', () => {
      const next = current() === 'b' ? 'a' : 'b';
      root.dataset.theme = next;
      try { localStorage.setItem('dohi-theme', next); } catch (e) {}
      sync();
    });
    button.dataset.ready = '';
  }
  sync();
})();
