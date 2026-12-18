// SpaceX-style Navigation Bar, Slide-Out Drawer, and Minimalist Footer for ORENA SPACE SYSTEMS
import { createIcons, icons } from '../vendor/lucide.js';
import { animate } from '../vendor/motion.js';
import { COMPANY } from './data.js';
import { prefersReducedMotion } from './motion-ui.js';
import { initAmbientSpace } from './ambient-space.js';

function makeLogoSvg(idSuffix = 'nav') {
  return `
  <svg class="h-8 w-8 shrink-0 text-white" viewBox="0 0 64 64" fill="none" aria-hidden="true">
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
    <path d="M13.5 45.2C19.2 43.2 25.4 39.4 30.6 34.4" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="16.5" cy="31.5" r="2.2" fill="currentColor"/>
    <circle cx="46.2" cy="24.5" r="2.2" fill="currentColor"/>
    <circle cx="33.8" cy="43.8" r="2.1" fill="currentColor"/>
  </svg>`;
}

const VEHICLES_DROPDOWN = [
  { label: 'ROCKETS', desc: 'ORENA Starship & Reusable Launchers', href: 'rockets.html' },
  { label: 'SATELLITES', desc: 'Comms-01, Nav-08 & Earth Observatories', href: 'satellites.html' },
  { label: 'ENGINES', desc: 'ORENA E-1 Full-Flow Methalox Propulsion', href: 'engines.html' },
];

