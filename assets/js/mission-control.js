// ORENA Mission Control Engine
// - Real orbital elements via CelesTrak GP API: https://celestrak.org/NORAD/elements/gp.php
// - Real SGP4 propagation & pass prediction via satellite.js
// - High-detail Natural Earth 1:50m / 1:110m 3D Orthographic Globe & 2D Map via d3-geo + topojson-client

import * as satellite from '../vendor/satellite.js';
import * as topojson from '../vendor/topojson-client.js';
import * as d3Geo from '../vendor/d3-geo.js';
import {
  CELESTRAK_GP_ENDPOINT,
  TRACKED_SPACECRAFT_META,
  CELESTRAK_FALLBACK_OMM,
  GROUND_STATIONS,
} from './data.js';
import { prefersReducedMotion } from './motion-ui.js';

const CACHE_KEY = 'orena_celestrak_gp_v1';
const CACHE_TTL_MS = 60 * 60 * 1000; // 60 minutes per CelesTrak GP update cadence
const EARTH_RADIUS_KM = 6371.0;

let mapDataPromise = null;

function loadWorldAtlas() {
  if (!mapDataPromise) {
    mapDataPromise = Promise.all([
      fetch('assets/data/land-50m.json').then((r) => r.json()),
      fetch('assets/data/countries-110m.json').then((r) => r.json()),
    ]).then(([landTopo, countriesTopo]) => ({
      land: topojson.feature(landTopo, landTopo.objects.land),
      borders: topojson.mesh(countriesTopo, countriesTopo.objects.countries, (a, b) => a !== b),
      graticule: d3Geo.geoGraticule().step([20, 20])(),
    }));
  }
  return mapDataPromise;
}

function enrichOmmRecord(omm) {
  const meta = TRACKED_SPACECRAFT_META.find((m) => m.noradId === Number(omm.NORAD_CAT_ID));
  const satrec = satellite.json2satrec(omm);
  const periodMin = omm.MEAN_MOTION ? 1440 / Number(omm.MEAN_MOTION) : 92;
  return {
    noradId: Number(omm.NORAD_CAT_ID),
    name: omm.OBJECT_NAME,
    objectId: omm.OBJECT_ID || 'N/A',
    epoch: omm.EPOCH,
    inclinationDeg: Number(omm.INCLINATION),
    eccentricity: Number(omm.ECCENTRICITY),
    meanMotion: Number(omm.MEAN_MOTION),
    revAtEpoch: Number(omm.REV_AT_EPOCH || 0),
    periodMin,
    role: meta?.role || 'Active Orbital Object (CelesTrak GP)',
    band: meta?.band || 'Telemetry Track',
    swathRadiusKm: meta?.swathRadiusKm || 1800,
    omm,
    satrec,
  };
}

/**
 * Fetch official GP OMM JSON from CelesTrak (with localStorage cache + offline fallback)
 */
async function fetchCelesTrakFleet({ forceRefresh = false } = {}) {
  if (!forceRefresh) {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.records?.length && Date.now() - parsed.fetchedAt < CACHE_TTL_MS) {
          return {
            satellites: parsed.records.map(enrichOmmRecord),
            source: 'CACHED',
            fetchedAt: parsed.fetchedAt,
          };
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  try {
    const requests = TRACKED_SPACECRAFT_META.map(async ({ noradId }) => {
      const url = `${CELESTRAK_GP_ENDPOINT}?CATNR=${noradId}&FORMAT=json`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      return Array.isArray(json) && json[0] ? json[0] : null;
    });

    const results = (await Promise.all(requests)).filter(Boolean);
    if (results.length > 0) {
      const fetchedAt = Date.now();
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ fetchedAt, records: results }));
      } catch {
        // Ignore quota errors
      }
      return {
        satellites: results.map(enrichOmmRecord),
        source: 'LIVE',
        fetchedAt,
      };
    }
  } catch {
    // Fall back to embedded CelesTrak snapshot below
  }

  return {
    satellites: CELESTRAK_FALLBACK_OMM.map(enrichOmmRecord),
    source: 'SNAPSHOT',
    fetchedAt: null,
  };
}

/**
 * Look up any single NORAD CATNR live from CelesTrak GP API
 */
async function lookupCelesTrakCatnr(noradId) {
  const cleanId = String(noradId).replace(/\D/g, '');
  if (!cleanId) throw new Error('Enter a numeric NORAD Catalog ID.');
  const url = `${CELESTRAK_GP_ENDPOINT}?CATNR=${cleanId}&FORMAT=json`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`CelesTrak returned HTTP ${res.status}`);
  const json = await res.json();
  if (!Array.isArray(json) || json.length === 0) {
    throw new Error(`No GP elements found for NORAD ${cleanId}.`);
  }
  return enrichOmmRecord(json[0]);
}

function getJulianDate(date) {
  return satellite.jday(
    date.getUTCFullYear(),
    date.getUTCMonth() + 1,
    date.getUTCDate(),
    date.getUTCHours(),
    date.getUTCMinutes(),
    date.getUTCSeconds() + date.getUTCMilliseconds() / 1000
  );
}

