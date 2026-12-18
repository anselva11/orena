import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem, animate, prefersReducedMotion } from '../motion-ui.js';
import { INSIGHTS } from '../data.js';

let activeFeaturedIdx = 0;
let activeCategory = 'ALL';
let searchQuery = '';

function getDivisionLink(category) {
  if (category.includes('SATELLITE') || category.includes('GROUND')) {
    return { label: 'Explore Satellite Technology', href: 'divisions.html#satellite-technology' };
  }
  return { label: 'Explore Space Intelligence', href: 'divisions.html#space-data-intelligence' };
}

function renderEditorialShowcase() {
  const railHost = document.getElementById('news-index-rail');
  const cardsHost = document.getElementById('news-stack-cards');
  const heroBg = document.getElementById('news-hero-bg');
  const heroCat = document.getElementById('news-hero-category');
  const heroTitle = document.getElementById('news-hero-title');
  const heroExcerpt = document.getElementById('news-hero-excerpt');
  const heroReadMore = document.getElementById('news-hero-readmore');
  const heroDivLink = document.getElementById('news-hero-divlink');
  const heroDivText = document.getElementById('news-hero-divtext');
  const heroCopyWrap = document.getElementById('news-hero-copy');

  const item = INSIGHTS[activeFeaturedIdx] || INSIGHTS[0];
  const divInfo = getDivisionLink(item.category);

  // Left vertical index rail (01..04)
  if (railHost) {
    railHost.innerHTML = INSIGHTS.map((entry, idx) => {
      const isAct = idx === activeFeaturedIdx;
      return `
        <button type="button" data-select-featured="${idx}" aria-label="Show story 0${idx + 1}: ${entry.title}"
          class="group flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-none">
          <span class="font-mono text-xs transition-colors ${isAct ? 'font-semibold text-white' : 'text-[#A8B5C8]/50 group-hover:text-white/80'}">
            0${idx + 1}
          </span>
          ${
            isAct
              ? '<span class="h-10 w-px bg-gradient-to-b from-[#4A9EFF] via-[#91C7FF] to-transparent transition-all"></span>'
              : ''
          }
        </button>
      `;
    }).join('');
  }

  // Update main featured visual & overlapping copy
  if (heroBg) {
    heroBg.src = item.image;
    heroBg.alt = item.imageAlt;
  }
  if (heroCat) heroCat.textContent = `${item.category} · ${item.seriesLabel.toUpperCase()}`;
  if (heroTitle) heroTitle.textContent = item.title;
  if (heroExcerpt) heroExcerpt.textContent = item.excerpt;
  if (heroReadMore) heroReadMore.href = `article.html?slug=${item.slug}`;
  if (heroDivLink) heroDivLink.href = divInfo.href;
  if (heroDivText) heroDivText.textContent = divInfo.label;

  if (!prefersReducedMotion() && heroCopyWrap && heroBg) {
    animate(heroCopyWrap, { opacity: [0.25, 1], y: [10, 0] }, { duration: 0.4, ease: [0.22, 1, 0.36, 1] });
    animate(heroBg, { opacity: [0.4, 1], scale: [1.02, 1] }, { duration: 0.55, ease: [0.22, 1, 0.36, 1] });
  }

  // Right vertical 4-card selector overlay
  if (cardsHost) {
    cardsHost.innerHTML = INSIGHTS.map((entry, idx) => {
      const isAct = idx === activeFeaturedIdx;
      return `
        <button type="button" data-select-featured="${idx}"
          class="group relative w-full overflow-hidden rounded-lg border text-left transition-all duration-300 cursor-pointer ${
            isAct
              ? 'border-[#4A9EFF]/80 bg-[#08182B]/90 shadow-[0_10px_28px_-8px_rgba(74,158,255,0.45)]'
              : 'border-white/15 bg-[#061326]/75 hover:border-[#91C7FF]/50'
          }">
          <div class="relative h-[96px] sm:h-[104px] w-full overflow-hidden">
            <img src="${entry.image}" alt="${entry.imageAlt}" width="600" height="338"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${isAct ? 'opacity-90' : 'opacity-65 group-hover:opacity-85'}" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#020713]/95 via-[#020713]/45 to-[#020713]/15"></div>
            <div class="absolute inset-x-0 bottom-0 p-3.5">
              <div class="flex items-center justify-between gap-2 font-mono text-[9px] tracking-[0.16em] ${isAct ? 'text-[#91C7FF]' : 'text-[#A8B5C8]'}">
                <span>${entry.category}</span>
                <span>0${idx + 1}</span>
              </div>
              <div class="mt-1 line-clamp-2 font-[Space_Grotesk] text-sm font-semibold leading-snug text-white">
                ${entry.title}
              </div>
            </div>
            ${isAct ? '<span class="absolute inset-y-0 left-0 w-[3px] bg-[#4A9EFF]"></span>' : ''}
          </div>
        </button>
      `;
    }).join('');
  }

  document.querySelectorAll('[data-select-featured]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-select-featured'));
      if (idx !== activeFeaturedIdx) {
        activeFeaturedIdx = idx;
        renderEditorialShowcase();
      }
    });
  });
}

