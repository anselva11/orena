// Simple, clean space-themed aerospace background for ORENA SPACE SYSTEMS
// Renders subtle orbital trajectories, a drifting micro-satellite beacon, crisp constellation stars,
// and soft celestial atmospheric light on a clean white canvas.
import { prefersReducedMotion } from './motion-ui.js';

export function initAmbientSpace() {
  if (document.getElementById('hero-stars')) return;
  if (document.getElementById('ambient-space-layer')) return;

  const reduced = prefersReducedMotion();

  const layer = document.createElement('div');
  layer.id = 'ambient-space-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.className = 'pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#F2F6FC]';

  layer.innerHTML = `
    <!-- Soft Celestial Atmospheric Glows -->
    <div class="absolute -top-36 right-[-6%] h-[520px] w-[520px] rounded-full bg-[#3B82F6]/[0.075] blur-3xl"></div>
    <div class="absolute bottom-[-180px] left-[-8%] h-[460px] w-[460px] rounded-full bg-[#0EA5E9]/[0.055] blur-3xl"></div>

    <!-- Subtle Space Starfield & Constellation Canvas -->
    <canvas id="ambient-stars-canvas" class="absolute inset-0 h-full w-full"></canvas>

    <!-- Minimalist Orbital Trajectory Schematic -->
    <svg id="ambient-orbit-svg" class="absolute inset-0 h-full w-full opacity-[0.72]" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="planet-limb-grad" cx="50%" cy="50%" r="50%">
          <stop offset="68%" stop-color="#DBEAFE" stop-opacity="0" />
          <stop offset="92%" stop-color="#93C5FD" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#2563EB" stop-opacity="0.22" />
        </radialGradient>
        <linearGradient id="orbit-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0" />
          <stop offset="45%" stop-color="#2563EB" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#3B82F6" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Subtle Planetary Horizon Arc (Top Right) -->
      <circle cx="1320" cy="-140" r="480" fill="url(#planet-limb-grad)" stroke="rgba(37,99,235,0.12)" stroke-width="1" />
      <circle cx="1320" cy="-140" r="535" stroke="rgba(37,99,235,0.08)" stroke-width="0.9" stroke-dasharray="4 8" />

      <!-- Primary Animated Orbital Path -->
      <ellipse class="orbit-dash-anim" cx="760" cy="480" rx="820" ry="340" transform="rotate(-14 760 480)" stroke="url(#orbit-sweep)" stroke-width="1.1" stroke-dasharray="6 10" />
      <ellipse cx="720" cy="520" rx="940" ry="410" transform="rotate(8 720 520)" stroke="rgba(15,23,42,0.045)" stroke-width="1" />

      <!-- Subtle Spacecraft Coordinates & Nodes -->
      <g opacity="0.55">
        <circle cx="320" cy="210" r="2" fill="#2563EB" />
        <circle cx="320" cy="210" r="7" stroke="rgba(37,99,235,0.22)" stroke-width="0.8" />
        <path d="M1180 650h12M1186 644v12" stroke="rgba(37,99,235,0.35)" stroke-width="1" />
        <path d="M180 710h10M185 705v10" stroke="rgba(15,23,42,0.18)" stroke-width="1" />
      </g>

      <!-- Live Orbiting Micro-Satellite Dot along Ellipse -->
      <g id="ambient-orbit-sat" transform="translate(760, 140)">
        <circle r="7" fill="rgba(37,99,235,0.12)" />
        <circle r="2.6" fill="#1D4ED8" />
      </g>
    </svg>
  `;

  document.body.prepend(layer);

  const main = document.querySelector('main');
  const footer = document.getElementById('site-footer');
  if (main) main.classList.add('relative', 'z-10');
  if (footer) footer.classList.add('relative', 'z-10');

  const canvas = document.getElementById('ambient-stars-canvas');
  const satMarker = document.getElementById('ambient-orbit-sat');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let stars = [];

  function buildStars() {
    const count = w < 768 ? 42 : 82;
    stars = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: idx % 5 === 0 ? 1.8 : 0.9 + Math.random() * 0.7,
      isCross: idx % 9 === 0,
      alpha: 0.14 + Math.random() * 0.28,
      speed: 0.008 + Math.random() * 0.016,
      phase: Math.random() * Math.PI * 2,
      tint: idx % 3 === 0 ? '#2563EB' : '#64748B',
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
        if (s.x > w + 6) s.x = -6;
      }
      const pulse = reduced ? 1 : 0.65 + 0.35 * Math.sin(timeSec * 0.9 + s.phase);
      ctx.globalAlpha = s.alpha * pulse;
      ctx.fillStyle = s.tint;

      if (s.isCross) {
        // Minimalist 4-point star sparkle
        ctx.fillRect(s.x - 3, s.y - 0.5, 6, 1);
        ctx.fillRect(s.x - 0.5, s.y - 3, 1, 6);
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Move orbiting dot smoothly along the tilted ellipse path in SVG coordinates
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
