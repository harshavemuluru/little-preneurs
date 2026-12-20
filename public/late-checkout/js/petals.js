// A few cherry-blossom petals drifting behind the page, for K-Fest Asia.
// Decorative: ignores clicks, pauses in background tabs, and doesn't run for
// people who prefer reduced motion. Used by the homepage and /seoulful.
(() => {
  if (window.__petals || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.__petals = true;

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const COLORS = ['#F7A8C4', '#FBC6D8', '#F18FB3'];
  let w, h, petals = [], raf = 0, last = 0;

  const make = (anywhere) => ({
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : -20,
    r: 5 + Math.random() * 5,
    vy: 0.4 + Math.random() * 0.6,
    vx: 0.15 + Math.random() * 0.35,
    phase: Math.random() * 6.28,
    spin: 0.006 + Math.random() * 0.014,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = w < 700 ? 7 : 18;
    while (petals.length < n) petals.push(make(true));
    petals.length = n;
  };

  const frame = (t) => {
    raf = requestAnimationFrame(frame);
    const dt = last ? Math.min((t - last) / 16.67, 3) : 1;
    last = t;
    ctx.clearRect(0, 0, w, h);
    petals.forEach((p, i) => {
      p.phase += p.spin * dt;
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(p.phase * 2) * 0.5) * dt;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.phase * 2);
      ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.phase))); // the petal turning over
      ctx.globalAlpha = 0.7;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.bezierCurveTo(p.r, -p.r * 0.9, p.r * 0.9, p.r * 0.6, 0, p.r);
      ctx.bezierCurveTo(-p.r * 0.9, p.r * 0.6, -p.r, -p.r * 0.9, 0, -p.r);
      ctx.fill();
      ctx.restore();
      if (p.y > h + 20 || p.x > w + 20) petals[i] = make(false);
    });
  };

  const run = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (!document.hidden) raf = requestAnimationFrame(frame);
  };
  resize();
  run();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', run);
})();
