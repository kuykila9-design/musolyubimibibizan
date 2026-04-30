// Per-member detail view + signature animations.
import { MEMBERS, MEMBER_BY_ID } from './data.js';
import { runeSvg, avatarSvg, eyeSvg } from './svg.js';

function neighbours(id) {
  const i = MEMBERS.findIndex(m => m.id === id);
  if (i < 0) return { prev: null, next: null };
  const prev = MEMBERS[(i - 1 + MEMBERS.length) % MEMBERS.length];
  const next = MEMBERS[(i + 1) % MEMBERS.length];
  return { prev, next };
}

export async function renderMember({ id }, app) {
  const m = MEMBER_BY_ID[id];
  if (!m) {
    app.innerHTML = `<section class="hero"><h1 class="hero-title">пусто</h1><a href="#/" class="audio-toggle">← вернуться</a></section>`;
    return;
  }

  // Scope CSS variables to this view by inline style on the wrapper.
  const styleVars = `--accent:${m.accent}; --accent-soft:${m.accentSoft}; --accent-glow:${m.accentGlow};`;
  const { prev, next } = neighbours(id);

  app.innerHTML = `
    <a class="back-btn" href="#/" aria-label="Back to circle"
       style="${styleVars}">
      <span class="arrow">←</span>
      <span>в круг</span>
    </a>

    <article class="member-view" style="${styleVars}">
      <div class="accent-strip"></div>

      <section class="m-hero">
        <div class="m-avatar-stage">
          <div class="halo"></div>
          <div class="ring"></div>
          <div class="ring dashed"></div>
          <div class="avatar-disc" style="color:${m.accent}">
            ${avatarSvg(m.avatarKey)}
          </div>
        </div>
        <div class="m-title-block">
          <div class="m-eyebrow">Посвящённый ${m.rank} · ${m.role}</div>
          <h1 class="m-name">${m.name}</h1>
          <p class="m-tagline">${m.tagline}</p>
          <div class="m-stats">
            ${m.stats.map(s => `
              <div class="stat-orb">
                <span class="label">${s.label}</span>
                <span class="value">${s.value}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="m-section">
        <h2 class="m-section-title">Описание</h2>
        <p class="m-story">${m.story}</p>
        <blockquote class="m-quote">${m.quote}</blockquote>
      </section>

      <section class="m-section">
        <h2 class="m-section-title">Знаки</h2>
        <div class="traits">
          ${m.traits.map(t => `<span class="trait">${t}</span>`).join('')}
        </div>
      </section>

      <section class="m-section">
        <h2 class="m-section-title">Церемония</h2>
        <div class="signature-stage" id="sig-stage" data-signature="${m.signature}" style="color:${m.accent}"></div>
      </section>

      <nav class="m-pager" aria-label="Pagination">
        <a class="pager-link prev" href="#/m/${prev.id}">
          <span class="label">← предыдущий</span>
          <span class="name">${prev.name}</span>
        </a>
        <a class="pager-link next" href="#/m/${next.id}">
          <span class="label">следующий →</span>
          <span class="name">${next.name}</span>
        </a>
      </nav>
    </article>
  `;

  // build signature animation
  const stage = document.getElementById('sig-stage');
  if (stage) buildSignature(stage, m);

  // swipe nav (touch)
  enableSwipe(app, prev, next);
}

// ─────────────────────────────────────────────────────────────────────────────
// Swipe gesture between members
// ─────────────────────────────────────────────────────────────────────────────
function enableSwipe(root, prev, next) {
  let startX = 0, startY = 0, t0 = 0;
  let active = false;
  const onStart = (e) => {
    if (e.touches.length !== 1) return;
    active = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    t0 = performance.now();
  };
  const onEnd = (e) => {
    if (!active) return;
    active = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    const dt = performance.now() - t0;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && dt < 800) {
      if (dx < 0 && next) location.hash = `#/m/${next.id}`;
      if (dx > 0 && prev) location.hash = `#/m/${prev.id}`;
    }
  };
  root.addEventListener('touchstart', onStart, { passive: true });
  root.addEventListener('touchend', onEnd, { passive: true });
}

