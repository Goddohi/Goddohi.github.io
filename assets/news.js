(() => {
  const archive = document.querySelector('.archive');
  const search = archive.querySelector('.app-search');
  const input = search.querySelector('input');
  const status = archive.querySelector('[role="status"]');
  const empty = archive.querySelector('.no-results');
  const normalize = value => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const posts = [...archive.querySelectorAll('article')].map(article => ({
    article,
    text: normalize(article.textContent + article.dataset.body)
  }));

  function filter() {
    const words = input.value.trim().split(/\s+/).map(normalize).filter(Boolean);
    let count = 0;
    for (const { article, text } of posts) {
      article.hidden = !words.every(word => text.includes(word));
      if (!article.hidden) count++;
    }
    status.textContent = (words.length ? '검색 결과 ' : '전체 ') + count + '건';
    empty.hidden = count !== 0 || !words.length;
  }

  input.addEventListener('input', filter);
  empty.querySelector('button').addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
  search.hidden = false;
  window.addEventListener('pageshow', filter);
  filter();
})();
