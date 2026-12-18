// Shared navigation bar, footer, dropdowns, mobile menu, and Lucide icon hydration
// Integrated seamlessly over ORENA's cosmic space backgrounds.
import { createIcons, icons } from '../vendor/lucide.js';
import { animate } from '../vendor/motion.js';
import { COMPANY } from './data.js';
import { prefersReducedMotion } from './motion-ui.js';
import { initAmbientSpace } from './ambient-space.js';

function makeLogoSvg(idSuffix = 'nav') {
  return `
  <svg class="h-9 w-9 shrink-0 text-white" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <defs>
      <mask id="${idSuffix}-orena-cut">
        <rect width="64" height="64" fill="white"/>
        <path d="M21 44.5L32.8 34.4C35.7 31.3 40.3 25.6 43.2 21.8C43.7 21.2 44.4 21.9 43.9 22.6C40.9 26.8 36.8 32.5 34.2 35.8L22.5 45.8Z" fill="black"/>
        <path d="M28.6 32.6L26.2 30.2C27.5 29.7 29.6 30.1 31.3 31.2Z" fill="black"/>
        <path d="M35.4 39.2L37.8 41.6C38.3 40.3 37.9 38.2 36.8 36.5Z" fill="black"/>
      </mask>
    </defs>
    <circle cx="32" cy="31" r="13.5" fill="currentColor" mask="url(#${idSuffix}-orena-cut)"/>
    <path d="M12.2 43.8C7.8 38.5 14.5 27.2 26.8 18.8C39.2 10.4 51.8 8.3 55.6 13.8C58.2 17.5 55.4 24.4 49.4 31.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M12.2 43.8C16.2 48.8 27.5 45.2 38.8 37.2" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M24.8 10.2C19.6 9.8 17.8 18.5 21.2 30.4C24.6 42.3 32.8 52.6 40.4 53.8C45.8 54.6 48.4 49.2 47.4 41.8" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M13.5 45.2C19.2 43.2 25.4 39.4 30.6 34.4" stroke="#4A9EFF" stroke-width="2" stroke-linecap="round"/>
    <path d="M31.6 33.6C35.2 29.8 39.5 25.2 43.4 21.6C40.5 26.1 36.8 31.2 33.4 35.4Z" fill="#91C7FF"/>
    <circle cx="16.5" cy="31.5" r="2.3" fill="currentColor"/>
    <circle cx="46.2" cy="24.5" r="2.3" fill="#4A9EFF"/>
    <circle cx="33.8" cy="43.8" r="2.2" fill="currentColor"/>
  </svg>`;
}

const DIVISIONS_DROPDOWN = [
  { label: 'Space Data & Intelligence', desc: 'Earth observation, maritime & geospatial analytics', href: 'divisions.html#space-data-intelligence' },
  { label: 'Satellite Technology', desc: 'Spacecraft buses, CubeSats, payloads & ground systems', href: 'divisions.html#satellite-technology' },
];

const SOLUTIONS_DROPDOWN = [
  { label: 'Earth Observation Solutions', href: 'solutions.html#earth-observation' },
  { label: 'Satellite Communication', href: 'solutions.html#satellite-communication' },
  { label: 'Geospatial Intelligence', href: 'solutions.html#geospatial-intelligence' },
  { label: 'Maritime Intelligence', href: 'solutions.html#maritime-intelligence' },
  { label: 'Satellite Systems', href: 'solutions.html#satellite-systems' },
  { label: 'Ground Station Infrastructure', href: 'solutions.html#ground-station' },
  { label: 'Environmental Monitoring', href: 'solutions.html#environmental-monitoring' },
];

export function initIcons() {
  createIcons({ icons });
}

function getCurrentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path === '' ? 'index.html' : path;
}