const DIVISIONS_DROPDOWN = [
  { label: 'SPACE DATA & INTELLIGENCE', desc: 'Earth observation, maritime & geospatial analytics', href: 'divisions.html#space-data-intelligence' },
  { label: 'SATELLITE TECHNOLOGY', desc: 'Spacecraft buses, CubeSats, payloads & ground systems', href: 'divisions.html#satellite-technology' },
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
    `relative px-2.5 py-2 text-[12px] font-semibold uppercase tracking-[0.09em] transition-opacity duration-200 ${
      isActive(target) ? 'text-white opacity-100' : 'text-white/80 hover:text-white hover:opacity-100'
    }`;

  const activeLine = (target) =>
    isActive(target)
      ? '<span class="absolute inset-x-2.5 bottom-0.5 h-[1.5px] bg-white"></span>'
      : '';

  host.innerHTML = `
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <header id="top-nav" class="fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-transparent text-white">
      <div class="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <!-- Left: SpaceX-style ORENA Wordmark + Primary Uppercase Links -->
        <div class="flex items-center gap-10">
          <a href="index.html" class="group flex items-center gap-3 focus-visible:outline-none" aria-label="ORENA Space Systems Home">
            ${makeLogoSvg('nav')}
            <span class="font-[Barlow] text-xl font-bold tracking-[0.26em] text-white uppercase">ORENA</span>
          </a>

          <nav class="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
            <a href="rockets.html" class="${navLinkClass('rockets.html')}">ROCKETS${activeLine('rockets.html')}</a>
            <a href="satellites.html" class="${navLinkClass('satellites.html')}">SATELLITES${activeLine('satellites.html')}</a>
            <a href="engines.html" class="${navLinkClass('engines.html')}">ENGINES${activeLine('engines.html')}</a>

            <div class="relative" data-dropdown>
              <button type="button" aria-expanded="false" aria-haspopup="true"
                class="${navLinkClass('divisions.html')} inline-flex items-center gap-1 cursor-pointer" data-dropdown-trigger>
                <span>DIVISIONS</span>
                <i data-lucide="chevron-down" class="h-3 w-3 transition-transform duration-200"></i>
                ${activeLine('divisions.html')}
              </button>
              <div data-dropdown-menu class="invisible opacity-0 pointer-events-none absolute left-0 top-full mt-2 w-72 glass-panel p-2 text-white">
                ${DIVISIONS_DROPDOWN.map(
                  (item) => `
                  <a href="${item.href}" class="block px-3.5 py-2.5 transition-colors hover:bg-white/10">
                    <div class="text-xs font-bold tracking-[0.1em] text-white">${item.label}</div>
                    <div class="mt-0.5 text-[11px] text-[#B5B5B5] normal-case tracking-normal">${item.desc}</div>
                  </a>`
                ).join('')}
                <div class="mt-1 border-t border-telemetry pt-1">
                  <a href="solutions.html" class="block px-3.5 py-2 text-xs font-semibold tracking-[0.1em] text-white hover:bg-white/10">
                    SOLUTIONS CATALOGUE →
                  </a>
                </div>
              </div>
            </div>

            <a href="mission-control.html" class="${navLinkClass('mission-control.html')}">MISSION CONTROL${activeLine('mission-control.html')}</a>
            <a href="news.html" class="${navLinkClass('news.html')}">UPDATES${activeLine('news.html')}</a>
          </nav>
        </div>

        <!-- Right: Secondary Links + Menu Drawer Button -->
        <div class="flex items-center gap-5">
          <div class="hidden lg:flex items-center gap-3">
            <a href="about.html" class="${navLinkClass('about.html')}">ABOUT${activeLine('about.html')}</a>
            <a href="careers.html" class="${navLinkClass('careers.html')}">CAREERS${activeLine('careers.html')}</a>
            <a href="contact.html" class="${navLinkClass('contact.html')}">CONTACT${activeLine('contact.html')}</a>
          </div>

          <button id="mobile-menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu-drawer"
            class="inline-flex h-10 w-10 items-center justify-center text-white/90 hover:text-white cursor-pointer">
            <i data-lucide="menu" class="h-5 w-5"></i>
          </button>
        </div>
      </div>

      <!-- SpaceX Slide-Down Full Menu Drawer -->
      <div id="mobile-menu-drawer" class="hidden fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-telemetry bg-[#000000]/98 p-8 backdrop-blur-xl text-white overflow-y-auto">
        <div class="flex items-center justify-between border-b border-telemetry pb-5">
          <span class="font-[Barlow] text-sm font-bold tracking-[0.22em] text-white">ORENA NAVIGATION</span>
          <button id="mobile-menu-close" type="button" aria-label="Close menu"
            class="flex h-9 w-9 items-center justify-center text-white/80 hover:text-white cursor-pointer">
            <i data-lucide="x" class="h-5 w-5"></i>
          </button>
        </div>
        <div class="mt-6 space-y-1">
          <div class="pb-1 pt-2 text-[10px] font-semibold tracking-[0.2em] text-[#71717A]">VEHICLES &amp; PROPULSION</div>
          ${VEHICLES_DROPDOWN.map(
            (v) => `<a href="${v.href}" class="block border-b border-white/10 py-3 text-sm font-semibold tracking-[0.12em] text-white hover:text-white/70">${v.label}</a>`
          ).join('')}

          <div class="pb-1 pt-5 text-[10px] font-semibold tracking-[0.2em] text-[#71717A]">OPERATIONS &amp; COMPANY</div>
          <a href="index.html" class="block border-b border-white/10 py-3 text-sm font-semibold tracking-[0.12em] text-white hover:text-white/70">HOME</a>
          <a href="divisions.html" class="block border-b border-white/10 py-3 text-sm font-semibold tracking-[0.12em] text-white hover:text-white/70">OUR DIVISIONS</a>
          <a href="solutions.html" class="block border-b border-white/10 py-3 text-sm font-semibold tracking-[0.12em] text-white hover:text-white/70">SOLUTIONS</a>
          <a href="mission-control.html" class="block border-b border-white/10 py-3 text-sm font-semibold tracking-[0.12em] text-white hover:text-white/70">MISSION CONTROL</a>
          <a href="news.html" class="block border-b border-white/10 py-3 text-sm font-semibold tracking-[0.12em] text-white hover:text-white/70">UPDATES</a>
          <a href="about.html" class="block border-b border-white/10 py-3 text-sm font-semibold tracking-[0.12em] text-white hover:text-white/70">ABOUT</a>
          <a href="careers.html" class="block border-b border-white/10 py-3 text-sm font-semibold tracking-[0.12em] text-white hover:text-white/70">CAREERS</a>
          <a href="contact.html" class="block border-b border-white/10 py-3 text-sm font-semibold tracking-[0.12em] text-white hover:text-white/70">CONTACT</a>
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
    if (window.scrollY > 40) {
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
        animate(menu, { opacity: [0, 1], y: [-4, 0] }, { duration: 0.18, ease: 'easeOut' });
      }
    };

    const closeMenu = () => {
      trigger.setAttribute('aria-expanded', 'false');
      if (chevron) chevron.style.transform = 'rotate(0deg)';
      if (prefersReducedMotion()) {
        menu.style.opacity = '0';
        menu.classList.add('invisible', 'pointer-events-none');
      } else {
        animate(menu, { opacity: 0, y: -4 }, { duration: 0.14 }).finished.then(() => {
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
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-menu-drawer');

  const closeDrawer = () => {
    drawer?.classList.add('hidden');
    toggleBtn?.setAttribute('aria-expanded', 'false');
  };

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = !drawer.classList.contains('hidden');
      if (isOpen) {
        closeDrawer();
      } else {
        drawer.classList.remove('hidden');
        toggleBtn.setAttribute('aria-expanded', 'true');
        if (!prefersReducedMotion()) {
          animate(drawer, { opacity: [0, 1], x: [32, 0] }, { duration: 0.25, ease: [0.22, 1, 0.36, 1] });
        }
      }
    });
    closeBtn?.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.classList.contains('hidden')) closeDrawer();
    });
  }
}

export function renderFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;

  // Authentic SpaceX-style ultra-clean dark footer
  host.innerHTML = `
    <footer class="relative border-t border-white/15 bg-[#000000] py-10 text-white">
      <div class="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-5 px-5 text-center sm:px-8">
        <div class="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span class="text-[#71717A]">ORENA SPACE SYSTEMS &copy; <span id="copyright-year">2026</span></span>
          <a href="rockets.html" class="text-white transition-opacity hover:opacity-65">ROCKETS</a>
          <a href="satellites.html" class="text-white transition-opacity hover:opacity-65">SATELLITES</a>
          <a href="engines.html" class="text-white transition-opacity hover:opacity-65">ENGINES</a>
          <a href="mission-control.html" class="text-white transition-opacity hover:opacity-65">MISSION CONTROL</a>
          <a href="divisions.html" class="text-white transition-opacity hover:opacity-65">DIVISIONS</a>
          <a href="careers.html" class="text-white transition-opacity hover:opacity-65">CAREERS</a>
          <a href="privacy.html" class="text-white transition-opacity hover:opacity-65">PRIVACY POLICY</a>
          <a href="terms.html" class="text-white transition-opacity hover:opacity-65">TERMS</a>
          <a href="contact.html" class="text-white transition-opacity hover:opacity-65">CONTACT</a>
        </div>
        <div class="flex items-center gap-6 text-[11px] tracking-[0.12em] text-[#71717A]">
          <a href="${COMPANY.social.linkedin}" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">LINKEDIN</a>
          <a href="${COMPANY.social.x}" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">X</a>
          <a href="${COMPANY.social.youtube}" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">YOUTUBE</a>
          <a href="mailto:${COMPANY.email}" class="hover:text-white transition-colors">${COMPANY.email.toUpperCase()}</a>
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
