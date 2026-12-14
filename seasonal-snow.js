/* REIKA Universal Seasonal Particle Engine v2 (Crisp 3-layer snowfall + aerodynamic cursor swirl)
   Config-driven for Payload CMS: window.ReikaSeason.configure({ enabled, images, size, count, wind, idleMs }) */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cfg = Object.assign({
    enabled: true,
    idleMs: 2000,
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

  // Pre-render 3 crisp pure-white snowflake sprites offscreen (60fps zero-lag + clean frosty ice halo on white backgrounds!)
  const makeCrystalSprite = (sz, detailed) => {
    const c = document.createElement('canvas');
    const pad = 8, s = sz + pad * 2;
    c.width = s * 2; c.height = s * 2;
    const g = c.getContext('2d');
    g.scale(2, 2);
    g.translate(s / 2, s / 2);
    // Crisp frosty-sky shadow halo so pure white snowflakes read cleanly on BOTH dark Hero AND white margins (never grey/dirty!)
    g.shadowColor = 'rgba(130, 175, 225, 0.55)';
    g.shadowBlur = 4;
    g.strokeStyle = '#ffffff';
    g.fillStyle = '#ffffff';
    g.lineCap = 'round';
    const arm = sz * 0.46;
    if (detailed) {
      g.lineWidth = Math.max(1.3, sz * 0.085);
      for (let i = 0; i < 6; i++) {
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -arm);
        g.moveTo(0, -arm * 0.55);
        g.lineTo(-arm * 0.24, -arm * 0.78);
        g.moveTo(0, -arm * 0.55);
        g.lineTo(arm * 0.24, -arm * 0.78);
        g.stroke();
        g.rotate(Math.PI / 3);
      }
      g.beginPath();
      g.arc(0, 0, Math.max(1.4, sz * 0.08), 0, Math.PI * 2);
      g.fill();
    } else {
      // Soft fresh snow puff (pure white core + airy halo)
      const rad = g.createRadialGradient(0, 0, 0, 0, 0, arm);
      rad.addColorStop(0, 'rgba(255,255,255,1)');
      rad.addColorStop(0.55, 'rgba(244,249,255,0.92)');
      rad.addColorStop(1, 'rgba(210,230,252,0)');
      g.fillStyle = rad;
      g.beginPath();
      g.arc(0, 0, arm, 0, Math.PI * 2);
      g.fill();
    }
    return c;
  };

  const builtinSprites = [
    makeCrystalSprite(22, true),   // crisp detailed 6-branch snowflake
    makeCrystalSprite(15, true),   // medium snowflake
    makeCrystalSprite(14, false),  // soft pure-white snow puff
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
    const isCrystal = Math.random() < (depth > 0.6 ? 0.58 : 0.32);
    const baseSize = (isCrystal ? (10 + depth * 14) : (6 + depth * 9)) * cfg.size;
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
      alpha: 0.55 + depth * 0.42,
      spriteIdx: isCrystal ? (depth > 0.72 ? 0 : 1) : 2,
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

  // Start softly 1.4s after load so visitor sees fresh snow right away if idle
  scheduleSnow(1400);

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
