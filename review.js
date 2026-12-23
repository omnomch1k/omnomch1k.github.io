// Add paintable inline labels without changing the link or button hit area.
function markPageActions(root) {
  root.querySelectorAll('a[href], button').forEach(control => {
    if (control.matches('p a, .round, .geo-place, .chips button, [data-filter], [data-topic], .pill, .atlas-citychip, [data-net], .star, .issue-toggle, .person-toggle, [data-no-marker]') ||
        control.querySelector('.page-marker-label, img, .pic, .issue-img, h2, h3, h4')) return;
    for (const node of [...control.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
      const label = document.createElement('span');
      const text = document.createElement('span');
      label.className = 'page-marker-label';
      text.className = 'page-marker-text';
      node.replaceWith(label);
      text.append(node);
      label.append(text);
    }
  });
}
const reikaEN=document.documentElement.lang==='en';
(()=>{'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const playOnce=(el,cls)=>{if(!el||el.classList.contains(cls))return;el.classList.add(cls)};
all('.star').forEach(star=>{
 const drawn=star.querySelector('.star-drawn');
 star.addEventListener('pointerenter',()=>{if(!star.classList.contains('tw'))playOnce(star,'is-swaying')});
 star.addEventListener('click',()=>{star.classList.remove('is-swaying','tw');void star.offsetWidth;star.classList.add('tw')});
 (drawn||star).addEventListener('animationend',e=>{
  if(e.animationName==='rk-star-sway')star.classList.remove('is-swaying');
  if(e.animationName==='rk-star-spin')star.classList.remove('tw');
 });
});
all('.rk-sym--colon').forEach(c=>{
 const balls=c.querySelectorAll('i'),last=balls[balls.length-1];
 const go=()=>{if(!c.classList.contains('is-hopping'))c.classList.add('is-hopping')};
 c.addEventListener('pointerenter',go);
 c.addEventListener('click',()=>{c.classList.remove('is-hopping');void c.offsetWidth;c.classList.add('is-hopping')});
 if(last)last.addEventListener('animationend',()=>c.classList.remove('is-hopping'));
});
all('.rk-sym:not(.rk-sym--colon), .footer-heart').forEach(sym=>{
 sym.addEventListener('pointerenter',()=>{if(!sym.classList.contains('is-popping'))playOnce(sym,'is-wiggling')});
 sym.addEventListener('click',e=>{if(!sym.closest('a,button'))e.stopPropagation();sym.classList.remove('is-wiggling','is-popping');void sym.offsetWidth;sym.classList.add('is-popping')});
 sym.addEventListener('animationend',e=>{
  if(e.animationName==='rk-sym-wiggle'||e.animationName==='rk-heart-beat')sym.classList.remove('is-wiggling');
  else sym.classList.remove('is-popping');
 });
});
all('.pc').forEach(card=>{
 const star=card.querySelector('.rk-sym-award');
 if(star)card.addEventListener('pointerenter',()=>{if(!star.classList.contains('is-popping'))playOnce(star,'is-wiggling')});
});
/* Focus dots stay calm (no bounce on hover per 14.12 review) */
all('.journey-step, .coop-hub-core').forEach(box=>{
 const dot=box.querySelector('.journey-dot, i');
 if(!dot)return;
 box.addEventListener('pointerenter',()=>playOnce(dot,'is-bouncing'));
 dot.addEventListener('animationend',()=>dot.classList.remove('is-bouncing'));
});
all('.ed-tab').forEach(tab=>{
 const dot=tab.querySelector('.ed-tab-meta i');
 if(!dot)return;
 tab.addEventListener('pointerenter',()=>playOnce(dot,'is-bouncing'));
 dot.addEventListener('animationend',()=>dot.classList.remove('is-bouncing'));
});
all('.brand').forEach(brand=>{
 const dot=brand.querySelector('i[data-wordmark-dot]');
 if(!dot)return;
 brand.addEventListener('pointerenter',()=>playOnce(dot,'is-bouncing'));
 dot.addEventListener('animationend',()=>dot.classList.remove('is-bouncing'));
});
all('.foot.big .dot-home').forEach(home=>{
 const dot=home.querySelector('.rk-fdot');if(!dot)return;
 const moods=['','alt','lilac'];let step=0,landTimer=0;
 const nextColor=()=>{step=(step+1)%moods.length;dot.classList.remove('alt','lilac');if(moods[step])dot.classList.add(moods[step])};
 const trigger=(force)=>{
  if(!force&&dot.classList.contains('jump'))return;
  clearTimeout(landTimer);
  /* Violet/lilac dot switches color calmly without jumping (per 14.12 review) */
  if(moods[step]==='lilac'){
   dot.classList.remove('jump');
   nextColor();
   return;
  }
  if(force){dot.classList.remove('jump');void dot.offsetWidth;}
  dot.classList.add('jump');
  landTimer=setTimeout(nextColor,735);
 };
 home.addEventListener('pointerenter',()=>trigger(false));
 home.addEventListener('click',()=>trigger(true));
 dot.addEventListener('animationend',()=>dot.classList.remove('jump'));
});
all('.hero-point, .heroey i, .motion-demo-dot').forEach(dot=>{dot.addEventListener('pointerenter',()=>playOnce(dot,'is-bouncing'));dot.addEventListener('click',()=>{dot.classList.remove('is-bouncing');void dot.offsetWidth;dot.classList.add('is-bouncing')});dot.addEventListener('animationend',()=>dot.classList.remove('is-bouncing'))});
const choice=all('[data-choice]');function setChoice(){if(!choice.length)return;const hash=location.hash.slice(1);const key=choice.some(a=>a.dataset.choice===hash)?hash:'project';for(const a of choice){let active=a.dataset.choice===key;a.classList.toggle('selected',active);if(active)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');document.getElementById(a.dataset.choice).hidden=!active}}
if(choice.length){choice.forEach(a=>a.onclick=e=>{e.preventDefault();history.pushState(null,'',a.hash);setChoice();if(matchMedia('(max-width:850px)').matches)document.getElementById(a.dataset.choice).scrollIntoView({block:'nearest'})});addEventListener('popstate',setChoice);addEventListener('hashchange',setChoice);setChoice()}
 if($('#atlas-data')){
 const cards=all('[data-key]'),items=JSON.parse($('#atlas-data').textContent),input=$('#prsearch'),states=new URLSearchParams(location.search);
 const proof=JSON.parse($('#atlas-proof').textContent);let type=states.get('type')||'',activeTag=states.get('tag')||'',city=reikaEN?'Balashikha':'Балашиха';input.value=states.get('q')||'';
 const towns=[['Балашиха','Balashikha'],['Красногорск','Krasnogorsk'],['Щёлково','Shchyolkovo'],['Котельники','Kotelniki'],['Фрязино','Fryazino'],['Гребнево','Grebnevo']];const requested=towns.find(t=>t[1].toLowerCase()===states.get('place'));if(requested)city=requested[+reikaEN];const norm=s=>s.toLowerCase().replaceAll('ё','е').trim();
 const create=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
 const num=(n)=>n+' '+(n%10===1&&n%100!==11?'проект':n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?'проекта':'проектов');
 const tagBar=create('div','','active-tag-bar');tagBar.hidden=true;$('#grid').before(tagBar);
 function render(write=false){
  const normTag=norm(activeTag);
  let ids=new Set;for(const c of cards){let genres=[c.dataset.category];if(['yablonevy-skver','avtogorodok'].includes(c.dataset.key))genres.push('спортхабы');if(c.dataset.key==='schelkovo-park')genres.push('концепции');const tagMatch=!normTag||(c.dataset.tags||'').includes('|'+normTag+'|');c.hidden=!((!type||genres.includes(type))&&tagMatch&&norm(c.dataset.search).includes(norm(input.value)));if(!c.hidden)ids.add(c.dataset.key)}
  $('#empty').hidden=ids.size>0;all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===type&&!normTag)));
  all('[data-tag-link]').forEach(a=>a.classList.toggle('is-active',Boolean(normTag)&&norm(a.dataset.tagLink)===normTag));
  tagBar.hidden=!activeTag;tagBar.replaceChildren();
  if(activeTag){tagBar.append(create('span',reikaEN?'Filtered by tag:':'Фильтр по тегу:'));const clr=create('button',activeTag+' ×');clr.type='button';clr.setAttribute('data-no-marker','');clr.onclick=()=>{activeTag='';render(true)};tagBar.append(clr)}
  const found=items.filter(p=>ids.has(p.id)),groups=new Map;for(const p of found){if(!groups.has(p.city))groups.set(p.city,[]);groups.get(p.city).push(p)}
  if(!groups.has(city))city=groups.keys().next().value||'';
  all('[data-geo-city]').forEach(b=>{b.hidden=!groups.has(b.dataset.geoCity);b.setAttribute('aria-pressed',String(b.dataset.geoCity===city))});
  const links=$('#atlas-links'),oldFocus=links.contains(document.activeElement)?document.activeElement.dataset.city:null;links.replaceChildren();
  for(const [name,group] of groups){const btn=create('button',name,'atlas-citychip');btn.append(create('small',String(group.length)));btn.dataset.city=name;btn.setAttribute('aria-label',name+', '+(reikaEN?group.length+' projects':num(group.length)));btn.setAttribute('aria-pressed',String(city===name));btn.onclick=()=>pick(name);links.append(btn);if(oldFocus===name)btn.focus({preventScroll:true})}
  const group=groups.get(city)||[],ex=group.map(p=>proof[p.id]).find(Boolean);
  $('#proof-figure').hidden=!ex;
  if(ex){$('#proof-img').src='/assets/'+ex[4];$('#proof-img').alt=ex[5];$('#proof-cap').textContent=ex[5]}
  $('#proof-place').textContent=ex?ex[0]+' · '+ex[1]:city||(reikaEN?'Project locations':'География проектов');
  $('#proof-title').textContent=ex?ex[2]:city?(reikaEN?'Projects here':'Проекты в городе'):(reikaEN?'No projects on the map':'Нет проектов на карте');
  $('#proof-copy').textContent=ex?ex[3]:city&&reikaEN?'Choose a project below. A seasonal case study is not yet available for this selection.':!city&&reikaEN?'No locations match this selection. Change the filter or look at the catalogue below.':city?'Здесь отмечены работы бюро. Сезонные решения для этих объектов пока не описаны в каталоге.':'У выбранных проектов пока не указано местоположение либо нет совпадений. Можно изменить фильтр или посмотреть каталог ниже.';
  const list=$('#atlas-list');list.replaceChildren();
  for(const p of group){const link=create('a',p.name,'atlas-case');link.href=p.url;link.append(create('b','↗'));list.append(link)}
  markPageActions(links);markPageActions(list);
  if(write){const u=new URL(location);if(type)u.searchParams.set('type',type);else u.searchParams.delete('type');if(activeTag)u.searchParams.set('tag',activeTag);else u.searchParams.delete('tag');if(input.value)u.searchParams.set('q',input.value);else u.searchParams.delete('q');history.replaceState(null,'',u)}
 }
 function pick(name){city=name;const u=new URL(location);u.searchParams.set('place',towns.find(t=>t.includes(name))[1].toLowerCase());history.replaceState(null,'',u);render()}
 all('[data-geo-city]').forEach(b=>b.onclick=()=>pick(b.dataset.geoCity));input.oninput=()=>render(true);all('[data-filter]').forEach(b=>b.onclick=()=>{type=b.dataset.filter;activeTag='';render(true)});
 all('[data-tag-link]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();activeTag=norm(activeTag)===norm(a.dataset.tagLink)?'':a.dataset.tagLink;type='';render(true);$('#catalogue')?.scrollIntoView({behavior:'smooth',block:'start'})}));
 render();
}
const mail=$('#email');if(mail){const subjects={project:'Проект территории',product:'Дизайн изделия',together:'Совместный проект',science:'Исследование или экспертиза',residents:'О моём месте',career:'Работа или стажировка'};const english={project:'Public space design',product:'Product design',together:'Collaboration',science:'Research',residents:'My neighbourhood',career:'Work and internships'};const subject=(reikaEN?english:subjects)[new URLSearchParams(location.search).get('topic')];if(subject)mail.href+='?subject='+encodeURIComponent(subject);$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(mail.textContent);$('#copied').textContent=reikaEN?'Copied':'Скопировано'}catch{const r=document.createRange();r.selectNodeContents(mail);const s=getSelection();s.removeAllRanges();s.addRange(r);$('#copied').textContent=reikaEN?'Address selected':'Адрес выделен'}}}
})();
if(document.getElementById('messengers'))fetch('/contact-channels.json').then(r=>r.json()).then(c=>{const holder=document.getElementById('messengers'), allowed={telegram:['t.me','Telegram'],whatsapp:['wa.me','WhatsApp'],max:['max.ru','MAX'],vk:['vk.com','ВКонтакте']};for(const k of Object.keys(allowed)){if(!c[k])continue;const u=new URL(c[k]);if(u.protocol!=='https:'||u.hostname!==allowed[k][0])continue;const a=document.createElement('a');a.textContent=allowed[k][1];a.href=u.href;a.className='line';holder.append(a)}}).catch(()=>{});
;(()=>{
 const d=document.querySelector('.labindex');if(d){const reveal=()=>{const el=document.getElementById(location.hash.slice(1));if(el&&el.tagName==='DETAILS'){el.open=true;el.scrollIntoView({block:'start'})}};d.closest('main').addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){const el=document.getElementById(a.hash.slice(1));if(el?.tagName==='DETAILS')el.open=true}});addEventListener('hashchange',reveal);if(location.hash)reveal()}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-net]');if(b){b.closest('.netstrip').querySelector('.net-status').textContent=b.dataset.net+(reikaEN?': profile link coming soon.':': ссылка на профиль пока не добавлена.')}});
 const t=document.getElementById('draft-source');if(!t)return;
 const key='reika:article:v1:'+t.dataset.draft,st=document.getElementById('draft-state');try{const x=localStorage.getItem(key);if(x!==null){t.value=x;st.textContent='Восстановлен твой текст из этого браузера.'}}catch{}
 t.addEventListener('input',()=>{try{localStorage.setItem(key,t.value);st.textContent='Сохранено в этом браузере.'}catch{st.textContent='Скачай текст: сохранение в браузере недоступно.'}});
 document.querySelector('[data-export]').onclick=()=>{const u=URL.createObjectURL(new Blob([t.value],{type:'text/markdown;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='reika-'+t.dataset.draft+'.md';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)};
})();

// Keep the corresponding route, query and fragment when switching language.
{
  const locale = document.querySelector('.locale');
  const current = locale?.querySelector('.locale-current');
  const alternate = locale?.querySelector('.locale-other');
  if (current && alternate) {
    const base = alternate.href;
    const sync = () => {
      const target = new URL(base);
      target.search = location.search;
      target.hash = location.hash;
      alternate.href = target.href;
    };
    sync();
    for (const event of ['focus', 'pointerenter', 'contextmenu', 'click']) {
      alternate.addEventListener(event, sync);
    }
    addEventListener('hashchange', sync);

    let hover = false;
    let pinned = false;
    const setOpen = open => {
      locale.dataset.open = String(open);
      current.setAttribute('aria-expanded', String(open));
    };
    const close = () => {
      pinned = false;
      setOpen(false);
    };
    setOpen(false);
    locale.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      hover = true;
      setOpen(true);
    });
    locale.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      hover = false;
      if (!pinned && document.activeElement !== alternate) close();
    });
    current.addEventListener('click', () => {
      pinned = !pinned;
      setOpen(pinned);
    });
    locale.addEventListener('focusout', event => {
      if (!locale.contains(event.relatedTarget) && !hover) close();
    });
    locale.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || locale.dataset.open !== 'true') return;
      event.preventDefault();
      current.focus();
      close();
    });
    document.addEventListener('pointerdown', event => {
      if (!locale.contains(event.target)) close();
    });
  }
}

