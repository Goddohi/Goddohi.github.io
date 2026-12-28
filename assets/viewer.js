(() => {
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const triggers = [...document.querySelectorAll('main figure a, main [data-shot]')].filter(a => a.hasAttribute('data-shot') || a.querySelector('img'));
  if (!triggers.length || !window.ResizeObserver) return;

  const icons = {
    prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7',
    close: 'M5 5l14 14M19 5L5 19',
    thumbs: 'M3 4h18v16H3zM15 4v16m0-11h6m-6 6h6',
    rotate: 'M8 3 4 7l4 4M4 7h9a7 7 0 0 1 0 14h-2',
    minus: 'M5 12h14', plus: 'M5 12h14M12 5v14',
    fit: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5'
  };
  function control(id, label) {
    return '<button type="button" data-action="' + id + '" title="' + label + '" aria-label="' + label +
      '"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + icons[id] + '"/></svg></button>';
  }

  let items, current, opener, scale, angle, drag;
  const box = document.createElement('dialog');
  box.className = 'viewer';
  box.setAttribute('aria-label', '스크린샷 크게 보기');
  box.innerHTML = '<div class="viewer-head"><span class="viewer-count" aria-live="polite"></span>' +
    '<strong></strong>' + control('thumbs', '썸네일 표시 전환') + control('close', '닫기') + '</div>' +
    '<div class="viewer-stage">' + control('prev', '이전 이미지') +
    '<div class="viewer-pan"><div><img alt="" draggable="false"></div></div>' +
    control('next', '다음 이미지') + '</div>' +
    '<div class="viewer-tools">' + control('rotate', '오른쪽으로 회전') + control('minus', '축소') +
    '<output></output>' + control('plus', '확대') + control('fit', '화면에 맞추기') + '</div>' +
    '<div class="viewer-strip" role="group" aria-label="이미지 선택"></div>';
  const get = selector => box.querySelector(selector);
  const pan = get('.viewer-pan');
  const frame = pan.firstElementChild;
  const photo = frame.firstElementChild;
  const strip = get('.viewer-strip');
  const button = id => get('[data-action="' + id + '"]');
  const caption = link => link.dataset.shot || link.querySelector('img')?.alt || '';

  function sizePhoto() {
    if (!box.open || !photo.naturalWidth || !pan.clientWidth) return;
    const rotated = angle % 180 !== 0;
    const w = rotated ? photo.naturalHeight : photo.naturalWidth;
    const h = rotated ? photo.naturalWidth : photo.naturalHeight;
    const ratio = Math.min(pan.clientWidth / w, pan.clientHeight / h) * scale;
    frame.style.width = Math.floor(w * ratio) + 'px';
    frame.style.height = Math.floor(h * ratio) + 'px';
    photo.style.width = Math.floor(photo.naturalWidth * ratio) + 'px';
    photo.style.height = Math.floor(photo.naturalHeight * ratio) + 'px';
    photo.style.transform = 'translate(-50%, -50%) rotate(' + angle + 'deg)';
    pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) / 2;
    pan.scrollTop = (pan.scrollHeight - pan.clientHeight) / 2;
    pan.classList.toggle('zoomed', scale > 1);
    get('output').textContent = Math.round(scale * 100) + '%';
    button('minus').disabled = scale <= 1;
    button('plus').disabled = scale >= 5;
  }

  function display(index) {
    current = (index + items.length) % items.length;
    const item = items[current];
    angle = 0;
    scale = 1;
    photo.alt = caption(item);
    photo.src = item.href;
    get('.viewer-count').textContent = (current + 1) + ' / ' + items.length;
    [...strip.children].forEach((thumb, n) => thumb.setAttribute('aria-current', n === current));
    strip.children[current]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (photo.complete) sizePhoto();
  }

  function toggleStrip(visible) {
    box.classList.toggle('with-strip', visible);
    button('thumbs').setAttribute('aria-expanded', visible);
    if (visible) strip.children[current]?.scrollIntoView({block:'nearest', inline:'nearest'});
  }

  function open(link) {
    opener = link;
    const scope = link.closest('.screen, .gallery, main');
    items = [...triggers].filter(item => scope.contains(item));
    get('strong').textContent = link.closest('.app-card')?.querySelector('h2').textContent ||
      document.querySelector('main h1').textContent;
    const multiple = items.length > 1;
    for (const id of ['prev', 'next', 'thumbs']) button(id).hidden = !multiple;
    strip.replaceChildren();
    if (multiple) items.forEach((item, n) => {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.setAttribute('aria-label', (n + 1) + '번째 이미지 · ' + caption(item));
      const image = new Image();
      image.alt = '';
      image.src = item.href;
      thumb.append(image);
      thumb.addEventListener('click', () => display(n));
      strip.append(thumb);
    });
    if (!box.isConnected) document.body.append(box);
    toggleStrip(multiple);
    document.documentElement.classList.add('viewer-open');
    box.showModal();
    button('close').focus({preventScroll:true});
    display(items.indexOf(link));
  }

  for (const link of triggers) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      open(link);
    });
  }
  photo.addEventListener('load', sizePhoto);
  new ResizeObserver(sizePhoto).observe(pan);
  box.addEventListener('close', () => {
    document.documentElement.classList.remove('viewer-open');
    opener.focus({preventScroll:true});
    drag = null;
  });
  function act(action) {
    switch (action) {
      case 'close': box.close(); return;
      case 'thumbs': toggleStrip(!box.classList.contains('with-strip')); return;
      case 'prev': if (items.length > 1) display(current - 1); return;
      case 'next': if (items.length > 1) display(current + 1); return;
      case 'plus': scale = Math.min(5, scale + .5); break;
      case 'minus': scale = Math.max(1, scale - .5); break;
      case 'fit': scale = 1; angle = 0; break;
      case 'rotate': angle = (angle + 90) % 360; break;
      default: return;
    }
    sizePhoto();
  }
  // Some touch browsers suppress the first click immediately after a swipe.
  box.addEventListener('touchend', event => {
    const control = event.target.closest('button[data-action]');
    if (!control || control.disabled || !event.cancelable || event.touches.length) return;
    const point = event.changedTouches[0];
    if (!control.contains(document.elementFromPoint(point.clientX, point.clientY))) return;
    event.preventDefault();
    control.click();
  }, {passive: false});
  box.addEventListener('click', event => {
    if (event.target === box) {
      const r = box.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) box.close();
    }
    act(event.target.closest('button')?.dataset.action);
  });
  box.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = {ArrowLeft:'prev', ArrowRight:'next', '+':'plus', '=':'plus', '-':'minus', '0':'fit'}[event.key];
    if (key) { event.preventDefault(); act(key); }
  });
  pan.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    drag = { x:event.clientX, y:event.clientY, left:pan.scrollLeft, top:pan.scrollTop };
    pan.setPointerCapture(event.pointerId);
  });
  pan.addEventListener('pointermove', event => {
    if (!drag || !event.isPrimary || scale === 1) return;
    pan.scrollLeft = drag.left + drag.x - event.clientX;
    pan.scrollTop = drag.top + drag.y - event.clientY;
  });
  pan.addEventListener('pointerup', event => {
    if (!drag || !event.isPrimary) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (scale === 1 && Math.abs(dx) > Math.max(44, Math.abs(dy))) act(dx < 0 ? 'next' : 'prev');
    drag = null;
  });
  pan.addEventListener('pointercancel', () => { drag = null; });
})();
