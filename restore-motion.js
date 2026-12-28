(()=>{'use strict';
const motion=window.ReikaAnim;if(!motion)return;
const en=document.documentElement.lang==='en',base=en?'/en':'';const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mast=document.querySelector('header.mast'),footer=document.querySelector('footer.foot');if(!mast||!footer)return;
const $$=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
for(const el of $$('nav a',mast)){
 motion.crosshair(el);
}
const down=document.querySelector('.herobase a.bead[href="#selected"]');
if(down&&!reduce)motion.beads(down,{color:'#d1e34b',gap:7,lift:1.025});
if(!reduce){
 for(const el of $$('main .pill.bead, main .round.bead')){
  if(el===down)continue;
  motion.beads(el,{color:el.closest('.dark')?'#d1e34b':'#40313D',gap:7,lift:1.03});
 }
}
for(const el of [...$$('nav a',mast),...$$('.foot a.line')]){
 if(!el.closest('nav'))motion.crosshair(el);
 if(el.classList.contains('line'))el.classList.add('motion-link');
 el.addEventListener('click',ev=>{if(reduce||ev.defaultPrevented||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey||ev.button!==0||el.origin!==location.origin||el.hash)return;ev.preventDefault();setTimeout(()=>location.assign(el.href),200)});
}
const isCoopPage = /^\/(en\/)?cooperation\/?$/.test(location.pathname);
const homeContact = footer.classList.contains('big') || isCoopPage;
const contactTitle = en ? 'In touch with you' : 'На связи с вами';
const contactIntro = en
 ? 'Discuss a project, propose collaboration, join our team or simply ask a question — we are always open to dialogue.'
 : 'Обсудить проект, предложить сотрудничество, стать частью нашей команды или просто задать вопрос — мы всегда открыты к диалогу.';
const socialNames = en
 ? ['MAX', 'VK', 'Pinterest', 'Behance', 'Telegram']
 : ['MAX', 'ВКонтакте', 'Pinterest', 'Behance', 'Telegram'];
const socialHint = en ? 'Profile link coming soon' : 'Ссылка на профиль пока не добавлена';
const mapLink = 'https://yandex.ru/maps/?ll=37.662910%2C55.744470&z=17&pt=37.662910%2C55.744470%2Cpm2gnm';
const mapWidget = 'https://www.openstreetmap.org/export/embed.html?bbox=37.6592%2C55.7426%2C37.6666%2C55.7463&layer=mapnik&marker=55.744470%2C37.662910';
const bureauAddress = footer.querySelector('.bureau-address');
function socialButtonsMarkup() {
 return socialNames.map(n => '<button type="button" data-net="'+n+'" title="'+socialHint+'">'+n+'</button>').join('');
}
function mapPreviewMarkup() {
 const title = en ? 'REIKA office on Yandex Maps' : 'Офис ООО «Рейка» на Яндекс.Картах';
 const label = en ? 'Open in Yandex Maps ↗' : 'Открыть в Яндекс.Картах ↗';
 return '<div class="contact-map"><iframe src="'+mapWidget+'" title="'+title+'" loading="lazy" allowfullscreen></iframe><div class="contact-map-bar"><a href="'+mapLink+'" target="_blank" rel="noopener noreferrer">'+label+'</a></div></div>';
}
function trapContactFocus(overlay) {
 overlay.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const items = [...overlay.querySelectorAll('a[href],button')];
  const first = items[0], last = items.at(-1);
  if (!first) return;
  if (event.shiftKey && document.activeElement === first) {
   event.preventDefault();
   last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
   event.preventDefault();
   first.focus();
  }
 });
}
function prepareContact(panel) {
 panel.classList.add('rk-cm-home');
 panel.querySelector('.cd').setAttribute('aria-label', contactTitle);
 const closeBtn = panel.querySelector('.x');
 closeBtn.setAttribute('aria-label', en ? 'Close' : 'Закрыть');
 closeBtn.innerHTML = '<svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 1 15 15M15 1 1 15"/></svg>';
 panel.querySelector('h2').textContent = contactTitle;
 panel.querySelector('.in>p').textContent = contactIntro;
 panel.querySelector('dt').textContent = en ? 'Email' : 'Почта';
 panel.querySelector('.sns').closest('div').innerHTML =
  '<dt>'+(en?'Phone':'Телефон')+'</dt><dd><a href="tel:+74951203116">+7 (495) 120-31-16</a></dd>';
 const map = panel.querySelector('a[href*="yandex"]');
 const address = map.closest('div');
 address.classList.add('contact-address');
 address.querySelector('dt').textContent = en ? 'Address' : 'Адрес';
 if (bureauAddress) map.replaceWith(bureauAddress.cloneNode(true));
 const dl = panel.querySelector('dl');
 const row = document.createElement('div');
 row.className = 'netstrip';
 row.innerHTML = '<dt>'+(en?'Social channels':'Соцсети')+'</dt><dd>'+socialButtonsMarkup()+'</dd><span role="status" class="net-status"></span>';
 dl.append(row);
 const split = document.createElement('div');
 split.className = 'contact-modal-grid';
 dl.before(split);
 split.append(dl);
 const mapWrap = document.createElement('div');
 mapWrap.innerHTML = mapPreviewMarkup();
 split.append(mapWrap.firstElementChild);
 trapContactFocus(panel);
}
 function openContact(src){
 if(document.querySelector('.rk-cm'))return;
 motion.contactMorph(src, prepareContact);
}
if (!location.pathname.endsWith('/contacts/')) {
 document.addEventListener('click', ev => {
  const link = ev.target.closest('a[href="/contacts/"], a[href="/en/contacts/"]');
  if (!link || ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
  ev.preventDefault();
  if (matchMedia('(max-width: 850px)').matches) {
   const touchBtn = document.querySelector('.touch-contact-head');
   if (touchBtn) { touchBtn.click(); return; }
  }
  openContact(link);
 });
}
const mobile=matchMedia('(max-width: 850px)');
if (location.pathname === (en ? '/en/' : '/')) {
 const wordmark = mast.querySelector('.brand .rkmark');
 if (wordmark) {
  wordmark.classList.add('is-scroll-wordmark');
  let frame = 0;
  let previous = -1;
  const syncWordmark = () => {
   frame = 0;
   if (!mobile.matches) return;
   const progress = Math.min(1, Math.max(0, (window.scrollY - 6) / 94));
   const hidden = reduce ? (progress === 0 ? 0 : 67) : progress * 67;
   if (hidden === previous) return;
   // A 67% inset ends between R and E in the original wordmark.
   wordmark.style.setProperty('--wordmark-hidden', hidden + '%');
   previous = hidden;
  };
  addEventListener('scroll', () => {
   if (mobile.matches && !frame) frame = requestAnimationFrame(syncWordmark);
  }, { passive: true });
  mobile.addEventListener('change', syncWordmark);
  addEventListener('pageshow', syncWordmark);
  syncWordmark();
 }
}
const top=mast.querySelector('.navcta');let bottom=footer.querySelector('.footrow .pill')||footer.querySelector('.footer-contact');
if(isCoopPage&&!bottom){const fl=footer.querySelector('.footbase>div')||footer;const a=document.createElement('a');a.className='pill bead footer-contact';a.href=base+'/contacts/';a.textContent=en?'Discuss a project':'Обсудить проект';fl.prepend(a);bottom=a;}
if(top){
 const envelope='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>';
 const title=en?'Contact the bureau':'Связаться с бюро',label=en?'Contact':'Связь';
 let dialog;
 function mobileContact(){
  if(!dialog){
   dialog=document.createElement('dialog');dialog.className='touch-contact-dialog home-contact';dialog.setAttribute('aria-labelledby','touch-contact-title');
   dialog.innerHTML='<div class="touch-contact-sheet"><form method="dialog"><button aria-label="'+(en?'Close':'Закрыть')+'" autofocus>×</button></form><h2 id="touch-contact-title">'+contactTitle+'</h2><p>'+contactIntro+'</p><div class="touch-contact-links"><a href="mailto:info@reika.black">info@reika.black</a><a href="tel:+74951203116">+7 (495) 120-31-16</a></div>'+mapPreviewMarkup()+'<div class="netstrip"><strong>'+(en?'Social channels':'Соцсети')+'</strong><div>'+socialButtonsMarkup()+'</div><span role="status" class="net-status"></span></div></div>';
   const links = dialog.querySelector('.touch-contact-links');
   if (bureauAddress) links.append(bureauAddress.cloneNode(true));
   dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
   document.body.append(dialog);
  }
  if(!dialog.open)dialog.showModal();
 }
 function control(kind){
  const b=document.createElement('button');b.type='button';b.className='touch-contact touch-contact-'+kind;b.setAttribute('aria-label',title);b.setAttribute('aria-haspopup','dialog');b.innerHTML=envelope+(kind==='footer'?'<span>'+label+'</span>':'');
  b.addEventListener('click',mobileContact);return b;
 }
 const head=control('head'),fab=homeContact?control('fab'):null,foot=homeContact?control('footer'):null,footLinks=footer.querySelector('.footbase>div');
 top.after(head);if(foot&&footLinks)footLinks.prepend(foot);if(fab)document.body.append(fab);
 let inFooter=false,contactMode='',screenSignature='',flight=null,arrival=null;
 function clearJourney(){flight?.remove();flight=null;arrival?.cancel();arrival=null}
 function spring(b,angle){
  if(reduce)return;
  const icon=b.querySelector('svg');if(!icon?.animate)return;
  arrival=icon.animate([
   {transform:'translateY(4px) rotate('+angle+'deg) scale(.75)',opacity:.5},
   {transform:'translateY(-3px) rotate('+(-angle/3)+'deg) scale(1.13)',opacity:1,offset:.65},
   {transform:'translateY(0) rotate(0) scale(1)',opacity:1}
  ],{duration:390,easing:'cubic-bezier(.2,.7,.35,1)'});
 }
 function glide(from,to){
  const a=from.getBoundingClientRect(),target=to.querySelector('svg'),b=target.getBoundingClientRect();
  const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
  const ghost=document.createElement('span');ghost.className='touch-contact-flight';ghost.innerHTML=envelope;
  ghost.setAttribute('aria-hidden','true');ghost.style.left=a.left+'px';ghost.style.top=a.top+'px';document.body.append(ghost);flight=ghost;
  arrival=target.animate([{opacity:0},{opacity:0,offset:.72},{opacity:1}],{duration:460,easing:'ease-out'});
  const path=ghost.animate([
   {transform:'translate(0,0) rotate(0) scale(1)'},
   {transform:`translate(${dx*.56}px,${dy*.56-26}px) rotate(-19deg) scale(.87)`,offset:.53},
   {transform:`translate(${dx}px,${dy}px) rotate(0) scale(.38)`,opacity:0}
  ],{duration:460,easing:'cubic-bezier(.16,.72,.26,1)'});
  path.onfinish=()=>{ghost.remove();if(flight===ghost){flight=null;spring(to,8)}};
 }
 const sync=()=>{
  if(!mobile.matches||!fab)return;
  const vv=window.visualViewport,vTop=vv?.offsetTop||0,vEnd=vTop+(vv?.height||innerHeight),r=foot.getBoundingClientRect();
  const atTop=window.scrollY<=6,band=inFooter?30:0;
  inFooter=r.top>=mast.getBoundingClientRect().bottom+6&&r.bottom<=vEnd-12+band;
  const next=atTop?'head':inFooter?'footer':'corner',signature=[innerWidth,Math.round(vv?.height||innerHeight),Math.round(vTop)].join(':');
  const resized=screenSignature&&screenSignature!==signature;
  screenSignature=signature;
  if(resized)clearJourney();
  fab.style.setProperty('--visual-bottom', Math.max(0,innerHeight-vEnd)+'px');
  fab.style.setProperty('--visual-right', Math.max(0,innerWidth-((vv?.width||innerWidth)+(vv?.offsetLeft||0)))+'px');
  if(next!==contactMode){
   clearJourney();
   head.classList.toggle('touch-head-away',next!=='head');head.tabIndex=next==='head'?0:-1;
   fab.classList.toggle('touch-fab-active',next==='corner');fab.tabIndex=next==='corner'?0:-1;
   if(contactMode&&!resized&&!reduce){
    if(contactMode==='corner'&&next==='footer')glide(fab,foot);
    else spring(next==='head'?head:next==='corner'?fab:foot,next==='corner'?-17:10);
   }
   contactMode=next;
  }
 };
 let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})}
 if(fab){addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('pageshow',schedule);window.visualViewport?.addEventListener('resize',schedule,{passive:true});window.visualViewport?.addEventListener('scroll',schedule,{passive:true});new ResizeObserver(schedule).observe(footer)}
 if(reduce||!homeContact){
  for(const el of [top,bottom].filter(Boolean))el.addEventListener('click',ev=>{ev.preventDefault();openContact(el)});
  if(!reduce){
   motion.beads(top,{color:'#40313D',gap:7,lift:1.03});
   if(bottom&&bottom.classList.contains('bead'))motion.beads(bottom,{color:'#d1e34b',gap:7,lift:1.03});
  }
 }
 function startDesktop(){
  if(!homeContact||!bottom||mobile.matches||reduce||!top.isConnected)return;
  function dock(fallback,kind){const d=document.createElement('span');d.className='rk-dock motion-dock motion-'+kind;const slot=document.createElement('span');slot.className='rk-slot rk-slot-'+kind;slot.setAttribute('aria-hidden','true');slot.textContent=kind==='h'?(en?'Discuss a project':'Обсудить проект'):(!en&&document.body.classList.contains('ff')?'Обсудить проект':label);fallback.replaceWith(d);d.append(slot);return {dock:d,slot}}
  const h=dock(top,'h'),f=dock(bottom,'f');motion.scrollCTA({getHeader:()=>h,dockF:f.dock,slotF:f.slot,onClick:(mode,btn)=>openContact(btn)});
 }
 mobile.addEventListener('change',()=>{if(!mobile.matches){if(dialog?.open)dialog.close();clearJourney();contactMode='';screenSignature='';inFooter=false}startDesktop();schedule()});startDesktop();sync();
 if(new URLSearchParams(location.search).has('contact')){
  const cleanUrl=location.pathname+location.hash;
  try{history.replaceState(null,'',cleanUrl)}catch{}
  setTimeout(()=>{if(mobile.matches)mobileContact();else openContact(top)},120);
 }
}
const d=footer.querySelector('.rk-fdot'),letter=footer.querySelector('.letter-i');
if(!d||!letter||reduce)return;
    const end = () => d.classList.remove('jump'); d.addEventListener('animationend', end);
    let armed = true, count = 0, busy = false;
    const hopTrip = () => {
      const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
      const dr = d.getBoundingClientRect(), ir = letter.getBoundingClientRect();
      const fs = Math.max(ir.height / z, 80);
      const dx = ((ir.left + ir.width / 2) - (dr.left + dr.width / 2)) / z;
      const land = ((ir.top - dr.bottom) / z) - Math.max(8, (dr.height / z) * 0.2), g = fs * 16;
      const P = [[0, 0], [dx * 0.2, 0], [dx * 0.55, 0], [dx, land]];
      const rise = [fs * 0.1, fs * 0.24, fs * 0.2];
      const mk = (from, to, r) => { const top = Math.min(from[1], to[1]) - r; const tu = Math.sqrt(2 * (from[1] - top) / g), td = Math.sqrt(2 * (to[1] - top) / g); return { from, to, top, tu, td, T: tu + td }; };
      const go = [0, 1, 2].map(k => mk(P[k], P[k + 1], rise[k]));
      const back = [2, 1, 0].map(k => mk(P[k + 1], P[k], rise[k]));
      const SQ = 0.09, PAUSE = 0.35;
      const seq = []; const add = hs => hs.forEach(h => { seq.push({ t: 'sq', dur: SQ, at: h.from }); seq.push({ t: 'air', dur: h.T, h }); });
      add(go); seq.push({ t: 'sq', dur: SQ * 1.4, at: P[3] }); seq.push({ t: 'rest', dur: PAUSE, at: P[3] });
      add(back); seq.push({ t: 'sq', dur: SQ * 1.4, at: P[0] });
      busy = true; let i = 0, t0 = performance.now();
      const put = (x, y, sx, sy) => { d.style.transform = `translate(${x}px, ${y}px) scale(${sx}, ${sy})`; };
      const frame = now => {
        let seg = seq[i], t = (now - t0) / 1000;
        while (seg && t >= seg.dur) { t -= seg.dur; t0 += seg.dur * 1000; seg = seq[++i]; }
        if (!seg) { d.style.transform = ''; busy = false; return; }
        const p = t / seg.dur;
        if (seg.t === 'sq') { const k = Math.sin(p * Math.PI); put(seg.at[0], seg.at[1], 1 + 0.24 * k, 1 - 0.26 * k); }
        else if (seg.t === 'rest') put(seg.at[0], seg.at[1], 1, 1);
        else {
          const h = seg.h, x = h.from[0] + (h.to[0] - h.from[0]) * p;
          let y, vy;
          if (t < h.tu) { const u = h.tu - t; y = h.top + 0.5 * g * u * u; vy = -g * u; } else { const u = t - h.tu; y = h.top + 0.5 * g * u * u; vy = g * u; }
          const st = Math.min(0.14, Math.abs(vy) / (g * 0.6) * 0.14);
          put(x, y, 1 - st * 0.6, 1 + st);
        }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio >= .98 && armed && !busy) {
        armed = false; count++;
        if (count % 3 === 0) { hopTrip(); return; }
        d.classList.remove('jump'); void d.offsetWidth; d.classList.add('jump'); setTimeout(() => d.classList.toggle('alt'), 430);
      }
      else if (!e.isIntersecting) armed = true;
    }, { threshold: [0,.98] });
    io.observe(d.parentElement);
})();