// The masterplan is also available at its original resolution on a phone.
;(()=>{
 if(!document.body.classList.contains('legacy'))return;
 const main=document.querySelector('#root main');if(!main)return;
 function install(){
  const panel=main.querySelector('div[style*="width:850px"][style*="height:560px"][style*="/park/scheme-"]');
  if(!panel)return;
  const link=document.createElement('a');link.className='mobile-plan-open';link.target='_blank';link.rel='noopener';link.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8 4H4v4m12-4h4v4m0 8v4h-4m-8 0H4v-4"/></svg>Открыть крупнее';
  const update=()=>{const path=panel.getAttribute('style')?.match(/\/assets\/park\/scheme-[\w-]+\.jpg/)?.[0];if(path){link.href=path;if(!panel.contains(link))panel.append(link)}};
  update();new MutationObserver(update).observe(panel,{attributes:true,attributeFilter:['style']});
 }
 if(document.readyState==='complete')install();else addEventListener('load',install,{once:true});
})();

document.querySelectorAll('[data-people-grid]').forEach(grid => {
  const shuffle = () => {
    const cards = [...grid.children];
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    cards.forEach(card => grid.append(card));
  };
  shuffle();
  const btn = grid.closest('section')?.querySelector('[data-team-shuffle]');
  if (btn) btn.addEventListener('click', shuffle);
});

