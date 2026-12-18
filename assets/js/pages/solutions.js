import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem, animateListEntrance, animateModalOpen, animateModalClose } from '../motion-ui.js';
import { SOLUTIONS_CATALOGUE } from '../data.js';

let activeCategory = 'All';

function renderSolutions() {
  const host = document.getElementById('solutions-catalogue-host');
  if (!host) return;

  const filtered =
    activeCategory === 'All'
      ? SOLUTIONS_CATALOGUE
      : SOLUTIONS_CATALOGUE.filter((s) => s.category === activeCategory);

  host.innerHTML = filtered
    .map(
      (item, idx) => `
      <article id="${item.id}" data-motion-card
        class="spx-panel grid overflow-hidden scroll-mt-24 lg:grid-cols-12">
        <div class="relative h-64 lg:h-auto lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''} overflow-hidden">
          <img src="${item.image}" alt="${item.title}" width="1200" height="675" loading="lazy"
            class="h-full w-full object-cover opacity-85 transition-transform duration-700 hover:scale-105" />
          <div class="absolute left-5 top-5 border border-white/25 bg-black/80 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-white backdrop-blur-md">
            ${item.category.toUpperCase()}
          </div>
        </div>

        <div class="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}">
          <div>
            <div class="font-mono text-xs text-[#71717A]">SOLUTION 0${idx + 1}</div>
            <h2 class="mt-2 text-2xl font-bold text-white sm:text-4xl">${item.title}</h2>
            <p class="mt-2.5 text-sm font-medium text-[#E4E4E7]">${item.tagline}</p>
            <p class="mt-3 text-sm leading-relaxed text-[#9CA3AF]">${item.overview}</p>

            <div class="mt-6 border-t border-white/15 pt-4">
              ${item.capabilities
                .map(
                  (cap) => `
                <div class="flex items-start gap-2.5 border-b border-white/10 py-2 text-xs text-[#D4D4D8]">
                  <span class="font-mono text-white">→</span>
                  <span>${cap}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <button type="button" data-open-solution="${item.id}" class="spx-btn">
              ARCHITECTURE
            </button>
            <a href="contact.html?inquiry=${encodeURIComponent(item.title)}" class="text-xs font-bold tracking-[0.14em] text-white hover:opacity-70">
              REQUEST BRIEF →
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  initIcons();
  bindModalTriggers();
  animateListEntrance(host, 'article');
}

function bindFilters() {
  const btns = document.querySelectorAll('[data-solution-filter]');
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-solution-filter');
      btns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderSolutions();
    });
  });
}

function bindModalTriggers() {
  const modal = document.getElementById('solution-modal');
  const backdrop = document.getElementById('solution-modal-backdrop');
  const panel = document.getElementById('solution-modal-panel');
  const closeBtn = document.getElementById('solution-modal-close');
  if (!modal || !backdrop || !panel) return;

  const openModal = (sol) => {
    document.getElementById('modal-sol-cat').textContent = sol.category.toUpperCase();
    document.getElementById('modal-sol-title').textContent = sol.title;
    document.getElementById('modal-sol-tagline').textContent = sol.tagline;
    document.getElementById('modal-sol-overview').textContent = sol.overview;
    document.getElementById('modal-sol-img').src = sol.image;
    document.getElementById('modal-sol-img').alt = sol.title;
    document.getElementById('modal-sol-cta').href = `contact.html?inquiry=${encodeURIComponent(sol.title)}`;

    document.getElementById('modal-sol-caps').innerHTML = sol.capabilities
      .map(
        (c) => `<li class="flex items-start gap-2 text-sm text-[#D4D4D8]"><span class="text-white">—</span><span>${c}</span></li>`
      )
      .join('');

    document.getElementById('modal-sol-deliv').innerHTML = sol.deliverables
      .map(
        (d) => `<span class="border border-white/25 bg-black px-3 py-1 font-mono text-xs text-white">${d}</span>`
      )
      .join('');

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    animateModalOpen(backdrop, panel);
    closeBtn?.focus();
  };

  const closeModal = async () => {
    await animateModalClose(backdrop, panel);
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-solution]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-solution');
      const sol = SOLUTIONS_CATALOGUE.find((s) => s.id === id);
      if (sol) openModal(sol);
    });
  });

  if (!modal.dataset.bound) {
    modal.dataset.bound = 'true';
    closeBtn?.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderSolutions();
  bindFilters();
  initSiteChrome();
  initIcons();
  initMotionSystem();
});