// ─────────────────────────────────────────────────────────────────────────────
// Signature animations — one per member
// ─────────────────────────────────────────────────────────────────────────────
function buildSignature(stage, m) {
  // wipe and run
  stage.innerHTML = '';
  const builders = {
    eye: sigEye,
    baber: sigBaber,
    anis: sigAnis,
    theosabama: sigTheosabama,
    savlat: sigSavlat,
    wandrly: sigWandrly,
    talent: sigTalent,
    pixie: sigPixie,
    owner: sigOwner,
  };
  (builders[m.signature] || sigEye)(stage, m);
}

function sigEye(stage, m) {
  stage.innerHTML = `
    <div class="sig-layer" style="display:grid;place-items:center;">
      <div class="sig-eye">
        <div class="lid"></div>
        <div class="iris"></div>
        <div class="pupil" id="pupil"></div>
      </div>
    </div>
    <div class="sig-blink" id="blink"></div>
  `;
  const pupil = stage.querySelector('#pupil');
  const blink = stage.querySelector('#blink');
  // pupil follows pointer
  const onMove = (e) => {
    const rect = stage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const t = e.touches ? e.touches[0] : e;
    const dx = (t.clientX - cx) / rect.width;
    const dy = (t.clientY - cy) / rect.height;
    const tx = Math.max(-30, Math.min(30, dx * 80));
    const ty = Math.max(-15, Math.min(15, dy * 40));
    pupil.style.transform = `translate(${tx}px, ${ty}px)`;
  };
  window.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
  // blink loop
  setInterval(() => {
    blink.animate([
      { transform: 'scaleY(0)' },
      { transform: 'scaleY(60)' },
      { transform: 'scaleY(0)' }
    ], { duration: 280, easing: 'cubic-bezier(.86,0,.07,1)' });
  }, 4500);
}

function sigBaber(stage) {
  // floating code lines that converge into a smiley
  const snippets = [
    'const happy = true;',
    'while (alive) joy();',
    'if (bug) lol();',
    '// just ship it',
    'commit("smile");',
    '() => 😄',
    'export const baber',
    'merge(joy, code)',
  ];
  const codeHtml = snippets.map((s, i) => {
    const top = 8 + (i / snippets.length) * 80 + (Math.random() * 8 - 4);
    const left = 5 + Math.random() * 80;
    return `<div class="sig-code" style="top:${top}%; left:${left}%; animation-delay:${i * 200}ms">${s}</div>`;
  }).join('');
  stage.innerHTML = codeHtml + `<div class="sig-smiley">:)</div>`;
}

function sigAnis(stage) {
  const candles = Array.from({ length: 14 }, (_, i) =>
    `<div class="sig-candle" style="animation-delay:${i * 120}ms"></div>`
  ).join('');
  stage.innerHTML = `
    <div class="sig-candles">${candles}</div>
    <div class="sig-cat">🐈‍⬛</div>
  `;
}

function sigTheosabama(stage) {
  // vortex with two orbits
  const orbits = `
    <div class="sig-orbit" style="--orbit-r: 110px; animation-duration: 4s"></div>
    <div class="sig-orbit" style="--orbit-r: 70px; animation-duration: 2.8s; animation-direction: reverse"></div>
    <div class="sig-orbit" style="--orbit-r: 150px; animation-duration: 7s; animation-delay: -2s"></div>
  `;
  stage.innerHTML = `
    <div class="sig-vortex"></div>
    <div class="sig-layer" style="display:grid;place-items:center;">
      <div style="position:relative;width:1px;height:1px">${orbits}</div>
    </div>
  `;
}