document.querySelectorAll('.person-card, .issue-reveal-card').forEach(card => {
  const button = card.querySelector('.person-toggle, .issue-toggle');
  let pinned = false;
  const show = open => {
    card.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') show(true);
  });
  card.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !pinned) show(false);
  });
  button.addEventListener('click', () => {
    pinned = !pinned;
    show(pinned);
  });
  card.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      pinned = false;
      show(false);
    }
  });
});

const homeFooter = document.querySelector('.foot.big');
const siteHeader = document.querySelector('.mast');
if (homeFooter && siteHeader) {
  const measureHeader = () => {
    homeFooter.style.setProperty('--footer-header-height', siteHeader.getBoundingClientRect().height + 'px');
  };
  measureHeader();
  new ResizeObserver(measureHeader).observe(siteHeader);
}

const editorialShelf = document.querySelector('[data-editorial-shelf]');
if (editorialShelf) {
  const search = editorialShelf.querySelector('#editorial-search');
  const topics = [...editorialShelf.querySelectorAll('[data-topic]')];
  const entries = [...editorialShelf.querySelectorAll('[data-editorial-topic]')];
  const empty = editorialShelf.querySelector('.editorial-empty');
  const normalize = text => text.toLocaleLowerCase().replaceAll('ё', 'е').trim();
  const indexed = entries.map(item => normalize(item.textContent + " " + item.dataset.editorialKeywords));
  let topic = '';
  const grid = editorialShelf.querySelector('.editorial-bento');
  const filter = () => {
    const q = normalize(search.value);
    const words = q ? q.split(/\s+/) : [];
    const active = topic !== '' || words.length > 0;
    if (grid) grid.classList.toggle('is-filtered', active);
    entries.forEach((item, i) => {
      item.hidden = (topic !== '' && item.dataset.editorialTopic !== topic)
        || words.some(word => !indexed[i].includes(word));
    });
    empty.hidden = entries.some(item => !item.hidden);
  };
  search.addEventListener('input', filter);
  for (const button of topics) {
    button.addEventListener('click', () => {
      topic = button.dataset.topic;
      for (const item of topics) item.setAttribute('aria-pressed', String(item === button));
      filter();
    });
  }
  const applyBlogTag = tag => {
    const match = topics.find(b => normalize(b.dataset.topic) === normalize(tag));
    if (match) {
      topic = match.dataset.topic;
      search.value = '';
      for (const item of topics) item.setAttribute('aria-pressed', String(item === match));
    } else {
      topic = '';
      for (const item of topics) item.setAttribute('aria-pressed', String(item.dataset.topic === ''));
      search.value = tag;
    }
    filter();
  };
  const initBlogTag = new URLSearchParams(location.search).get('tag');
  if (initBlogTag) applyBlogTag(initBlogTag);
  editorialShelf.querySelectorAll('[data-blog-tag]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    applyBlogTag(a.dataset.blogTag);
    editorialShelf.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

const pageActions = document.querySelector('main');
if (pageActions) {
  if (document.body.classList.contains('edition')) markPageActions(pageActions);

  // Touch devices do not consistently show :active until the tap is released.
  let pressedAction;
  const clearPress = () => {
    if (!pressedAction) return;
    pressedAction.classList.remove('page-marker-pressed');
    pressedAction = undefined;
  };
  pageActions.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch') return;
    const action = event.target.closest('a[href], button');
    if (!action || action.matches('.round')) return;
    clearPress();
    pressedAction = action;
    pressedAction.classList.add('page-marker-pressed');
  });
  pageActions.addEventListener('pointerup', clearPress);
  pageActions.addEventListener('pointercancel', clearPress);
}

/* Cookie consent banner (mandatory per legal review 02.12.2026) */
(() => {
  const KEY = 'rk_cookie_consent_v1';
  try { if (localStorage.getItem(KEY) === '1') return; } catch {}
  const en = document.documentElement.lang === 'en';
  const banner = document.createElement('aside');
  banner.className = 'rk-cookie';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', en ? 'Cookie notice' : 'Уведомление о файлах cookie');
  const href = en ? '/en/privacy/' : '/privacy/';
  banner.innerHTML = en
    ? `<p>We use cookies and Yandex Metrica analytics to keep the site running smoothly. <a href="${href}">Privacy &amp; cookie policy</a></p><button type="button" data-no-marker>Got it</button>`
    : `<p>Мы используем файлы cookie и Яндекс.Метрику, чтобы сайт работал корректно. <a href="${href}">Политика конфиденциальности</a></p><button type="button" data-no-marker>Принять</button>`;
  banner.querySelector('button').addEventListener('click', () => {
    try { localStorage.setItem(KEY, '1'); } catch {}
    banner.remove();
  });
  document.body.append(banner);
})();

