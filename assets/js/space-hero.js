// Hero Animated Space Background Engine for ORENA SPACE SYSTEMS
// Layers:
// 1. Multi-layer parallax & twinkling starfield canvas
// 2. Smooth horizontally-rotating 3D-shaded Earth horizon sphere canvas with realistic clouds & atmospheric glow
// 3. Elliptical orbital trajectory arcs + floating photorealistic satellite cutout with gentle drift & mouse/scroll parallax
// Respects prefers-reduced-motion and scales cleanly for mobile performance.

import { prefersReducedMotion } from './motion-ui.js';

export function initSpaceHero() {
  const hero = document.getElementById('hero-section');
  const starCanvas = document.getElementById('hero-stars');
  const earthCanvas = document.getElementById('hero-earth');
  const satLayer = document.getElementById('hero-satellite-wrap');
  const satImg = document.getElementById('hero-satellite-img');
  const orbitLayer = document.getElementById('hero-orbit-arcs');

  if (!hero || !starCanvas || !earthCanvas) return;

  const reduced = prefersReducedMotion();
  const isMobile = () => window.innerWidth < 768;

  const starCtx = starCanvas.getContext('2d', { alpha: true });
  const earthCtx = earthCanvas.getContext('2d', { alpha: true });

  let width = hero.clientWidth;
  let height = hero.clientHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Mouse & Scroll Parallax state
  let targetMouseX = 0;
  let targetMouseY = 0;
  let mouseX = 0;
  let mouseY = 0;
  let scrollProgress = 0;

  // Starfield layers
  let stars = [];
  function createStars() {
    const count = isMobile() ? 95 : 220;
    stars = Array.from({ length: count }, (_, i) => {
      const layer = i % 3; // 0 = far/slow, 1 = mid, 2 = near/fast
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer === 0 ? 0.65 + Math.random() * 0.5 : layer === 1 ? 0.9 + Math.random() * 0.8 : 1.2 + Math.random() * 1.1,
        alpha: 0.28 + Math.random() * 0.65,
        twinkleSpeed: 0.6 + Math.random() * 1.8,
        twinklePhase: Math.random() * Math.PI * 2,
        vx: (layer + 1) * 0.032,
        vy: -(layer + 1) * 0.008,
        layer,
        tint: Math.random() > 0.78 ? '#91C7FF' : '#FFFFFF',
      };
    });
  }

  // Earth texture loading & spherical renderer
  const earthTexture = new Image();
  earthTexture.src = 'assets/images/earth-globe-texture.webp';
  let earthTexReady = false;
  let earthTexCanvas = null;

  earthTexture.onload = () => {
    // Cache texture pixels onto an offscreen canvas for fast slice sampling
    earthTexCanvas = document.createElement('canvas');
    earthTexCanvas.width = earthTexture.naturalWidth;
    earthTexCanvas.height = earthTexture.naturalHeight;
    const tctx = earthTexCanvas.getContext('2d');
    tctx.drawImage(earthTexture, 0, 0);
    earthTexReady = true;
    if (reduced) drawFrame(0);
  };

  function resize() {
    width = hero.clientWidth;
    height = hero.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);

    starCanvas.width = Math.floor(width * dpr);
    starCanvas.height = Math.floor(height * dpr);
    starCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    earthCanvas.width = Math.floor(width * dpr);
    earthCanvas.height = Math.floor(height * dpr);
    earthCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createStars();
    if (reduced) drawFrame(0);
  }

  // Draw rotating curved Earth sphere at lower-right / bottom horizon
  function drawEarth(timeSec) {
    earthCtx.clearRect(0, 0, width, height);

    const mobile = isMobile();
    // Large planetary limb positioned cleanly in lower-right/center horizon
    const radius = mobile ? Math.max(width * 0.92, 420) : Math.max(width * 0.62, 760);
    const cx = (mobile ? width * 0.56 : width * 0.64) + mouseX * -14;
    const cy = height + radius * (mobile ? 0.56 : 0.49) + mouseY * -10 + scrollProgress * 60;

    // 1. Deep outer atmospheric Rayleigh bloom
    const outerAtmos = earthCtx.createRadialGradient(
      cx - radius * 0.14,
      cy - radius * 0.22,
      radius * 0.95,
      cx,
      cy,
      radius * 1.16
    );
    outerAtmos.addColorStop(0, 'rgba(74, 158, 255, 0.44)');
    outerAtmos.addColorStop(0.35, 'rgba(74, 158, 255, 0.16)');
    outerAtmos.addColorStop(0.7, 'rgba(10, 42, 92, 0.06)');
    outerAtmos.addColorStop(1, 'rgba(2, 7, 19, 0)');

    earthCtx.fillStyle = outerAtmos;
    earthCtx.beginPath();
    earthCtx.arc(cx, cy, radius * 1.16, 0, Math.PI * 2);
    earthCtx.fill();

    // 2. Clip to planetary disc
    earthCtx.save();
    earthCtx.beginPath();
    earthCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    earthCtx.clip();

    // Deep ocean base
    earthCtx.fillStyle = '#041226';
    earthCtx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    // Draw horizontally rotating surface texture strip mapped onto sphere curvature
    if (earthTexReady && earthTexCanvas) {
      const texW = earthTexCanvas.width;
      const texH = earthTexCanvas.height;
      // Continuous horizontal rotation speed
      const rotSpeed = reduced ? 0 : 18; // px/sec
      const scrollTexX = (timeSec * rotSpeed) % texW;

      // Project horizontal slices with fine vertical resolution for smooth spherical curvature
      const visibleTop = Math.max(0, cy - radius);
      const visibleBottom = Math.min(height, cy + radius);
      const sliceCount = mobile ? 90 : 170;
      const sliceStep = Math.max(1.5, (visibleBottom - visibleTop) / sliceCount);

      earthCtx.globalAlpha = 0.92;
      for (let y = visibleTop; y < visibleBottom; y += sliceStep) {
        const dy = (y - cy) / radius;
        if (Math.abs(dy) >= 1) continue;
        const chordHalf = Math.sqrt(1 - dy * dy) * radius;
        // Spherical longitude span compression
        const srcY = Math.min(texH - 1, Math.max(0, ((dy + 1) * 0.5) * texH * 0.95));
        const srcH = Math.max(2, (sliceStep / radius) * texH * 0.72);
        const spanW = texW * 0.48;
        const sx = (scrollTexX + (1 - Math.sqrt(1 - dy * dy)) * 35) % texW;

        if (sx + spanW <= texW) {
          earthCtx.drawImage(
            earthTexCanvas,
            sx,
            srcY,
            spanW,
            srcH,
            cx - chordHalf,
            y,
            chordHalf * 2,
            sliceStep + 1.5
          );
        } else {
          const firstPart = texW - sx;
          const firstDestW = (firstPart / spanW) * (chordHalf * 2);
          earthCtx.drawImage(
            earthTexCanvas,
            sx,
            srcY,
            firstPart,
            srcH,
            cx - chordHalf,
            y,
            firstDestW + 1,
            sliceStep + 1.5
          );
          earthCtx.drawImage(
            earthTexCanvas,
            0,
            srcY,
            spanW - firstPart,
            srcH,
            cx - chordHalf + firstDestW,
            y,
            chordHalf * 2 - firstDestW + 1,
            sliceStep + 1.5
          );
        }
      }
      earthCtx.globalAlpha = 1;

      // Drifting upper atmospheric cloud sheen (slightly faster rotation than surface)
      const cloudShift = (timeSec * (reduced ? 0 : 26)) % texW;
      earthCtx.globalCompositeOperation = 'screen';
      earthCtx.globalAlpha = 0.18;
      earthCtx.drawImage(
        earthTexCanvas,
        cloudShift,
        0,
        texW * 0.45,
        texH * 0.6,
        cx - radius,
        cy - radius,
        radius * 2,
        radius * 1.15
      );
      earthCtx.globalCompositeOperation = 'source-over';
      earthCtx.globalAlpha = 1;
    }

    // 3. Orbital sunlight & night-side terminator shading (illuminates top-left limb)
    const terminator = earthCtx.createRadialGradient(
      cx - radius * 0.34,
      cy - radius * 0.72,
      radius * 0.08,
      cx + radius * 0.18,
      cy + radius * 0.1,
      radius * 1.18
    );
    terminator.addColorStop(0, 'rgba(145, 199, 255, 0.16)');
    terminator.addColorStop(0.32, 'rgba(74, 158, 255, 0.06)');
    terminator.addColorStop(0.68, 'rgba(2, 7, 19, 0.72)');
    terminator.addColorStop(1, 'rgba(2, 7, 19, 0.96)');
    earthCtx.fillStyle = terminator;
    earthCtx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    // 4. Crisp inner atmospheric scattering rim
    const innerRim = earthCtx.createRadialGradient(cx, cy, radius * 0.91, cx, cy, radius);
    innerRim.addColorStop(0, 'rgba(74, 158, 255, 0)');
    innerRim.addColorStop(0.68, 'rgba(74, 158, 255, 0.24)');
    innerRim.addColorStop(0.92, 'rgba(145, 199, 255, 0.72)');
    innerRim.addColorStop(1, 'rgba(220, 240, 255, 0.92)');
    earthCtx.fillStyle = innerRim;
    earthCtx.beginPath();
    earthCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    earthCtx.fill();

    earthCtx.restore();

    // 5. Specular limb edge stroke
    earthCtx.save();
    earthCtx.strokeStyle = 'rgba(145, 199, 255, 0.55)';
    earthCtx.lineWidth = 1.6;
    earthCtx.shadowColor = '#4A9EFF';
    earthCtx.shadowBlur = 22;
    earthCtx.beginPath();
    earthCtx.arc(cx, cy, radius, Math.PI * 1.12, Math.PI * 1.88);
    earthCtx.stroke();
    earthCtx.restore();
  }

  function drawStars(timeSec, dt) {
    starCtx.clearRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      if (!reduced) {
        s.x += s.vx * dt * 60;
        s.y += s.vy * dt * 60;
        if (s.x > width + 4) s.x = -4;
        if (s.y < -4) s.y = height + 4;
      }

      const px = s.x + mouseX * (s.layer + 1) * -6;
      const py = s.y + mouseY * (s.layer + 1) * -5 - scrollProgress * (s.layer + 1) * 18;
      const twinkle = reduced ? 1 : 0.68 + 0.32 * Math.sin(timeSec * s.twinkleSpeed + s.twinklePhase);

      starCtx.globalAlpha = s.alpha * twinkle;
      starCtx.fillStyle = s.tint;
      starCtx.beginPath();
      starCtx.arc(px, py, s.r, 0, Math.PI * 2);
      starCtx.fill();
    }
    starCtx.globalAlpha = 1;
  }

  function updateSatelliteAndOrbits(timeSec) {
    if (orbitLayer) {
      orbitLayer.style.transform = `translate3d(${(mouseX * -10).toFixed(2)}px, ${(mouseY * -8 - scrollProgress * 24).toFixed(2)}px, 0)`;
    }

    if (satLayer) {
      // Gentle orbital arc drift + mouse parallax + scroll depth
      const orbitX = reduced ? 0 : Math.sin(timeSec * 0.32) * 18;
      const orbitY = reduced ? 0 : Math.cos(timeSec * 0.45) * 12;
      const rot = reduced ? -4 : -4 + Math.sin(timeSec * 0.28) * 2.4;

      const px = orbitX + mouseX * 22;
      const py = orbitY + mouseY * 16 - scrollProgress * 46;

      satLayer.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    }

    if (satImg && !reduced) {
      const glow = 18 + Math.sin(timeSec * 1.4) * 5;
      satImg.style.filter = `drop-shadow(0 0 ${glow.toFixed(1)}px rgba(74, 158, 255, 0.34)) drop-shadow(0 18px 34px rgba(2, 7, 19, 0.85))`;
    }
  }

  let lastTime = performance.now();
  let startTime = lastTime;
  let rafId = null;

  function drawFrame(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const timeSec = (now - startTime) / 1000;

    // Smooth mouse parallax damping
    mouseX += (targetMouseX - mouseX) * 0.06;
    mouseY += (targetMouseY - mouseY) * 0.06;

    drawStars(timeSec, dt);
    drawEarth(timeSec);
    updateSatelliteAndOrbits(timeSec);
  }

  function loop(now) {
    drawFrame(now);
    rafId = requestAnimationFrame(loop);
  }

  // Event listeners
  if (!reduced) {
    window.addEventListener(
      'pointermove',
      (e) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );
  }

  window.addEventListener(
    'scroll',
    () => {
      const h = Math.max(1, hero.offsetHeight);
      scrollProgress = Math.min(1.5, window.scrollY / h);
      if (reduced) drawFrame(performance.now());
    },
    { passive: true }
  );

  window.addEventListener('resize', resize);
  resize();

  if (!reduced) {
    rafId = requestAnimationFrame(loop);
  } else {
    drawFrame(performance.now());
  }

  // Pause animation when tab is hidden to conserve battery/CPU
  document.addEventListener('visibilitychange', () => {
    if (reduced) return;
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  });
}