export function renderNavbar() {
  const host = document.getElementById('site-navbar');
  if (!host) return;
  const current = getCurrentPage();

  const isActive = (target) => {
    if (target === 'news.html' && current === 'article.html') return true;
    return current === target;
  };

  const navLinkClass = (target) =>
    `relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive(target) ? 'text-white' : 'text-[#CBD5E1] hover:text-white'
    }`;

  const activeBar = (target) =>
    isActive(target)
      ? '<span class="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#4A9EFF] shadow-[0_0_12px_#4A9EFF]"></span>'
      : '';

  host.innerHTML = `
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <header id="top-nav" class="fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-transparent text-white">
      <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <!-- Brand -->
        <a href="index.html" class="group flex items-center gap-3 focus-visible:outline-none" aria-label="ORENA Space Systems Home">
          ${makeLogoSvg('nav')}
          <div class="flex flex-col leading-none">
            <span class="font-[Space_Grotesk] text-lg font-bold tracking-[0.18em] text-white transition-colors group-hover:text-[#91C7FF]">ORENA</span>
            <span class="mt-0.5 font-[Inter] text-[10px] font-medium tracking-[0.26em] text-[#CBD5E1]">SPACE SYSTEMS</span>
          </div>
        </a>

        <!-- Center Navigation -->
        <nav class="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          <a href="index.html" class="${navLinkClass('index.html')}">Home${activeBar('index.html')}</a>
          <a href="about.html" class="${navLinkClass('about.html')}">About${activeBar('about.html')}</a>

          <!-- Our Divisions Dropdown -->
          <div class="relative" data-dropdown>
            <button type="button" aria-expanded="false" aria-haspopup="true"
              class="${navLinkClass('divisions.html')} inline-flex items-center gap-1 cursor-pointer" data-dropdown-trigger>
              <span>Our Divisions</span>
              <i data-lucide="chevron-down" class="h-3.5 w-3.5 transition-transform duration-200"></i>
              ${activeBar('divisions.html')}
            </button>
            <div data-dropdown-menu class="invisible opacity-0 pointer-events-none absolute left-1/2 top-full mt-3 w-80 -translate-x-1/2 rounded-xl glass-panel p-2 text-white">
              <div class="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#91C7FF]">Specialized Pillars</div>
              ${DIVISIONS_DROPDOWN.map(
                (item) => `
                <a href="${item.href}" class="block rounded-lg px-3 py-2.5 transition-colors hover:bg-[#4A9EFF]/15">
                  <div class="text-sm font-semibold text-white">${item.label}</div>
                  <div class="mt-0.5 text-xs text-[#CBD5E1]">${item.desc}</div>
                </a>`
              ).join('')}
              <div class="mt-1 border-t border-telemetry pt-1">
                <a href="divisions.html" class="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-[#91C7FF] hover:bg-[#4A9EFF]/15">
                  <span>View All Divisions</span>
                  <i data-lucide="arrow-right" class="h-3.5 w-3.5"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Solutions Dropdown -->
          <div class="relative" data-dropdown>
            <button type="button" aria-expanded="false" aria-haspopup="true"
              class="${navLinkClass('solutions.html')} inline-flex items-center gap-1 cursor-pointer" data-dropdown-trigger>
              <span>Solutions</span>
              <i data-lucide="chevron-down" class="h-3.5 w-3.5 transition-transform duration-200"></i>
              ${activeBar('solutions.html')}
            </button>
            <div data-dropdown-menu class="invisible opacity-0 pointer-events-none absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-xl glass-panel p-2 text-white">
              <div class="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#91C7FF]">Solutions Catalogue</div>
              ${SOLUTIONS_DROPDOWN.map(
                (item) => `
                <a href="${item.href}" class="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#CBD5E1] transition-colors hover:bg-[#4A9EFF]/15 hover:text-white">
                  <span>${item.label}</span>
                  <i data-lucide="chevron-right" class="h-3.5 w-3.5 opacity-60"></i>
                </a>`
              ).join('')}
            </div>
          </div>

          <a href="mission-control.html" class="${navLinkClass('mission-control.html')}">Mission Control${activeBar('mission-control.html')}</a>
          <a href="careers.html" class="${navLinkClass('careers.html')}">Careers${activeBar('careers.html')}</a>
          <a href="news.html" class="${navLinkClass('news.html')}">News${activeBar('news.html')}</a>
        </nav>

        <!-- Right CTA + Mobile Trigger -->
        <div class="flex items-center gap-3">
          <a href="contact.html" class="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#91C7FF]/40 bg-[#08182B]/75 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-[#4A9EFF] hover:bg-[#4A9EFF]/20 hover:shadow-[0_0_24px_rgba(74,158,255,0.3)]">
            <span>Contact Us</span>
            <i data-lucide="arrow-up-right" class="h-4 w-4 text-[#91C7FF]"></i>
          </a>

          <button id="mobile-menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu-drawer"
            class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-telemetry bg-[#08182B]/80 text-white lg:hidden">
            <i data-lucide="menu" class="h-5 w-5"></i>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div id="mobile-menu-drawer" class="hidden border-t border-telemetry bg-[#020713]/96 backdrop-blur-xl text-white lg:hidden">
        <div class="mx-auto max-w-7xl space-y-1 px-4 py-5 sm:px-6">
          <a href="index.html" class="block rounded-lg px-3 py-2.5 text-base font-medium ${isActive('index.html') ? 'bg-[#4A9EFF]/15 text-white' : 'text-[#CBD5E1] hover:text-white'}">Home</a>
          <a href="about.html" class="block rounded-lg px-3 py-2.5 text-base font-medium ${isActive('about.html') ? 'bg-[#4A9EFF]/15 text-white' : 'text-[#CBD5E1] hover:text-white'}">About</a>
          <a href="divisions.html" class="block rounded-lg px-3 py-2.5 text-base font-medium ${isActive('divisions.html') ? 'bg-[#4A9EFF]/15 text-white' : 'text-[#CBD5E1] hover:text-white'}">Our Divisions</a>
          <div class="pl-4 space-y-1 border-l border-telemetry ml-3">
            ${DIVISIONS_DROPDOWN.map((d) => `<a href="${d.href}" class="block py-1.5 text-sm text-[#CBD5E1] hover:text-[#91C7FF]">${d.label}</a>`).join('')}
          </div>
          <a href="solutions.html" class="block rounded-lg px-3 py-2.5 text-base font-medium ${isActive('solutions.html') ? 'bg-[#4A9EFF]/15 text-white' : 'text-[#CBD5E1] hover:text-white'}">Solutions</a>
          <a href="mission-control.html" class="block rounded-lg px-3 py-2.5 text-base font-medium ${isActive('mission-control.html') ? 'bg-[#4A9EFF]/15 text-white' : 'text-[#CBD5E1] hover:text-white'}">Mission Control</a>
          <a href="careers.html" class="block rounded-lg px-3 py-2.5 text-base font-medium ${isActive('careers.html') ? 'bg-[#4A9EFF]/15 text-white' : 'text-[#CBD5E1] hover:text-white'}">Careers</a>
          <a href="news.html" class="block rounded-lg px-3 py-2.5 text-base font-medium ${isActive('news.html') ? 'bg-[#4A9EFF]/15 text-white' : 'text-[#CBD5E1] hover:text-white'}">News</a>
          <div class="pt-3">
            <a href="contact.html" class="btn-primary w-full justify-center">Contact Us</a>
          </div>
        </div>
      </div>
    </header>
  `;

  setupNavBehavior();
}

