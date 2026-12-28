(() => {
  const cards = document.querySelector('.catalog');
  const groups = document.querySelector('.groups');
  const switcher = document.querySelector('.switcher');
  const search = document.querySelector('.app-search');
  const input = search.querySelector('input');
  const filters = document.querySelector('.filters');
  const empty = document.querySelector('.no-results');
  const status = document.querySelector('.result-count');
  const selected = { platform: '', category: '' };
  const sections = new Map();
  const normalize = text => text.normalize('NFC').toLowerCase().replace(/\s+/g, '');
  const day = 86400000;
  const today = Math.floor((Date.now() + 9 * 3600000) / day); // 한국 기준 날짜
  let listMode = false;

  function create(parent, tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  }

  const apps = [...cards.querySelectorAll('.app-card')].map(card => {
    const { id, category, updated, alias } = card.dataset;
    const title = card.querySelector('h2 a');
    if (!sections.has(category)) {
      const section = create(groups, 'section');
      create(section, 'h2', category);
      sections.set(category, create(section, 'ul'));
    }
    const row = create(sections.get(category), 'li');
    const link = create(row, 'a');
    link.href = title.href;
    link.append(card.querySelector('.app-icon').cloneNode());
    const copy = create(link, 'div');
    copy.className = 'list-copy';
    const name = create(copy, 'span');
    // Allow a line break before a parenthesized name without changing its text.
    const split = title.textContent.indexOf('(');
    if (split > 0) {
      name.append(title.textContent.slice(0, split), document.createElement('wbr'), title.textContent.slice(split));
    } else {
      name.textContent = title.textContent;
    }
    const age = today - Date.parse(updated) / day;
    if (age >= 0 && age < 30) {
      const badge = create(copy, 'small', 'UPDATE');
      badge.title = updated + ' 업데이트';
    }
    const note = document.querySelector('.catalog-note[data-app="' + id + '"]');
    return { card, row, note, names: [title.textContent, alias].map(normalize) };
  });

  for (const key of Object.keys(selected)) {
    const values = new Set(apps.map(app => app.card.dataset[key]));
    for (const value of values) {
      if (!value) continue;
      const button = create(filters, 'button', '#' + value);
      button.type = 'button';
      button.dataset.key = key;
      button.value = value;
    }
  }

  function render() {
    const query = normalize(input.value);
    let count = 0;
    for (const { card, row, note, names } of apps) {
      const match = names.some(name => name.includes(query)) &&
        Object.keys(selected).every(key => !selected[key] || selected[key] === card.dataset[key]);
      card.hidden = row.hidden = !match;
      if (note) note.hidden = !match;
      if (match) count++;
    }
    for (const ul of sections.values()) {
      const size = ul.querySelectorAll('li:not([hidden])').length;
      ul.parentElement.hidden = size === 0;
      ul.parentElement.classList.toggle('wide', size > 1);
    }
    for (const button of filters.children) {
      const key = button.dataset.key;
      const active = key ? selected[key] === button.value : !selected.platform && !selected.category;
      button.setAttribute('aria-pressed', active);
    }
    for (const button of switcher.children) {
      button.setAttribute('aria-pressed', (button.dataset.view === 'list') === listMode);
    }
    cards.hidden = listMode || !count;
    groups.hidden = !listMode || !count;
    empty.hidden = count > 0;
    status.textContent = '앱 ' + count + '개';
  }

  switcher.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    listMode = button.dataset.view === 'list';
    render();
  });
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const key = button.dataset.key;
    if (key) selected[key] = selected[key] === button.value ? '' : button.value;
    else selected.platform = selected.category = '';
    render();
  });
  input.addEventListener('input', render);
  empty.querySelector('button').addEventListener('click', () => {
    input.value = selected.platform = selected.category = '';
    render();
    input.focus();
  });
  render();
  switcher.hidden = search.hidden = filters.hidden = false;
})();
