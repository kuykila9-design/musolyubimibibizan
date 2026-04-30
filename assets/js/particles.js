// Lightweight particle / starfield background.
// Adapts particle count to screen size + DPR; respects reduced-motion.

export function startParticles(canvas) {
  const ctx = canvas.getContext('2d', { alpha: true });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0, h = 0, dpr = 1, particles = [];
  let raf = 0, mouseX = -9999, mouseY = -9999;

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth = window.innerWidth;
    h = canvas.clientHeight = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const area = w * h;
    const target = Math.min(140, Math.max(40, Math.floor(area / 14000)));
    if (particles.length !== target) {
      particles = Array.from({ length: target }, () => spawn());
    }
  }

  function spawn() {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      a: Math.random() * 0.6 + 0.2,
      hue: Math.random() < 0.85 ? 'gold' : (Math.random() < 0.5 ? 'violet' : 'cyan'),
      twinkle: Math.random() * Math.PI * 2,
    };
  }

  const colors = {
    gold:   [212, 175, 55],
    violet: [124, 92, 255],
    cyan:   [0, 209, 255],
  };

  function step(t) {
    ctx.clearRect(0, 0, w, h);

    // soft vignette
    const grad = ctx.createRadialGradient(w/2, h/2, Math.min(w,h)*0.1, w/2, h/2, Math.max(w,h)*0.7);
    grad.addColorStop(0, 'rgba(212,175,55,0.04)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.twinkle += 0.02;

      // mouse repulsion
      const dx = p.x - mouseX, dy = p.y - mouseY;
      const dist2 = dx*dx + dy*dy;
      if (dist2 < 90*90) {
        const f = (90 - Math.sqrt(dist2)) / 90;
        p.x += (dx / Math.sqrt(dist2)) * f * 1.6;
        p.y += (dy / Math.sqrt(dist2)) * f * 1.6;
      }

      // wrap
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10;
      if (p.y > h + 10) p.y = -10;

      const tw = (Math.sin(p.twinkle) + 1) / 2;
      const alpha = p.a * (0.55 + tw * 0.45);
      const [r, g, b] = colors[p.hue];

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (1 + tw * 0.4), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(${r},${g},${b},${alpha * 0.8})`;
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    raf = requestAnimationFrame(step);
  }

  function staticPaint() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      const [r, g, b] = colors[p.hue];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${p.a})`;
      ctx.fill();
    }
  }

  function onMove(e) {
    const t = e.touches ? e.touches[0] : e;
    mouseX = t.clientX;
    mouseY = t.clientY;
  }
  function onLeave() { mouseX = -9999; mouseY = -9999; }

  size();
  window.addEventListener('resize', size, { passive: true });
  window.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('mouseleave', onLeave);
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('touchend', onLeave);

  if (reduced) {
    staticPaint();
  } else {
    raf = requestAnimationFrame(step);
  }

  // pause when tab hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else if (!reduced) {
      raf = requestAnimationFrame(step);
    }
  });
}