/* Header 3-color bar live scroll progress (Recording 9 with Lia) */
(() => {
  const bar = document.querySelector('.mast .bar');
  if (!bar) return;
  let raf = 0;
  const sync = () => {
    raf = 0;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.setProperty('--scroll-pct', (18 + ratio * 82).toFixed(2) + '%');
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(sync); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  sync();
})();

/* Hero automatic crossfade slideshow (no arrows, dynamic caption link) */
(() => {
  const hero = document.querySelector('.hero[data-hero-slideshow]');
  if (!hero) return;
  const imgs = [...hero.querySelectorAll('[data-slide-img]')];
  const pips = [...hero.querySelectorAll('[data-slide-pip]')];
  const caption = hero.querySelector('.herobase a.caption');
  if (imgs.length < 2) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let idx = 0, timer = 0, paused = false;
  const show = (next) => {
    idx = (next + imgs.length) % imgs.length;
    imgs.forEach((im, i) => im.classList.toggle('is-active', i === idx));
    pips.forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
    if (caption) {
      const capText = imgs[idx].dataset.slideCaption;
      const capHref = imgs[idx].dataset.slideHref;
      if (capHref) caption.href = capHref;
      if (capText) {
        const txtNode = caption.querySelector('.page-marker-text');
        if (txtNode) {
          txtNode.textContent = capText + ' ';
        } else {
          const first = [...caption.childNodes].find(n => n.nodeType === Node.TEXT_NODE);
          if (first) first.textContent = capText + ' ';
        }
      }
    }
  };
  pips.forEach((btn, i) => btn.addEventListener('click', () => { show(i); restart(); }));
  // Manual prev/next arrows ONLY inside project pages, NOT Homepage hero (Call 20.12.2026)
  const isProjectHero = Boolean(document.body.classList.contains('legacy') || hero.closest('.shgp-hero-sec, [data-project-hero]'));
  if (isProjectHero && !hero.querySelector('.hero-nav-arrows')) {
    const nav = document.createElement('div');
    nav.className = 'hero-nav-arrows';
    const svgL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>';
    const svgR = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
    nav.innerHTML = `<button type="button" class="hero-nav-btn" data-hero-prev aria-label="Предыдущий кадр" data-no-marker>${svgL}</button>`
                  + `<button type="button" class="hero-nav-btn" data-hero-next aria-label="Следующий кадр" data-no-marker>${svgR}</button>`;
    hero.appendChild(nav);
    nav.querySelector('[data-hero-prev]').addEventListener('click', () => { show(idx - 1); restart(); });
    nav.querySelector('[data-hero-next]').addEventListener('click', () => { show(idx + 1); restart(); });
  }
  // ShGP Hero Визуализация / Реализация mode switcher (22.12.2026)
  const modeBtns = [...document.querySelectorAll('[data-hero-mode]')];
  if (modeBtns.length) {
    const allModeImgs = [...hero.querySelectorAll('[data-mode]')];
    const switchMode = mode => {
      modeBtns.forEach(b => {
        const active = b.dataset.heroMode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      const visible = [];
      allModeImgs.forEach(im => {
        const match = im.dataset.mode === mode;
        im.hidden = !match;
        im.classList.toggle('is-active', false);
        if (match) visible.push(im);
      });
      if (visible[0]) visible[0].classList.add('is-active');
      imgs.length = 0;
      imgs.push(...visible);
      idx = 0;
      pips.forEach((p, i) => {
        p.hidden = i >= visible.length;
        p.setAttribute('aria-selected', String(i === 0));
      });
      restart();
    };
    modeBtns.forEach(b => b.addEventListener('click', () => switchMode(b.dataset.heroMode)));
  }
  const heroStar = hero.querySelector('.star');
  if (heroStar) {
    heroStar.addEventListener('click', () => {
      let next = idx;
      while (next === idx) next = Math.floor(Math.random() * imgs.length);
      show(next);
      restart();
    });
  }
  const restart = () => {
    clearInterval(timer);
    if (!reduce && !paused) timer = setInterval(() => show(idx + 1), 5500);
  };
  hero.addEventListener('pointerenter', () => { paused = true; clearInterval(timer); });
  hero.addEventListener('pointerleave', () => { paused = false; restart(); });
  restart();
})();

/* Home Editorial interactive spread + Kartoteka rail switcher */
(() => {
  const spread = document.querySelector('[data-editorial-spread]');
  if (!spread) return;
  const panels = [...spread.querySelectorAll('[data-spread-panel]')];
  const tabs = [...spread.querySelectorAll('[data-spread-tab]')];
  const counter = spread.querySelector('[data-spread-count]');
  const prev = spread.querySelector('[data-spread-prev]');
  const next = spread.querySelector('[data-spread-next]');
  const tabsWrap = spread.querySelector('.ed-tabs');
  const total = tabs.length;
  let cur = 0, timer = null, paused = false;
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const activate = idx => {
    cur = (idx + total) % total;
    panels.forEach((p, i) => { p.hidden = i !== cur; });
    tabs.forEach((t, i) => { t.setAttribute('aria-selected', String(i === cur)); });
    if (tabsWrap) tabsWrap.style.setProperty('--active-tab', cur);
    if (counter) counter.textContent = `${cur + 1} / ${total}`;
  };
  const stopAuto = () => { if (timer) { clearInterval(timer); timer = null; } };
  const startAuto = () => {
    stopAuto();
    if (rm || total < 2) return;
    timer = setInterval(() => { if (!paused && !document.hidden) activate(cur + 1); }, 6000);
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => { activate(i); startAuto(); }));
  if (prev) prev.addEventListener('click', () => { activate(cur - 1); startAuto(); });
  if (next) next.addEventListener('click', () => { activate(cur + 1); startAuto(); });
  spread.addEventListener('pointerenter', () => { paused = true; });
  spread.addEventListener('pointerleave', () => { paused = false; });
  spread.addEventListener('focusin', () => { paused = true; });
  spread.addEventListener('focusout', () => { paused = false; });
  startAuto();
})();

/* Cooperation interactive role matcher: lights up matching steps on the timeline below */
document.querySelectorAll('[data-coop-matcher]').forEach(box=>{
 const btns=[...box.querySelectorAll('[data-coop-role]')], note=box.querySelector('.coop-matcher-note');
 const steps=[...document.querySelectorAll('.journey-step[data-step-num]')];
 const defaultNote=note?note.textContent:'';
 btns.forEach(btn=>btn.addEventListener('click',()=>{
  const role=btn.dataset.coopRole, list=(btn.dataset.steps||'').split(',').filter(Boolean);
  btns.forEach(b=>b.setAttribute('aria-pressed',b===btn?'true':'false'));
  if(note)note.textContent=btn.dataset.note||defaultNote;
  steps.forEach(st=>{
   const hit=!list.length||list.includes(st.dataset.stepNum);
   st.classList.toggle('is-match',list.length>0&&hit);
   st.classList.toggle('is-dim',list.length>0&&!hit);
   if(list.length>0&&hit){
    const dot=st.querySelector('.journey-dot');
    if(dot)playOnce(dot,'is-bouncing');
   }
  });
 }));
});

/* v24.1 · Clean highlighter links (scroll-pins / side sticks removed per 14.12 review) */
(() => {
  const footEl = document.querySelector('footer.foot');
  if (footEl && typeof markPageActions === 'function') markPageActions(footEl);
})();

/* v23.8 · Certificate / Award scan lightbox viewer (no PDF download per 14.12 review; optional news/award link only) */
(() => {
  const openAward = (btn) => {
    const title = btn.dataset.awardTitle || '';
    const sub = btn.dataset.awardSub || '';
    const img = btn.dataset.awardImg || '';
    const extUrl = btn.dataset.awardUrl || '';
    const extLabel = btn.dataset.awardUrlLabel || '';
    const projUrl = btn.dataset.awardProjUrl || '';
    const projLabel = btn.dataset.awardProjLabel || '';
    if (!img) return;
    const prev = document.querySelector('.rk-award-modal');
    if (prev) prev.remove();
    const en = document.documentElement.lang === 'en';
    const modal = document.createElement('div');
    modal.className = 'rk-award-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', title);
    const leftLink = projUrl
      ? `<a class="rk-award-pdf" href="${projUrl}" data-no-marker>${projLabel ? projLabel + ' ↗' : (en ? 'View project ↗' : 'Перейти к проекту ↗')}</a>`
      : '<span></span>';
    const rightLink = extUrl
      ? `<a class="rk-award-pdf" href="${extUrl}" target="_blank" rel="noopener noreferrer" data-no-marker>${extLabel ? extLabel + ' ↗' : (en ? 'Award page ↗' : 'О премии ↗')}</a>`
      : '';
    modal.innerHTML =
      `<div class="rk-award-card">` +
      `<div class="rk-award-head"><div><h3>${title}</h3><p>${sub}</p></div>` +
      `<button type="button" class="rk-award-close" aria-label="${en ? 'Close' : 'Закрыть'}" data-no-marker>×</button></div>` +
      `<div class="rk-award-body"><img src="${img}" alt="${title}"></div>` +
      (projUrl || extUrl ? `<div class="rk-award-foot">${leftLink}${rightLink}</div>` : '') +
      `</div>`;
    const close = () => { modal.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    modal.querySelector('.rk-award-close').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(modal);
  };
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.award-scan-btn');
    if (btn) { e.preventDefault(); openAward(btn); }
  });

  // 2-column split showcase: hover/focus switches sticky B&W->color scan, click opens lightbox
  document.querySelectorAll('[data-awards-split]').forEach(split => {
    const rows = [...split.querySelectorAll('button.aw-row[data-award-img]')];
    const preview = split.querySelector('[data-aw-preview]');
    const imgEl = split.querySelector('[data-aw-img]');
    if (!rows.length || !preview || !imgEl) return;
    const select = (btn) => {
      rows.forEach(r => r.classList.toggle('is-active', r === btn));
      imgEl.src = btn.dataset.awardImg;
      imgEl.alt = btn.dataset.awardTitle || '';
      preview.dataset.awardTitle = btn.dataset.awardTitle || '';
      preview.dataset.awardSub = btn.dataset.awardSub || '';
      preview.dataset.awardImg = btn.dataset.awardImg || '';
      preview.dataset.awardUrl = btn.dataset.awardUrl || '';
      preview.dataset.awardUrlLabel = btn.dataset.awardUrlLabel || '';
      preview.dataset.awardProjUrl = btn.dataset.awardProjUrl || '';
      preview.dataset.awardProjLabel = btn.dataset.awardProjLabel || '';
    };
    rows.forEach(btn => {
      btn.addEventListener('pointerenter', () => select(btn));
      btn.addEventListener('focus', () => select(btn));
      btn.addEventListener('click', (e) => { e.preventDefault(); select(btn); openAward(btn); });
    });
    // Scroll-triggered auto-switching disabled per Lia (Call 22.12.2026 rec14.m4a):
    // diploma switches only on hover/focus/click so it never jumps while scrolling.
  });

  // v24.1 · Cooperation 6+6 segmented partner mode switcher (core <-> unexpected collaborations & internships)
  document.querySelectorAll('[data-partner-switcher]').forEach(sec => {
    const tabs = [...sec.querySelectorAll('[data-partner-mode]')];
    const mainGrid = sec.querySelector('[data-partner-panel="main"]');
    const altGrid = sec.querySelector('[data-partner-panel="alt"]');
    if (!tabs.length || !mainGrid || !altGrid) return;
    const setMode = (mode) => {
      const showAlt = mode === 'alt';
      mainGrid.hidden = showAlt;
      altGrid.hidden = !showAlt;
      tabs.forEach(tb => {
        const on = tb.dataset.partnerMode === mode;
        tb.classList.toggle('is-active', on);
        tb.setAttribute('aria-selected', String(on));
      });
    };
    const lockPanels = () => {
      const mWas = mainGrid.hidden, aWas = altGrid.hidden;
      mainGrid.style.minHeight = ''; altGrid.style.minHeight = '';
      mainGrid.hidden = false; altGrid.hidden = false;
      const maxH = Math.max(mainGrid.offsetHeight, altGrid.offsetHeight);
      mainGrid.hidden = mWas; altGrid.hidden = aWas;
      if (maxH > 0) { mainGrid.style.minHeight = maxH + 'px'; altGrid.style.minHeight = maxH + 'px'; }
    };
    lockPanels();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lockPanels);
    let pT = null;
    window.addEventListener('resize', () => { clearTimeout(pT); pT = setTimeout(lockPanels, 140); });
    tabs.forEach(tb => tb.addEventListener('click', () => setMode(tb.dataset.partnerMode)));
    if (location.hash === '#career') setMode('alt');
    window.addEventListener('hashchange', () => { if (location.hash === '#career') setMode('alt'); });
  });

  // v24.2 · Interactive 5-stakeholder mediator infographic on /cooperation/#project
  document.querySelectorAll('[data-mediator]').forEach(wrap => {
    const nodes = [...wrap.querySelectorAll('.med-node[data-med]')];
    const lines = [...wrap.querySelectorAll('.med-line[data-med]')];
    const cap = wrap.querySelector('[data-med-caption]');
    if (!nodes.length || !cap) return;
    const def = cap.dataset.default || cap.textContent;
    const setActive = (id) => {
      wrap.classList.toggle('has-focus', Boolean(id));
      nodes.forEach(n => n.classList.toggle('is-active', n.dataset.med === id));
      lines.forEach(l => l.classList.toggle('is-active', l.dataset.med === id));
      const hit = nodes.find(n => n.dataset.med === id);
      cap.textContent = hit ? (hit.dataset.tip || def) : def;
    };
    nodes.forEach(n => {
      n.addEventListener('pointerenter', () => setActive(n.dataset.med));
      n.addEventListener('focus', () => setActive(n.dataset.med));
      n.addEventListener('click', () => setActive(n.classList.contains('is-active') ? '' : n.dataset.med));
    });
    wrap.addEventListener('pointerleave', () => setActive(''));
  });

  // v24.17 · "Сейчас в фокусе": expand detailed editorial panel with inline links on hover, click, or scroll
  document.querySelectorAll('[data-focus-v3]').forEach(sec => {
    const cards = [...sec.querySelectorAll('.f3-card[data-focus-idx]')];
    const panels = [...sec.querySelectorAll('[data-fp-panel]')];
    const tabs = [...sec.querySelectorAll('[data-fp-tab]')];
    if (!cards.length || !panels.length) return;

    let activeIdx = 0;
    let manualLock = false;

    const show = (idx) => {
      if (!cards[idx] || !panels[idx]) return;
      activeIdx = idx;
      cards.forEach((c, i) => c.classList.toggle('is-active', i === idx));
      tabs.forEach((t, i) => {
        const on = i === idx;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      panels.forEach((p, i) => {
        const on = i === idx;
        p.classList.toggle('is-active', on);
        p.hidden = !on;
      });
    };

    cards.forEach((c, i) => {
      c.addEventListener('pointerenter', () => { manualLock = true; show(i); });
      c.addEventListener('focusin', () => { manualLock = true; show(i); });
    });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { manualLock = true; show(i); });
    });
    sec.addEventListener('pointerleave', () => { manualLock = false; });

    const onScroll = () => {
      if (manualLock) return;
      const vh = window.innerHeight || 800;
      const anchor = vh * 0.42;
      let best = activeIdx;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const mid = r.top + r.height * 0.5;
        const d = Math.abs(mid - anchor);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      if (best !== activeIdx) show(best);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  });

  // v24.16 · Unified REIKA 3-color horizontal scroll rail (like mast bar & editorial) + smooth drag
  document.querySelectorAll('[data-hrail]').forEach(sec => {
    const track = sec.querySelector('[data-hrail-track]');
    const fill = sec.querySelector('[data-hrail-fill]');
    if (!track || !fill) return;
    const sync = () => {
      const max = Math.max(1, track.scrollWidth - track.clientWidth);
      const pct = Math.min(1, Math.max(0, track.scrollLeft / max));
      const base = Math.max(14, Math.min(45, (track.clientWidth / Math.max(1, track.scrollWidth)) * 100));
      fill.style.width = (base + pct * (100 - base)).toFixed(2) + '%';
      fill.style.transform = 'none';
    };
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();

    // Smooth mouse drag-to-scroll without blocking clicks
    let down = false, dragged = false, startX = 0, startLeft = 0;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; dragged = false; startX = e.clientX; startLeft = track.scrollLeft;
      track.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) dragged = true;
      if (dragged) track.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      track.classList.remove('is-dragging');
      if (dragged) {
        const stopClick = (ev) => { ev.preventDefault(); ev.stopPropagation(); };
        track.addEventListener('click', stopClick, { capture: true, once: true });
        setTimeout(() => track.removeEventListener('click', stopClick, { capture: true }), 80);
      }
    });
  });

  // v24.13 · Visualizations Contact-Sheet + Zone Photo Gallery + Clean 0px Fullscreen Lightbox
  (() => {
    const openLightbox = (items, startIdx) => {
      if (!items.length) return;
      let idx = ((startIdx % items.length) + items.length) % items.length;
      const prev = document.querySelector('.rk-photo-lb');
      if (prev) prev.remove();
      const lb = document.createElement('div');
      lb.className = 'rk-photo-lb';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.innerHTML =
        '<div class="rk-plb-top">' +
        '<span class="rk-plb-count" data-lb-count></span>' +
        '<span class="rk-plb-cap" data-lb-cap></span>' +
        '<button type="button" class="rk-plb-close" aria-label="Закрыть" data-no-marker>×</button>' +
        '</div>' +
        '<div class="rk-plb-stage"><img data-lb-img alt=""></div>' +
        '<div class="rk-plb-nav">' +
        '<button type="button" data-lb-prev data-no-marker>← Назад</button>' +
        '<button type="button" data-lb-next data-no-marker>Дальше →</button>' +
        '</div>';
      const imgEl = lb.querySelector('[data-lb-img]');
      const capEl = lb.querySelector('[data-lb-cap]');
      const cntEl = lb.querySelector('[data-lb-count]');
      const show = (i) => {
        idx = ((i % items.length) + items.length) % items.length;
        imgEl.src = items[idx].src;
        imgEl.alt = items[idx].cap || '';
        capEl.textContent = items[idx].cap || '';
        cntEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
      };
      const close = () => { lb.remove(); document.removeEventListener('keydown', onKey); };
      const onKey = (e) => {
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowRight') show(idx + 1);
        else if (e.key === 'ArrowLeft') show(idx - 1);
      };
      lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('rk-plb-stage')) close(); });
      lb.querySelector('.rk-plb-close').addEventListener('click', close);
      lb.querySelector('[data-lb-prev]').addEventListener('click', () => show(idx - 1));
      lb.querySelector('[data-lb-next]').addEventListener('click', () => show(idx + 1));
      document.addEventListener('keydown', onKey);
      document.body.appendChild(lb);
      show(idx);
    };

    // Visualizations Horizontal Card Rail -> Fullscreen Lightbox
    document.querySelectorAll('.shgp-viz-rail').forEach(rail => {
      const btns = [...rail.querySelectorAll('.shgp-viz-card-btn')];
      if (!btns.length) return;
      const items = btns.map(b => ({ src: b.dataset.lbSrc, cap: b.dataset.lbCap }));
      btns.forEach((b, i) => b.addEventListener('click', () => openLightbox(items, i)));
    });

    // Real Photo Gallery by Zones
    document.querySelectorAll('[data-park-gallery]').forEach(sec => {
      const btns = [...sec.querySelectorAll('[data-pg-zone]')];
      const figs = [...sec.querySelectorAll('[data-pg-item]')];
      const moreBtn = sec.querySelector('[data-pg-more]');
      let expanded = false;
      let activeZone = 'all';

      const apply = () => {
        let shown = 0;
        let hiddenCount = 0;
        figs.forEach(f => {
          const match = activeZone === 'all' || f.dataset.zone === activeZone;
          if (!match) {
            f.hidden = true;
            return;
          }
          if (activeZone === 'all' && !expanded && shown >= 9) {
            f.hidden = true;
            hiddenCount++;
          } else {
            f.hidden = false;
            shown++;
          }
        });
        if (moreBtn) {
          moreBtn.hidden = hiddenCount === 0;
          moreBtn.textContent = `Показать ещё фото (${hiddenCount})`;
        }
      };

      btns.forEach(b => b.addEventListener('click', () => {
        activeZone = b.dataset.pgZone || 'all';
        btns.forEach(x => {
          const on = x === b;
          x.classList.toggle('is-active', on);
          x.setAttribute('aria-pressed', String(on));
        });
        apply();
      }));

      if (moreBtn) moreBtn.addEventListener('click', () => { expanded = true; apply(); });

      figs.forEach(f => {
        const btn = f.querySelector('.pg-btn');
        if (!btn) return;
        btn.addEventListener('click', () => {
          const visible = figs.filter(x => !x.hidden).map(x => {
            const b = x.querySelector('.pg-btn');
            return { src: b.dataset.lbSrc, cap: b.dataset.lbCap };
          });
          const mySrc = btn.dataset.lbSrc;
          const idx = Math.max(0, visible.findIndex(v => v.src === mySrc));
          openLightbox(visible, idx);
        });
      });

      apply();
    });
  })();
})();


