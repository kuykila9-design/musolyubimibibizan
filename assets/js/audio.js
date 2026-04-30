// Optional ambient hum — pure WebAudio drone, low CPU. Off by default.
let ctx = null;
let nodes = null;
let on = false;

function start() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  const out = ctx.createGain();
  out.gain.value = 0;
  out.connect(ctx.destination);

  // three slow detuned sines
  const oscs = [55, 82.5, 110].map((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    o.detune.value = (i - 1) * 6;
    g.gain.value = 0.18 / 3;
    o.connect(g).connect(out);
    o.start();
    return o;
  });

  // gentle filter sweep
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 600;
  filter.Q.value = 0.5;
  out.disconnect();
  out.connect(filter).connect(ctx.destination);

  // fade in
  out.gain.cancelScheduledValues(ctx.currentTime);
  out.gain.linearRampToValueAtTime(0.0, ctx.currentTime);
  out.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 1.5);

  // slow LFO on filter
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.08;
  lfoGain.gain.value = 220;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();

  nodes = { out, oscs, filter, lfo };
}

function stop() {
  if (!ctx) return;
  const { out } = nodes;
  out.gain.cancelScheduledValues(ctx.currentTime);
  out.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
  setTimeout(() => {
    try { ctx.close(); } catch (_) {}
    ctx = null; nodes = null;
  }, 800);
}

export function setupAudioToggle(button) {
  button.addEventListener('click', async () => {
    on = !on;
    button.classList.toggle('is-on', on);
    button.setAttribute('aria-pressed', String(on));
    button.querySelector('.audio-label').textContent = `audio · ${on ? 'on' : 'off'}`;
    if (on) {
      start();
      if (ctx?.state === 'suspended') await ctx.resume();
    } else {
      stop();
    }
  });
}
