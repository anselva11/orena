import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem } from '../motion-ui.js';
import { INSIGHTS } from '../data.js';

function renderArticle() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const article = INSIGHTS.find((a) => a.slug === slug) || INSIGHTS[0];

  document.title = `${article.title} — ORENA SPACE SYSTEMS`;

  document.getElementById('article-category').textContent = article.category;
  document.getElementById('article-series').textContent = `${article.seriesLabel} · ${article.readTime}`;
  document.getElementById('article-title').textContent = article.title;
  document.getElementById('article-lead').textContent = article.lead;

  const img = document.getElementById('article-hero-img');
  img.src = article.image;
  img.alt = article.imageAlt;

  const ambientBg = document.getElementById('article-ambient-bg');
  if (ambientBg) ambientBg.src = article.image;

  const bodyHost = document.getElementById('article-sections-host');
  bodyHost.innerHTML = article.sections
    .map(
      (sec) => `
      <section class="space-y-3">
        <h2 class="text-2xl font-bold text-[#0B1324]">${sec.heading}</h2>
        <p class="text-base leading-relaxed text-[#475569]">${sec.body}</p>
      </section>
    `
    )
    .join('');

  const relatedHost = document.getElementById('article-related-host');
  const related = INSIGHTS.filter((a) => a.slug !== article.slug).slice(0, 2);
  relatedHost.innerHTML = related
    .map(
      (item) => `
      <a href="article.html?slug=${item.slug}" data-motion-card class="animated-border-card group flex flex-col overflow-hidden rounded-2xl">
        <div class="relative h-44 overflow-hidden">
          <img src="${item.image}" alt="${item.imageAlt}" width="1200" height="675" loading="lazy"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div class="p-6">
          <div class="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#1D4ED8]">${item.category}</div>
          <h3 class="mt-2 text-lg font-bold text-[#0B1324] group-hover:text-[#1D4ED8]">${item.title}</h3>
          <p class="mt-2 text-xs leading-relaxed text-[#475569]">${item.excerpt}</p>
        </div>
      </a>
    `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderArticle();
  initSiteChrome();
  initIcons();
  initMotionSystem();
});