/* v24.14 · Interactive "Ткань парка" rhythm gradient */
(() => {
  const sec = document.querySelector('[data-fabric]');
  if (!sec) return;
  const cols = [...sec.querySelectorAll('[data-fb-col]')];
  const rMode = sec.querySelector('[data-fb-r-mode]');
  const rTitle = sec.querySelector('[data-fb-r-title]');
  const rDesc = sec.querySelector('[data-fb-r-desc]');
  const activate = (btn) => {
    cols.forEach((c) => c.classList.toggle('is-active', c === btn));
    if (rMode) rMode.textContent = btn.dataset.fbMode || '';
    if (rTitle) rTitle.textContent = btn.dataset.fbTitle || '';
    if (rDesc) rDesc.textContent = btn.dataset.fbDesc || '';
  };
  cols.forEach((btn) => {
    btn.addEventListener('mouseenter', () => activate(btn));
    btn.addEventListener('focus', () => activate(btn));
    btn.addEventListener('click', () => activate(btn));
  });
})();


/* v24.15 · Interactive "Проект — Реализация" before/after slider + Genplan 4-tab switcher */
(() => {
  const wrap = document.querySelector('[data-ba-slider]');
  if (wrap) {
    const stage = wrap.querySelector('[data-ba-stage]');
    const range = wrap.querySelector('[data-ba-range]');
    const imgBefore = wrap.querySelector('[data-ba-img-before]');
    const imgAfter = wrap.querySelector('[data-ba-img-after]');
    const sub = wrap.querySelector('[data-ba-sub]');
    const count = wrap.querySelector('[data-ba-count]');
    const desc = wrap.querySelector('[data-ba-desc-el]');
    const tabs = [...wrap.querySelectorAll('[data-ba-tab]')];
    const prev = wrap.querySelector('[data-ba-prev]');
    const next = wrap.querySelector('[data-ba-next]');
    let idx = 0;

    const setPos = (val) => {
      const clamped = Math.max(0, Math.min(100, Number(val)));
      if (stage) stage.style.setProperty('--ba-pos', clamped + '%');
      if (range) range.value = String(clamped);
    };
    if (range) {
      range.addEventListener('input', () => setPos(range.value));
      range.addEventListener('change', () => setPos(range.value));
    }

    const show = (n) => {
      if (!tabs.length) return;
      idx = (n + tabs.length) % tabs.length;
      const t = tabs[idx];
      tabs.forEach((b, i) => b.classList.toggle('is-active', i === idx));
      if (imgBefore && t.dataset.baBefore) imgBefore.src = t.dataset.baBefore;
      if (imgAfter && t.dataset.baAfter) imgAfter.src = t.dataset.baAfter;
      if (sub && t.dataset.baTitle) sub.textContent = t.dataset.baTitle;
      if (desc && t.dataset.baDesc) desc.textContent = t.dataset.baDesc;
      if (count) count.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(tabs.length).padStart(2, '0');
      setPos(50);
    };
    tabs.forEach((b, i) => b.addEventListener('click', () => show(i)));
    if (prev) prev.addEventListener('click', () => show(idx - 1));
    if (next) next.addEventListener('click', () => show(idx + 1));
  }

  // Also restore interactive 4-tab switcher in Genplan section
  const gpHeading = document.getElementById('genplan');
  const gpSec = gpHeading && gpHeading.closest('section');
  if (gpSec) {
    const stage = gpSec.querySelector('[style*="scheme-genplan.jpg"]');
    const btns = [...gpSec.querySelectorAll('button[type="button"]')].filter((b) => !b.closest('[data-ba-slider]'));
    const fullMap = [
      '/assets/park/scheme-genplan.jpg',
      '/assets/schelkovo/axo.jpg',
      '/assets/park/scheme-zoning.jpg',
      '/assets/park/scheme-routes.jpg',
    ];
    if (stage && btns.length === 4) {
      btns.forEach((btn, i) => {
        btn.addEventListener('click', () => {
          stage.style.backgroundImage = `url(${fullMap[i]})`;
          btns.forEach((b, j) => {
            const divs = b.querySelectorAll('div');
            if (divs[0]) divs[0].style.opacity = j === i ? '1' : '0.55';
            if (divs[1]) divs[1].style.background = j === i ? 'var(--lime)' : 'transparent';
          });
        });
      });
    }
  }
})();


