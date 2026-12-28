/* Каталог проектов: поиск, теги, карта городов. Данные карты лежат в #map-data на странице. */
(() => {
  'use strict';
  const src = document.getElementById('map-data');
  if (!src) return;
  const $ = (s, r = document) => r.querySelector(s);
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const norm = s => (s || '').toLowerCase().replaceAll('ё', 'е').replaceAll('\u00a0', ' ').trim();
  const params = new URLSearchParams(location.search);
  const cards = all('[data-card]'), chips = all('[data-filter]'), extra = all('[data-extra]');
  const input = $('#prsearch'), more = $('[data-more]'), empty = $('[data-empty]');
  let tag = '', opened = false;

  // Старые ссылки со страниц проектов: прежние названия тегов ведут на новые
  const ALIAS = { 'свет': 'Световой дизайн', 'маф': 'Уникальные МАФ', 'игровые': 'Детская площадка' };
  const known = t => {
    const want = ALIAS[norm(t)] || t || '';
    return want && cards.some(c => norm(c.dataset.tags).includes('|' + norm(want) + '|')) ? want : '';
  };
  const put = (key, value) => {
    const u = new URL(location);
    if (value) u.searchParams.set(key, value); else u.searchParams.delete(key);
    history.replaceState(null, '', u);
  };

  function filter(write) {
    const q = norm(input.value).split(/\s+/).filter(Boolean), t = norm(tag);
    let shown = 0;
    for (const c of cards) {
      const text = norm(c.dataset.search);
      const ok = (!t || norm(c.dataset.tags).includes('|' + t + '|')) && q.every(w => text.includes(w));
      c.hidden = !ok;
      if (ok) shown++;
    }
    empty.hidden = shown > 0;
    chips.forEach(b => b.setAttribute('aria-pressed', String(norm(b.dataset.filter) === t)));
    all('[data-tag]').forEach(b => b.setAttribute('aria-pressed', String(!!t && norm(b.dataset.tag) === t)));
    // выбранный тег всегда виден, даже если список свёрнут
    extra.forEach(b => { b.hidden = !opened && norm(b.dataset.filter) !== t; });
    if (write) { put('tag', tag); put('q', input.value.trim()); }
  }

  more.addEventListener('click', () => {
    opened = !opened;
    more.setAttribute('aria-expanded', String(opened));
    more.textContent = opened ? 'Свернуть' : 'Ещё\u00a0' + extra.length;
    filter();
  });
  chips.forEach(b => b.addEventListener('click', () => { tag = b.dataset.filter; filter(true); }));
  all('[data-tag]').forEach(b => b.addEventListener('click', () => {
    tag = norm(tag) === norm(b.dataset.tag) ? '' : b.dataset.tag;
    filter(true);
    $('#catalogue').scrollIntoView({ block: 'start' });
  }));
  input.addEventListener('input', () => filter(true));

  const cities = JSON.parse(src.textContent), dots = $('[data-m-more]'), list = $('[data-m-list]');
  // до трёх проектов список виден целиком, длиннее: два проекта и кнопка с тремя точками
  const SHORT = 2, WHOLE = 3;
  let city = '', full = false;
  function drawList() {
    const items = cities[city].items, whole = full || items.length <= WHOLE;
    list.replaceChildren(...items.slice(0, whole ? items.length : SHORT).map(([name, url]) => {
      const li = document.createElement('li'), row = document.createElement(url ? 'a' : 'span');
      if (url) row.href = url;
      row.append(name);
      row.insertAdjacentHTML('beforeend', '<svg class="arr" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13 13 3M4 3h9v9"/></svg>');
      li.append(row);
      return li;
    }));
    dots.hidden = whole;
    dots.setAttribute('aria-expanded', String(full));
    dots.setAttribute('aria-label', full ? 'Свернуть список' : 'Показать все проекты города');
  }
  function pick(name, write) {
    if (!cities[name]) return;
    city = name; full = false;
    const d = cities[name], img = $('[data-m-img]'), cap = $('[data-m-cap]');
    if (img.getAttribute('src') !== d.img) img.src = d.img;
    img.alt = d.cap || d.title;
    cap.textContent = d.cap;
    $('[data-m-place]').textContent = d.place;
    $('[data-m-title]').textContent = d.title;
    $('[data-m-text]').textContent = d.text;
    all('[data-city]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.city === name)));
    drawList();
    if (write) put('city', name);
  }
  all('[data-city]').forEach(b => b.addEventListener('click', () => pick(b.dataset.city, true)));
  dots.addEventListener('click', () => { full = !full; drawList(); });

  tag = known(params.get('tag'));
  input.value = params.get('q') || '';
  filter();
  pick(cities[params.get('city')] ? params.get('city') : 'Балашиха');
})();
