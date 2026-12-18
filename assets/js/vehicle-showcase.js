// Interactive SpaceX-style Vehicle Overview Carousel (Exact match to uploaded reference)
// Features: Pure black studio floor spotlight, left uppercase title + description + hairline metric rows,
// right vehicle render, bottom-left '<', bottom-right '>', and bottom-center '••••' dots.
import { animate, prefersReducedMotion } from './motion-ui.js';

export function initVehicleCarousel(containerId, slides) {
  const host = document.getElementById(containerId);
  if (!host || !slides || slides.length === 0) return;

  let activeIdx = 0;

  host.innerHTML = `
    <section class="spx-studio-spotlight relative flex min-h-[88vh] flex-col justify-between overflow-hidden border-t border-white/10 py-20 sm:py-24 lg:min-h-screen">
      <div class="mx-auto grid w-full max-w-[1380px] flex-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
        <!-- Left Spec & Description Column -->
        <div id="${containerId}-text" class="order-2 lg:order-1 lg:col-span-5">
          <h2 id="${containerId}-title" class="text-4xl font-bold tracking-tight text-white sm:text-5xl"></h2>
          <p id="${containerId}-desc" class="mt-5 max-w-lg text-sm leading-relaxed text-[#D4D4D8] sm:text-base"></p>
          <div id="${containerId}-specs" class="mt-9 border-t border-white/20"></div>
        </div>

        <!-- Right Studio Vehicle Visual -->
        <div class="order-1 flex items-center justify-center lg:order-2 lg:col-span-7">
          <div id="${containerId}-img-wrap" class="relative flex h-[380px] w-full items-center justify-center sm:h-[520px] lg:h-[640px]">
            <img id="${containerId}-img" src="" alt=""
              class="max-h-full w-auto max-w-full object-contain drop-shadow-[0_24px_60px_rgba(0,0,0,0.95)] select-none" />
          </div>
        </div>
      </div>

      <!-- SpaceX Bottom Navigation: '<' bottom-left, '••••' bottom-center, '>' bottom-right -->
      <div class="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-8 sm:px-10 lg:px-14">
        <button id="${containerId}-prev" type="button" aria-label="Previous overview slide"
          class="flex h-11 w-11 items-center justify-center text-white/75 transition-colors hover:text-white cursor-pointer">
          <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>

        <div id="${containerId}-dots" class="flex items-center gap-2.5" role="tablist" aria-label="Slide selector"></div>

        <button id="${containerId}-next" type="button" aria-label="Next overview slide"
          class="flex h-11 w-11 items-center justify-center text-white/75 transition-colors hover:text-white cursor-pointer">
          <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </section>
  `;

  const elTitle = document.getElementById(`${containerId}-title`);
  const elDesc = document.getElementById(`${containerId}-desc`);
  const elSpecs = document.getElementById(`${containerId}-specs`);
  const elImg = document.getElementById(`${containerId}-img`);
  const elTextWrap = document.getElementById(`${containerId}-text`);
  const elImgWrap = document.getElementById(`${containerId}-img-wrap`);
  const elDots = document.getElementById(`${containerId}-dots`);
  const btnPrev = document.getElementById(`${containerId}-prev`);
  const btnNext = document.getElementById(`${containerId}-next`);

  function renderSlide(animateChange = true) {
    const slide = slides[activeIdx];
    elTitle.textContent = slide.title;
    elDesc.textContent = slide.description;
    elImg.src = slide.image;
    elImg.alt = slide.imageAlt;

    elSpecs.innerHTML = slide.specs
      .map(
        (row) => `
        <div class="spx-spec-row">
          <span class="spx-spec-label">${row.label}</span>
          <span class="spx-spec-value">${row.value}</span>
        </div>`
      )
      .join('');

    elDots.innerHTML = slides
      .map(
        (s, idx) => `
        <button type="button" data-dot-idx="${idx}" aria-label="Go to slide ${idx + 1}: ${s.title}"
          aria-selected="${idx === activeIdx}"
          class="h-1.5 w-1.5 rounded-full transition-all cursor-pointer ${
            idx === activeIdx ? 'bg-white scale-125' : 'bg-white/35 hover:bg-white/70'
          }"></button>`
      )
      .join('');

    elDots.querySelectorAll('[data-dot-idx]').forEach((dot) => {
      dot.addEventListener('click', () => {
        const nextIdx = Number(dot.getAttribute('data-dot-idx'));
        if (nextIdx !== activeIdx) {
          activeIdx = nextIdx;
          renderSlide(true);
        }
      });
    });

    if (animateChange && !prefersReducedMotion()) {
      animate(elTextWrap, { opacity: [0, 1], y: [14, 0] }, { duration: 0.42, ease: [0.22, 1, 0.36, 1] });
      animate(elImgWrap, { opacity: [0.15, 1], scale: [0.97, 1] }, { duration: 0.5, ease: [0.22, 1, 0.36, 1] });
    }
  }

  btnPrev.addEventListener('click', () => {
    activeIdx = (activeIdx - 1 + slides.length) % slides.length;
    renderSlide(true);
  });

  btnNext.addEventListener('click', () => {
    activeIdx = (activeIdx + 1) % slides.length;
    renderSlide(true);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      activeIdx = (activeIdx - 1 + slides.length) % slides.length;
      renderSlide(true);
    } else if (e.key === 'ArrowRight') {
      activeIdx = (activeIdx + 1) % slides.length;
      renderSlide(true);
    }
  });

  renderSlide(false);

  if (window.location.hash === `#${containerId}`) {
    requestAnimationFrame(() => host.scrollIntoView({ behavior: 'instant', block: 'start' }));
  }
}