/* v24.19 · A2 Interactive 12-stage timeline + role filter (/cooperation/#stages) */
(() => {
  const sec = document.querySelector('[data-a2-stages]');
  if (!sec) return;
  const nodes = [...sec.querySelectorAll('[data-a2-idx]')];
  const roles = [...sec.querySelectorAll('[data-a2-role]')];
  const cNum = sec.querySelector('[data-a2-c-num]');
  const cBadge = sec.querySelector('[data-a2-c-badge]');
  const cMeta = sec.querySelector('[data-a2-c-meta]');
  const cTitle = sec.querySelector('[data-a2-c-title]');
  const cDesc = sec.querySelector('[data-a2-c-desc]');
  const card = sec.querySelector('.a2-card');
  const prevBtn = sec.querySelector('[data-a2-prev]');
  const nextBtn = sec.querySelector('[data-a2-next]');
  const isEn = document.documentElement.lang === 'en';
  let cur = 2;

  const renderCard = (idx) => {
    const n = nodes[idx];
    if (!n) return;
    if (cNum) cNum.textContent = n.dataset.a2Num || '';
    if (cBadge) {
      cBadge.textContent = n.dataset.a2Badge || '';
      cBadge.className = 'a2-badge mode-' + (n.dataset.a2Mode || 'reika');
    }
    if (cMeta) {
      const ph = n.dataset.a2Phase || '';
      cMeta.textContent = isEn
        ? `Phase “${ph}” · stage ${idx + 1} of ${nodes.length}`
        : `Фаза «${ph}» · этап ${idx + 1} из ${nodes.length}`;
    }
    if (cTitle) cTitle.textContent = n.dataset.a2Title || '';
    if (cDesc) cDesc.textContent = n.dataset.a2Desc || '';
  };

  const select = (idx) => {
    cur = ((idx % nodes.length) + nodes.length) % nodes.length;
    nodes.forEach((b, i) => {
      const on = i === cur;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    renderCard(cur);
  };

  nodes.forEach((b, i) => {
    b.addEventListener('click', () => select(i));
    b.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') select(i);
    });
  });
  const lockCard = () => {
    if (!card || !nodes.length) return;
    card.style.minHeight = '';
    let maxH = 0;
    for (let i = 0; i < nodes.length; i++) {
      renderCard(i);
      const h = card.offsetHeight;
      if (h > maxH) maxH = h;
    }
    renderCard(cur);
    if (maxH > 0) card.style.minHeight = maxH + 'px';
  };
  lockCard();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(lockCard);
  let a2T = null;
  window.addEventListener('resize', () => { clearTimeout(a2T); a2T = setTimeout(lockCard, 120); });
  if (prevBtn) prevBtn.addEventListener('click', () => select(cur - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => select(cur + 1));

  roles.forEach((btn) => {
    btn.addEventListener('click', () => {
      roles.forEach((r) => {
        const on = r === btn;
        r.classList.toggle('is-active', on);
        r.setAttribute('aria-pressed', String(on));
      });
      const allowed = new Set((btn.dataset.a2Steps || '').split(',').map(Number));
      nodes.forEach((n, i) => n.classList.toggle('is-dimmed', !allowed.has(i + 1)));
      if (!allowed.has(cur + 1)) {
        const firstIdx = nodes.findIndex((_, i) => allowed.has(i + 1));
        if (firstIdx !== -1) select(firstIdx);
      }
    });
  });
})();

// Call 20.12.2026: wire up prev/next arrows + progress bar on horizontal project rails
document.querySelectorAll('[data-hrail]').forEach(rail => {
  const track = rail.querySelector('[data-hrail-track]');
  const fill = rail.querySelector('[data-hrail-fill]');
  const prev = rail.querySelector('[data-hrail-prev]');
  const next = rail.querySelector('[data-hrail-next]');
  if (!track) return;
  const syncFill = () => {
    if (!fill) return;
    const max = Math.max(1, track.scrollWidth - track.clientWidth);
    const pct = Math.min(100, Math.max(12, (track.scrollLeft / max) * 100));
    fill.style.width = pct + '%';
  };
  const step = dir => {
    const card = track.querySelector('article, .tile, a');
    const w = card ? card.getBoundingClientRect().width + 24 : 360;
    track.scrollBy({ left: dir * w, behavior: 'smooth' });
  };
  track.addEventListener('scroll', syncFill, { passive: true });
  if (prev) prev.addEventListener('click', () => step(-1));
  if (next) next.addEventListener('click', () => step(1));
  syncFill();
});

/* ==========================================================================
   REVERTIBLE · Elastic slingshot segmented switcher (.partner-seg)
   ========================================================================== */
(() => {
  document.querySelectorAll('[data-partner-switcher] .partner-seg').forEach(seg => {
    const tabs = [...seg.querySelectorAll('[data-partner-mode]')];
    if (tabs.length < 2) return;

    seg.classList.add('is-elastic');
    const pill = document.createElement('span');
    pill.className = 'partner-seg-pill';
    pill.setAttribute('aria-hidden', 'true');
    seg.prepend(pill);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeTab = tabs.find(t => t.classList.contains('is-active')) || tabs[0];
    let anim = null;
    let state = { left: 0, top: 0, width: 0, height: 0, scaleY: 1 };

    const rectOf = (btn) => ({
      left: btn.offsetLeft,
      top: btn.offsetTop,
      width: btn.offsetWidth,
      height: btn.offsetHeight
    });

    const parseScaleY = (tr) => {
      if (!tr || tr === 'none') return 1;
      const m = tr.match(/matrix\(([^)]+)\)/);
      if (!m) return 1;
      const parts = m[1].split(',').map(Number);
      return Number.isFinite(parts[3]) ? parts[3] : 1;
    };

    const readLive = () => {
      const cs = getComputedStyle(pill);
      return {
        left: parseFloat(cs.left) || state.left,
        top: parseFloat(cs.top) || state.top,
        width: parseFloat(cs.width) || state.width,
        height: parseFloat(cs.height) || state.height,
        scaleY: parseScaleY(cs.transform)
      };
    };

    const applyState = (s, transitionCss = 'none') => {
      pill.style.transition = transitionCss;
      pill.style.left = s.left + 'px';
      pill.style.top = s.top + 'px';
      pill.style.width = s.width + 'px';
      pill.style.height = s.height + 'px';
      pill.style.transform = `scaleX(1) scaleY(${s.scaleY})`;
      state = { ...s };
    };

    // Freeze live visual position into inline styles before cancelling WAAPI so it NEVER snaps back to a stale tab
    const freezeAnim = () => {
      if (!anim) return;
      const live = readLive();
      anim.cancel();
      anim = null;
      applyState(live, 'none');
      void pill.offsetWidth;
    };

    const syncImmediate = () => {
      if (anim) { anim.cancel(); anim = null; }
      const cur = tabs.find(t => t.classList.contains('is-active')) || activeTab;
      activeTab = cur;
      const r = rectOf(cur);
      pill.style.transformOrigin = '50% 50%';
      applyState({ ...r, scaleY: 1 }, 'none');
    };

    // Hovering inactive tab: pill stretches into the inter-tab gap (never overlapping the other tab) & pinches vertically
    const pullToward = (hoverBtn) => {
      if (reduced.matches || hoverBtn === activeTab) return;
      freezeAnim();
      const a = rectOf(activeTab);
      const b = rectOf(hoverBtn);
      if (Math.abs(a.top - b.top) > 8) return;
      const goingRight = b.left > a.left;
      const gap = goingRight ? (b.left - (a.left + a.width)) : (a.left - (b.left + b.width));
      const pull = Math.max(0, Math.min(18, Math.floor(gap - 4)));
      const next = {
        left: goingRight ? a.left : a.left - pull,
        top: a.top,
        width: a.width + pull,
        height: a.height,
        scaleY: 0.74
      };
      pill.style.transformOrigin = goingRight ? '0% 50%' : '100% 50%';
      applyState(next, 'left 360ms cubic-bezier(.22,1,.36,1), width 360ms cubic-bezier(.22,1,.36,1), transform 360ms cubic-bezier(.22,1,.36,1)');
    };

    const relax = () => {
      if (anim) return;
      const a = rectOf(activeTab);
      pill.style.transformOrigin = '50% 50%';
      applyState({ ...a, scaleY: 1 }, 'left 390ms cubic-bezier(.22,1,.36,1), width 390ms cubic-bezier(.22,1,.36,1), transform 390ms cubic-bezier(.22,1,.36,1)');
    };

    // Clicking inactive tab: shoots across, squashes horizontally & bulges vertically at destination, then settles
    const shootTo = (targetBtn) => {
      const prevTab = activeTab;
      activeTab = targetBtn;
      const target = rectOf(targetBtn);

      if (reduced.matches || prevTab === targetBtn || !pill.animate) {
        syncImmediate();
        return;
      }

      const live = readLive();
      if (anim) { anim.cancel(); anim = null; }

      // Commit target as underlying resting inline state immediately so WAAPI end or cancel NEVER flashes old tab
      const sameRow = Math.abs(live.top - target.top) <= 8;
      const goingRight = target.left > live.left;
      pill.style.transformOrigin = sameRow ? (goingRight ? '100% 50%' : '0% 50%') : '50% 50%';
      applyState({ ...target, scaleY: 1 }, 'none');

      const midLeft = goingRight
        ? live.left + (target.left - live.left) * 0.48
        : target.left + (live.left - target.left) * 0.34;
      const midWidth = Math.round((live.width + target.width) * 0.5 + (sameRow ? 18 : 0));

      anim = pill.animate([
        {
          offset: 0,
          left: live.left + 'px',
          top: live.top + 'px',
          width: live.width + 'px',
          height: live.height + 'px',
          transform: `scaleX(1) scaleY(${live.scaleY})`
        },
        {
          offset: 0.32,
          left: midLeft + 'px',
          top: (live.top + (target.top - live.top) * 0.5) + 'px',
          width: midWidth + 'px',
          height: target.height + 'px',
          transform: 'scaleX(1.06) scaleY(0.74)'
        },
        {
          offset: 0.62,
          left: target.left + 'px',
          top: target.top + 'px',
          width: target.width + 'px',
          height: target.height + 'px',
          transform: 'scaleX(0.89) scaleY(1.22)'
        },
        {
          offset: 0.83,
          left: target.left + 'px',
          top: target.top + 'px',
          width: target.width + 'px',
          height: target.height + 'px',
          transform: 'scaleX(1.03) scaleY(0.95)'
        },
        {
          offset: 1,
          left: target.left + 'px',
          top: target.top + 'px',
          width: target.width + 'px',
          height: target.height + 'px',
          transform: 'scaleX(1) scaleY(1)'
        }
      ], {
        duration: 690,
        easing: 'cubic-bezier(.22,1,.36,1)',
        fill: 'none'
      });

      const curAnim = anim;
      anim.onfinish = () => {
        if (anim !== curAnim) return;
        anim = null;
        pill.style.transformOrigin = '50% 50%';
        applyState({ ...target, scaleY: 1 }, 'none');
      };
      anim.oncancel = () => {
        if (anim === curAnim) anim = null;
      };
    };

    tabs.forEach(btn => {
      btn.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'touch') pullToward(btn);
      });
      btn.addEventListener('focus', () => {
        if (btn.matches(':focus-visible')) pullToward(btn);
      });
      btn.addEventListener('pointerleave', () => relax());
      btn.addEventListener('blur', () => relax());
      btn.addEventListener('click', () => shootTo(btn));
    });

    seg.addEventListener('pointerleave', () => relax());
    window.addEventListener('hashchange', () => {
      requestAnimationFrame(() => {
        const next = tabs.find(t => t.classList.contains('is-active'));
        if (next && next !== activeTab) shootTo(next);
      });
    });

    let lastW = 0;
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        const w = seg.offsetWidth;
        if (Math.abs(w - lastW) > 1) {
          lastW = w;
          syncImmediate();
        }
      }).observe(seg);
    } else {
      window.addEventListener('resize', syncImmediate);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncImmediate);
    }
    requestAnimationFrame(() => {
      lastW = seg.offsetWidth;
      syncImmediate();
    });
  });
})();
/* END REVERTIBLE · Elastic slingshot segmented switcher */



