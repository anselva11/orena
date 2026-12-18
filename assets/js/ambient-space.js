// Subtle ambient deep-space background for all ORENA subpages
// Keeps a cohesive aerospace atmosphere without distracting from content or feeling flashy.
import { prefersReducedMotion } from './motion-ui.js';

export function initAmbientSpace() {
  // Skip on homepage because homepage runs the full hero Earth + satellite space engine
  if (document.getElementById('hero-stars')) return;
  if (document.getElementById('ambient-space-layer')) return;

  const reduced = prefersReducedMotion();

  const layer = document.createElement('div');
  layer.id = 'ambient-space-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.className = 'pointer-events-none fixed inset-0 z-0 overflow-hidden';

  layer.innerHTML = `
    <canvas id="ambient-stars-canvas" class="absolute inset-0 h-full w-full"></canvas>
    <!-- Soft deep-navy atmospheric glow & thin orbital hairlines -->
    <div class="absolute -top-48 right-[-12%] h-[560px] w-[560px] rounded-full bg-[#4A9EFF]/[0.055] blur-3xl"></div>
    <div class="absolute bottom-[-220px] left-[-10%] h-[520px] w-[620px] rounded-full bg-[#1C4E99]/[0.08] blur-3xl"></div>
    <svg class="absolute inset-0 h-full w-full opacity-[0.16]" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
      <ellipse cx="1160" cy="180" rx="740" ry="380" transform="rotate(-14 1160 180)" stroke="rgba(145,199,255,0.22)" stroke-width="0.9" stroke-dasharray="4 10" />
      <ellipse cx="260" cy="820" rx="820" ry="420" transform="rotate(8 260 820)" stroke="rgba(74,158,255,0.16)" stroke-width="0.8" />
    </svg>
  `;

  document.body.prepend(layer);

  // Ensure main and footer sit cleanly above ambient background layer
  const main = document.querySelector('main');
  const footer = document.getElementById('site-footer');
  if (main) main.classList.add('relative', 'z-10');
  if (footer) footer.classList.add('relative', 'z-10');

  const canvas = document.getElementById('ambient-stars-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let stars = [];

  function buildStars() {
    const count = w < 768 ? 45 : 85;
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.55 + Math.random() * 0.95,
      alpha: 0.14 + Math.random() * 0.38,
      speed: 0.012 + Math.random() * 0.025,
      twinkle: Math.random() * Math.PI * 2,
      twinkleRate: 0.4 + Math.random() * 0.9,
      tint: Math.random() > 0.8 ? '#91C7FF' : '#FFFFFF',
    }));
  }

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildStars();
    if (reduced) draw(0, 0);
  }

  function draw(timeSec, dt) {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      if (!reduced) {
        s.x += s.speed * dt * 60;
        if (s.x > w + 3) s.x = -3;
      }
      const tw = reduced ? 1 : 0.72 + 0.28 * Math.sin(timeSec * s.twinkleRate + s.twinkle);
      ctx.globalAlpha = s.alpha * tw;
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  window.addEventListener('resize', resize);
  resize();

  if (!reduced) {
    let last = performance.now();
    const start = last;
    let rafId = null;

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw((now - start) / 1000, dt);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        last = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    });
  }
}
