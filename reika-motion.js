/* РЕЙКА — site animations, ported from uploads/animations-all.html and re-skinned to the REIKA tokens.
   Exposes window.ReikaAnim = { crosshair, inlineLinks, countUp, fillBars, beads, scrollCTA, tagField, coverCarousel }.
   - crosshair: menu hover "Прицел" + press "Засечка"
   - beads: button hover/press "Бусинки"
   - scrollCTA: "Кнопка при прокрутке" (header → corner → footer, drafting arc + beads in corner)
   - tagField: "Теги" (selected tags drop into a separate row)
   - coverCarousel: carousel "Разворот" (side cards turned in perspective like pages) */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INK = '#40313D', LIME = '#D1E34B';
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const E = {
    inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    out: t => 1 - Math.pow(1 - t, 3),
    back: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    sine: t => -(Math.cos(Math.PI * t) - 1) / 2,
    backIO: t => { const c = 1.70158 * 1.525; return t < .5 ? (Math.pow(2 * t, 2) * ((c + 1) * 2 * t - c)) / 2 : (Math.pow(2 * t - 2, 2) * ((c + 1) * (t * 2 - 2) + c) + 2) / 2; }
  };

  const css = `
.rk-ni{position:relative;display:inline-flex;padding:8px 14px;margin:-8px -14px;-webkit-tap-highlight-color:transparent;user-select:none}
.rk-ni .bx{position:absolute;inset:0;border:1.5px solid var(--ink);opacity:0;transform:scale(1.25,1.7);transition:transform .38s cubic-bezier(.2,.9,.2,1),opacity .2s;pointer-events:none;z-index:1}
.rk-ni .ln{position:absolute;background:var(--ink);transition:transform .22s cubic-bezier(.2,.9,.2,1);pointer-events:none}
.rk-ni .ln-t,.rk-ni .ln-b{left:50%;width:1.5px;height:7px;margin-left:-.75px;transform:scaleY(0)}
.rk-ni .ln-t{bottom:calc(100% + 4px);transform-origin:50% 100%}.rk-ni .ln-b{top:calc(100% + 4px);transform-origin:50% 0}
.rk-ni .ln-l,.rk-ni .ln-r{top:50%;height:1.5px;width:10px;margin-top:-.75px;transform:scaleX(0)}
.rk-ni .ln-l{right:calc(100% + 4px);transform-origin:100% 50%}.rk-ni .ln-r{left:calc(100% + 4px);transform-origin:0 50%}
.rk-ni:hover .bx,.rk-ni:focus-visible .bx{opacity:1;transform:none}
.rk-ni:hover .ln:not(.gh),.rk-ni:focus-visible .ln:not(.gh){transform:none;transition-duration:.32s;transition-delay:.12s}
.rk-ni:hover [data-navlink-text]{color:var(--ink)}
.rk-ni:focus-visible{outline:none}
.rk-ni .gh{opacity:0}
.rk-ni.fire .bx{animation:rkPress .5s cubic-bezier(.2,.9,.2,1)}
.rk-ni.fire [data-navlink-text]{animation:rkInvert .5s}
.rk-ni.fire .gh.ln-l,.rk-ni.fire .gh.ln-r{animation:rkShootX .55s cubic-bezier(.1,.8,.2,1) forwards}
.rk-ni.fire .gh.ln-t,.rk-ni.fire .gh.ln-b{animation:rkShootY .55s cubic-bezier(.1,.8,.2,1) forwards}
@keyframes rkPress{0%{transform:scale(1);background:transparent}25%{transform:scale(.9);background:var(--ink)}100%{transform:scale(1);background:transparent}}
@keyframes rkInvert{0%,60%{color:#fff}}
.rk-spark{opacity:0;transform:scale(.2) rotate(var(--r,0deg));pointer-events:none}
.rk-sparkle.on .rk-spark{animation:rkSpark 2.4s ease-in-out both}
@keyframes rkSpark{0%{opacity:0;transform:scale(.2) rotate(calc(var(--r,0deg) - 40deg))}14%{opacity:1;transform:scale(1.1) rotate(var(--r,0deg))}28%{opacity:.55;transform:scale(1) rotate(calc(var(--r,0deg) + 12deg))}42%{opacity:1;transform:scale(1) rotate(calc(var(--r,0deg) - 10deg))}56%{opacity:.6;transform:scale(1) rotate(calc(var(--r,0deg) + 8deg))}70%{opacity:1;transform:scale(1) rotate(calc(var(--r,0deg) - 6deg))}100%{opacity:0;transform:scale(.5) rotate(var(--r,0deg))}}
@keyframes rkSwing{0%{transform:rotate(3deg)}14%{transform:rotate(-5deg)}30%{transform:rotate(7deg)}46%{transform:rotate(-2deg)}62%{transform:rotate(5deg)}80%{transform:rotate(1.5deg)}100%{transform:rotate(3deg)}}
.rk-flink{color:var(--lavender-light);opacity:.6;text-decoration:none;transition:opacity .25s}.rk-flink:hover{opacity:1;text-decoration:underline;text-underline-offset:4px}
[data-wordmark-dot]{transform-origin:50% 100%;overflow:visible}
.rk-bounce [data-wordmark-dot]{animation:rkDotJump .52s cubic-bezier(.3,0,.3,1) infinite}
@keyframes rkDotJump{0%{transform:translateY(0) scale(1.18,.8)}12%{transform:translateY(-2px) scale(.9,1.12)}45%{transform:translateY(-15px) scale(.96,1.04)}55%{transform:translateY(-16px) scale(1,1)}88%{transform:translateY(-1px) scale(.92,1.1)}100%{transform:translateY(0) scale(1.18,.8)}}
.rk-ni.rk-il{margin:-6px -10px;padding:6px 10px;align-self:flex-start!important;width:max-content;max-width:calc(100% + 20px)}
:has(> a[data-inline-link]),:has(> * > a[data-inline-link]),:has(> * > * > a[data-inline-link]){overflow:visible!important}
a[data-inline-link]{overflow:visible!important}
.rk-ni.rk-il.fire{animation:rkInvert .5s}
@keyframes rkShootX{0%{opacity:1;transform:scaleX(1)}100%{opacity:0;transform:scaleX(9)}}
@keyframes rkShootY{0%{opacity:1;transform:scaleY(1)}100%{opacity:0;transform:scaleY(4)}}
.rk-dock{position:relative;display:inline-flex;max-width:320px;transition:max-width .5s cubic-bezier(.22,1,.36,1),margin-left .5s cubic-bezier(.22,1,.36,1)}
header .rk-dock.rk-away{max-width:0;margin-left:-58px}
header a.rk-hl::before{display:none}
.rk-split{position:fixed;left:0;top:0;z-index:75;background:var(--lime);border-radius:47px;pointer-events:none;will-change:transform,width,height}
.rk-slot{visibility:hidden;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;border-radius:47px;text-transform:uppercase;font-family:var(--font-sans);font-weight:500;letter-spacing:.02em}
.rk-slot-h{height:36px;min-width:97px;padding:0 14px;font-size:14px;line-height:1}
.rk-slot-m{height:46px;min-width:170px;padding:0 18px;font-size:14px;line-height:1}
.rk-slot-f{height:45px;padding:14px 26px 14px 22px;gap:10px;font-size:13px;line-height:1.3;border-radius:40px}
.rk-slot-c{position:absolute;left:-9999px;top:0;height:52px;padding:0 26px 0 22px;gap:10px;font-size:13px;line-height:1.3}
.rk-loop .mk{stroke-dasharray:1;stroke-dashoffset:1}.rk-loop .hd{opacity:0;transform:translateX(-8px);transform-box:fill-box}
.rk-loop.on .mk{stroke-dashoffset:0;transition:stroke-dashoffset 1.3s cubic-bezier(.65,0,.35,1)}.rk-loop.on .hd{opacity:1;transform:none;transition:opacity .25s 1.15s,transform .35s cubic-bezier(.22,1.4,.36,1) 1.15s}
.rk-pstar>span{transition:transform .3s cubic-bezier(.22,1.6,.36,1)}.rk-pstar:hover>span{transform:rotate(18deg) scale(1.12)}.rk-pstar:focus-visible{outline:2px solid var(--ink);outline-offset:4px;border-radius:50%}
.rk-plane{width:16px;height:16px;flex:none;display:block;margin-top:-1px}
.rk-dot{width:10px;height:10px;border-radius:50%;background:currentColor;flex:none}
.rk-cm{position:fixed;inset:0;z-index:200}
.rk-cm .sh{position:absolute;inset:0;background:rgba(64,49,61,.42);opacity:0;transition:opacity .4s ease}
.rk-cm.on .sh{opacity:1}
.rk-cm .cd{position:fixed;background:var(--lime);color:var(--ink);overflow:hidden;box-shadow:0 30px 80px -30px rgba(64,49,61,.45)}
.rk-cm .lb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;text-transform:uppercase;font:400 14px/1 var(--font-sans);color:var(--ink);transition:opacity .14s ease}
.rk-cm.on .lb{opacity:0}
.rk-cm .in{position:absolute;left:0;top:0;max-height:100%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:clamp(28px,8vh,66px) clamp(28px,6vw,60px) clamp(24px,7vh,58px);opacity:0;transform:translateY(14px);transition:opacity .3s ease,transform .45s cubic-bezier(.22,1,.36,1)}
.rk-cm.in-on .in{opacity:1;transform:none}
.rk-cm h2{font:700 clamp(40px,8vh,64px)/1 var(--font-sans);letter-spacing:-0.010em;margin:0 0 clamp(18px,4vh,34px);color:var(--ink)}
.rk-cm p{font:400 16px/1.55 var(--font-sans);margin:0 0 26px;max-width:640px;color:var(--ink);text-wrap:pretty}
.rk-cm dl{margin:0;display:flex;flex-direction:column;gap:clamp(14px,3.6vh,30px)}
.rk-cm dt{font:400 16px/1.3 var(--font-sans);margin:0 0 6px}
.rk-cm dd{margin:0}
.rk-cm dd a{font:400 clamp(22px,4vh,30px)/1.25 var(--font-sans);color:var(--ink);text-decoration:none;padding:0 2px 2px;margin:0 -2px;background-image:linear-gradient(var(--lime),var(--lime));background-position:left 96%;background-size:100% 2px;background-repeat:no-repeat;-webkit-box-decoration-break:clone;box-decoration-break:clone;transition:background-size var(--dur-hover,280ms) var(--ease-out,cubic-bezier(.22,1,.36,1))}
.rk-cm dd a:hover,.rk-cm dd a:focus-visible{background-size:100% .44em;color:var(--ink)}
.rk-cm dt.sdt{margin-bottom:18px}
.rk-join{display:inline-flex;align-items:baseline;gap:16px;font:300 32px/1.3 var(--font-sans);color:var(--text-primary);text-decoration:none;cursor:pointer}
.rk-join-t{background-image:linear-gradient(var(--lime),var(--lime));background-repeat:no-repeat;background-position:0 88%;background-size:100% 38%;padding:0 4px;margin:0 -4px;transition:background-size .4s cubic-bezier(.2,.8,.2,1)}
.rk-join:hover .rk-join-t{background-size:100% 100%}
.rk-join-a{display:inline-block;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.rk-join:hover .rk-join-a{transform:translateX(8px)}
.rk-hcard{transition:transform .28s cubic-bezier(.2,.8,.2,1)}
.rk-hcard:hover{transform:translateY(-5px)}
.rk-hcard-img{transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.rk-hcard:hover .rk-hcard-img{transform:scale(1.08)}
.rk-hcard-tag{position:absolute;left:16px;bottom:16px;font:400 14px/1.3 var(--font-sans);padding:6px 12px;border-radius:999px;background:var(--lime);color:var(--ink);transform:translateY(6px);opacity:0;transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .25s}
.rk-hcard:hover .rk-hcard-tag{transform:none;opacity:1}
.rk-hcard-title{background-image:linear-gradient(currentColor,currentColor);background-size:0 1px;background-repeat:no-repeat;background-position:0 100%;transition:background-size .35s cubic-bezier(.2,.8,.2,1)}
.rk-hcard:hover .rk-hcard-title{background-size:100% 1px}
@media (prefers-reduced-motion: reduce){.rk-hcard,.rk-hcard-img{transition:none}.rk-hcard:hover,.rk-hcard:hover .rk-hcard-img{transform:none}}
.rk-stance-mark>div{transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
.rk-stance:hover .rk-stance-mark>div{animation:rkStanceWig .7s cubic-bezier(.3,1.4,.5,1) both}
@keyframes rkStanceWig{0%{transform:none}30%{transform:rotate(-14deg) scale(1.18)}60%{transform:rotate(9deg) scale(1.08)}100%{transform:rotate(0) scale(1.1)}}
@media (prefers-reduced-motion: reduce){.rk-stance:hover .rk-stance-mark>div{animation:none}}
.rk-cm dd.sns{display:flex;flex-wrap:wrap;gap:14px 30px}
.rk-cm .in{scrollbar-width:none}.rk-cm .in::-webkit-scrollbar{display:none}
.rk-cm dd a.sn{display:inline-flex;align-items:center;gap:12px;height:52px;padding:0 28px 0 26px;box-sizing:border-box;border:1.5px solid var(--ink);border-radius:999px;font:400 14px/1 var(--font-sans);color:var(--ink);text-decoration:none;transition:background .2s,color .2s}
.rk-cm dd a.sn::before{content:"";width:10px;height:10px;border-radius:50%;background:currentColor;flex:none}
.rk-cm dd a.sn:hover{text-decoration:none;color:var(--ink)}
.rk-cm .x{position:absolute;right:22px;top:22px;width:44px;height:44px;border:0;padding:0 0 2px;border-radius:50%;background:transparent;color:var(--ink);font:300 32px/1 var(--font-sans);cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s ease,background .2s}
.rk-cm .x:hover{background:rgba(64,49,61,.1)}
.rk-cm.in-on .x{opacity:1}
.rk-fab{position:fixed;left:0;top:0;z-index:60;border:0;padding:0;margin:0;border-radius:999px;overflow:hidden;background:var(--lime);color:var(--ink);cursor:pointer;transform-origin:50% 50%;will-change:transform,width;-webkit-tap-highlight-color:transparent;transition:filter .2s}
.rk-fab{z-index:80!important}
.rk-fab.docked{position:absolute;left:0;top:0;width:100%!important;height:100%!important;transform:none!important}
.rk-fab.docked:hover{filter:brightness(.96)}
.rk-fab:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
.rk-lbl{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:10px;white-space:nowrap;text-transform:uppercase;pointer-events:none;font-family:var(--font-sans);font-weight:500;letter-spacing:.02em}
.rk-lbl-h{font-size:14px;line-height:1}.rk-lbl-d{font-size:13px;line-height:1.3}
.rk-ico{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;pointer-events:none;opacity:0}
.rk-ico svg{display:block;width:100%;height:100%}
.rk-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
.rk-trail{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:57;overflow:visible;mix-blend-mode:difference}
.rk-trail .dash{fill:none;stroke:#fff;stroke-width:1.3;stroke-dasharray:6 6;opacity:.75}
.rk-trail .tick{stroke:#fff;stroke-width:1.3}
.rk-pulse{position:fixed;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;border:1.5px solid #fff;pointer-events:none;z-index:57;mix-blend-mode:difference}
.rk-tagfield{position:relative;opacity:0;transition:height 450ms cubic-bezier(.45,0,.55,1)}
.rk-tagfield.ready{opacity:1}
.rk-tag{position:absolute;left:0;top:0;border:0;border-radius:47px;background:var(--lavender-light);color:var(--ink);font-family:var(--font-sans);font-weight:500;font-size:14px;letter-spacing:.02em;text-transform:uppercase;white-space:nowrap;cursor:pointer;transition:background-color .2s ease;will-change:transform;-webkit-tap-highlight-color:transparent}
.rk-tag:hover,.rk-tag.is-active{background:var(--lime)}
.rk-tag:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.rk-tag.flying{z-index:2}
.rk-tag-label,.rk-tag-empty{position:absolute;left:0;top:0;font-family:var(--font-sans);font-weight:500;font-size:13px;line-height:1.3;letter-spacing:.02em;text-transform:uppercase;color:var(--muted);transition:transform 450ms cubic-bezier(.45,0,.55,1),opacity .25s}
.rk-tag-empty{text-transform:none;letter-spacing:0;font-weight:400;font-size:14px}
.rk-scene{position:relative;overflow:hidden;perspective:1100px;touch-action:pan-y;cursor:grab;user-select:none}
.rk-scene.dragging{cursor:grabbing}
.rk-track{position:absolute;inset:0;transform-style:preserve-3d}
.rk-card{position:absolute;left:50%;top:50%;overflow:hidden;backface-visibility:hidden;background:#fff;will-change:transform;display:flex;flex-direction:column;gap:12px;padding-bottom:28px;box-sizing:border-box}
.rk-card .t,.rk-card .b{padding:0 28px}
.rk-card .t{margin-top:12px}
.rk-card .img{height:308px;flex:none;background-size:cover;background-position:center;background-color:var(--bg-placeholder)}
.rk-card .t{font:400 32px/1.2 var(--font-sans);color:var(--ink)}
.rk-card .b{font:400 18px/1.45 var(--font-sans);color:var(--muted)}
.rk-card .shade{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.rk-card{cursor:pointer}.rk-card.is-cur{cursor:zoom-in}
.rk-reveal>*{clip-path:inset(100% 0 0 0);transform:translateY(24px);transition:clip-path 1s cubic-bezier(.22,1,.36,1),transform 1s cubic-bezier(.22,1,.36,1)}.rk-reveal.on>*{clip-path:inset(0 0 0 0);transform:none}
.rk-fdot{display:inline-block;transform-origin:50% 100%;transition:color .25s}.rk-fdot.alt{color:var(--lime)!important}.rk-fdot.jump{animation:rkFootJump .9s cubic-bezier(.3,0,.3,1) 1}
@keyframes rkFootJump{0%{transform:translateY(0) scale(1,1)}10%{transform:translateY(0) scale(1.25,.75)}22%{transform:translateY(-20px) scale(.88,1.14)}48%{transform:translateY(-110px) scale(.96,1.04)}56%{transform:translateY(-114px) scale(1,1)}82%{transform:translateY(0) scale(.94,1.08)}90%{transform:translateY(0) scale(1.2,.82)}100%{transform:translateY(0) scale(1,1)}}
.rk-lb{position:fixed;inset:0;z-index:90;background:rgba(64,49,61,.72);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .35s;cursor:zoom-out}
.rk-lb.on{opacity:1}
.rk-lb .card{width:min(980px,86vw);background:#fff;border-radius:24px;overflow:hidden;display:flex;flex-direction:column;gap:16px;padding-bottom:36px;transform:scale(.92) translateY(16px);transition:transform .45s cubic-bezier(.22,1,.36,1);cursor:default}
.rk-lb.on .card{transform:none}
.rk-lb .img{height:min(600px,62vh);background-size:cover;background-position:center;background-repeat:no-repeat;background-color:var(--bg-placeholder)}
.rk-lb .t{padding:0 36px;margin-top:8px;font:400 40px/1.2 var(--font-sans);color:var(--ink)}
.rk-lb .b{padding:0 36px;font:400 20px/1.45 var(--font-sans);color:var(--muted)}
.rk-lb .x{position:absolute;top:24px;right:24px;width:52px;height:52px;border-radius:50%;border:0;padding:0;background:var(--lime);color:transparent;font-size:0;cursor:pointer}
.rk-lb .x::before,.rk-lb .x::after{content:'';position:absolute;left:50%;top:50%;width:22px;height:2px;margin:-1px 0 0 -11px;background:var(--ink);border-radius:1px}
.rk-lb .x::before{transform:rotate(45deg)}.rk-lb .x::after{transform:rotate(-45deg)}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function tween(dur, fn) {
    if (reduce) dur = Math.min(dur, 120);
    return new Promise(res => {
      const t0 = performance.now();
      const f = now => { const p = Math.min(1, (now - t0) / dur); fn(p); p < 1 ? requestAnimationFrame(f) : res(); };
      requestAnimationFrame(f);
    });
  }

  /* ---------- rounded-rect contour helpers (shared by beads) ---------- */
  const perim = G => 2 * (G.w - 2 * G.R) + 2 * (G.h - 2 * G.R) + 2 * Math.PI * G.R;
  function pointAt(G, s) {
    const { x, y, w, h, R } = G;
    const a = w - 2 * R, b = h - 2 * R, q = Math.PI * R / 2, L = 2 * a + 2 * b + 4 * q;
    s = ((s % L) + L) % L;
    if (s < a) return [x + R + s, y];
    s -= a; if (s < q) { const t = s / R; return [x + w - R + Math.sin(t) * R, y + R - Math.cos(t) * R]; }
    s -= q; if (s < b) return [x + w, y + R + s];
    s -= b; if (s < q) { const t = s / R; return [x + w - R + Math.cos(t) * R, y + h - R + Math.sin(t) * R]; }
    s -= q; if (s < a) return [x + w - R - s, y + h];
    s -= a; if (s < q) { const t = s / R; return [x + R - Math.sin(t) * R, y + h - R + Math.cos(t) * R]; }
    s -= q; if (s < b) return [x, y + h - R - s];
    s -= b; const t = s / R; return [x + R - Math.cos(t) * R, y + R - Math.sin(t) * R];
  }
  const startFracLeft = G => { const a = G.w - 2 * G.R, b = G.h - 2 * G.R, q = Math.PI * G.R / 2; return (2 * a + 3 * q + 1.5 * b) / perim(G); };
  function toneBehind(el) {
    let n = el.parentElement;
    while (n && n.nodeType === 1) {
      const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > .5)) { const lum = (.299 * m[0] + .587 * m[1] + .114 * m[2]) / 255; return lum < .45 ? LIME : INK; }
      n = n.parentElement;
    }
    return INK;
  }
  function makeCanvas(z) {
    const c = document.createElement('canvas'); c.className = 'rk-canvas'; c.style.zIndex = z; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c); return c;
  }
  function fit(canvas, ctx) {
    const dpr = window.devicePixelRatio || 1, cw = canvas.clientWidth || document.documentElement.clientWidth, ch = canvas.clientHeight || document.documentElement.clientHeight;
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) { canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cw, ch);
  }

  /* ================= Меню: Прицел (hover) + Засечка (press) ================= */
  const CROSS_HTML = '<i class="bx"></i><i class="ln ln-t"></i><i class="ln ln-r"></i><i class="ln ln-b"></i><i class="ln ln-l"></i><i class="ln gh ln-t"></i><i class="ln gh ln-r"></i><i class="ln gh ln-b"></i><i class="ln gh ln-l"></i>';
  function crosshair(a) {
    if (!a || a._rkCross) return; a._rkCross = true;
    a.classList.add('rk-ni');
    a.insertAdjacentHTML('beforeend', CROSS_HTML);
    a.addEventListener('click', () => {
      a.classList.remove('fire'); void a.offsetWidth; a.classList.add('fire');
      clearTimeout(a._ft); a._ft = setTimeout(() => a.classList.remove('fire'), 650);
    });
  }

  function inlineLinks(root = document) {
    root.querySelectorAll('a[data-inline-link]:not(main a) > span:first-child').forEach(s => { if (!s._rkCross) { crosshair(s); s.classList.add('rk-il'); } });
  }

  /* ================= Точка логотипа при прокрутке ================= */
  function dotBounce() {
    if (reduce) return;
    let scrolling = false, t;
    const hosts = () => [...document.querySelectorAll('[data-wordmark-dot]')].map(d => d.closest('div').parentElement);
    addEventListener('scroll', () => {
      if (!scrolling) { scrolling = true; hosts().forEach(h => h.classList.add('rk-bounce')); }
      clearTimeout(t);
      t = setTimeout(() => {
        scrolling = false;
        document.querySelectorAll('.rk-bounce [data-wordmark-dot]').forEach(d => {
          const h = d.closest('.rk-bounce');
          d.addEventListener('animationiteration', () => { if (!scrolling) h.classList.remove('rk-bounce'); }, { once: true });
        });
      }, 160);
    }, { passive: true });
  }
  dotBounce();

  /* ================= Заполнение шкал ================= */
  function fillBars(root) {
    if (!root || reduce) return;
    const groups = new Map();
    root.querySelectorAll('[data-rk-fill]').forEach(el => {
      if (el._rkFill) return; el._rkFill = true;
      el.style.transformOrigin = '0 50%'; el.style.transform = 'scaleX(0)';
      const g = el.parentElement; if (!groups.has(g)) groups.set(g, []); groups.get(g).push(el);
    });
    groups.forEach((els, g) => {
      const io = new IntersectionObserver(es => {
        if (!es[0].isIntersecting) { els.forEach(el => { el.style.transition = 'none'; el.style.transform = 'scaleX(0)'; }); return; }
        els.forEach((el, i) => { el.style.transition = `transform 1.1s cubic-bezier(.22,1,.36,1) ${i * 0.12}s`; requestAnimationFrame(() => { el.style.transform = 'scaleX(1)'; }); });
      }, { threshold: [0, .5] });
      io.observe(g);
    });
  }

  /* ================= Счётчик больших чисел ================= */
  const NUM_RE = /\d[\d\s\u00a0\u202f]*(?:[.,]\d+)?/;
  function countUp(root) {
    if (!root || reduce) return;
    const els = [...root.querySelectorAll('span,div,h2,h3')].filter(el => {
      if (el._rkNum || el.childNodes.length !== 1 || el.firstChild.nodeType !== 3) return false;
      const t = el.firstChild.nodeValue, m = t.match(NUM_RE);
      if (!m || parseFloat(getComputedStyle(el).fontSize) < 44) return false;
      const raw = m[0].trim(), v = parseFloat(raw.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.'));
      if (!isFinite(v) || (Number.isInteger(v) && v < 10) || /^(19|20)\d\d$/.test(raw)) return false;
      return true;
    });
    els.forEach(el => {
      el._rkNum = true;
      const node = el.firstChild, t = node.nodeValue, m = t.match(NUM_RE), raw = m[0].replace(/[\s\u00a0\u202f]+$/, '');
      const pre = t.slice(0, m.index), post = t.slice(m.index + raw.length);
      const dec = (raw.split(/[.,]/)[1] || '').length, sep = /[.,]/.exec(raw)?.[0] || ',', group = /\d[\s\u00a0\u202f]\d/.test(raw);
      const v = parseFloat(raw.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.'));
      const fmt = x => { let [i, d] = x.toFixed(dec).split('.'); if (group) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); return d ? i + sep + d : i; };
      el.style.fontVariantNumeric = 'tabular-nums';
      node.nodeValue = pre + fmt(0) + post;
      let raf = 0, shown = false;
      const io = new IntersectionObserver(es => {
        const e = es[0];
        if (!e.isIntersecting) { if (shown) { cancelAnimationFrame(raf); shown = false; node.nodeValue = pre + fmt(0) + post; } return; }
        if (shown || e.intersectionRatio < .4) return; shown = true;
        const t0 = performance.now(), dur = 1100;
        const step = now => { const p = clamp((now - t0) / dur); node.nodeValue = pre + fmt(v * (1 - Math.pow(1 - p, 3))) + post; if (p < 1) raf = requestAnimationFrame(step); else node.nodeValue = t; };
        raf = requestAnimationFrame(step);
      }, { threshold: [0, .4] });
      io.observe(el);
    });
  }

  /* ================= Кнопки: Бусинки ================= */
  const B = { items: new Set(), canvas: null, ctx: null, particles: [], last: 0, running: false };
  const BEAD = { size: 5, spacing: 12, dur: 1100, force: 380, burst: 900 };
  function beadGeom(it) {
    const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    const raw = it.el.getBoundingClientRect(), g = it.gap;
    const r = { left: raw.left / z, top: raw.top / z, width: raw.width / z, height: raw.height / z };
    const w = r.width + 2 * g, h = r.height + 2 * g;
    const br = parseFloat(getComputedStyle(it.el).borderTopLeftRadius) || 0;
    const k = it.el.offsetWidth ? r.width / it.el.offsetWidth : 1;
    return { x: r.left - g, y: r.top - g, w, h, R: Math.max(.5, Math.min(br * k + g, w / 2, h / 2)) };
  }
  function beadAt(it, i, G, L, fs) {
    const D = BEAD.dur * .6, st = it.N > 1 ? (BEAD.dur - D) / (it.N - 1) : 0;
    const p = clamp((it.hT - i * st) / D);
    if (p <= 0) return null;
    const s = (fs + E.out(p) * ((it.N - 1 - i) / it.N)) * L;
    const [x, y] = pointAt(G, s);
    return { x, y, s, r: (BEAD.size / 2) * E.out(clamp(p * 4)) };
  }
  function beadsLoop(now) {
    const dt = Math.min(64, now - B.last); B.last = now;
    fit(B.canvas, B.ctx);
    const ctx = B.ctx;
    B.items.forEach(it => {
      if (!it.el.isConnected) { B.items.delete(it); return; }
      if (it.hover) { if (now >= it.rethreadAt) it.hT = Math.min(BEAD.dur, it.hT + dt); }
      else it.hT = Math.max(0, it.hT - dt * 1.5);
      if (it.hT <= 0) return;
      const G = beadGeom(it), L = perim(G), fs = startFracLeft(G);
      it.N = Math.max(8, Math.round(L / BEAD.spacing));
      ctx.fillStyle = it.color;
      for (let i = 0; i < it.N; i++) {
        const b = beadAt(it, i, G, L, fs);
        if (!b || b.r <= 0) continue;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      }
    });
    B.particles = B.particles.filter(p => {
      p.life += dt / BEAD.burst;
      if (p.life >= 1) return false;
      const drag = Math.exp(-3.5 * dt / 1000);
      p.vx *= drag; p.vy *= drag; p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000;
      ctx.fillStyle = p.color; ctx.globalAlpha = Math.pow(1 - p.life, 1.5);
      ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(.1, p.r * (1 - .5 * p.life)), 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      return true;
    });
    requestAnimationFrame(beadsLoop);
  }
  function press(el) {
    const s = String(el._rkScale || 1);
    el.animate([
      { scale: s, easing: 'cubic-bezier(.3,0,.5,1)' },
      { scale: '.9', offset: .28, easing: 'cubic-bezier(.34,1.56,.64,1)' },
      { scale: s }
    ], { duration: reduce ? 1 : 520 });
  }
  function beads(el, opts = {}) {
    if (!el || el._rkBeads) return; el._rkBeads = true;
    el.classList.add('rk-has-beads');
    if (!B.canvas) { B.canvas = makeCanvas(96); B.ctx = B.canvas.getContext('2d'); B.last = performance.now(); requestAnimationFrame(beadsLoop); }
    const it = { el, hover: false, hT: 0, rethreadAt: 0, N: 24, gap: opts.gap ?? 8, color: opts.color || toneBehind(el), lift: opts.lift ?? 1.04 };
    el.style.transition = (el.style.transition ? el.style.transition + ',' : '') + 'scale 320ms cubic-bezier(.22,1,.36,1)';
    el.addEventListener('pointerenter', e => { if (e.pointerType === 'touch') return; it.color = opts.color || toneBehind(el); it.hover = true; el._rkScale = it.lift; el.style.scale = it.lift; });
    el.addEventListener('pointerleave', e => { if (e.pointerType === 'touch') return; it.hover = false; el._rkScale = 1; el.style.scale = ''; });
    el.addEventListener('click', () => {
      press(el);
      if (it.hT > 0) {
        const G = beadGeom(it), L = perim(G), fs = startFracLeft(G);
        for (let i = 0; i < it.N; i++) {
          const b = beadAt(it, i, G, L, fs); if (!b) continue;
          const p0 = pointAt(G, b.s - 1), p1 = pointAt(G, b.s + 1);
          let tx = p1[0] - p0[0], ty = p1[1] - p0[1]; const len = Math.hypot(tx, ty) || 1; tx /= len; ty /= len;
          const ang = Math.atan2(-tx, ty) + (Math.random() - .5) * .9, sp = BEAD.force * (.5 + Math.random());
          B.particles.push({ x: b.x, y: b.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: b.r, life: Math.random() * .12, color: it.color });
        }
      }
      it.hT = 0; it.rethreadAt = performance.now() + 420;
    });
    B.items.add(it);
  }

  /* ================= Окно «Напишите нам!» — кнопка разворачивается в карточку ================= */
  function contactMorph(src, prepare) {
    if (!src || document.querySelector('.rk-cm')) return;
    const ov = document.createElement('div'); ov.className = 'rk-cm';
    const label = (src.querySelector('.rk-lbl') && [...src.querySelectorAll('.rk-lbl')].find(l => getComputedStyle(l).opacity > .5) || src).textContent.trim();
    ov.innerHTML = '<div class="sh"></div><div class="cd" role="dialog" aria-modal="true" aria-label="Напишите нам"><span class="lb"></span><div class="in">' +
      '<h2>Напишите нам!</h2><p>Здесь вы можете откликнуться на вакансию, податься на стажировку или предложить коллаборацию. Готовы обсудить с вами любой вопрос!</p>' +
      '<dl><div><dt>Почта</dt><dd><a href="mailto:info@reika.black">info@reika.black</a></dd></div>' +
      '<div><dt class="sdt">Соцсети</dt><dd class="sns">' + [['MAX', 'https://max.ru/reika'], ['VK', 'https://vk.com/reika'], ['Pinterest', 'https://www.pinterest.com/reika'], ['Behance', 'https://www.behance.net/reika'], ['Telegram', 'https://t.me/reika']].map(([n, u]) => '<a class="sn" href="' + u + '" target="_blank" rel="noopener">' + n + '</a>').join('') + '</dd></div>' +
      '<div><dt>Адрес</dt><dd><a href="https://yandex.ru/maps/?text=' + encodeURIComponent('Москва, ул. Александра Солженицына, 23А') + '" target="_blank" rel="noopener">г. Москва, ул Александра Солженицына 23А</a></dd></div></dl>' +
      '</div><button class="x" type="button" aria-label="Закрыть">×</button></div>';
    prepare?.(ov);
    ov.querySelector('.lb').textContent = label;
    document.body.appendChild(ov);
    const cd = ov.querySelector('.cd'), inner = ov.querySelector('.in');
    ov.querySelectorAll('a.sn').forEach(a => beads(a, { color: INK, gap: 7 }));
    if (B.canvas) B.canvas.style.zIndex = 210;
    const zoom = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    const calcTarget = () => {
      const z = zoom();
      const vw = ov.clientWidth || innerWidth / z;
      const vh = ov.clientHeight || innerHeight / z;
      const W = Math.min(916, vw - 48);
      inner.style.width = W + 'px';
      inner.style.height = 'auto';
      const H = Math.min(inner.scrollHeight, vh - 48);
      inner.style.height = H + 'px';
      return { left: (vw - W) / 2 + 'px', top: (vh - H) / 2 + 'px', width: W + 'px', height: H + 'px', borderRadius: '0px' };
    };
    const box = r => {
      const z = zoom();
      return { left: r.left / z + 'px', top: r.top / z + 'px', width: r.width / z + 'px', height: r.height / z + 'px', borderRadius: Math.min(r.width, r.height) / (2 * z) + 'px' };
    };
    let target = calcTarget();
    const r0 = src.getBoundingClientRect();
    Object.assign(cd.style, target);
    src.style.visibility = 'hidden';
    const ease = 'cubic-bezier(.22,1,.36,1)';
    cd.animate([box(r0), target], { duration: 560, easing: ease });
    const onResize = () => { target = calcTarget(); Object.assign(cd.style, target); };
    addEventListener('resize', onResize);
    requestAnimationFrame(() => ov.classList.add('on'));
    const tIn = setTimeout(() => ov.classList.add('in-on'), 300);
    const prevFocus = document.activeElement;
    setTimeout(() => ov.querySelector('.x').focus({ preventScroll: true }), 320);
    let closing = false;
    const close = () => {
      if (closing) return; closing = true; clearTimeout(tIn);
      removeEventListener('keydown', key);
      removeEventListener('resize', onResize);
      ov.classList.remove('in-on');
      setTimeout(() => {
        ov.classList.remove('on');
        const r1 = src.getBoundingClientRect();
        const a = cd.animate([target, box(r1)], { duration: 460, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' });
        a.onfinish = () => { src.style.visibility = ''; ov.remove(); if (B.canvas) B.canvas.style.zIndex = 96; if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true }); };
      }, 160);
    };
    const key = e => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', key);
    ov.querySelector('.sh').addEventListener('click', close);
    ov.querySelector('.x').addEventListener('click', close);
  }

  /* ================= Кнопка при прокрутке ================= */
  function scrollCTA(cfg) {
    const { slotF, dockF, onClick } = cfg; const en=document.documentElement.lang==='en';
    const HD = () => cfg.getHeader();
    const ctaTween = (d, f) => tween(d * 0.75, f);
    const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';
    const slotC = document.createElement('span'); slotC.className = 'rk-slot rk-slot-c'; slotC.setAttribute('aria-hidden', 'true');
    slotC.innerHTML = 'Связь<svg class="rk-plane" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>'; document.body.appendChild(slotC);
    const trail = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); trail.setAttribute('class', 'rk-trail'); trail.setAttribute('aria-hidden', 'true');
    trail.innerHTML = '<defs><mask id="rkTrailMask" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="8000" height="8000"><path class="mp" fill="none" stroke="#fff" stroke-width="8"/></mask></defs><path class="dash" mask="url(#rkTrailMask)"/><g class="ticks" opacity="0"></g>';
    document.body.appendChild(trail);
    const dash = trail.querySelector('.dash'), mp = trail.querySelector('.mp'), ticks = trail.querySelector('.ticks');
    const canvas = makeCanvas(96), ctx = canvas.getContext('2d');
    const fab = document.createElement('button'); fab.type = 'button'; fab.className = 'rk-fab'; fab.setAttribute('aria-label', 'Обсудить проект');
    fab.innerHTML = '<span class="rk-lbl rk-lbl-h">обсудить проект</span><span class="rk-lbl rk-lbl-d">Связь<svg class="rk-plane" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg></span><span class="rk-ico">' + ARROW + '</span>';
    if(en){slotC.firstChild.nodeValue='Contact';fab.querySelector('.rk-lbl-h').textContent='Discuss a project';fab.querySelector('.rk-lbl-d').firstChild.nodeValue='Contact';fab.setAttribute('aria-label','Discuss a project')}
    // новые страницы: надпись как в макете, «Обсудить проект» обычными буквами, в шапке со стрелкой
    const plain = !en && document.body.classList.contains('ff');
    if (plain) {
      slotC.textContent = 'Обсудить проект';
      fab.querySelector('.rk-lbl-d').textContent = 'Обсудить проект';
      fab.querySelector('.rk-lbl-h').innerHTML = 'Обсудить проект<svg class="arr" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg>';
    }
    const lblH = fab.querySelector('.rk-lbl-h'), lblD = fab.querySelector('.rk-lbl-d'), ico = fab.querySelector('.rk-ico');

    const C = 52, MARGIN = () => vw() <= 720 ? 18 : 44, HEADER_OFF = 60;
    const angTo = (a, b) => { while (a - b > 180) a -= 360; while (a - b < -180) a += 360; return a; };
    const quad = (a, c, b, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * b;
    const cur = { x: 0, y: 0, w: C, h: C, rot: 0, sx: 1, sy: 1 };
    let icoRot = 0, mode = null, busy = false, docked = false, Wc = 220, openT = 0, hT = 0, dockHT = 0, rethreadAt = 0;
    let pScale = 1, snapNext = false, pointerIn = false, focusIn = false, closing = false, leaveTimer, pressAt = 0, beadColor = INK, particles = [], N = 24;
    const BD = { gap: 10, size: 5, spacing: 12, dur: 1100, force: 380 };
    const zoom = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    const rect = el => { const z = zoom(), r = el.getBoundingClientRect(); return { left: r.left / z, top: r.top / z, right: r.right / z, bottom: r.bottom / z, width: r.width / z, height: r.height / z }; };
    const vw = () => innerWidth / zoom();
    const vh = () => innerHeight / zoom();
    const center = el => { const r = rect(el); return [r.left + r.width / 2, r.top + r.height / 2]; };
    const cornerPt = (w = C) => [vw() - MARGIN() - w / 2, vh() - MARGIN() - C / 2];
    const setLbl = (el, o) => { el.style.opacity = o; el.style.filter = o > 0 && o < 1 ? `blur(${(1 - o) * 3}px)` : ''; };
    function render() {
      ico.style.transform = `rotate(${icoRot}deg)`;
      if (docked) return;
      fab.style.width = cur.w + 'px'; fab.style.height = cur.h + 'px';
      fab.style.transform = `translate(${cur.x - cur.w / 2}px,${cur.y - cur.h / 2}px) rotate(${cur.rot}deg) scale(${cur.sx * pScale},${cur.sy * pScale})`;
    }
    function measure() {
      Wc = slotC.offsetWidth;
      const g = BD.gap, w = Wc + 2 * g, h = C + 2 * g, R = h / 2;
      N = Math.max(8, Math.round((2 * (w - 2 * R) + 2 * Math.PI * R) / BD.spacing));
    }
    function activeLink() { const h = document.querySelector('header'); return h ? h.querySelector('a[aria-current="page"]') : null; }
    function setHl(v) { const a = activeLink(); const h = document.querySelector('header'); if (h) h.querySelectorAll('a.rk-hl').forEach(x => { if (x !== a) { x.classList.remove('rk-hl'); if (a) a.classList.add('rk-hl'); } }); if (a && a.classList.contains('rk-hl') !== v) a.classList.toggle('rk-hl', v); }
    function syncHl() { const a = activeLink(); const h = document.querySelector('header'); if (!h) return; const stale = [...h.querySelectorAll('a.rk-hl')].filter(x => x !== a); if (stale.length) { stale.forEach(x => x.classList.remove('rk-hl')); if (a) a.classList.add('rk-hl'); } }
    function setAway(v, hl = v) { const d = HD().dock; if (d && d.closest('header') && d.classList.contains('rk-away') !== v) d.classList.toggle('rk-away', v); if (hl !== null) setHl(hl); }
    function splitPill(r) { const p = document.createElement('div'); p.className = 'rk-split'; placePill(p, r); document.body.appendChild(p); return p; }
    function placePill(p, r) { p.style.width = r.width + 'px'; p.style.height = r.height + 'px'; p.style.transform = `translate(${r.left}px,${r.top}px)`; }
    const lerpRect = (a, b, t) => ({ left: lerp(a.left, b.left, t), top: lerp(a.top, b.top, t), width: lerp(a.width, b.width, t), height: lerp(a.height, b.height, t) });
    function dock(which) {
      if (which === 'header') setAway(false);
      const d = which === 'header' ? HD().dock : dockF;
      d.appendChild(fab); fab.classList.add('docked'); fab.classList.remove('rk-up'); fab.style.width = fab.style.height = fab.style.transform = '';
      fab.setAttribute('aria-label', which === 'footer' ? (en?'Contact':plain?'Обсудить проект':'Связь') : (en?'Discuss a project':'Обсудить проект'));
      docked = true; setLbl(lblH, which === 'header' ? 1 : 0); setLbl(lblD, which === 'footer' ? 1 : 0); ico.style.opacity = 0;
      particles.length = 0; ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    function undock() {
      const r = rect(fab), hadFocus = document.activeElement === fab;
      document.body.appendChild(fab); fab.classList.remove('docked'); docked = false;
      Object.assign(cur, { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, rot: 0, sx: 1, sy: 1 });
      render(); if (hadFocus) fab.focus({ preventScroll: true });
    }
    function desired() {
      if (scrollY < HEADER_OFF) return 'header';
      const fr = rect(slotF);
      if (fr.top < vh() * .82 || (fr.top < vh() && scrollY + vh() >= document.documentElement.scrollHeight - 24)) return 'footer';
      return 'corner';
    }
    async function collapse(from, r) {
      const lbl = from === 'header' ? lblH : lblD, w0 = cur.w, h0 = cur.h;
      const a = r && activeLink(), ar = a && rect(a), pill = ar ? splitPill(r) : null;
      await ctaTween(170, p => setLbl(lbl, 1 - p)); setLbl(lbl, 0);
      await ctaTween(520, p => {
        const e = E.back(p);
        cur.w = Math.max(C * .8, lerp(w0, C, e)); cur.h = lerp(h0, C, E.out(p));
        if (r) cur.x = lerp(r.left + r.width / 2, r.right - C / 2, E.out(p));
        if (pill) placePill(pill, lerpRect(r, ar, E.inOut(p)));
        const sq = Math.sin(p * Math.PI) * .1; cur.sx = 1 - sq * .4; cur.sy = 1 + sq;
        ico.style.opacity = clamp((p - .4) / .6); icoRot = lerp(-20, 0, E.out(p)); render();
      });
      cur.w = cur.h = C; cur.sx = cur.sy = 1; icoRot = 0; render();
      if (pill) { setHl(true); pill.remove(); }
    }
    async function expand(to) {
      const slot = to === 'header' ? HD().slot : slotF, lbl = to === 'header' ? lblH : lblD;
      const W = slot.offsetWidth, H = slot.offsetHeight;
      const a = to === 'header' && activeLink(), ar = a && a.classList.contains('rk-hl') ? rect(a) : null, pill = ar ? splitPill(ar) : null;
      if (pill) setHl(false);
      await ctaTween(480, p => {
        const e = E.back(p);
        if (pill) placePill(pill, lerpRect(ar, rect(slot), E.out(p)));
        cur.w = lerp(C, W, e); cur.h = lerp(C, H, E.out(p)); [cur.x, cur.y] = center(slot);
        ico.style.opacity = 1 - Math.min(1, p * 2.5); render();
      });
      if (pill) pill.remove();
      await ctaTween(200, p => { [cur.x, cur.y] = center(slot); render(); setLbl(lbl, p); });
      dock(to);
    }
    let trailToken = 0;
    const tk = (x, y) => `<line class="tick" x1="${x - 7}" y1="${y}" x2="${x + 7}" y2="${y}"/><line class="tick" x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 7}"/>`;
    async function fly(targetFn, toCorner) {
      const token = ++trailToken, P0 = [cur.x, cur.y], rot0 = cur.rot;
      const geo = () => {
        const P1 = targetFn(), dx = P1[0] - P0[0], dy = P1[1] - P0[1], len = Math.hypot(dx, dy) || 1;
        let nx = -dy / len, ny = dx / len; const mx = (P0[0] + P1[0]) / 2, my = (P0[1] + P1[1]) / 2;
        if (nx * (vw() / 2 - mx) + ny * (vh() / 2 - my) < 0) { nx = -nx; ny = -ny; }
        const k = Math.max(60, Math.min(180, len * .22));
        return { P1, Q: [mx + nx * k, my + ny * k] };
      };
      let L = 1;
      const drawTrail = (P1, Q) => {
        const d = `M${P0[0]} ${P0[1]} Q${Q[0]} ${Q[1]} ${P1[0]} ${P1[1]}`;
        dash.setAttribute('d', d); mp.setAttribute('d', d); L = mp.getTotalLength() || 1;
        mp.style.strokeDasharray = L + ' ' + L; ticks.innerHTML = tk(P0[0], P0[1]) + tk(P1[0], P1[1]);
      };
      ticks.setAttribute('opacity', 1);
      let px = P0[0], py = P0[1];
      await ctaTween(1050, p => {
        const { P1, Q } = geo(), t = E.inOut(p);
        const x = quad(P0[0], Q[0], P1[0], t), y = quad(P0[1], Q[1], P1[1], t);
        const tx = 2 * (1 - t) * (Q[0] - P0[0]) + 2 * t * (P1[0] - Q[0]), ty = 2 * (1 - t) * (Q[1] - P0[1]) + 2 * t * (P1[1] - Q[1]);
        const tang = Math.atan2(ty, tx) * 180 / Math.PI;
        cur.rot = lerp(angTo(rot0, tang), tang, Math.min(1, p / .15));
        const v = Math.hypot(x - px, y - py); px = x; py = y;
        const s = 1 + Math.min(.22, v * .014);
        cur.x = x; cur.y = y; cur.sx = s; cur.sy = 1 / s; render(); drawTrail(P1, Q);
        mp.style.strokeDashoffset = L * (1 - t);
      });
      const endRot = toCorner ? -45 : 0, r0 = angTo(cur.rot, endRot);
      await ctaTween(520, p => {
        const { P1, Q } = geo(), s = 1 + Math.sin(p * Math.PI * 2) * .12 * (1 - p);
        cur.x = P1[0]; cur.y = P1[1]; cur.rot = lerp(r0, endRot, E.back(p)); cur.sx = cur.sy = s;
        render(); drawTrail(P1, Q); mp.style.strokeDashoffset = 0;
      });
      cur.rot = endRot; cur.sx = cur.sy = 1; render();
      if (toCorner) { pulseAt(cur.x, cur.y); icoRot = 0; cur.rot = 0; render(); }
      ctaTween(450, p => {
        if (token !== trailToken) return;
        const { P1, Q } = geo(); drawTrail(P1, Q); mp.style.strokeDashoffset = -L * E.out(p); ticks.setAttribute('opacity', 1 - p);
      }).then(() => { if (token === trailToken) { dash.removeAttribute('d'); ticks.innerHTML = ''; } });
    }
    function pulseAt(x, y) {
      if (reduce) return;
      const el = document.createElement('i'); el.className = 'rk-pulse'; el.style.left = x + 'px'; el.style.top = y + 'px';
      document.body.appendChild(el);
      el.animate([{ transform: 'scale(1)', opacity: .6 }, { transform: 'scale(2.2)', opacity: 0 }], { duration: 650, easing: 'ease-out' }).onfinish = () => el.remove();
    }
    function closeCorner() { closing = true; return new Promise(res => { const f = () => (openT <= 0 && hT <= 0) ? res() : requestAnimationFrame(f); f(); }); }
    async function go(to) {
      busy = true; pointerIn = false; clearTimeout(leaveTimer);
      const from = mode;
      fab.classList.toggle('rk-up', to === 'header');
      if (to === 'header') setAway(false, null);
      if (from === 'corner') { await closeCorner(); closing = false; cur.rot = icoRot; icoRot = 0; render(); }
      else { const r = from === 'header' ? rect(fab) : null; undock(); await collapse(from, r); if (from === 'header') setTimeout(() => { if (to !== 'header') setAway(true); }, 240); }
      const target = to === 'corner' ? () => cornerPt() : () => center(to === 'header' ? HD().slot : slotF);
      await fly(target, to === 'corner');
      if (to !== 'corner') await expand(to);
      else { setLbl(lblD, 0); setLbl(lblH, 0); ico.style.opacity = 1; }
      mode = to; busy = false;
    }
    const OPEN = 420, CLOSE = 360;
    function updateCorner(dt, now) {
      const want = (pointerIn || focusIn) && !closing;
      if (want) openT = Math.min(1, openT + dt / (reduce ? 1 : OPEN));
      else if (hT <= 0) openT = Math.max(0, openT - dt / (reduce ? 1 : CLOSE));
      if (want && openT >= 1) { if (now >= rethreadAt) hT = Math.min(BD.dur, hT + dt); }
      else if (!want) hT = Math.max(0, hT - dt * 4);
      cur.w = lerp(C, Wc, E.back(openT)); cur.h = C; [cur.x, cur.y] = cornerPt(cur.w); cur.rot = 0; cur.sx = cur.sy = 1;
      setLbl(lblD, clamp((openT - .6) / .4)); setLbl(lblH, 0); ico.style.opacity = clamp(1 - openT / .35); render();
    }
    function cGeom(ps) { const g = BD.gap, w = cur.w * ps + 2 * g, h = cur.h * ps + 2 * g; return { x: cur.x - w / 2, y: cur.y - h / 2, w, h, R: h / 2 }; }
    function cBead(i, G, L, fs) {
      const D = BD.dur * .6, st = N > 1 ? (BD.dur - D) / (N - 1) : 0, p = clamp((hT - i * st) / D);
      if (p <= 0) return null;
      const s = (fs + E.out(p) * ((N - 1 - i) / N)) * L, [x, y] = pointAt(G, s);
      return { x, y, s, r: (BD.size / 2) * E.out(clamp(p * 4)) };
    }
    function pressScale(now) {
      if (!pressAt) return 1;
      const t = (now - pressAt) / 520;
      if (t >= 1) { pressAt = 0; return 1; }
      if (t < .28) { const u = t / .28; return 1 - .1 * u * u * (3 - 2 * u); }
      return .9 + .1 * E.back((t - .28) / .72);
    }
    function sampleTone() {
      const [x, y] = cornerPt(), z = zoom();
      for (const el of document.elementsFromPoint((x - C) * z, y * z)) {
        if (el === fab || fab.contains(el) || el === canvas || el.closest('.rk-trail') || el.classList.contains('rk-canvas')) continue;
        let n = el;
        while (n && n.nodeType === 1) {
          const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
          if (m && (m.length < 4 || +m[3] > .5)) { beadColor = (.299 * m[0] + .587 * m[1] + .114 * m[2]) / 255 < .45 ? LIME : INK; return; }
          n = n.parentElement;
        }
      }
    }
    let last = performance.now(), lastTone = 0;
    function dGeom() {
      const r = rect(fab), g = 7;
      const w = r.width + 2 * g, h = r.height + 2 * g;
      return { x: r.left - g, y: r.top - g, w, h, R: h / 2 };
    }
    function dBead(i, G, L, fs, nD) {
      const D = BD.dur * .6, st = nD > 1 ? (BD.dur - D) / (nD - 1) : 0, p = clamp((dockHT - i * st) / D);
      if (p <= 0) return null;
      const s = (fs + E.out(p) * ((nD - 1 - i) / nD)) * L, [x, y] = pointAt(G, s);
      return { x, y, s, r: (BD.size / 2) * E.out(clamp(p * 4)) };
    }
    function frame(now) {
      const dt = Math.min(64, now - last); last = now;
      const ps = pressScale(now); pScale = docked ? 1 : ps; fab.style.scale = docked && ps !== 1 ? ps : ''; if (!docked && ps !== 1) render();
      syncHl();
      if (!busy) {
        if (mode !== 'header') setAway(true);
        const d = desired();
        if (d !== mode && snapNext) { if (d === 'corner') { snapNext = false; [cur.x, cur.y] = cornerPt(); render(); } else if (d === 'footer' || HD().dock) { snapNext = false; openT = hT = dockHT = 0; particles = []; dock(d); mode = d; } }
        else if (d !== mode) { dockHT = 0; go(d); }
        else if (mode === 'corner') updateCorner(dt, now);
        else if (mode === 'header' && docked && HD().dock && fab.parentElement !== HD().dock) dock('header');
        if (snapNext && d === mode && (mode !== 'header' || fab.parentElement === HD().dock || !docked)) snapNext = false;
      }
      else if (closing) updateCorner(dt, now);
      if (docked && !busy && (pointerIn || focusIn) && now >= rethreadAt) dockHT = Math.min(BD.dur, dockHT + dt);
      else if (!docked || busy || !(pointerIn || focusIn)) dockHT = Math.max(0, dockHT - dt * 4);
      if (now - lastTone > 250) { sampleTone(); lastTone = now; }
      fit(canvas, ctx);
      if (hT > 0 && mode === 'corner' && !docked) {
        ctx.fillStyle = beadColor;
        const G = cGeom(ps), L = perim(G), fs = startFracLeft(G);
        for (let i = 0; i < N; i++) { const b = cBead(i, G, L, fs); if (!b || b.r <= 0) continue; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); }
      } else if (dockHT > 0 && docked && !busy) {
        ctx.fillStyle = mode === 'footer' ? LIME : INK;
        const G = dGeom(), L = perim(G), fs = startFracLeft(G), nD = Math.max(10, Math.round(L / BD.spacing));
        for (let i = 0; i < nD; i++) { const b = dBead(i, G, L, fs, nD); if (!b || b.r <= 0) continue; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); }
      }
      particles = particles.filter(p => {
        p.life += dt / 900; if (p.life >= 1) return false;
        const drag = Math.exp(-3.5 * dt / 1000); p.vx *= drag; p.vy *= drag; p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000;
        ctx.fillStyle = p.color || beadColor;
        ctx.globalAlpha = Math.pow(1 - p.life, 1.5); ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(.1, p.r * (1 - .5 * p.life)), 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        return true;
      });
      requestAnimationFrame(frame);
    }
    fab.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { clearTimeout(leaveTimer); pointerIn = true; } });
    fab.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') { clearTimeout(leaveTimer); leaveTimer = setTimeout(() => pointerIn = false, 90); } });
    fab.addEventListener('focus', () => { focusIn = fab.matches(':focus-visible'); });
    fab.addEventListener('blur', () => { focusIn = false; });
    fab.addEventListener('click', () => {
      pressAt = performance.now();
      if (mode === 'corner' && !busy && hT > 0) {
        const G = cGeom(1), L = perim(G), fs = startFracLeft(G);
        for (let i = 0; i < N; i++) {
          const b = cBead(i, G, L, fs); if (!b) continue;
          const p0 = pointAt(G, b.s - 1), p1 = pointAt(G, b.s + 1);
          let tx = p1[0] - p0[0], ty = p1[1] - p0[1]; const len = Math.hypot(tx, ty) || 1; tx /= len; ty /= len;
          const ang = Math.atan2(-tx, ty) + (Math.random() - .5) * .9, sp = BD.force * (.5 + Math.random());
          particles.push({ x: b.x, y: b.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: b.r, life: Math.random() * .12, color: beadColor });
        }
        hT = 0; rethreadAt = performance.now() + 420;
      } else if (docked && !busy && dockHT > 0) {
        const G = dGeom(), L = perim(G), fs = startFracLeft(G), nD = Math.max(10, Math.round(L / BD.spacing)), col = mode === 'footer' ? LIME : INK;
        for (let i = 0; i < nD; i++) {
          const b = dBead(i, G, L, fs, nD); if (!b) continue;
          const p0 = pointAt(G, b.s - 1), p1 = pointAt(G, b.s + 1);
          let tx = p1[0] - p0[0], ty = p1[1] - p0[1]; const len = Math.hypot(tx, ty) || 1; tx /= len; ty /= len;
          const ang = Math.atan2(-tx, ty) + (Math.random() - .5) * .9, sp = BD.force * (.5 + Math.random());
          particles.push({ x: b.x, y: b.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: b.r, life: Math.random() * .12, color: col });
        }
        dockHT = 0; rethreadAt = performance.now() + 420;
      }
      if (mode === 'corner') setTimeout(() => { onClick && onClick(mode, fab); }, 300);
      else onClick && onClick(mode, fab);
    });
    addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    measure(); mode = desired();
    if (mode === 'corner') { document.body.appendChild(fab); icoRot = 0; ico.style.opacity = 1; setLbl(lblH, 0); setLbl(lblD, 0); [cur.x, cur.y] = cornerPt(); render(); }
    else dock(mode);
    requestAnimationFrame(frame);
    return { snap() { snapNext = true; } };
  }

  /* ================= Теги ================= */
  function tagField(field, names, opts = {}) {
    const size = opts.size || 'md', H = size === 'sm' ? 32 : 46, PAD = size === 'sm' ? 14 : 20;
    const GAP = opts.gap ?? 12, ROWGAP = opts.rowGap ?? 12, P = { fall: 760, shift: 480, settle: 420 };
    field.classList.add('rk-tagfield'); field.innerHTML = '';
    const labelEl = document.createElement('span'); labelEl.className = 'rk-tag-label'; labelEl.textContent = opts.label || 'Выбрано';
    const emptyEl = document.createElement('span'); emptyEl.className = 'rk-tag-empty'; emptyEl.style.lineHeight = H + 'px';
    emptyEl.textContent = opts.empty || 'Пока ничего — нажмите на тег выше';
    field.append(labelEl, emptyEl);
    const make = label => {
      const el = document.createElement('button'); el.type = 'button'; el.className = 'rk-tag'; el.textContent = label;
      el.style.height = H + 'px'; el.style.lineHeight = H + 'px'; el.style.padding = `0 ${PAD}px`;
      field.appendChild(el); if (opts.onTag) opts.onTag(el);
      return { el, label, x: 0, y: 0, xT: null, yT: null };
    };
    const all = make(opts.allLabel || 'все');
    let top = names.map(make), act = [], settleTimer;
    const emit = () => opts.onChange && opts.onChange(act.map(t => t.label));
    function flow(list, width) {
      let x = 0, y = 0;
      const pos = list.map(t => { const w = t.el.offsetWidth; if (x > 0 && x + w > width) { x = 0; y += H + ROWGAP; } const p = { x, y }; x += w + GAP; return p; });
      return { pos, h: y + H };
    }
    function geo() {
      const w = field.clientWidth, T = flow([all, ...top], w), Bf = flow(act, w);
      const labelY = T.h + 26, botY = labelY + 28;
      return { T, B: Bf, labelY, botY, height: botY + Bf.h };
    }
    function frameGeo(G) {
      field.style.height = G.height + 'px';
      labelEl.style.transform = `translateY(${G.labelY}px)`; emptyEl.style.transform = `translateY(${G.botY}px)`;
      emptyEl.style.opacity = act.length ? 0 : 1; all.el.classList.toggle('is-active', act.length === 0);
    }
    function move(t, axis, to, dur, ease, delay = 0) { t[axis + 'T'] = { from: t[axis], to, start: performance.now() + delay, dur: Math.max(1, reduce ? 1 : dur), ease }; }
    function snap() {
      clearTimeout(settleTimer); const G = geo();
      [all, ...top].forEach((t, i) => { t.x = G.T.pos[i].x; t.y = G.T.pos[i].y; t.xT = t.yT = null; });
      act.forEach((t, i) => { t.x = G.B.pos[i].x; t.y = G.botY + G.B.pos[i].y; t.xT = t.yT = null; });
      for (const tag of [all, ...top, ...act]) {
        tag.el.style.transform = `translate(${tag.x}px,${tag.y}px)`;
      }
      frameGeo(G);
      field.classList.add('ready');
    }
    function fly(t) { t.el.classList.add('flying'); setTimeout(() => t.el.classList.remove('flying'), P.fall); }
    function activate(t) {
      clearTimeout(settleTimer); top.splice(top.indexOf(t), 1); act.push(t); t.el.classList.add('is-active');
      const G = geo(); frameGeo(G);
      [all, ...top].forEach((o, i) => { move(o, 'x', G.T.pos[i].x, P.shift, E.sine); move(o, 'y', G.T.pos[i].y, P.shift, E.sine); });
      act.forEach((o, i) => { const p = G.B.pos[i];
        if (o === t) { move(o, 'x', p.x, P.fall, E.sine); move(o, 'y', G.botY + p.y, P.fall, E.backIO); }
        else { move(o, 'x', p.x, P.shift, E.sine); move(o, 'y', G.botY + p.y, P.shift, E.sine); } });
      fly(t); emit();
    }
    function deactivate(t) {
      clearTimeout(settleTimer); act.splice(act.indexOf(t), 1); top.unshift(t); t.el.classList.remove('is-active');
      const G = geo(); frameGeo(G);
      act.forEach((o, i) => { move(o, 'x', G.B.pos[i].x, P.shift, E.sine); move(o, 'y', G.botY + G.B.pos[i].y, P.shift, E.sine); });
      const list = [all, ...top], lineY = G.T.pos[1].y, half = (t.el.offsetWidth + GAP) / 2;
      list.forEach((o, i) => { const p = G.T.pos[i], x1 = p.y === lineY ? p.x - half : p.x;
        if (o === t) { move(o, 'x', x1, P.fall, E.sine); move(o, 'y', p.y, P.fall, E.backIO); }
        else { move(o, 'x', x1, P.shift, E.sine); move(o, 'y', p.y, P.shift, E.sine); } });
      fly(t); emit();
      settleTimer = setTimeout(() => { const G2 = geo(); [all, ...top].forEach((o, i) => move(o, 'x', G2.T.pos[i].x, P.settle, E.sine)); }, Math.max(P.fall, P.shift));
    }
    function resetAll() {
      if (!act.length) return; clearTimeout(settleTimer);
      const back = act; top = [...back, ...top]; act = []; back.forEach(o => o.el.classList.remove('is-active'));
      const G = geo(); frameGeo(G);
      [all, ...top].forEach((o, i) => { const p = G.T.pos[i], k = back.indexOf(o);
        if (k >= 0) { move(o, 'x', p.x, P.fall, E.sine, k * 60); move(o, 'y', p.y, P.fall, E.backIO, k * 60); fly(o); }
        else { move(o, 'x', p.x, P.shift, E.sine); move(o, 'y', p.y, P.shift, E.sine); } });
      emit();
    }
    all.el.addEventListener('click', resetAll);
    top.forEach(t => t.el.addEventListener('click', () => act.includes(t) ? deactivate(t) : activate(t)));
    let alive = true;
    function tick(now) {
      if (!alive || !field.isConnected) return;
      [all, ...top, ...act].forEach(t => {
        ['x', 'y'].forEach(a => { const tr = t[a + 'T']; if (!tr) return; const p = clamp((now - tr.start) / tr.dur); t[a] = tr.from + (tr.to - tr.from) * tr.ease(p); if (p >= 1) t[a + 'T'] = null; });
        t.el.style.transform = `translate(${t.x}px,${t.y}px)`;
      });
      requestAnimationFrame(tick);
    }
    let rw; const onResize = () => { clearTimeout(rw); rw = setTimeout(snap, 120); };
    addEventListener('resize', onResize);
    snap(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(snap);
    requestAnimationFrame(tick);
    return () => { alive = false; removeEventListener('resize', onResize); };
  }

  function openLb(it) {
    const lb = document.createElement('div'); lb.className = 'rk-lb';
    lb.innerHTML = `<button class="x" type="button" aria-label="Закрыть">×</button><div class="card"><div class="img" style="background-image:url('${it.image}');background-size:${it.fit || 'cover'}"></div><div class="t">${it.title}</div><div class="b">${it.body}</div></div>`;
    document.body.appendChild(lb); requestAnimationFrame(() => lb.classList.add('on'));
    const close = () => { lb.classList.remove('on'); removeEventListener('keydown', key); setTimeout(() => lb.remove(), 350); };
    const key = e => { if (e.key === 'Escape') close(); };
    lb.addEventListener('click', e => { if (!e.target.closest('.card') || e.target.closest('.x')) close(); });
    lb.querySelector('.x').addEventListener('click', close);
    addEventListener('keydown', key);
  }

  /* ================= Карусель «Разворот» ================= */
  function coverCarousel(root, items, ui = {}) {
    const maxWidth = ui.cardWidth || 411, maxHeight = ui.cardHeight || 422, N = items.length;
    let CW = maxWidth, CH = maxHeight;
    root.classList.add('rk-scene'); root.style.height = (CH + 80) + 'px'; root.innerHTML = '<div class="rk-track"></div>';
    const track = root.firstChild;
    const cards = items.map((it, i) => {
      const c = document.createElement('div'); c.className = 'rk-card';
      c.style.width = CW + 'px'; c.style.height = CH + 'px'; c.style.margin = `${-CH / 2}px 0 0 ${-CW / 2}px`;
      c.innerHTML = `<div class="img" style="${ui.imgHeight ? 'height:' + ui.imgHeight + 'px;' : ''}background-image:url('${it.image}');background-size:${it.fit || 'cover'};background-repeat:no-repeat"></div><div class="t">${it.title}</div><div class="b">${it.body}</div><div class="shade"></div>`;
      c._shade = c.querySelector('.shade'); c._i = i; track.appendChild(c); return c;
    });
    let pos = 0, target = 0, raf = null, drag = null;
    const wrapD = d => ((d % N) + N + N / 2) % N - N / 2;
    function layout(c, d, w) {
      const ad = Math.abs(d), sg = Math.sign(d), m = Math.min(ad, 1), rest = Math.max(ad - 1, 0);
      const x = sg * (m * w * (ui.near || .62) + rest * w * (ui.far || .3)), z = -m * 170 - rest * 60;
      c.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${-Math.max(-1, Math.min(1, d)) * 55}deg)`;
      c.style.opacity = Math.max(0, Math.min(1, 3.6 - ad)); c.style.zIndex = 100 - Math.round(ad * 10); c._shade.style.opacity = m * .3;
    }
    function render() {
      cards.forEach((c, i) => layout(c, wrapD(i - pos), CW));
      const a = ((Math.round(pos) % N) + N) % N;
      cards.forEach((c, i) => c.classList.toggle('is-cur', i === a));
      if (ui.counter) ui.counter.textContent = String(a + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0');
      if (ui.progress) ui.progress.style.width = ((a + 1) / N * 100) + '%';
    }
    function loop() {
      if (!drag) { pos += (target - pos) * (reduce ? 1 : .12); if (Math.abs(target - pos) < .001) pos = target; }
      render(); raf = (drag || pos !== target) ? requestAnimationFrame(loop) : null;
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    if (ui.prev) ui.prev.addEventListener('click', () => { target = Math.round(target) - 1; kick(); });
    if (ui.next) ui.next.addEventListener('click', () => { target = Math.round(target) + 1; kick(); });
    root.addEventListener('pointerdown', e => {
      drag = { x: e.clientX, p0: pos, moved: 0, lastX: e.clientX, lastT: performance.now(), v: 0, card: e.target.closest('.rk-card') };
      root.setPointerCapture(e.pointerId); root.classList.add('dragging'); kick();
    });
    root.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx));
      const now = performance.now(); drag.v = (e.clientX - drag.lastX) / Math.max(1, now - drag.lastT); drag.lastX = e.clientX; drag.lastT = now;
      pos = target = drag.p0 - dx / (CW * .7);
    });
    const end = e => {
      if (!drag) return;
      const curI = ((Math.round(pos) % N) + N) % N;
      if (drag.moved < 5 && e && e.clientX != null) {
        const hit = document.elementsFromPoint(e.clientX, e.clientY).find(el => el.classList && el.classList.contains('rk-card') && cards.includes(el));
        if (hit) drag.card = hit;
        else { const r = root.getBoundingClientRect(), off = e.clientX - (r.left + r.width / 2); if (Math.abs(off) > CW / 2) { target = Math.round(pos) + Math.sign(off) * (Math.abs(off) > CW * 1.1 ? 2 : 1); drag = null; root.classList.remove('dragging'); kick(); return; } }
      }
      if (drag.moved < 5 && drag.card && drag.card._i === curI) { openLb(items[curI]); drag = null; root.classList.remove('dragging'); return; }
      target = drag.moved < 5 && drag.card ? Math.round(pos + wrapD(drag.card._i - pos)) : Math.round(pos - drag.v * 6);
      drag = null; root.classList.remove('dragging'); kick();
    };
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
    const fit = () => {
      CW = Math.min(maxWidth, Math.max(230, root.clientWidth * .86));
      const imgHeight = Math.round((ui.imgHeight || 308) * CW / maxWidth);
      CH = CW < maxWidth ? imgHeight + 230 : maxHeight;
      root.style.height = (CH + (CW < maxWidth ? 20 : 80)) + 'px';
      for (const card of cards) {
        card.style.width = CW + 'px';
        card.style.height = CH + 'px';
        card.style.margin = `${-CH / 2}px 0 0 ${-CW / 2}px`;
        card.querySelector('.img').style.height = imgHeight + 'px';
      }
      render();
    };
    new ResizeObserver(fit).observe(root.parentElement);
    fit();
  }

  window.ReikaAnim = { contactMorph, crosshair, inlineLinks, countUp, fillBars, beads, scrollCTA, tagField, coverCarousel };
})();
