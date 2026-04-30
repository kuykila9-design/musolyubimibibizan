// Renders the main hero + pyramid grid view.
import { MEMBERS, MEMBER_BY_ID, PYRAMID_ROWS } from './data.js';
import { eyeSvg, runeSvg, avatarSvg } from './svg.js';

function letters(text) {
  return [...text].map((ch, i) => {
    if (ch === ' ') return '<span class="space">&nbsp;</span>';
    return `<span class="letter" style="animation-delay:${i * 60 + 200}ms">${ch}</span>`;
  }).join('');
}

function memberCard(m, idx) {
  return `
    <a class="member-card" href="#/m/${m.id}"
       style="--accent:${m.accent}; --accent-soft:${m.accentSoft}; --accent-glow:${m.accentGlow}; --idx:${idx}"
       aria-label="${m.name} — ${m.role}">
      <span class="index">${m.rank}</span>
      <span class="badge">${m.badge}</span>
      <span class="rune" aria-hidden="true">${runeSvg(m.rune)}</span>
      <span class="avatar" aria-hidden="true" style="color:${m.accent}">${avatarSvg(m.avatarKey)}</span>
      <span class="meta">
        <span class="nick">${m.name}</span>
        <span class="role">${m.role}</span>
      </span>
    </a>
  `;
}

export async function renderHome(_, app) {
  let cardIdx = 0;

  const rowsHtml = PYRAMID_ROWS.map(row => {
    return `<div class="pyramid-row">${
      row.map(id => memberCard(MEMBER_BY_ID[id], cardIdx++)).join('')
    }</div>`;
  }).join('');

  app.innerHTML = `
    <section class="hero" aria-label="Illuminati hero">
      <div class="eye-stage" id="eye-stage" aria-hidden="true">
        <div class="ring"></div>
        <div class="ring"></div>
        <div class="ring"></div>
        <div class="triangle-bg" style="color:#d4af37">${eyeSvg({ size: 280 })}</div>
      </div>
      <h1 class="hero-title">
        <span class="word">${letters('ILLUMINATI')}</span>
        <span class="word accent">${letters('WANDRLY')}</span>
      </h1>
      <p class="hero-subtitle">девять посвящённых · один круг</p>
      <div class="hero-meta">
        <span><span class="pip">●</span> Ordo Vivit</span>
        <span><span class="pip">●</span> Anno MMXXVI</span>
        <span><span class="pip">●</span> Sigillum Aureum</span>
      </div>
      <div class="scroll-cue">scroll · круг ниже</div>
    </section>

    <header class="section-head">
      <span class="kicker">Участники · 9</span>
      <h2>Круг посвящённых</h2>
      <p>Нажми на любого, чтобы увидеть его сигил, описание и личную церемонию ордена.</p>
    </header>

    <nav class="pyramid" aria-label="Members of the order">
      ${rowsHtml}
    </nav>

    <footer class="site-footer">
      <div class="eye-mini" style="color:#d4af37">${eyeSvg({ size: 36 })}</div>
      <p>Wandrly · Ordo · MMXXVI</p>
      <p>Сделано с любовью для круга. Свет в каждом из нас.</p>
    </footer>
  `;

  // Eye tracks pointer (cursor or device tilt fallback)
  const stage = document.getElementById('eye-stage');
  if (stage) {
    const onMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const t = e.touches ? e.touches[0] : e;
      const dx = (t.clientX - cx) / rect.width;
      const dy = (t.clientY - cy) / rect.height;
      const limit = 8;
      stage.style.setProperty('--tx', `${Math.max(-limit, Math.min(limit, dx * 18))}px`);
      stage.style.setProperty('--ty', `${Math.max(-limit, Math.min(limit, dy * 18))}px`);
      const tri = stage.querySelector('.triangle-bg');
      if (tri) tri.style.transform = `translate(${dx * 8}px, ${dy * 8}px)`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });

    // device tilt
    if ('DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientation', (e) => {
        if (e.beta == null || e.gamma == null) return;
        const tri = stage.querySelector('.triangle-bg');
        if (tri) tri.style.transform = `translate(${(e.gamma || 0) * 0.4}px, ${(e.beta || 0) * 0.2}px)`;
      });
    }
  }

  // Stagger reveal — already handled by --idx animation-delay in CSS.

  // Smooth scroll the order into view if user clicks scroll cue
  const cue = document.querySelector('.scroll-cue');
  if (cue) {
    cue.addEventListener('click', () => {
      document.querySelector('.section-head')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}