function sigSavlat(stage) {
  const lines = [
    '$ npm run build',
    '> compiling 1024 modules…',
    '> tests: 142 passed',
    '$ deploy --force',
    '> ok. (3am, no sleep)',
    '$ vim ~/.brain',
    '> rm -rf rest',
  ];
  const rows = lines.map((l, i) =>
    `<div class="row" style="animation-delay:${i * 0.6}s, ${i * 0.6}s">${l}</div>`
  ).join('');
  stage.innerHTML = `
    <div class="sig-sun-moon"></div>
    <div class="sig-terminal">${rows}</div>
  `;
}

function sigWandrly(stage) {
  // golden mandala that draws itself + owl emblem
  stage.innerHTML = `
    <div class="sig-layer" style="display:grid;place-items:center">
      <div class="sig-mandala">${runeSvg('mandala')}</div>
    </div>
    <div class="sig-layer" style="display:grid;place-items:center;pointer-events:none">
      <div style="width:24%;aspect-ratio:1;color:${getComputedStyle(stage).color};opacity:.95;filter:drop-shadow(0 0 22px var(--accent-glow));animation:scale-in 1.2s var(--ease-cinema) 1.5s both, breath 5s var(--ease-breath) 3s infinite">
        ${avatarSvg('wandrly')}
      </div>
    </div>
  `;
}

function sigTalent(stage) {
  // 12 falling roses + REJECTED stamp
  const roses = Array.from({ length: 14 }, (_, i) => {
    const left = (i / 14) * 100;
    const dur = 4 + Math.random() * 3;
    const dx = (Math.random() - 0.5) * 80;
    const delay = Math.random() * 4;
    return `<div class="sig-rose" style="left:${left}%; --dx:${dx}px; animation-duration:${dur}s; animation-delay:${delay}s">🌹</div>`;
  }).join('');
  stage.innerHTML = `
    ${roses}
    <div class="sig-stamp">REJECTED</div>
  `;
}

function sigPixie(stage) {
  const confetti = Array.from({ length: 30 }, (_, i) => {
    const left = Math.random() * 100;
    const dx = (Math.random() - 0.5) * 200;
    const delay = Math.random() * 4;
    const colors = ['#b072ff', '#ff7ad9', '#3ddc97', '#f6c945', '#00d1ff'];
    const bg = colors[Math.floor(Math.random() * colors.length)];
    return `<div class="sig-confetti" style="left:${left}%; --dx:${dx}px; background:${bg}; animation-duration:${3 + Math.random() * 3}s; animation-delay:${delay}s"></div>`;
  }).join('');
  const bars = Array.from({ length: 28 }, (_, i) =>
    `<div class="sig-wave-bar" style="animation-delay:${(i * 60)}ms"></div>`
  ).join('');
  const laughs = ['HA', 'HEH', 'XD', 'HA', 'LOL', '😂'].map((w, i) => {
    const left = 10 + Math.random() * 80;
    const top = 10 + Math.random() * 50;
    return `<div class="sig-laugh" style="left:${left}%; top:${top}%; animation-delay:${i * 400}ms">${w}</div>`;
  }).join('');
  stage.innerHTML = confetti + laughs + `<div class="sig-waveform">${bars}</div>`;
}

function sigOwner(stage) {
  const orbits = Array.from({ length: 8 }, (_, i) => {
    const r = 80 + i * 14;
    const dur = 6 + i * 0.6;
    const dir = i % 2 ? 'reverse' : 'normal';
    return `<div class="sig-diamond" style="--orbit-r:${r}px; animation-duration:${dur}s; animation-direction:${dir}; animation-delay:${-i * 0.4}s">◆</div>`;
  }).join('');
  stage.innerHTML = `
    <div class="sig-67">6 · 7</div>
    <div class="sig-layer" style="display:grid;place-items:center;pointer-events:none">
      <div style="position:relative;width:1px;height:1px">${orbits}</div>
    </div>
    <div class="sig-heart">♥</div>
  `;
}