function getSolarSubpoint(date) {
  const jd = getJulianDate(date);
  const sun = satellite.sunPos(jd);
  const gmst = satellite.gstime(date);
  const lat = satellite.radiansToDegrees(sun.decl);
  const lon = satellite.degreesLong(sun.rtasc - gmst);
  return { lat, lon, rsunAu: sun.rsun };
}

function propagateSat(sat, date) {
  const pv = satellite.propagate(sat.satrec, date);
  if (!pv || !pv.position || typeof pv.position === 'boolean') return null;

  const gmst = satellite.gstime(date);
  const geo = satellite.eciToGeodetic(pv.position, gmst);
  const ecf = satellite.eciToEcf(pv.position, gmst);
  const velKmS = pv.velocity
    ? Math.hypot(pv.velocity.x, pv.velocity.y, pv.velocity.z)
    : 7.6;

  return {
    lat: satellite.degreesLat(geo.latitude),
    lon: satellite.degreesLong(geo.longitude),
    altKm: geo.height,
    velKmS,
    posEci: pv.position,
    posEcf: ecf,
    gmst,
  };
}

function isSunlit(posEci, date) {
  const jd = getJulianDate(date);
  const { rsun } = satellite.sunPos(jd);
  // Convert AU sun vector to km (1 AU = 149597870.7 km) unit direction
  const auKm = 149597870.7;
  const sx = rsun.x * auKm;
  const sy = rsun.y * auKm;
  const sz = rsun.z * auKm;
  const sMag = Math.hypot(sx, sy, sz);
  const ux = sx / sMag;
  const uy = sy / sMag;
  const uz = sz / sMag;

  // Dot product along Earth->Sun vector
  const dot = posEci.x * ux + posEci.y * uy + posEci.z * uz;
  if (dot > 0) return true; // Sunlit hemisphere

  // Check cylindrical Earth shadow intersection
  const perpSq =
    posEci.x * posEci.x + posEci.y * posEci.y + posEci.z * posEci.z - dot * dot;
  return perpSq > EARTH_RADIUS_KM * EARTH_RADIUS_KM;
}

function computeStationLook(station, posEcf) {
  const observerGd = {
    longitude: satellite.degreesToRadians(station.lon),
    latitude: satellite.degreesToRadians(station.lat),
    height: 0.05,
  };
  const look = satellite.ecfToLookAngles(observerGd, posEcf);
  return {
    azimuthDeg: satellite.radiansToDegrees(look.azimuth),
    elevationDeg: satellite.radiansToDegrees(look.elevation),
    rangeKm: look.rangeSat,
  };
}

/**
 * Predict next pass (AOS above 5° elevation) across ground stations within 12 hours
 */
function predictNextPass(sat, now) {
  const minEl = 5;
  const currentState = propagateSat(sat, now);
  if (!currentState) return null;

  // Check if currently in view of any station
  const currentLooks = GROUND_STATIONS.map((st) => ({
    station: st,
    ...computeStationLook(st, currentState.posEcf),
  }));

  const active = currentLooks
    .filter((l) => l.elevationDeg >= minEl)
    .sort((a, b) => b.elevationDeg - a.elevationDeg)[0];

  if (active) {
    // Find LOS
    let losSec = 60;
    for (let s = 15; s <= 1200; s += 15) {
      const p = propagateSat(sat, new Date(now.getTime() + s * 1000));
      if (!p) break;
      const l = computeStationLook(active.station, p.posEcf);
      if (l.elevationDeg < minEl) {
        losSec = s;
        break;
      }
    }
    return {
      mode: 'IN PASS',
      station: active.station,
      countdownSec: losSec,
      elevationDeg: active.elevationDeg,
      rangeKm: active.rangeKm,
      stationLooks: currentLooks,
    };
  }

  // Search forward up to 10 hours in 30s increments
  let earliest = null;
  for (let s = 30; s <= 36000; s += 30) {
    const t = new Date(now.getTime() + s * 1000);
    const p = propagateSat(sat, t);
    if (!p) continue;
    for (const st of GROUND_STATIONS) {
      const look = computeStationLook(st, p.posEcf);
      if (look.elevationDeg >= minEl) {
        // Refine backward by 5s
        let refinedSec = s;
        for (let r = s - 25; r < s; r += 5) {
          const rp = propagateSat(sat, new Date(now.getTime() + r * 1000));
          if (rp && computeStationLook(st, rp.posEcf).elevationDeg >= minEl) {
            refinedSec = r;
            break;
          }
        }
        // Estimate peak elevation
        let maxEl = look.elevationDeg;
        for (let pStep = 30; pStep <= 600; pStep += 30) {
          const fp = propagateSat(sat, new Date(now.getTime() + (refinedSec + pStep) * 1000));
          if (!fp) break;
          const fe = computeStationLook(st, fp.posEcf).elevationDeg;
          if (fe > maxEl) maxEl = fe;
          else if (fe < minEl) break;
        }
        earliest = {
          mode: 'NEXT AOS',
          station: st,
          countdownSec: refinedSec,
          elevationDeg: maxEl,
          rangeKm: look.rangeKm,
          stationLooks: currentLooks,
        };
        break;
      }
    }
    if (earliest) break;
  }

  return (
    earliest || {
      mode: 'SCANNING',
      station: GROUND_STATIONS[0],
      countdownSec: 0,
      elevationDeg: 0,
      rangeKm: 0,
      stationLooks: currentLooks,
    }
  );
}