function setupNavBehavior() {
  const header = document.getElementById('top-nav');
  if (!header) return;

  const updateScroll = () => {
    if (window.scrollY > 28) {
      header.classList.add('glass-nav-scrolled');
      header.classList.remove('bg-transparent');
    } else {
      header.classList.remove('glass-nav-scrolled');
      header.classList.add('bg-transparent');
    }
  };
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });

  const dropdowns = header.querySelectorAll('[data-dropdown]');
  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector('[data-dropdown-trigger]');
    const menu = dd.querySelector('[data-dropdown-menu]');
    const chevron = trigger?.querySelector('[data-lucide="chevron-down"]');
    let closeTimer;

    const openMenu = () => {
      clearTimeout(closeTimer);
      trigger.setAttribute('aria-expanded', 'true');
      menu.classList.remove('invisible', 'pointer-events-none');
      if (chevron) chevron.style.transform = 'rotate(180deg)';
      if (prefersReducedMotion()) {
        menu.style.opacity = '1';
      } else {
        animate(menu, { opacity: [0, 1], y: [-6, 0] }, { duration: 0.2, ease: 'easeOut' });
      }
    };

    const closeMenu = () => {
      trigger.setAttribute('aria-expanded', 'false');
      if (chevron) chevron.style.transform = 'rotate(0deg)';
      if (prefersReducedMotion()) {
        menu.style.opacity = '0';
        menu.classList.add('invisible', 'pointer-events-none');
      } else {
        animate(menu, { opacity: 0, y: -4 }, { duration: 0.15 }).finished.then(() => {
          if (trigger.getAttribute('aria-expanded') === 'false') {
            menu.classList.add('invisible', 'pointer-events-none');
          }
        });
      }
    };

    dd.addEventListener('mouseenter', openMenu);
    dd.addEventListener('mouseleave', () => {
      closeTimer = setTimeout(closeMenu, 140);
    });

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      dropdowns.forEach((other) => {
        if (other !== dd) {
          other.querySelector('[data-dropdown-trigger]')?.setAttribute('aria-expanded', 'false');
          other.querySelector('[data-dropdown-menu]')?.classList.add('invisible', 'pointer-events-none');
        }
      });
      expanded ? closeMenu() : openMenu();
    });

    dd.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMenu();
        trigger.focus();
      }
    });
  });

  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-menu-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = !drawer.classList.contains('hidden');
      toggleBtn.setAttribute('aria-expanded', String(!isOpen));
      if (isOpen) {
        drawer.classList.add('hidden');
      } else {
        drawer.classList.remove('hidden');
        header.classList.add('glass-nav-scrolled');
        if (!prefersReducedMotion()) {
          animate(drawer, { opacity: [0, 1], y: [-8, 0] }, { duration: 0.24, ease: 'easeOut' });
        }
      }
    });
  }
}

