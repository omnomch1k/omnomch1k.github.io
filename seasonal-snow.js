/* REIKA Universal Seasonal Particle Engine v2 (Crisp 3-layer snowfall + aerodynamic cursor swirl)
   Config-driven for Payload CMS: window.ReikaSeason.configure({ enabled, images, size, count, wind, idleMs }) */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cfg = Object.assign({
    enabled: true,
    idleMs: 10000,
    count: 135,
    size: 1,
    wind: 0.3,
    images: [], // Future CMS PNG/SVG URLs (leaves, hearts, chalk snowflakes, etc.)
  }, window.REIKA_SEASON_CONFIG || {});

  if (!cfg.enabled) return;

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:88;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let W = 0, H = 0, dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Pre-render 4 bespoke REIKA hand-drawn chalk snowflake sprites (distinct from generic unicode snowflakes!)
  const makeRng = (seed) => () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const chalkStroke = (g, x1, y1, x2, y2, w, rng) => {
    const dx = x2 - x1, dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    const steps = Math.max(8, Math.ceil(dist * 1.45));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const taper = 1 - Math.abs(t - 0.5) * 0.45;
      const x = x1 + dx * t + (rng() - 0.5) * w * 0.42;
      const y = y1 + dy * t + (rng() - 0.5) * w * 0.42;
      const r = Math.max(0.55, w * 0.52 * taper * (0.72 + rng() * 0.55));
      g.globalAlpha = 0.68 + rng() * 0.32;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
      if (rng() < 0.45) {
        g.globalAlpha = 0.35 + rng() * 0.35;
        g.beginPath();
        g.arc(x + (rng() - 0.5) * w * 0.9, y + (rng() - 0.5) * w * 0.9, r * 0.55, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.globalAlpha = 1;
  };
  const chalkDot = (g, cx, cy, rad, rng) => {
    const grains = Math.max(10, Math.round(rad * 6));
    for (let i = 0; i < grains; i++) {
      const a = rng() * Math.PI * 2;
      const d = Math.sqrt(rng()) * rad;
      g.globalAlpha = 0.5 + rng() * 0.5;
      g.beginPath();
      g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, Math.max(0.55, rad * (0.24 + rng() * 0.28)), 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  };

  const makeChalkSprite = (kind, sz, seed) => {
    const rng = makeRng(seed);
    const c = document.createElement('canvas');
    const pad = 10, s = sz + pad * 2;
    c.width = s * 2; c.height = s * 2;
    const g = c.getContext('2d');
    g.scale(2, 2);
    g.translate(s / 2, s / 2);
    // Clean frosty halo so hand-drawn white chalk flakes read softly on BOTH dark photos & white margins
    g.shadowColor = 'rgba(115, 165, 220, 0.48)';
    g.shadowBlur = 4;
    g.fillStyle = '#ffffff';
    const arm = sz * 0.45;
    const w = Math.max(1.5, sz * 0.095);

    if (kind === 'reika-star') {
      // 8-ray organic REIKA chalk star (sibling of Hero star)
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + (rng() - 0.5) * 0.12;
        const len = arm * (i % 2 === 0 ? (0.9 + rng() * 0.16) : (0.64 + rng() * 0.16));
        chalkStroke(g, 0, 0, Math.cos(a) * len, Math.sin(a) * len, w * 0.95, rng);
      }
      chalkDot(g, 0, 0, w * 1.15, rng);
    } else if (kind === 'bead-flake') {
      // 6-ray hand-drawn chalk snowflake with signature REIKA dots at tips
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + (rng() - 0.5) * 0.08;
        const len = arm * (0.86 + rng() * 0.16);
        const ex = Math.cos(a) * len, ey = Math.sin(a) * len;
        chalkStroke(g, 0, 0, ex, ey, w * 0.85, rng);
        chalkDot(g, ex, ey, w * 0.88, rng);
      }
      chalkDot(g, 0, 0, w * 1.05, rng);
    } else if (kind === 'spark') {
      // Delicate 4+4 chalk spark crystal
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + (rng() - 0.5) * 0.1;
        const len = arm * (0.92 + rng() * 0.14);
        chalkStroke(g, 0, 0, Math.cos(a) * len, Math.sin(a) * len, w * 0.9, rng);
        const a2 = a + Math.PI / 4 + (rng() - 0.5) * 0.1;
        const len2 = arm * (0.48 + rng() * 0.12);
        chalkStroke(g, 0, 0, Math.cos(a2) * len2, Math.sin(a2) * len2, w * 0.72, rng);
      }
      chalkDot(g, 0, 0, w * 0.95, rng);
    } else {
      // Hand-drawn chalk snow dot / speck for airy depth
      chalkDot(g, 0, 0, arm * 0.62, rng);
    }
    return c;
  };

  const builtinSprites = [
    makeChalkSprite('reika-star', 24, 101),  // 8-ray REIKA chalk star
    makeChalkSprite('bead-flake', 22, 207),  // 6-ray chalk flake with dot tips
    makeChalkSprite('spark', 19, 313),       // 4+4 chalk spark crystal
    makeChalkSprite('dot', 14, 419),         // textured chalk snow dot
  ];

  const customSprites = [];
  const loadSprites = urls => {
    customSprites.length = 0;
    (urls || []).forEach(u => {
      const im = new Image();
      im.src = u;
      customSprites.push(im);
    });
  };
  loadSprites(cfg.images);

  const makeFlake = (randomY) => {
    // 3 parallax depth layers: 0.35 (distant slow) .. 1.0 (foreground rich)
    const depth = 0.35 + Math.random() * 0.65;
    const isCrystal = Math.random() < (depth > 0.58 ? 0.62 : 0.35);
    const baseSize = (isCrystal ? (11 + depth * 15) : (6 + depth * 8)) * cfg.size;
    return {
      x: Math.random() * W,
      y: randomY ? Math.random() * H : -24 - Math.random() * 140,
      depth,
      size: baseSize,
      vy: (0.45 + depth * 1.15) * (0.85 + Math.random() * 0.3),
      vx: (Math.random() - 0.45) * 0.45 + cfg.wind * depth,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.012 + Math.random() * 0.02,
      swayAmp: 0.45 + depth * 0.95,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.026 * depth,
      alpha: 0.58 + depth * 0.40,
      spriteIdx: isCrystal ? Math.floor(Math.random() * 3) : 3,
      gustX: 0,
      gustY: 0,
      spinBoost: 0,
      fade: 1,
    };
  };

  let flakes = [];
  const initFlakes = () => {
    const n = W < 640 ? Math.round(cfg.count * 0.55) : cfg.count;
    flakes = Array.from({ length: n }, () => makeFlake(true));
  };
  initFlakes();

  let active = false;
  let globalAlpha = 0;
  let idleTimer = 0;
  let lastX = -1, lastY = -1, lastT = 0;
  let swipeAccum = 0;
  let raf = 0;

  const scheduleSnow = (ms) => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (!cfg.enabled || document.hidden) return;
      flakes.forEach(f => { f.fade = 1; });
      active = true;
      swipeAccum = 0;
      startLoop();
    }, ms);
  };

  const onPointerMove = (e) => {
    const now = performance.now();
    if (lastX >= 0 && (active || globalAlpha > 0.02)) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dt = Math.max(8, now - lastT);
      const distMove = Math.hypot(dx, dy);
      const speed = distMove / dt;

      // Local aerodynamic swirl around the moving cursor (real snow swept by hand!)
      const radius = 290;
      const dirX = dx / dt;
      const dirY = dy / dt;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const rx = f.x - e.clientX;
        const ry = f.y - e.clientY;
        const d = Math.hypot(rx, ry);
        if (d < radius) {
          const force = Math.pow(1 - d / radius, 1.5) * Math.min(2.6, speed * 1.45);
          // Combine wind along cursor swipe + subtle tangential swirl + upward lift
          const swirlX = -ry / (d + 18) * force * 2.2;
          const swirlY = rx / (d + 18) * force * 2.2;
          f.gustX += (dirX * 12 * force + swirlX) * (0.65 + f.depth * 0.55);
          f.gustY += (dirY * 9 * force + swirlY - 1.2 * force) * (0.65 + f.depth * 0.55);
          f.spinBoost += (dirX > 0 ? 1 : -1) * force * 0.14;
        }
      }

      // Accumulate deliberate swipe distance: once user genuinely sweeps mouse, all remaining flakes lift & scatter away!
      if (speed > 0.28) swipeAccum += distMove;
      if (swipeAccum > 170 && active) {
        active = false;
        const sweepX = Math.max(-18, Math.min(18, dirX * 14));
        const sweepY = Math.max(-10, Math.min(8, dirY * 8 - 3.2));
        flakes.forEach(f => {
          f.gustX += sweepX * (0.45 + Math.random() * 0.8) * f.depth;
          f.gustY += sweepY * (0.45 + Math.random() * 0.8) - Math.random() * 2.5;
          f.spinBoost += (Math.random() - 0.5) * 0.25;
        });
      }
    }
    lastX = e.clientX;
    lastY = e.clientY;
    lastT = now;
    scheduleSnow(cfg.idleMs);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('touchstart', () => {
    if (active) {
      active = false;
      flakes.forEach(f => {
        f.gustX += (Math.random() - 0.5) * 14;
        f.gustY -= 3 + Math.random() * 4;
        f.spinBoost += (Math.random() - 0.5) * 0.25;
      });
    }
    scheduleSnow(cfg.idleMs + 600);
  }, { passive: true });

  const tick = () => {
    raf = 0;
    const target = active ? 1 : 0;
    // Gentle fade-in (0.04), slower fade-out (0.028) so you actually SEE the snow swirl & fly off screen!
    globalAlpha += (target - globalAlpha) * (active ? 0.045 : 0.028);

    ctx.clearRect(0, 0, W, H);
    if (globalAlpha < 0.01 && !active) {
      globalAlpha = 0;
      initFlakes();
      return;
    }

    const useCustom = customSprites.length > 0;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.phase += f.phaseSpeed;
      f.rot += f.rotSpeed + f.spinBoost;
      f.spinBoost *= 0.94;

      const drift = Math.sin(f.phase) * f.swayAmp + Math.cos(f.phase * 0.5) * 0.3;
      f.x += f.vx + drift + f.gustX;
      f.y += f.vy + f.gustY;
      f.gustX *= 0.955;
      f.gustY *= 0.955;

      if (active) {
        if (f.y > H + 30) { f.y = -24; f.x = Math.random() * W; f.gustX = 0; f.gustY = 0; }
        if (f.x < -36) f.x = W + 30;
        if (f.x > W + 36) f.x = -30;
      }

      const sp = useCustom ? customSprites[i % customSprites.length] : builtinSprites[f.spriteIdx];
      if (!sp || (useCustom && (!sp.complete || !sp.naturalWidth))) continue;

      ctx.save();
      ctx.globalAlpha = f.alpha * globalAlpha;
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      const s = f.size;
      ctx.drawImage(sp, -s / 2, -s / 2, s, s);
      ctx.restore();
    }
    raf = requestAnimationFrame(tick);
  };

  const startLoop = () => { if (!raf) raf = requestAnimationFrame(tick); };

  // Start softly after 10s of cursor inactivity
  scheduleSnow(cfg.idleMs);

  window.ReikaSeason = {
    configure(next) {
      Object.assign(cfg, next || {});
      if (next && 'images' in next) loadSprites(next.images);
      initFlakes();
      if (!cfg.enabled) active = false;
      else scheduleSnow(400);
    },
    start() { cfg.enabled = true; active = true; startLoop(); },
    stop() { active = false; },
    toggle() { cfg.enabled = !cfg.enabled; active = cfg.enabled; if (active) startLoop(); return cfg.enabled; },
  };
})();
