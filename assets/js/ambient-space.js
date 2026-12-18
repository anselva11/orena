// Unified Deep-Space Cosmic Background Engine for ALL ORENA pages
// Renders animated multi-layer twinkling starfield, deep nebula glow, page-matched orbital imagery,
// planetary horizon arc, and an orbiting micro-satellite dot across every page (including below the Homepage hero).
import { prefersReducedMotion } from './motion-ui.js';

const PAGE_BACKDROPS = {
  'index.html': 'assets/images/earth-horizon.webp',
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
  if (document.getElementById('ambient-space-layer')) return;

  const reduced = prefersReducedMotion();
  const isHome = Boolean(document.getElementById('hero-stars'));
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const backdropSrc = PAGE_BACKDROPS[page] || 'assets/images/earth-horizon.webp';

  const layer = document.createElement('div');
  layer.id = 'ambient-space-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.className = 'pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020713]';

  layer.innerHTML = `
    <!-- Deep Space Nebula & Cosmic Horizon Backdrop -->
    <div id="ambient-photo-wrap" class="absolute inset-0 ${isHome ? 'opacity-[0.20]' : 'opacity-[0.30]'} will-change-transform">
      <img src="${backdropSrc}" alt="" class="h-[114%] w-full object-cover object-center" />
    </div>
    <div class="absolute inset-0 bg-gradient-to-b from-[#020713]/72 via-[#020713]/58 to-[#020713]/92"></div>

    <!-- Electric-Blue Atmospheric & Deep Space Glows -->
    <div class="absolute -top-44 right-[-8%] h-[580px] w-[580px] rounded-full bg-[#4A9EFF]/[0.12] blur-3xl"></div>
    <div class="absolute top-[42%] left-[-12%] h-[540px] w-[540px] rounded-full bg-[#1C4E99]/[0.16] blur-3xl"></div>
    <div class="absolute -bottom-48 right-[15%] h-[520px] w-[680px] rounded-full bg-[#4A9EFF]/[0.10] blur-3xl"></div>

    <!-- Multi-Layer Animated Cosmic Starfield -->
    <canvas id="ambient-stars-canvas" class="absolute inset-0 h-full w-full"></canvas>

    <!-- Orbital Trajectories & Moving Satellite Beacon -->
    <svg id="ambient-orbit-svg" class="absolute inset-0 h-full w-full opacity-[0.55]" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="amb-orbit-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#4A9EFF" stop-opacity="0" />
          <stop offset="45%" stop-color="#91C7FF" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#4A9EFF" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Upper-right orbital ring -->
      <circle cx="1320" cy="-140" r="500" stroke="rgba(145,199,255,0.12)" stroke-width="1" />
      <circle cx="1320" cy="-140" r="555" stroke="rgba(74,158,255,0.09)" stroke-width="0.9" stroke-dasharray="4 8" />

      <!-- Primary Animated Orbital Path -->
      <ellipse class="orbit-dash-anim" cx="760" cy="480" rx="820" ry="340" transform="rotate(-14 760 480)" stroke="url(#amb-orbit-sweep)" stroke-width="1.1" stroke-dasharray="6 10" />
      <ellipse cx="720" cy="520" rx="940" ry="410" transform="rotate(8 720 520)" stroke="rgba(145,199,255,0.08)" stroke-width="0.9" />

      <!-- Live Orbiting Satellite Dot along Ellipse -->
      <g id="ambient-orbit-sat" transform="translate(760, 140)">
        <circle r="8" fill="rgba(74,158,255,0.22)" />
        <circle r="2.6" fill="#FFFFFF" />
      </g>
    </svg>
  `;

  document.body.prepend(layer);

  const main = document.querySelector('main');
  const footer = document.getElementById('site-footer');
  if (main) main.classList.add('relative', 'z-10');
  if (footer) footer.classList.add('relative', 'z-10');

  // Subtle vertical scroll parallax on space photo backdrop
  const photoWrap = document.getElementById('ambient-photo-wrap');
  if (photoWrap && !reduced) {
    window.addEventListener(
      'scroll',
      () => {
        const shift = Math.min(70, window.scrollY * 0.045);
        photoWrap.style.transform = `translate3d(0, ${-shift.toFixed(1)}px, 0)`;
      },
      { passive: true }
    );
  }

  const canvas = document.getElementById('ambient-stars-canvas');
  const satMarker = document.getElementById('ambient-orbit-sat');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let stars = [];

  function buildStars() {
    const count = w < 768 ? 90 : 190;
    stars = Array.from({ length: count }, (_, idx) => {
      const depth = idx % 3;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: depth === 0 ? 0.65 + Math.random() * 0.45 : depth === 1 ? 0.9 + Math.random() * 0.65 : 1.2 + Math.random() * 0.85,
        isCross: idx % 18 === 0,
        alpha: 0.25 + Math.random() * 0.65,
        speed: (depth + 1) * 0.015,
        phase: Math.random() * Math.PI * 2,
        twinkleRate: 0.5 + Math.random() * 1.3,
        tint: idx % 4 === 0 ? '#91C7FF' : '#FFFFFF',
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
        if (s.x > w + 6) s.x = -6;
      }
      const pulse = reduced ? 1 : 0.62 + 0.38 * Math.sin(timeSec * s.twinkleRate + s.phase);
      ctx.globalAlpha = s.alpha * pulse;
      ctx.fillStyle = s.tint;

      if (s.isCross) {
        ctx.fillRect(s.x - 3.5, s.y - 0.5, 7, 1);
        ctx.fillRect(s.x - 0.5, s.y - 3.5, 1, 7);
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    if (satMarker && !reduced) {
      const angle = timeSec * 0.085;
      const cx = 760;
      const cy = 480;
      const rx = 820;
      const ry = 340;
      const rot = (-14 * Math.PI) / 180;
      const ex = rx * Math.cos(angle);
      const ey = ry * Math.sin(angle);
      const sx = cx + ex * Math.cos(rot) - ey * Math.sin(rot);
      const sy = cy + ex * Math.sin(rot) + ey * Math.cos(rot);
      satMarker.setAttribute('transform', `translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`);
    }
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
