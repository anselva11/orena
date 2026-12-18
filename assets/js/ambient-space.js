// Clean light-mode aerospace blueprint background for all ORENA subpages
// Keeps a bright, airy white corporate surface with subtle orbital hairlines and soft atmospheric depth.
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
  layer.className = 'pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FFFFFF]';

  layer.innerHTML = `
    <!-- Whisper-subtle aerospace image texture washed in crisp white -->
    <div id="ambient-photo-wrap" class="absolute inset-0 opacity-[0.055] will-change-transform">
      <img src="${backdropSrc}" alt="" class="h-[112%] w-full object-cover object-center grayscale contrast-125" />
    </div>
    <div class="absolute inset-0 bg-gradient-to-b from-white/75 via-white/85 to-[#F4F7FC]/95"></div>

    <!-- Soft Sky-Blue Aerospace Atmosphere Glows -->
    <div class="absolute -top-44 right-[-8%] h-[560px] w-[560px] rounded-full bg-[#3B82F6]/[0.07] blur-3xl"></div>
    <div class="absolute top-[45%] left-[-12%] h-[520px] w-[520px] rounded-full bg-[#0EA5E9]/[0.055] blur-3xl"></div>

    <!-- Subtle Technical Telemetry Nodes -->
    <canvas id="ambient-stars-canvas" class="absolute inset-0 h-full w-full"></canvas>

    <!-- Precision Aerospace Orbital Hairlines -->
    <svg class="absolute inset-0 h-full w-full opacity-[0.42]" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
      <ellipse cx="1180" cy="180" rx="780" ry="390" transform="rotate(-14 1180 180)" stroke="rgba(29,78,216,0.11)" stroke-width="1" stroke-dasharray="5 9" />
      <ellipse cx="240" cy="830" rx="860" ry="430" transform="rotate(9 240 830)" stroke="rgba(37,99,235,0.09)" stroke-width="0.9" />
      <circle cx="1140" cy="275" r="3" fill="#2563EB" opacity="0.25" />
      <circle cx="310" cy="640" r="2.5" fill="#1D4ED8" opacity="0.20" />
    </svg>
  `;

  document.body.prepend(layer);

  const main = document.querySelector('main');
  const footer = document.getElementById('site-footer');
  if (main) main.classList.add('relative', 'z-10');
  if (footer) footer.classList.add('relative', 'z-10');

  const photoWrap = document.getElementById('ambient-photo-wrap');
  if (photoWrap && !reduced) {
    window.addEventListener(
      'scroll',
      () => {
        const shift = Math.min(50, window.scrollY * 0.04);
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
  let nodes = [];

  function buildNodes() {
    const count = w < 768 ? 35 : 70;
    nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: idx % 3 === 0 ? 1.5 : 1.0,
      alpha: 0.12 + Math.random() * 0.22,
      speed: 0.01 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      tint: idx % 2 === 0 ? '#2563EB' : '#64748B',
    }));
  }

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildNodes();
    if (reduced) draw(0, 0);
  }

  function draw(timeSec, dt) {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reduced) {
        n.x += n.speed * dt * 60;
        if (n.x > w + 4) n.x = -4;
      }
      const pulse = reduced ? 1 : 0.72 + 0.28 * Math.sin(timeSec * 0.8 + n.phase);
      ctx.globalAlpha = n.alpha * pulse;
      ctx.fillStyle = n.tint;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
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
