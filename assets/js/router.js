// Tiny hash-based router with cinematic curtain transitions.

const routes = [];

export function route(pattern, handler) {
  routes.push({ pattern, handler });
}

export function navigate(hash, { replace = false } = {}) {
  if (typeof hash !== 'string') return;
  if (!hash.startsWith('#')) hash = '#' + hash;
  if (replace) location.replace(hash);
  else if (location.hash !== hash) location.hash = hash;
  else dispatch();
}

function match(path) {
  for (const r of routes) {
    if (typeof r.pattern === 'string') {
      if (r.pattern === path) return { handler: r.handler, params: {} };
    } else if (r.pattern instanceof RegExp) {
      const m = path.match(r.pattern);
      if (m) return { handler: r.handler, params: m.groups || {} };
    }
  }
  return null;
}

let lastPath = null;

async function dispatch() {
  const path = (location.hash || '#/').replace(/^#/, '') || '/';
  if (path === lastPath) return;
  lastPath = path;

  const m = match(path);
  const app = document.getElementById('app');
  if (!m) {
    app.innerHTML = `<section class="hero"><h1 class="hero-title">404</h1><p class="hero-subtitle">потерянная душа</p><a href="#/" class="audio-toggle" style="margin-top:24px">← вернуться в круг</a></section>`;
    return;
  }

  await playCurtain(m.params.accent);
  app.innerHTML = '';
  window.scrollTo({ top: 0, behavior: 'instant' });
  await m.handler(m.params, app);
}

function playCurtain(accent) {
  return new Promise(resolve => {
    const c = document.getElementById('curtain');
    if (!c) return resolve();
    if (accent) c.style.background = `linear-gradient(180deg, ${accent}, #000)`;
    else c.style.background = '';

    c.classList.remove('is-active');
    // force reflow so the animation can restart cleanly
    void c.offsetWidth;
    c.classList.add('is-active');

    // Swap content at peak coverage (~600ms). Let the wipe finish naturally,
    // then strip the class on animationend so it resets above the viewport.
    setTimeout(resolve, 600);
    c.addEventListener('animationend', () => {
      c.classList.remove('is-active');
    }, { once: true });
  });
}

export function startRouter() {
  window.addEventListener('hashchange', dispatch);
  dispatch();
}