/* ==========================================================================

   Partner card lime dot -> vertical rounded line -> 4 dots + sliding text

   ========================================================================== */

(() => {

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const cards = [...document.querySelectorAll('.partner-grid-v2 .partner-card')].filter(c => c.querySelector('.partner-tags'));

  if (!cards.length) return;



  cards.forEach(card => {

    const list = card.querySelector('.partner-tags');

    const items = [...list.querySelectorAll('li')];

    if (!items.length) return;



    // Wrap each item in dot + text span, preserving exact copy

    items.forEach(li => {

      const text = li.textContent.trim();

      li.textContent = '';

      const dot = document.createElement('span');

      dot.className = 'pt-dot';

      dot.setAttribute('aria-hidden', 'true');

      const txt = document.createElement('span');

      txt.className = 'pt-txt';

      txt.textContent = text;

      li.append(dot, txt);

    });



    const seed = document.createElement('span');

    seed.className = 'pt-seed';

    seed.setAttribute('aria-hidden', 'true');

    list.appendChild(seed);

    list.classList.add('is-morph');



    const dots = items.map(li => li.querySelector('.pt-dot'));

    let anim = null;

    let revealTimer = null;

    let open = false;



    const measure = () => {

      const lr = list.getBoundingClientRect();

      const first = dots[0].getBoundingClientRect();

      const last = dots[dots.length - 1].getBoundingClientRect();

      const totalH = Math.max(lr.height, 40);

      // Resting seed sits at bottom-left holding the card's vertical rhythm

      const seedTop = totalH - 10;

      const lineTop = Math.max(0, first.top - lr.top);

      const lineBottom = Math.min(totalH, last.bottom - lr.top);

      const lineH = Math.max(16, lineBottom - lineTop);

      return { seedTop, lineTop, lineH };

    };



    const resetSeedIdle = () => {

      seed.style.top = 'auto';

      seed.style.bottom = '0px';

      seed.style.left = '0px';

      seed.style.width = '10px';

      seed.style.height = '10px';

      seed.style.opacity = '1';

    };



    const show = () => {

      if (open) return;

      open = true;

      clearTimeout(revealTimer);

      if (anim) { anim.cancel(); anim = null; }



      if (reduced.matches || !seed.animate) {

        seed.style.opacity = '0';

        card.classList.add('is-revealed');

        return;

      }



      const { seedTop, lineTop, lineH } = measure();

      seed.style.bottom = 'auto';

      seed.style.top = seedTop + 'px';



      // Phase 1: Dot stretches upward into a rounded lime line (pulling bottom edge up slightly to align with item 4)

      // Phase 2: Line dissolves cleanly right as the 4 individual dots appear along it

      anim = seed.animate([

        { offset: 0,    left: '0px', top: seedTop + 'px',              width: '10px', height: '10px',             opacity: 1 },

        { offset: 0.48, left: '2px', top: lineTop + 'px',              width: '6px',  height: lineH + 'px',       opacity: 1 },

        { offset: 0.72, left: '2px', top: lineTop + 'px',              width: '5px',  height: lineH + 'px',       opacity: 0.9 },

        { offset: 1,    left: '2px', top: lineTop + 'px',              width: '4px',  height: lineH + 'px',       opacity: 0 }

      ], {

        duration: 600,

        easing: 'cubic-bezier(.22,1,.36,1)',

        fill: 'forwards'

      });



      // Trigger 4 dots + staggered fading text right as the line reaches full span

      revealTimer = setTimeout(() => {

        if (open) card.classList.add('is-revealed');

      }, 285);

    };



    const hide = () => {

      if (!open) return;

      open = false;

      clearTimeout(revealTimer);

      card.classList.remove('is-revealed');



      if (anim) { anim.cancel(); anim = null; }



      if (reduced.matches || !seed.animate) {

        resetSeedIdle();

        return;

      }



      const { seedTop, lineTop, lineH } = measure();

      seed.style.bottom = 'auto';

      anim = seed.animate([

        { offset: 0,    left: '2px', top: lineTop + 'px', width: '5px',  height: lineH + 'px', opacity: 0.85 },

        { offset: 0.45, left: '2px', top: lineTop + 'px', width: '6px',  height: lineH + 'px', opacity: 1 },

        { offset: 1,    left: '0px', top: seedTop + 'px', width: '10px', height: '10px',       opacity: 1 }

      ], {

        duration: 470,

        easing: 'cubic-bezier(.22,1,.36,1)',

        fill: 'none'

      });

      anim.onfinish = () => { anim = null; resetSeedIdle(); };

      anim.oncancel = () => { anim = null; };

    };



    card.addEventListener('pointerenter', (e) => {

      if (e.pointerType !== 'touch') show();

    });

    card.addEventListener('pointerleave', (e) => {

      if (e.pointerType !== 'touch') hide();

    });

    card.addEventListener('focusin', show);

    card.addEventListener('focusout', (e) => {

      if (!card.contains(e.relatedTarget)) hide();

    });

    // Tap toggle for touch devices

    card.addEventListener('click', (e) => {

      if (e.target.closest('a, button')) return;

      if (window.matchMedia('(hover: none)').matches) {

        open ? hide() : show();

      }

    });

  });

})();
// Call 22.12.2026 (rec14.m4a): collapsible dense SEO service list
(() => {
  const isEn = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  document.querySelectorAll('.srv-a-shelf-list.is-seo-dense').forEach(list => {
    const items = list.querySelectorAll('li');
    if (items.length <= 6 || list.dataset.srvToggleInit) return;
    list.dataset.srvToggleInit = '1';
    list.classList.add('is-collapsed');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'srv-a-toggle';
    btn.setAttribute('aria-expanded', 'false');
    const lblShow = isEn ? `Show all ${items.length} items` : `Показать весь состав (${items.length})`;
    const lblHide = isEn ? 'Collapse list' : 'Свернуть';
    btn.textContent = lblShow;
    btn.addEventListener('click', () => {
      const collapsed = list.classList.toggle('is-collapsed');
      btn.setAttribute('aria-expanded', String(!collapsed));
      btn.textContent = collapsed ? lblShow : lblHide;
    });
    list.after(btn);
  });
})();

