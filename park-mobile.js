(() => {
  const root = document.getElementById('root');
  const narrow = matchMedia('(max-width:850px)');
  const templates = [...document.querySelectorAll('template.mobile-park-template')];
  const key = node => node?.textContent.trim().replace(/\s+/g, ' ');

  function mount() {
    const main = root.querySelector('main');
    if (!main) return;
    for (const template of templates) {
      const match = template.dataset.match;
      const original = [...main.children].find(el => !el.classList.contains('mobile-park') &&
        key(el.querySelector('h2')) === match);
      if (!original) continue;
      const anchor = template.content.firstElementChild.id;
      let companion = original.nextElementSibling;
      if (!companion?.classList.contains('mobile-park')) companion = null;
      if (narrow.matches && !companion) {
        companion = template.content.firstElementChild.cloneNode(true);
        companion.removeAttribute('id');
        original.after(companion);
        original.dataset.mobileReplaced = 'true';
      }
      if (!anchor) continue;
      const target = narrow.matches ? companion : original;
      const inactive = narrow.matches ? original : companion;
      if (inactive?.id === anchor) inactive.removeAttribute('id');
      if (target.id === anchor) continue;
      target.id = anchor;
      if (location.hash === '#' + anchor) target.scrollIntoView({block:'start'});
    }
  }

  // The legacy page can rehydrate, so assign the anchor to the layout that is visible.
  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => requestAnimationFrame(() => { pending = false; mount(); }));
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', schedule, {once:true});
  else schedule();
  narrow.addEventListener('change', schedule);
  new MutationObserver(changes => {
    if (changes.some(change => [...change.addedNodes].some(node => node.nodeType === 1 &&
        (node.matches('main, .rk-site') || node.querySelector('main'))))) schedule();
  }).observe(root, {childList:true, subtree:true});
})();