function renderNewsGrid() {
  const gridHost = document.getElementById('news-grid-host');
  const emptyEl = document.getElementById('news-empty-state');
  if (!gridHost) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = INSIGHTS.filter((item) => {
    const matchesCat = activeCategory === 'ALL' || item.category === activeCategory;
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    gridHost.innerHTML = '';
    emptyEl?.classList.remove('hidden');
  } else {
    emptyEl?.classList.add('hidden');
    gridHost.innerHTML = filtered
      .map(
        (item) => `
        <article data-motion-card class="animated-border-card group flex flex-col overflow-hidden rounded-2xl">
          <a href="article.html?slug=${item.slug}" class="relative h-52 overflow-hidden">
            <img src="${item.image}" alt="${item.imageAlt}" width="1200" height="675" loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#08182B] via-transparent to-transparent"></div>
          </a>
          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <div class="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#91C7FF]">
                <span>${item.category}</span>
                <span class="text-[#A8B5C8]">${item.seriesLabel}</span>
              </div>
              <h3 class="mt-3 text-xl font-bold text-white transition-colors group-hover:text-[#91C7FF]">
                <a href="article.html?slug=${item.slug}">${item.title}</a>
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-[#A8B5C8]">${item.excerpt}</p>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-telemetry pt-4">
              <span class="font-mono text-xs text-[#A8B5C8]">${item.readTime}</span>
              <a href="article.html?slug=${item.slug}" class="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#91C7FF]">
                <span>Read More</span>
                <i data-lucide="arrow-right" class="h-4 w-4"></i>
              </a>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  initIcons();
}

function bindControls() {
  const searchInput = document.getElementById('news-search-input');
  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderNewsGrid();
  });

  document.querySelectorAll('[data-news-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-news-cat');
      document.querySelectorAll('[data-news-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderNewsGrid();
    });
  });

  const shareBtn = document.getElementById('news-hero-share');
  const shareLabel = document.getElementById('news-hero-share-label');
  shareBtn?.addEventListener('click', async () => {
    const item = INSIGHTS[activeFeaturedIdx] || INSIGHTS[0];
    const url = new URL(`article.html?slug=${item.slug}`, window.location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      if (shareLabel) {
        shareLabel.textContent = 'Link copied to clipboard';
        setTimeout(() => {
          shareLabel.textContent = 'Share Insight';
        }, 2200);
      }
    } catch {
      if (shareLabel) shareLabel.textContent = 'Share via URL';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderEditorialShowcase();
  renderNewsGrid();
  bindControls();
  initSiteChrome();
  initIcons();
  initMotionSystem();
});
