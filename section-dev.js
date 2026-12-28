/* Раздел в разработке: проекты и статьи пока не открываются.
   Макет: Figma, «Проекты — Вариант В, карточка в углу, как у cookie» и такой же экран Редакции.
   Когда страницы будут готовы: убрать подключение этого файла и класс sec-dev у <body>. */
(() => {
  const TXT = {
    projects: ['Страницы проектов ещё собираем.', 'ОК'],
    blog: ['Статьи ещё дописываем.', 'Ок, удачи, ребята'],
  };
  const PAGE = /^\/(projects|blog)\/[^/]+\/?$/;
  const here = (location.pathname.match(/^\/(projects|blog)\/$/) || [])[1];
  let card = null, back = null;

  const place = () => {
    // плашка cookie стоит в том же углу: пока на неё не ответили, наша встаёт над ней
    const c = document.querySelector('.rk-cookie');
    if (card) card.style.setProperty('--dev-up', c ? c.offsetHeight + 12 + 'px' : '0px');
  };
  const close = () => {
    if (!card) return;
    card.remove(); card = null;
    try { sessionStorage.setItem('rk_dev_' + (here || 'x'), '1'); } catch {}
    if (back && back.isConnected) back.focus({ preventScroll: true });
    back = null;
  };
  const open = (kind, from) => {
    if (card && card.dataset.kind === kind) {
      card.classList.remove('is-again'); void card.offsetWidth; card.classList.add('is-again');
    } else {
      if (card) card.remove();
      card = document.createElement('aside');
      card.className = 'rk-dev'; card.dataset.kind = kind;
      card.setAttribute('role', 'dialog'); card.setAttribute('aria-labelledby', 'rk-dev-t');
      card.innerHTML = `<div class="rk-dev-txt"><h2 id="rk-dev-t">Раздел в разработке</h2><p>${TXT[kind][0]}<br>Карточки пока не открываются,<br>но листать и искать уже можно.</p><button type="button" data-no-marker>${TXT[kind][1]}</button></div><span class="rk-sym rk-sym--heart-commas" aria-hidden="true"></span>`;
      card.querySelector('button').addEventListener('click', close);
      document.body.append(card);
    }
    place();
    if (from) { back = from; card.querySelector('button').focus({ preventScroll: true }); }
  };

  const target = e => {
    if (!(e.target instanceof Element) || e.target.closest('.rk-dev')) return null;
    const a = e.target.closest('a[href]');
    if (a) {
      const m = a.origin === location.origin && a.pathname.match(PAGE);
      return m ? [m[1], a] : null;
    }
    const still = e.target.closest('.ffc-link, [data-m-list] li');
    return still ? ['projects', null] : null;
  };
  const stop = e => {
    if (e.type === 'auxclick' && e.button !== 1) return;
    const t = target(e);
    if (!t) return;
    e.preventDefault(); e.stopImmediatePropagation();
    open(t[0], t[1]);
  };
  addEventListener('click', stop, true);
  addEventListener('auxclick', stop, true);
  addEventListener('keydown', e => { if (e.key === 'Escape' && card) close(); });
  addEventListener('resize', place);

  // при входе в раздел один раз за посещение, после ответа на плашку cookie
  if (here) {
    let seen = false;
    try { seen = sessionStorage.getItem('rk_dev_' + here) === '1'; } catch {}
    if (!seen) {
      const start = () => { if (!card) open(here); };
      if (!document.querySelector('.rk-cookie')) start();
      else new MutationObserver((_, o) => { if (!document.querySelector('.rk-cookie')) { o.disconnect(); start(); } }).observe(document.body, { childList: true });
    }
  }
  new MutationObserver(place).observe(document.body, { childList: true });
})();