/* ══ #awards collapsible list toggle (replaces parallel sticky scroll) ══ */
(() => {
  const sec = document.getElementById('awards');
  if (!sec) return;
  const list = sec.querySelector('.aw-list');
  if (!list) return;
  const items = list.querySelectorAll(':scope > li');
  if (items.length <= 5) return;
  if (sec.querySelector('.aw-toggle-btn')) return;
  const isEn = document.documentElement.lang === 'en';
  const lblShow = isEn ? 'Show all awards' : 'Показать все награды';
  const lblHide = isEn ? 'Show less' : 'Свернуть';
  const wrap = document.createElement('div');
  wrap.className = 'aw-toggle-wrap';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'aw-toggle-btn';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('data-no-marker', '');
  btn.innerHTML = `<span class="aw-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="aw-lbl">${lblShow}</span>`;
  btn.addEventListener('click', () => {
    const open = list.classList.toggle('is-expanded');
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.aw-lbl').textContent = open ? lblHide : lblShow;
  });
  wrap.appendChild(btn);
  const col = document.createElement('div');
  col.className = 'aw-list-col';
  list.parentNode.insertBefore(col, list);
  col.appendChild(list);
  col.appendChild(wrap);
})();

/* ══ inner-h1-dot-hop: logo-ball jump on hover/click across inner section pages ══ */
document.querySelectorAll('main h1 .hero-point').forEach(dot => {
  const hop = () => {
    dot.classList.remove('is-bouncing');
    void dot.offsetWidth;
    dot.classList.add('is-bouncing');
  };
  dot.addEventListener('pointerenter', hop);
  dot.addEventListener('click', hop);
  dot.addEventListener('animationend', () => dot.classList.remove('is-bouncing'));
});

/* ══ #recognition: anchor .coop-team-link flush to section left edge (under plum frame) ══ */
(() => {
  const split = document.querySelector('#recognition .awards-split');
  const note = document.querySelector('#recognition .coop-team-link');
  if (split && note && note.parentElement !== split) {
    split.appendChild(note);
  }
})();
