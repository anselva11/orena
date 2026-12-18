// Unified atmospheric deep-space background for all ORENA subpages
// Combines a subtle page-matched orbital backdrop, multi-depth starfield,
// soft atmospheric light, and precision orbital hairlines.
import { prefersReducedMotion } from './motion-ui.js';

const PAGE_BACKDROPS = {
  'about.html': 'assets/images/earth-horizon.webp',
  'divisions.html': 'assets/images/insight-comms.webp',
  'solutions.html': 'assets/images/division-intelligence.webp',
  'mission-control.html': 'assets/images/insight-data.webp',
  'careers.html': 'assets/images/ground-station.webp',
  'news.html': 'assets/images/earth-horizon.webp',
  'article.html': 'assets/images/earth-horizon.webp',
  'contact.html': 'assets/images/earth-horizon.webp',
  'privacy.html': 'assets/images/earth-horizon.webp',
  'terms.html': 'assets/images/earth-horizon.webp',
};

export function initAmbientSpace() {
  // Skip on homepage because homepage runs the full hero Earth + satellite space engine
  if (document.getElementById('hero-stars')) return;
  if (document.getElementById('ambient-space-layer')) return;

  const reduced = prefersReducedMotion();
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const backdropSrc = PAGE_BACKDROPS[page] || 'assets/images/earth-horizon.webp';

  const layer = document.createElement('div');
  layer.id = 'ambient-space-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.className = 'pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020713]';

  layer.innerHTML = `
    <!-- Soft Page-Matched Orbital Horizon Backdrop -->
    <div id="ambient-photo-wrap" class="absolute inset-0 opacity-[0.18] will-change-transform">
      <img src="${backdropSrc}" alt="" class="h-[112%] w-full object-cover object-center blur-[1px] saturate-110" />
    </div>
    <div class="absolute inset-0 bg-gradient-to-b from-[#020713]/75 via-[#020713]/55 to-[#020713]/92"></div>

    <!-- Atmospheric Electric-Blue & Deep Navy Glows -->
    <div class="absolute -top-44 right-[-8%] h-[580px] w-[580px] rounded-full bg-[#4A9EFF]/[0.09] blur-3xl"></div>
    <div class="absolute top-[42%] left-[-12%] h-[520px] w-[520px] rounded-full bg-[#1C4E99]/[0.10] blur-3xl"></div>
    <div class="absolute -bottom-52 right-[15%] h-[520px] w-[680px] rounded-full bg-[#4A9EFF]/[0.07] blur-3xl"></div>

    <!-- Multi-Layer Animated Cosmic Starfield -->
    <canvas id="ambient-stars-canvas" class="absolute inset-0 h-full w-full"></canvas>

    <!-- Precision Aerospace Coordinate Rings & Hairlines -->
    <svg class="absolute inset-0 h-full w-full opacity-[0.26]" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="amb-arc-a" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#4A9EFF" stop-opacity="0" />
          <stop offset="50%" stop-color="#91C7FF" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#4A9EFF" stop-opacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="1180" cy="190" rx="780" ry="390" transform="rotate(-14 1180 190)" stroke="url(#amb-arc-a)" stroke-width="1" stroke-dasharray="5 9" />
      <ellipse cx="240" cy="830" rx="860" ry="430" transform="rotate(9 240 830)" stroke="rgba(74,158,255,0.20)" stroke-width="0.9" />
      <circle cx="1140" cy="285" r="2.5" fill="#91C7FF" opacity="0.55" />
      <circle cx="310" cy="640" r="2" fill="#4A9EFF" opacity="0.45" />
    </svg>
  `;

  document.body.prepend(layer);

  // Ensure main and footer sit cleanly above ambient background layer
  const main = document.querySelector('main');
  const footer = document.getElementById('site-footer');
  if (main) main.classList.add('relative', 'z-10');
  if (footer) footer.classList.add('relative', 'z-10');

  // Subtle vertical scroll parallax on background image
  const photoWrap = document.getElementById('ambient-photo-wrap');
  if (photoWrap && !reduced) {
    window.addEventListener(
      'scroll',
      () => {
        const shift = Math.min(60, window.scrollY * 0.045);
        photoWrap.style.transform = `translate3d(0, ${-shift.toFixed(1)}px, 0)`;
      },
      { passive: true }
    );
  }

  const canvas = document.getElementById('ambient-stars-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let stars = [];

  function buildStars() {
    const count = w < 768 ? 65 : 130;
    stars = Array.from({ length: count }, (_, idx) => {
      const layer = idx % 2;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: layer === 0 ? 0.55 + Math.random() * 0.65 : 0.9 + Math.random() * 1.0,
        alpha: 0.18 + Math.random() * 0.45,
        speed: (layer + 1) * 0.015,
        twinkle: Math.random() * Math.PI * 2,
        twinkleRate: 0.45 + Math.random() * 1.0,
        tint: Math.random() > 0.78 ? '#91C7FF' : '#FFFFFF',
      };
    });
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
