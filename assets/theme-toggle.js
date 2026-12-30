// Color theme toggle: A (cream + orange, default) -> B (beige + dark brown) -> C (white) -> A.
// The choice stays in this browser only (localStorage 'dohi-theme').
(() => {
  const root = document.documentElement;
  const buttons = [...document.querySelectorAll('.theme-toggle')];
  const themes = [
    { id: 'a', name: '크림' },
    { id: 'b', name: '베이지' },
    { id: 'c', name: '화이트' },
  ];
  const index = () => Math.max(0, themes.findIndex((t) => t.id === root.dataset.theme));

  function sync() {
    const now = themes[index()];
    const next = themes[(index() + 1) % themes.length];
    for (const button of buttons) {
      button.setAttribute('aria-label', `색 테마: ${now.name}. 눌러서 ${next.name} 테마로 바꾸기`);
      button.title = `${next.name} 테마로 바꾸기`;
      const text = button.querySelector('.theme-toggle-text');
      if (text) text.textContent = now.name;
    }
  }

  for (const button of buttons) {
    button.removeAttribute('aria-pressed');
    if (!button.children.length) {
      button.innerHTML = '<span class="theme-toggle-swatch" aria-hidden="true"></span><span class="theme-toggle-text">테마</span>';
    }
    button.addEventListener('click', () => {
      const next = themes[(index() + 1) % themes.length].id;
      root.dataset.theme = next;
      try { localStorage.setItem('dohi-theme', next); } catch (e) {}
      sync();
    });
    button.dataset.ready = '';
  }
  sync();
})();