export function renderFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;

  host.innerHTML = `
    <footer class="relative border-t border-telemetry bg-[#020713]/85 backdrop-blur-md pt-16 pb-10 text-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-12">
          <!-- Brand Column -->
          <div class="lg:col-span-4 space-y-5">
            <a href="index.html" class="inline-flex items-center gap-3 text-white">
              ${makeLogoSvg('footer')}
              <div class="flex flex-col leading-none">
                <span class="font-[Space_Grotesk] text-lg font-bold tracking-[0.18em] text-white">ORENA</span>
                <span class="mt-0.5 font-[Inter] text-[10px] font-medium tracking-[0.26em] text-[#CBD5E1]">SPACE SYSTEMS</span>
              </div>
            </a>
            <p class="max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              Advancing Space Data &amp; Intelligence and modular Satellite Technology for a more informed, connected, and resilient planet.
            </p>
            <p class="font-mono text-xs tracking-[0.18em] text-[#91C7FF]">EXPLORING. CONNECTING. INNOVATING.</p>
            <div class="flex items-center gap-3 pt-1">
              <a href="${COMPANY.social.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="ORENA on LinkedIn"
                class="flex h-9 w-9 items-center justify-center rounded-full border border-telemetry bg-[#08182B] text-[#CBD5E1] transition-colors hover:border-[#4A9EFF] hover:text-white">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a href="${COMPANY.social.x}" target="_blank" rel="noopener noreferrer" aria-label="ORENA on X"
                class="flex h-9 w-9 items-center justify-center rounded-full border border-telemetry bg-[#08182B] text-[#CBD5E1] transition-colors hover:border-[#4A9EFF] hover:text-white">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 4l16 16M20 4L4 20"/>
                </svg>
              </a>
              <a href="${COMPANY.social.youtube}" target="_blank" rel="noopener noreferrer" aria-label="ORENA Media"
                class="flex h-9 w-9 items-center justify-center rounded-full border border-telemetry bg-[#08182B] text-[#CBD5E1] transition-colors hover:border-[#4A9EFF] hover:text-white">
                <i data-lucide="play" class="h-4 w-4"></i>
              </a>
            </div>
          </div>

          <!-- Navigation -->
          <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white">Company</h3>
              <ul class="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li><a href="index.html" class="transition-colors hover:text-[#91C7FF]">Home</a></li>
                <li><a href="about.html" class="transition-colors hover:text-[#91C7FF]">About ORENA</a></li>
                <li><a href="mission-control.html" class="transition-colors hover:text-[#91C7FF]">Mission Control</a></li>
                <li><a href="careers.html" class="transition-colors hover:text-[#91C7FF]">Careers</a></li>
                <li><a href="news.html" class="transition-colors hover:text-[#91C7FF]">News &amp; Insights</a></li>
              </ul>
            </div>
            <div>
              <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white">Divisions</h3>
              <ul class="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li><a href="divisions.html#space-data-intelligence" class="transition-colors hover:text-[#91C7FF]">Space Data &amp; Intelligence</a></li>
                <li><a href="divisions.html#earth-observation" class="transition-colors hover:text-[#91C7FF]">Earth Observation</a></li>
                <li><a href="divisions.html#maritime-intelligence" class="transition-colors hover:text-[#91C7FF]">Maritime Intelligence</a></li>
                <li><a href="divisions.html#satellite-technology" class="transition-colors hover:text-[#91C7FF]">Satellite Technology</a></li>
                <li><a href="divisions.html#cubesat-development" class="transition-colors hover:text-[#91C7FF]">CubeSat Development</a></li>
              </ul>
            </div>
            <div>
              <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white">Solutions</h3>
              <ul class="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li><a href="solutions.html#earth-observation" class="transition-colors hover:text-[#91C7FF]">Earth Observation</a></li>
                <li><a href="solutions.html#satellite-communication" class="transition-colors hover:text-[#91C7FF]">Satellite Comms</a></li>
                <li><a href="solutions.html#geospatial-intelligence" class="transition-colors hover:text-[#91C7FF]">Geospatial Intel</a></li>
                <li><a href="solutions.html#satellite-systems" class="transition-colors hover:text-[#91C7FF]">Satellite Systems</a></li>
                <li><a href="solutions.html#ground-station" class="transition-colors hover:text-[#91C7FF]">Ground Stations</a></li>
              </ul>
            </div>
          </div>

          <!-- Contact Info -->
          <div class="lg:col-span-3 space-y-4">
            <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white">Connect</h3>
            <ul class="space-y-3 text-sm text-[#CBD5E1]">
              <li class="flex items-start gap-2.5">
                <i data-lucide="mail" class="mt-0.5 h-4 w-4 shrink-0 text-[#4A9EFF]"></i>
                <a href="mailto:${COMPANY.email}" class="transition-colors hover:text-white break-all">${COMPANY.email}</a>
              </li>
              <li class="flex items-start gap-2.5">
                <i data-lucide="map-pin" class="mt-0.5 h-4 w-4 shrink-0 text-[#4A9EFF]"></i>
                <span>${COMPANY.headquarters}</span>
              </li>
            </ul>
            <a href="contact.html" class="inline-flex items-center gap-2 text-sm font-semibold text-[#91C7FF] transition-colors hover:text-white">
              <span>Initiate Partnership Inquiry</span>
              <i data-lucide="arrow-right" class="h-4 w-4"></i>
            </a>
          </div>
        </div>

        <div class="mt-12 flex flex-col items-start justify-between gap-4 border-t border-telemetry pt-8 text-xs text-[#A8B5C8] sm:flex-row sm:items-center">
          <p>&copy; <span id="copyright-year">2026</span> ${COMPANY.name}. All rights reserved.</p>
          <div class="flex flex-wrap items-center gap-6">
            <a href="privacy.html" class="transition-colors hover:text-white">Privacy Policy</a>
            <a href="terms.html" class="transition-colors hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `;

  const yearEl = document.getElementById('copyright-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

export function initSiteChrome() {
  initAmbientSpace();
  renderNavbar();
  renderFooter();
  initIcons();
}
