// Bootstrap.
import { startParticles } from './particles.js';
import { route, startRouter } from './router.js';
import { renderHome } from './pyramid.js';
import { renderMember } from './member-view.js';
import { setupAudioToggle } from './audio.js';
import { triangleSvg } from './svg.js';

// Brand triangle
const tri = document.getElementById('brand-triangle');
if (tri) tri.innerHTML = triangleSvg();

// Particles
startParticles(document.getElementById('bg-canvas'));

// Audio
setupAudioToggle(document.getElementById('audio-toggle'));

// Routes
route('/', renderHome);
route(/^\/m\/(?<id>[\w-]+)$/, renderMember);

startRouter();

// Hide the splash once the first view is up
requestAnimationFrame(() => {
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('is-hidden');
  }, 200);
});
