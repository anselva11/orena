import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem, animate, animateListEntrance, prefersReducedMotion } from '../motion-ui.js';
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
          <span class="font-mono text-xs transition-colors ${isAct ? 'font-bold text-[#0B1324]' : 'text-[#94A3B8] group-hover:text-[#0B1324]'}">
            0${idx + 1}
          </span>
          ${
            isAct
              ? '<span class="h-10 w-px bg-gradient-to-b from-[#1D4ED8] via-[#3B82F6] to-transparent transition-all"></span>'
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

  // Right vertical 4-card selector overlay (clean white cards)
  if (cardsHost) {
    cardsHost.innerHTML = INSIGHTS.map((entry, idx) => {
      const isAct = idx === activeFeaturedIdx;
      return `
        <button type="button" data-select-featured="${idx}"
          class="group relative w-full overflow-hidden rounded-xl border text-left transition-all duration-300 cursor-pointer bg-white shadow-md ${
            isAct
              ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20'
              : 'border-slate-200/90 hover:border-[#2563EB]/60'
          }">
          <div class="relative flex h-[92px] items-center gap-3 p-2.5">
            <img src="${entry.image}" alt="${entry.imageAlt}" width="240" height="160"
              class="h-full w-20 shrink-0 rounded-lg object-cover transition-transform duration-500 group-hover:scale-105" />
            <div class="min-w-0 flex-1 pr-1">
              <div class="flex items-center justify-between gap-2 font-mono text-[9px] font-semibold tracking-[0.14em] ${isAct ? 'text-[#1D4ED8]' : 'text-[#64748B]'}">
                <span class="truncate">${entry.category}</span>
                <span>0${idx + 1}</span>
              </div>
              <div class="mt-1 line-clamp-2 font-[Space_Grotesk] text-xs font-bold leading-snug text-[#0B1324]">
                ${entry.title}
              </div>
            </div>
            ${isAct ? '<span class="absolute inset-y-0 left-0 w-[3px] bg-[#1D4ED8]"></span>' : ''}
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
          </a>
          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <div class="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#1D4ED8]">
                <span>${item.category}</span>
                <span class="text-[#64748B]">${item.seriesLabel}</span>
              </div>
              <h3 class="mt-3 text-xl font-bold text-[#0B1324] transition-colors group-hover:text-[#1D4ED8]">
                <a href="article.html?slug=${item.slug}">${item.title}</a>
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-[#475569]">${item.excerpt}</p>
            </div>
            <div class="mt-6 flex items-center justify-between border-t border-telemetry pt-4">
              <span class="font-mono text-xs text-[#64748B]">${item.readTime}</span>
              <a href="article.html?slug=${item.slug}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1324] hover:text-[#1D4ED8]">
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
  animateListEntrance(gridHost, 'article');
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
