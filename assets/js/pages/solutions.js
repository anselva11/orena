import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem, animateModalOpen, animateModalClose } from '../motion-ui.js';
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
        class="animated-border-card grid overflow-hidden rounded-2xl scroll-mt-24 lg:grid-cols-12">
        <div class="relative h-64 lg:h-auto lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''} overflow-hidden">
          <img src="${item.image}" alt="${item.title}" width="1200" height="675" loading="lazy"
            class="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#08182B] via-[#08182B]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#08182B]/60"></div>
          <div class="absolute left-5 top-5 rounded-full border border-[#91C7FF]/30 bg-[#020713]/80 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#91C7FF] backdrop-blur-md">
            ${item.category.toUpperCase()}
          </div>
        </div>

        <div class="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}">
          <div>
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-lg border border-telemetry bg-[#061326] text-[#4A9EFF]">
                <i data-lucide="${item.icon}" class="h-5 w-5"></i>
              </div>
              <span class="font-mono text-xs text-[#A8B5C8]">SOLUTION 0${idx + 1}</span>
            </div>

            <h2 class="mt-4 text-2xl font-bold text-white sm:text-3xl">${item.title}</h2>
            <p class="mt-2.5 text-base text-[#91C7FF]">${item.tagline}</p>
            <p class="mt-3 text-sm leading-relaxed text-[#A8B5C8]">${item.overview}</p>

            <div class="mt-6 grid gap-2 border-t border-telemetry pt-5">
              ${item.capabilities
                .map(
                  (cap) => `
                <div class="flex items-start gap-2.5 text-sm text-white/90">
                  <i data-lucide="check" class="mt-0.5 h-4 w-4 shrink-0 text-[#4A9EFF]"></i>
                  <span>${cap}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" data-open-solution="${item.id}" class="btn-outline cursor-pointer">
              <span>View Solution Architecture</span>
              <i data-lucide="maximize-2" class="h-4 w-4 text-[#91C7FF]"></i>
            </button>
            <a href="contact.html?inquiry=${encodeURIComponent(item.title)}" class="btn-primary">
              <span>Request Brief</span>
              <i data-lucide="arrow-right" class="h-4 w-4"></i>
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  initIcons();
  bindModalTriggers();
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
        (c) => `<li class="flex items-start gap-2 text-sm text-[#A8B5C8]"><span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#4A9EFF] shrink-0"></span><span>${c}</span></li>`
      )
      .join('');

    document.getElementById('modal-sol-deliv').innerHTML = sol.deliverables
      .map(
        (d) => `<span class="rounded-full border border-telemetry bg-[#061326] px-3 py-1 font-mono text-xs text-[#91C7FF]">${d}</span>`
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
