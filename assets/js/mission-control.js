// Interactive Mission Control Simulation Engine (DEMO / SIMULATED DATA ONLY)
// Powers both the Homepage Mission Control Preview and the full Mission Control page.

import { DEMO_SATELLITES, DEMO_GROUND_STATIONS } from './data.js';
import { prefersReducedMotion } from './motion-ui.js';

const MISSION_PHASES = ['PRE-PASS', 'AOS LOCK', 'TELEMETRY RX', 'OPTICAL LINK', 'LOS HANDOFF'];

function formatCountdown(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const hrs = String(Math.floor(sec / 3600)).padStart(2, '0');
  const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const rem = String(sec % 60).padStart(2, '0');
  return `T-${hrs}:${mins}:${rem}`;
}

/**
 * Draw simplified stylized Earth map + orbital ground tracks + DEMO satellite positions onto a 2D canvas
 */
function renderGroundTrackCanvas(canvas, selectedSat, simTimeSec) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (w === 0 || h === 0) return;

  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Background
  ctx.fillStyle = '#030B1A';
  ctx.fillRect(0, 0, w, h);

  // Coordinate graticule
  ctx.strokeStyle = 'rgba(120, 170, 230, 0.10)';
  ctx.lineWidth = 1;
  for (let lon = -150; lon <= 150; lon += 30) {
    const x = ((lon + 180) / 360) * w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Equator accent
  ctx.strokeStyle = 'rgba(74, 158, 255, 0.18)';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.5);
  ctx.lineTo(w, h * 0.5);
  ctx.stroke();

  // Simplified continental outlines (stylized aerospace polygons in lon/lat)
  const continents = [
    // North America
    [[-168, 65], [-140, 70], [-95, 70], [-62, 52], [-75, 36], [-82, 24], [-98, 18], [-115, 30], [-130, 50]],
    // South America
    [[-80, 10], [-62, 10], [-36, -6], [-40, -22], [-56, -38], [-68, -54], [-74, -42], [-76, -12]],
    // Europe
    [[-10, 36], [-8, 44], [2, 51], [12, 58], [28, 70], [44, 66], [40, 44], [24, 38], [10, 42]],
    // Africa
    [[-16, 15], [-6, 35], [32, 31], [48, 12], [40, -14], [28, -33], [16, -34], [10, -4], [-10, 5]],
    // Asia
    [[42, 42], [60, 68], [128, 70], [168, 64], [142, 44], [122, 24], [104, 2], [78, 8], [60, 24], [36, 32]],
    // Australia
    [[114, -22], [130, -12], [152, -24], [148, -38], [128, -34], [115, -34]],
  ];

  const toXY = (lon, lat) => [((lon + 180) / 360) * w, ((90 - lat) / 180) * h];

  ctx.fillStyle = 'rgba(74, 158, 255, 0.08)';
  ctx.strokeStyle = 'rgba(145, 199, 255, 0.22)';
  ctx.lineWidth = 1;
  continents.forEach((poly) => {
    ctx.beginPath();
    poly.forEach(([lon, lat], idx) => {
      const [x, y] = toXY(lon, lat);
      idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Ground Station Coverage Footprints (DEMO)
  DEMO_GROUND_STATIONS.forEach((st) => {
    const [sx, sy] = toXY(st.lon, st.lat);
    ctx.beginPath();
    ctx.arc(sx, sy, Math.max(14, w * 0.036), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(74, 158, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(74, 158, 255, 0.35)';
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(sx, sy, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#91C7FF';
    ctx.fill();
  });

  // Draw Orbital Sinusoid Ground Tracks & Satellites
  DEMO_SATELLITES.forEach((sat) => {
    const isSelected = selectedSat && sat.id === selectedSat.id;
    const amp = sat.id === 'ORENA-EO-1' ? 68 : sat.id === 'ORENA-SAT-3U' ? 52 : 76;

    // Ground track curve
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const lon = (x / w) * 360 - 180;
      const rad = ((lon * Math.PI) / 180) + sat.phaseOffset;
      const lat = Math.sin(rad) * amp;
      const y = ((90 - lat) / 180) * h;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = isSelected ? 'rgba(145, 199, 255, 0.78)' : 'rgba(74, 158, 255, 0.24)';
    ctx.lineWidth = isSelected ? 1.8 : 1;
    ctx.stroke();

    // Moving satellite dot along track
    const progressLon = ((sat.lon + simTimeSec * 4.5 + 180) % 360) - 180;
    const satLat = Math.sin(((progressLon * Math.PI) / 180) + sat.phaseOffset) * amp;
    const [satX, satY] = toXY(progressLon, satLat);

    if (isSelected) {
      // Sensor swath halo
      ctx.beginPath();
      ctx.arc(satX, satY, 16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(74, 158, 255, 0.16)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(satX, satY, 9, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(145, 199, 255, 0.7)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(satX, satY, isSelected ? 4.5 : 3, 0, Math.PI * 2);
    ctx.fillStyle = isSelected ? '#FFFFFF' : '#4A9EFF';
    ctx.fill();

    // Satellite label
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillStyle = isSelected ? '#FFFFFF' : '#A8B5C8';
    ctx.fillText(sat.id, Math.min(w - 86, satX + 9), Math.max(14, satY - 6));
  });
}

/**
 * Initialize Homepage Mission Control Preview widget
 */
export function initMissionPreview() {
  const canvas = document.getElementById('mc-preview-canvas');
  const countdownEl = document.getElementById('mc-preview-countdown');
  const latEl = document.getElementById('mc-preview-lat');
  const lonEl = document.getElementById('mc-preview-lon');
  if (!canvas) return;

  const reduced = prefersReducedMotion();
  const sat = DEMO_SATELLITES[0];
  let simSec = 0;
  let countdown = sat.countdownSec;

  const tick = () => {
    if (!reduced) {
      simSec += 0.08;
    }
    renderGroundTrackCanvas(canvas, sat, simSec);

    if (latEl && lonEl) {
      const curLon = (((sat.lon + simSec * 4.5 + 180) % 360) - 180);
      const curLat = Math.sin(((curLon * Math.PI) / 180) + sat.phaseOffset) * 68;
      latEl.textContent = `${curLat >= 0 ? '+' : ''}${curLat.toFixed(1)}°`;
      lonEl.textContent = `${curLon >= 0 ? '+' : ''}${curLon.toFixed(1)}°`;
    }
  };

  tick();
  if (!reduced) {
    setInterval(() => {
      countdown = countdown > 0 ? countdown - 1 : 1200;
      if (countdownEl) countdownEl.textContent = formatCountdown(countdown);
    }, 1000);

    let rafId;
    const animateCanvas = () => {
      tick();
      rafId = requestAnimationFrame(animateCanvas);
    };
    rafId = requestAnimationFrame(animateCanvas);

    window.addEventListener('resize', () => renderGroundTrackCanvas(canvas, sat, simSec));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(animateCanvas);
      }
    });
  }
}

/**
 * Initialize Dedicated Mission Control Page (`mission-control.html`)
 */
export function initMissionControlPage() {
  const canvas = document.getElementById('mc-full-canvas');
  if (!canvas) return;

  const reduced = prefersReducedMotion();
  let selectedId = DEMO_SATELLITES[0].id;
  let simSec = 0;
  let countdowns = Object.fromEntries(DEMO_SATELLITES.map((s) => [s.id, s.countdownSec]));

  const satSelectorHost = document.getElementById('mc-sat-list');
  const stationHost = document.getElementById('mc-station-list');
  const phaseHost = document.getElementById('mc-phase-track');

  const elCountdown = document.getElementById('mc-countdown');
  const elSatName = document.getElementById('mc-selected-name');
  const elSatMission = document.getElementById('mc-selected-mission');
  const elStatus = document.getElementById('mc-selected-status');
  const elOrbit = document.getElementById('mc-telemetry-orbit');
  const elInclination = document.getElementById('mc-telemetry-inc');
  const elVelocity = document.getElementById('mc-telemetry-vel');
  const elVoltage = document.getElementById('mc-telemetry-volt');
  const elSolar = document.getElementById('mc-telemetry-solar');
  const elBand = document.getElementById('mc-telemetry-band');
  const elSnr = document.getElementById('mc-telemetry-snr');
  const elCoords = document.getElementById('mc-telemetry-coords');
  const elNextStation = document.getElementById('mc-next-station');

  function getSelected() {
    return DEMO_SATELLITES.find((s) => s.id === selectedId) || DEMO_SATELLITES[0];
  }

  function renderSatelliteList() {
    if (!satSelectorHost) return;
    satSelectorHost.innerHTML = DEMO_SATELLITES.map((sat) => {
      const active = sat.id === selectedId;
      return `
        <button type="button" data-sat-select="${sat.id}"
          class="w-full text-left rounded-xl border p-4 transition-all cursor-pointer ${
            active
              ? 'border-[#4A9EFF] bg-[#4A9EFF]/12 shadow-[0_0_24px_rgba(74,158,255,0.18)]'
              : 'border-telemetry bg-[#08182B]/70 hover:border-[#91C7FF]/40'
          }">
          <div class="flex items-center justify-between gap-2">
            <span class="font-[Space_Grotesk] text-sm font-semibold text-white">${sat.name}</span>
            <span class="rounded bg-[#4A9EFF]/15 px-2 py-0.5 font-mono text-[10px] text-[#91C7FF]">DEMO</span>
          </div>
          <p class="mt-1 text-xs text-[#A8B5C8]">${sat.orbitType} · ${sat.status}</p>
        </button>
      `;
    }).join('');

    satSelectorHost.querySelectorAll('[data-sat-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = btn.getAttribute('data-sat-select');
        renderSatelliteList();
        syncSelectedReadout();
      });
    });
  }

  function renderStations() {
    if (!stationHost) return;
    stationHost.innerHTML = DEMO_GROUND_STATIONS.map(
      (st) => `
      <div class="flex items-center justify-between rounded-lg border border-telemetry bg-[#061326]/80 px-3.5 py-2.5">
        <div>
          <div class="text-sm font-medium text-white">${st.name}</div>
          <div class="font-mono text-[11px] text-[#A8B5C8]">${st.band} · El ${st.elevation}</div>
        </div>
        <span class="rounded-full border border-[#4A9EFF]/35 bg-[#4A9EFF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#91C7FF]">${st.status}</span>
      </div>`
    ).join('');
  }

  function renderPhaseTimeline(phaseIdx) {
    if (!phaseHost) return;
    phaseHost.innerHTML = MISSION_PHASES.map((label, idx) => {
      const done = idx < phaseIdx;
      const current = idx === phaseIdx;
      return `
        <div class="flex flex-col items-center text-center">
          <div class="flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-mono ${
            current
              ? 'border-[#4A9EFF] bg-[#4A9EFF]/25 text-white shadow-[0_0_16px_rgba(74,158,255,0.6)]'
              : done
                ? 'border-[#91C7FF]/60 bg-[#91C7FF]/15 text-[#91C7FF]'
                : 'border-telemetry bg-[#061326] text-[#A8B5C8]/60'
          }">
            0${idx + 1}
          </div>
          <span class="mt-2 font-mono text-[10px] tracking-wider ${current ? 'text-white' : 'text-[#A8B5C8]'}">${label}</span>
        </div>
      `;
    }).join('');
  }

  function syncSelectedReadout() {
    const sat = getSelected();
    if (elSatName) elSatName.textContent = sat.name;
    if (elSatMission) elSatMission.textContent = sat.mission;
    if (elStatus) elStatus.textContent = sat.status;
    if (elOrbit) elOrbit.textContent = sat.orbitType;
    if (elInclination) elInclination.textContent = sat.inclination;
    if (elVelocity) elVelocity.textContent = sat.velocity;
    if (elVoltage) elVoltage.textContent = sat.busVoltage;
    if (elSolar) elSolar.textContent = sat.solarOutput;
    if (elBand) elBand.textContent = sat.downlinkBand;
    if (elSnr) elSnr.textContent = sat.snr;
    if (elNextStation) elNextStation.textContent = sat.nextStation;
    if (elCountdown) elCountdown.textContent = formatCountdown(countdowns[sat.id]);
    renderPhaseTimeline(sat.phaseIndex);
  }

  renderSatelliteList();
  renderStations();
  syncSelectedReadout();

  const updateFrame = () => {
    const sat = getSelected();
    if (!reduced) simSec += 0.06;
    renderGroundTrackCanvas(canvas, sat, simSec);

    if (elCoords) {
      const amp = sat.id === 'ORENA-EO-1' ? 68 : sat.id === 'ORENA-SAT-3U' ? 52 : 76;
      const curLon = (((sat.lon + simSec * 4.5 + 180) % 360) - 180);
      const curLat = Math.sin(((curLon * Math.PI) / 180) + sat.phaseOffset) * amp;
      elCoords.textContent = `${curLat >= 0 ? '+' : ''}${curLat.toFixed(2)}° LAT · ${curLon >= 0 ? '+' : ''}${curLon.toFixed(2)}° LON`;
    }
  };

  updateFrame();

  if (!reduced) {
    setInterval(() => {
      DEMO_SATELLITES.forEach((s) => {
        countdowns[s.id] = countdowns[s.id] > 0 ? countdowns[s.id] - 1 : 1500;
      });
      const sat = getSelected();
      if (elCountdown) elCountdown.textContent = formatCountdown(countdowns[sat.id]);
    }, 1000);

    let rafId;
    const loop = () => {
      updateFrame();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    window.addEventListener('resize', updateFrame);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(loop);
      }
    });
  }
}