function buildOrbitTrack(sat, now, pastMin = 24, futureMin = 68, stepMin = 1.2) {
  const pastCoords = [];
  const futureCoords = [];

  for (let m = -pastMin; m <= 0; m += stepMin) {
    const p = propagateSat(sat, new Date(now.getTime() + m * 60000));
    if (p) pastCoords.push([p.lon, p.lat]);
  }
  const cur = propagateSat(sat, now);
  if (cur) {
    pastCoords.push([cur.lon, cur.lat]);
    futureCoords.push([cur.lon, cur.lat]);
  }
  for (let m = stepMin; m <= futureMin; m += stepMin) {
    const p = propagateSat(sat, new Date(now.getTime() + m * 60000));
    if (p) futureCoords.push([p.lon, p.lat]);
  }

  return { pastCoords, futureCoords, current: cur };
}

function formatCountdown(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const hrs = String(Math.floor(sec / 3600)).padStart(2, '0');
  const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const rem = String(sec % 60).padStart(2, '0');
  return `T-${hrs}:${mins}:${rem}`;
}

/**
 * Aerospace Earth Renderer supporting both 3D Orthographic Globe and 2D Equirectangular Map
 */
function createEarthRenderer(canvas, { defaultMode = '3d', interactive = true } = {}) {
  let mode = defaultMode; // '3d' | '2d'
  let rotation = [-20, -22, 0]; // [lambda, phi, gamma]
  let autoFollow = true;
  let dragging = false;
  let lastPointer = null;
  let zoomScale = 1;
  let worldData = null;

  // Deterministic subtle background stars inside the 3D globe canvas
  const bgStars = Array.from({ length: 75 }, () => ({
    rx: Math.random(),
    ry: Math.random(),
    r: 0.5 + Math.random() * 1.1,
    a: 0.15 + Math.random() * 0.45,
  }));

  loadWorldAtlas().then((data) => {
    worldData = data;
  });

  if (interactive) {
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', (e) => {
      if (mode !== '3d') return;
      dragging = true;
      autoFollow = false;
      lastPointer = [e.clientX, e.clientY];
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging || !lastPointer || mode !== '3d') return;
      const dx = e.clientX - lastPointer[0];
      const dy = e.clientY - lastPointer[1];
      lastPointer = [e.clientX, e.clientY];
      rotation[0] += dx * 0.35;
      rotation[1] = Math.max(-78, Math.min(78, rotation[1] - dy * 0.35));
    });
    const endDrag = () => {
      dragging = false;
      lastPointer = null;
      canvas.style.cursor = mode === '3d' ? 'grab' : 'default';
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
  }

  function render(satellites, selectedSat, now) {
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;

    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Deep space background
    ctx.fillStyle = '#020816';
    ctx.fillRect(0, 0, w, h);

    const sun = getSolarSubpoint(now);
    const antiSun = [sun.lon >= 0 ? sun.lon - 180 : sun.lon + 180, -sun.lat];
    const nightPolygon = d3Geo.geoCircle().center(antiSun).radius(90)();
    const twilightRing = d3Geo.geoCircle().center(antiSun).radius(84)();

    // Propagate all satellites once for this frame
    const states = new Map();
    satellites.forEach((s) => {
      const p = propagateSat(s, now);
      if (p) states.set(s.noradId, p);
    });
    const selState = selectedSat ? states.get(selectedSat.noradId) : null;

    if (mode === '3d') {
      // Subtle cosmos stars around globe
      bgStars.forEach((st) => {
        ctx.globalAlpha = st.a;
        ctx.fillStyle = '#DCEBFF';
        ctx.beginPath();
        ctx.arc(st.rx * w, st.ry * h, st.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Smoothly follow selected satellite if autoFollow is active
      if (autoFollow && selState && !dragging) {
        const targetLon = -selState.lon;
        const targetLat = -selState.lat * 0.65;
        let dLon = ((targetLon - rotation[0] + 540) % 360) - 180;
        rotation[0] += dLon * 0.08;
        rotation[1] += (targetLat - rotation[1]) * 0.08;
      }

      const radius = Math.min(w, h) * 0.41 * zoomScale;
      const cx = w * 0.5;
      const cy = h * 0.5;

      const projection = d3Geo
        .geoOrthographic()
        .scale(radius)
        .translate([cx, cy])
        .rotate(rotation)
        .clipAngle(90);

      const path = d3Geo.geoPath(projection, ctx);

      // 1. Outer Atmospheric Rayleigh Glow
      const atmosGlow = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 1.24);
      atmosGlow.addColorStop(0, 'rgba(74, 158, 255, 0.36)');
      atmosGlow.addColorStop(0.45, 'rgba(74, 158, 255, 0.14)');
      atmosGlow.addColorStop(1, 'rgba(2, 8, 22, 0)');
      ctx.fillStyle = atmosGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // 2. Spherical Ocean Base with 3D Solar-Offset Specular Gradient
      const sunProj = projection([sun.lon, sun.lat]);
      const lightX = sunProj ? sunProj[0] : cx - radius * 0.35;
      const lightY = sunProj ? sunProj[1] : cy - radius * 0.35;
      const oceanGrad = ctx.createRadialGradient(
        cx + (lightX - cx) * 0.35,
        cy + (lightY - cy) * 0.35,
        radius * 0.08,
        cx,
        cy,
        radius * 1.04
      );
      oceanGrad.addColorStop(0, '#0C2B52');
      oceanGrad.addColorStop(0.55, '#061832');
      oceanGrad.addColorStop(1, '#020B1B');

      ctx.beginPath();
      path({ type: 'Sphere' });
      ctx.fillStyle = oceanGrad;
      ctx.fill();

      // Clip interior features strictly to sphere disc
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      if (worldData) {
        // 3. Spherical Graticule
        ctx.beginPath();
        path(worldData.graticule);
        ctx.strokeStyle = 'rgba(120, 170, 230, 0.11)';
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // 4. Natural Earth 1:50m Landmasses
        ctx.beginPath();
        path(worldData.land);
        ctx.fillStyle = '#133158';
        ctx.fill();
        ctx.strokeStyle = 'rgba(145, 199, 255, 0.44)';
        ctx.lineWidth = 0.85;
        ctx.stroke();

        // 5. Country Borders (1:110m)
        ctx.beginPath();
        path(worldData.borders);
        ctx.strokeStyle = 'rgba(145, 199, 255, 0.14)';
        ctx.lineWidth = 0.55;
        ctx.stroke();
      }

      // 6. Real-Time Solar Night Terminator Shadow
      ctx.beginPath();
      path(nightPolygon);
      ctx.fillStyle = 'rgba(2, 7, 19, 0.56)';
      ctx.fill();

      ctx.beginPath();
      path(twilightRing);
      ctx.fillStyle = 'rgba(2, 7, 19, 0.25)';
      ctx.fill();

      // 7. Ground Station Visibility Cones & Beacons
      GROUND_STATIONS.forEach((st) => {
        const horizonDeg = 18;
        const cone = d3Geo.geoCircle().center([st.lon, st.lat]).radius(horizonDeg)();
        ctx.beginPath();
        path(cone);
        ctx.fillStyle = 'rgba(74, 158, 255, 0.08)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(74, 158, 255, 0.34)';
        ctx.lineWidth = 0.9;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        const pt = projection([st.lon, st.lat]);
        if (pt) {
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 2.7, 0, Math.PI * 2);
          ctx.fillStyle = '#91C7FF';
          ctx.fill();
        }
      });

      // 8. Selected Satellite Sensor Swath Footprint & SGP4 Ground Track
      if (selectedSat && selState) {
        const swathDeg = Math.min(35, (selectedSat.swathRadiusKm / EARTH_RADIUS_KM) * (180 / Math.PI));
        const swath = d3Geo.geoCircle().center([selState.lon, selState.lat]).radius(swathDeg)();
        ctx.beginPath();
        path(swath);
        ctx.fillStyle = 'rgba(74, 158, 255, 0.14)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(145, 199, 255, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        const track = buildOrbitTrack(selectedSat, now);
        ctx.beginPath();
        path({ type: 'LineString', coordinates: track.pastCoords });
        ctx.strokeStyle = 'rgba(145, 199, 255, 0.42)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        path({ type: 'LineString', coordinates: track.futureCoords });
        ctx.strokeStyle = '#91C7FF';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // 9. Inner Limb Atmospheric Rim Highlight
      const innerRim = ctx.createRadialGradient(cx, cy, radius * 0.84, cx, cy, radius);
      innerRim.addColorStop(0, 'rgba(74, 158, 255, 0)');
      innerRim.addColorStop(0.75, 'rgba(74, 158, 255, 0.18)');
      innerRim.addColorStop(1, 'rgba(145, 199, 255, 0.62)');
      ctx.fillStyle = innerRim;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // 10. Crisp Sphere Edge Stroke
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(145, 199, 255, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 11. Draw Elevated 3D Orbital Track & Satellite Markers (can extend slightly above limb!)
      satellites.forEach((sat) => {
        const st = states.get(sat.noradId);
        if (!st) return;
        const isSel = selectedSat && sat.noradId === selectedSat.noradId;

        // Check front-hemisphere visibility using spherical dot product
        const lonR = (st.lon * Math.PI) / 180;
        const latR = (st.lat * Math.PI) / 180;
        const lon0 = (-rotation[0] * Math.PI) / 180;
        const lat0 = (-rotation[1] * Math.PI) / 180;
        const cosC =
          Math.sin(lat0) * Math.sin(latR) +
          Math.cos(lat0) * Math.cos(latR) * Math.cos(lonR - lon0);

        if (cosC < -0.05) return; // Behind Earth

        const pt = projection([st.lon, st.lat]);
        if (!pt) {
          // Project on limb if near horizon
          return;
        }

        // Elevate satellite slightly above Earth's surface radially
        const altScale = 1 + Math.min(0.11, (st.altKm / EARTH_RADIUS_KM) * 0.85);
        const satX = cx + (pt[0] - cx) * altScale;
        const satY = cy + (pt[1] - cy) * altScale;

        if (isSel) {
          // Nadir tether line to Earth surface
          ctx.beginPath();
          ctx.moveTo(pt[0], pt[1]);
          ctx.lineTo(satX, satY);
          ctx.strokeStyle = 'rgba(145, 199, 255, 0.55)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Nadir ground dot
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 2.2, 0, Math.PI * 2);
          ctx.fillStyle = '#4A9EFF';
          ctx.fill();

          // Elevated spacecraft glow ring
          ctx.beginPath();
          ctx.arc(satX, satY, 10, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(74, 158, 255, 0.22)';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(satX, satY, 5.5, 0, Math.PI * 2);
          ctx.strokeStyle = '#91C7FF';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(satX, satY, isSel ? 3.8 : 2.6, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? '#FFFFFF' : '#4A9EFF';
        ctx.fill();

        ctx.font = `${isSel ? '600' : '500'} 10px "JetBrains Mono", monospace`;
        ctx.fillStyle = isSel ? '#FFFFFF' : 'rgba(168, 181, 200, 0.85)';
        const labelX = Math.min(w - 110, satX + 9);
        const labelY = Math.max(14, satY - 7);
        ctx.fillText(sat.name, labelX, labelY);
      });
    } else {
      // 2D High-Detail Equirectangular Projection
      const projection = d3Geo.geoEquirectangular().fitExtent(
        [
          [8, 8],
          [w - 8, h - 8],
        ],
        { type: 'Sphere' }
      );
      const path = d3Geo.geoPath(projection, ctx);

      // Ocean background
      ctx.beginPath();
      path({ type: 'Sphere' });
      ctx.fillStyle = '#041227';
      ctx.fill();

      if (worldData) {
        ctx.beginPath();
        path(worldData.graticule);
        ctx.strokeStyle = 'rgba(120, 170, 230, 0.10)';
        ctx.lineWidth = 0.7;
        ctx.stroke();

        ctx.beginPath();
        path(worldData.land);
        ctx.fillStyle = '#112B4F';
        ctx.fill();
        ctx.strokeStyle = 'rgba(145, 199, 255, 0.42)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        ctx.beginPath();
        path(worldData.borders);
        ctx.strokeStyle = 'rgba(145, 199, 255, 0.14)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Solar Night Terminator
      ctx.beginPath();
      path(nightPolygon);
      ctx.fillStyle = 'rgba(2, 7, 19, 0.50)';
      ctx.fill();

      // Ground Stations
      GROUND_STATIONS.forEach((st) => {
        const cone = d3Geo.geoCircle().center([st.lon, st.lat]).radius(18)();
        ctx.beginPath();
        path(cone);
        ctx.fillStyle = 'rgba(74, 158, 255, 0.08)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(74, 158, 255, 0.35)';
        ctx.lineWidth = 0.9;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        const pt = projection([st.lon, st.lat]);
        if (pt) {
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 2.8, 0, Math.PI * 2);
          ctx.fillStyle = '#91C7FF';
          ctx.fill();
        }
      });

      // Satellite Swath & SGP4 Tracks
      satellites.forEach((sat) => {
        const st = states.get(sat.noradId);
        if (!st) return;
        const isSel = selectedSat && sat.noradId === selectedSat.noradId;

        if (isSel) {
          const swathDeg = Math.min(35, (sat.swathRadiusKm / EARTH_RADIUS_KM) * (180 / Math.PI));
          const swath = d3Geo.geoCircle().center([st.lon, st.lat]).radius(swathDeg)();
          ctx.beginPath();
          path(swath);
          ctx.fillStyle = 'rgba(74, 158, 255, 0.15)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(145, 199, 255, 0.65)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          const track = buildOrbitTrack(sat, now);
          ctx.beginPath();
          path({ type: 'LineString', coordinates: track.pastCoords });
          ctx.strokeStyle = 'rgba(145, 199, 255, 0.42)';
          ctx.lineWidth = 1.3;
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          path({ type: 'LineString', coordinates: track.futureCoords });
          ctx.strokeStyle = '#91C7FF';
          ctx.lineWidth = 1.9;
          ctx.stroke();
        }

        const pt = projection([st.lon, st.lat]);
        if (pt) {
          if (isSel) {
            ctx.beginPath();
            ctx.arc(pt[0], pt[1], 9, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(74, 158, 255, 0.22)';
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], isSel ? 4.2 : 2.8, 0, Math.PI * 2);
          ctx.fillStyle = isSel ? '#FFFFFF' : '#4A9EFF';
          ctx.fill();

          ctx.font = `${isSel ? '600' : '500'} 10px "JetBrains Mono", monospace`;
          ctx.fillStyle = isSel ? '#FFFFFF' : '#A8B5C8';
          ctx.fillText(sat.name, Math.min(w - 110, pt[0] + 8), Math.max(14, pt[1] - 6));
        }
      });
    }
  }

  return {
    render,
    setMode(newMode) {
      mode = newMode;
      canvas.style.cursor = mode === '3d' && interactive ? 'grab' : 'default';
    },
    setAutoFollow(flag) {
      autoFollow = flag;
    },
    isAutoFollow: () => autoFollow,
    setZoom(z) {
      zoomScale = Math.max(0.8, Math.min(1.45, z));
    },
  };
}

/**
 * Homepage Mission Control Preview (Real CelesTrak GP + 3D Orthographic Globe)
 */
export async function initMissionPreview() {
  const canvas = document.getElementById('mc-preview-canvas');
  if (!canvas) return;

  const countdownEl = document.getElementById('mc-preview-countdown');
  const countdownSubEl = document.getElementById('mc-preview-sat-label');
  const stationEl = document.getElementById('mc-preview-station');
  const stationMetaEl = document.getElementById('mc-preview-station-meta');
  const latEl = document.getElementById('mc-preview-lat');
  const lonEl = document.getElementById('mc-preview-lon');
  const sourceBadge = document.getElementById('mc-preview-source-badge');
  const orbitEl = document.getElementById('mc-preview-orbit');
  const velEl = document.getElementById('mc-preview-vel');
  const illumEl = document.getElementById('mc-preview-illum');

  const renderer = createEarthRenderer(canvas, { defaultMode: '3d', interactive: true });
  const { satellites, source } = await fetchCelesTrakFleet();
  const primary = satellites[0];

  if (sourceBadge) {
    sourceBadge.textContent = source === 'LIVE' ? 'CELESTRAK GP LIVE' : source === 'CACHED' ? 'CELESTRAK GP CACHED' : 'CELESTRAK SNAPSHOT';
  }
  if (countdownSubEl && primary) {
    countdownSubEl.textContent = `${primary.name} · NORAD ${primary.noradId}`;
  }

  let nextPass = primary ? predictNextPass(primary, new Date()) : null;
  let lastPassCalc = Date.now();
  const reduced = prefersReducedMotion();

  const update = () => {
    const now = new Date();
    renderer.render(satellites, primary, now);

    if (primary) {
      const state = propagateSat(primary, now);
      if (state) {
        if (latEl) latEl.textContent = `${state.lat >= 0 ? '+' : ''}${state.lat.toFixed(2)}°`;
        if (lonEl) lonEl.textContent = `${state.lon >= 0 ? '+' : ''}${state.lon.toFixed(2)}°`;
        if (orbitEl) orbitEl.textContent = `LEO · ${state.altKm.toFixed(1)} km`;
        if (velEl) velEl.textContent = `${state.velKmS.toFixed(2)} km/s`;
        if (illumEl) {
          const lit = isSunlit(state.posEci, now);
          illumEl.textContent = lit ? 'SUNLIT · SGP4' : 'ECLIPSE · SGP4';
        }
      }

      if (Date.now() - lastPassCalc > 15000) {
        nextPass = predictNextPass(primary, now);
        lastPassCalc = Date.now();
      }
      if (nextPass) {
        if (countdownEl) countdownEl.textContent = formatCountdown(nextPass.countdownSec);
        if (stationEl) stationEl.textContent = nextPass.station.name.toUpperCase();
        if (stationMetaEl) {
          stationMetaEl.textContent = `${nextPass.mode} · MAX EL ${nextPass.elevationDeg.toFixed(0)}°`;
        }
        if (!reduced && nextPass.countdownSec > 0) {
          // Decrement smoothly between 15s pass recomputations
        }
      }
    }
  };

  update();
  if (!reduced) {
    setInterval(() => {
      if (nextPass && nextPass.countdownSec > 0) {
        nextPass.countdownSec = Math.max(0, nextPass.countdownSec - 1);
      }
      if (countdownEl && nextPass) countdownEl.textContent = formatCountdown(nextPass.countdownSec);
    }, 1000);

    let rafId;
    const loop = () => {
      update();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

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

/**
 * Full Mission Control Page (`mission-control.html`)
 */
export async function initMissionControlPage() {
  const canvas = document.getElementById('mc-full-canvas');
  if (!canvas) return;

  const renderer = createEarthRenderer(canvas, { defaultMode: '3d', interactive: true });
  let fleetData = await fetchCelesTrakFleet();
  let satellites = fleetData.satellites;
  let selectedId = satellites[0]?.noradId;
  let nextPassCache = null;
  let lastPassCalc = 0;

  const satSelectorHost = document.getElementById('mc-sat-list');
  const stationHost = document.getElementById('mc-station-list');
  const sourceBadge = document.getElementById('mc-source-badge');
  const sourceNotice = document.getElementById('mc-source-notice');
  const refreshBtn = document.getElementById('mc-refresh-celestrak');
  const lookupForm = document.getElementById('mc-norad-lookup-form');
  const lookupInput = document.getElementById('mc-norad-input');
  const lookupFeedback = document.getElementById('mc-norad-feedback');

  const btnMode3d = document.getElementById('mc-view-3d');
  const btnMode2d = document.getElementById('mc-view-2d');
  const btnFollow = document.getElementById('mc-follow-sat');

  const elCountdown = document.getElementById('mc-countdown');
  const elPassLabel = document.getElementById('mc-pass-label');
  const elSatName = document.getElementById('mc-selected-name');
  const elSatMission = document.getElementById('mc-selected-mission');
  const elStatus = document.getElementById('mc-selected-status');
  const elOrbit = document.getElementById('mc-telemetry-orbit');
  const elInclination = document.getElementById('mc-telemetry-inc');
  const elVelocity = document.getElementById('mc-telemetry-vel');
  const elPeriod = document.getElementById('mc-telemetry-period');
  const elMeanMotion = document.getElementById('mc-telemetry-mm');
  const elEcc = document.getElementById('mc-telemetry-ecc');
  const elEpoch = document.getElementById('mc-telemetry-epoch');
  const elCoords = document.getElementById('mc-telemetry-coords');
  const elNextStation = document.getElementById('mc-next-station');
  const elIllum = document.getElementById('mc-telemetry-illum');

  const getSelected = () => satellites.find((s) => s.noradId === selectedId) || satellites[0];

  function updateSourceUI() {
    const label =
      fleetData.source === 'LIVE'
        ? 'CELESTRAK GP LIVE'
        : fleetData.source === 'CACHED'
          ? 'CELESTRAK GP CACHED'
          : 'CELESTRAK SNAPSHOT';
    if (sourceBadge) sourceBadge.textContent = label;
    if (sourceNotice) {
      const timeStr = fleetData.fetchedAt
        ? new Date(fleetData.fetchedAt).toUTCString()
        : 'Fallback Snapshot';
      sourceNotice.innerHTML = `Orbital GP/OMM elements sourced from <strong class="text-white">celestrak.org/NORAD/elements/gp.php</strong> and propagated in real time via SGP4. Sync: <span class="text-[#91C7FF]">${timeStr}</span>.`;
    }
  }

  function renderSatelliteList() {
    if (!satSelectorHost) return;
    satSelectorHost.innerHTML = satellites
      .map((sat) => {
        const active = sat.noradId === selectedId;
        return `
        <button type="button" data-sat-select="${sat.noradId}"
          class="w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
            active
              ? 'border-[#4A9EFF] bg-[#4A9EFF]/12 shadow-[0_0_24px_rgba(74,158,255,0.18)]'
              : 'border-telemetry bg-[#08182B]/70 hover:border-[#91C7FF]/40'
          }">
          <div class="flex items-center justify-between gap-2">
            <span class="font-[Space_Grotesk] text-sm font-semibold text-white">${sat.name}</span>
            <span class="rounded bg-[#4A9EFF]/15 px-2 py-0.5 font-mono text-[10px] text-[#91C7FF]">NORAD ${sat.noradId}</span>
          </div>
          <p class="mt-1 text-xs text-[#A8B5C8]">INC ${sat.inclinationDeg.toFixed(2)}° · ${sat.meanMotion.toFixed(2)} rev/d</p>
        </button>`;
      })
      .join('');

    satSelectorHost.querySelectorAll('[data-sat-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = Number(btn.getAttribute('data-sat-select'));
        lastPassCalc = 0;
        renderer.setAutoFollow(true);
        if (btnFollow) btnFollow.classList.add('is-active');
        renderSatelliteList();
        syncSelectedReadout();
      });
    });
  }

  function renderStations(passInfo) {
    if (!stationHost) return;
    const looks = passInfo?.stationLooks || [];
    stationHost.innerHTML = GROUND_STATIONS.map((st) => {
      const look = looks.find((l) => l.station.name === st.name);
      const el = look ? look.elevationDeg : -90;
      const inView = el >= 5;
      return `
      <div class="flex items-center justify-between rounded-lg border border-telemetry bg-[#061326]/80 px-3.5 py-2.5">
        <div>
          <div class="text-sm font-medium text-white">${st.name}</div>
          <div class="font-mono text-[11px] text-[#A8B5C8]">${st.band} · El ${el > -89 ? el.toFixed(1) + '°' : '--'}</div>
        </div>
        <span class="rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
          inView
            ? 'border-[#4A9EFF] bg-[#4A9EFF]/20 text-white'
            : 'border-[#4A9EFF]/25 bg-[#4A9EFF]/5 text-[#A8B5C8]'
        }">${inView ? 'AOS IN VIEW' : 'HORIZON'}</span>
      </div>`;
    }).join('');
  }

  function syncSelectedReadout() {
    const sat = getSelected();
    if (!sat) return;
    const now = new Date();
    const state = propagateSat(sat, now);

    if (elSatName) elSatName.textContent = `${sat.name} (${sat.objectId})`;
    if (elSatMission) elSatMission.textContent = `${sat.role} · NORAD ${sat.noradId}`;
    if (elInclination) elInclination.textContent = `${sat.inclinationDeg.toFixed(3)}°`;
    if (elPeriod) elPeriod.textContent = `${sat.periodMin.toFixed(1)} min`;
    if (elMeanMotion) elMeanMotion.textContent = `${sat.meanMotion.toFixed(4)} rev/d`;
    if (elEcc) elEcc.textContent = sat.eccentricity.toFixed(6);
    if (elEpoch) elEpoch.textContent = `${sat.epoch.replace('T', ' ').slice(0, 19)} UTC`;

    if (state) {
      if (elOrbit) elOrbit.textContent = `ALT ${state.altKm.toFixed(1)} km`;
      if (elVelocity) elVelocity.textContent = `${state.velKmS.toFixed(2)} km/s`;
      if (elCoords) {
        elCoords.textContent = `${state.lat >= 0 ? '+' : ''}${state.lat.toFixed(2)}° LAT · ${state.lon >= 0 ? '+' : ''}${state.lon.toFixed(2)}° LON`;
      }
      const lit = isSunlit(state.posEci, now);
      if (elStatus) elStatus.textContent = lit ? 'SUNLIT · SGP4' : 'ECLIPSE · SGP4';
      if (elIllum) elIllum.textContent = lit ? 'SUNLIT (IN SOLAR FLUX)' : 'UMBRA / ECLIPSE';
    }

    if (!nextPassCache || Date.now() - lastPassCalc > 15000) {
      nextPassCache = predictNextPass(sat, now);
      lastPassCalc = Date.now();
      renderStations(nextPassCache);
    }

    if (nextPassCache) {
      if (elPassLabel) {
        elPassLabel.textContent =
          nextPassCache.mode === 'IN PASS'
            ? `ACTIVE PASS · LOS COUNTDOWN`
            : `NEXT PASS AOS (EL ≥ 5°)`;
      }
      if (elCountdown) elCountdown.textContent = formatCountdown(nextPassCache.countdownSec);
      if (elNextStation) {
        elNextStation.textContent = `${nextPassCache.station.name} · Max El ${nextPassCache.elevationDeg.toFixed(0)}°`;
      }
    }
  }

  // View controls (3D Globe vs 2D Map, Auto-Follow, CelesTrak Sync, Custom NORAD Lookup)
  btnMode3d?.addEventListener('click', () => {
    renderer.setMode('3d');
    btnMode3d.classList.add('is-active');
    btnMode2d?.classList.remove('is-active');
  });
  btnMode2d?.addEventListener('click', () => {
    renderer.setMode('2d');
    btnMode2d.classList.add('is-active');
    btnMode3d?.classList.remove('is-active');
  });
  btnFollow?.addEventListener('click', () => {
    const next = !renderer.isAutoFollow();
    renderer.setAutoFollow(next);
    btnFollow.classList.toggle('is-active', next);
  });

  refreshBtn?.addEventListener('click', async () => {
    refreshBtn.disabled = true;
    refreshBtn.classList.add('opacity-60');
    fleetData = await fetchCelesTrakFleet({ forceRefresh: true });
    satellites = fleetData.satellites;
    lastPassCalc = 0;
    updateSourceUI();
    renderSatelliteList();
    syncSelectedReadout();
    refreshBtn.disabled = false;
    refreshBtn.classList.remove('opacity-60');
  });

  lookupForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!lookupInput) return;
    const raw = lookupInput.value.trim();
    if (!raw) return;
    if (lookupFeedback) lookupFeedback.textContent = 'Querying CelesTrak GP API...';
    try {
      const customSat = await lookupCelesTrakCatnr(raw);
      const exists = satellites.find((s) => s.noradId === customSat.noradId);
      if (!exists) {
        satellites = [customSat, ...satellites];
      }
      selectedId = customSat.noradId;
      lastPassCalc = 0;
      renderer.setAutoFollow(true);
      btnFollow?.classList.add('is-active');
      renderSatelliteList();
      syncSelectedReadout();
      if (lookupFeedback) lookupFeedback.textContent = `Tracking ${customSat.name} (NORAD ${customSat.noradId}).`;
      lookupInput.value = '';
    } catch (err) {
      if (lookupFeedback) lookupFeedback.textContent = err.message || 'Lookup failed.';
    }
  });

  updateSourceUI();
  renderSatelliteList();
  syncSelectedReadout();

  const reduced = prefersReducedMotion();
  const frameTick = () => {
    const now = new Date();
    const sat = getSelected();
    renderer.render(satellites, sat, now);
    syncSelectedReadout();
  };

  frameTick();
  if (!reduced) {
    setInterval(() => {
      if (nextPassCache && nextPassCache.countdownSec > 0) {
        nextPassCache.countdownSec = Math.max(0, nextPassCache.countdownSec - 1);
      }
    }, 1000);

    let rafId;
    const loop = () => {
      frameTick();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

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
