(() => {
 'use strict';
 const t = document.getElementById('en-draft-source'); if (!t) return;
 const state = document.getElementById('en-draft-state');
 const key = 'reika:article:v1:en:' + t.dataset.draft;
 try {
   const x = localStorage.getItem(key);
   if (x !== null) { t.value = x; state.textContent = 'Restored the draft saved in this browser.'; }
 } catch {}
 t.addEventListener('input', () => {
   try { localStorage.setItem(key, t.value); state.textContent='Saved in this browser.'; }
   catch { state.textContent='Browser storage is unavailable. Download a copy of your text.'; }
 });
 document.getElementById('en-draft-export').addEventListener('click', () => {
   const u = URL.createObjectURL(new Blob([t.value], {type:'text/markdown;charset=utf-8'}));
   const a = document.createElement('a'); a.href=u; a.download='reika-'+t.dataset.draft+'-en.md';
   document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),5000);
 });
})();