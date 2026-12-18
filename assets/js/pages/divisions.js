import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem } from '../motion-ui.js';
import { DIVISIONS } from '../data.js';

function renderDivisions() {
  const host = document.getElementById('divisions-detail-host');
  if (!host) return;

  host.innerHTML = DIVISIONS.map((div, dIdx) => {
    const bgClass = dIdx % 2 === 0 ? 'bg-black' : 'bg-[#050505]';
    return `
      <section id="${div.id}" class="relative border-t border-white/15 ${bgClass} py-24 scroll-mt-20">
        <div class="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div data-reveal class="grid items-center gap-12 lg:grid-cols-12">
            <div class="lg:col-span-6">
              <div class="eyebrow-tag">${div.code}</div>
              <h2 class="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">${div.title}</h2>
              <p class="mt-5 text-sm leading-relaxed text-[#B5B5B5] sm:text-base">${div.description}</p>
              <div class="mt-8 flex flex-wrap gap-4">
                <a href="contact.html?inquiry=${encodeURIComponent(div.title)}" class="spx-btn">INQUIRE NOW</a>
                <a href="solutions.html" class="spx-btn">VIEW SOLUTIONS</a>
              </div>
            </div>
            <div class="lg:col-span-6">
              <div class="overflow-hidden border border-white/15 bg-[#080808]">
                <img src="${div.image}" alt="${div.imageAlt}" width="1280" height="720" loading="lazy"
                  class="h-72 w-full object-cover sm:h-80" />
              </div>
            </div>
          </div>

          <div data-stagger-group class="mt-16 grid gap-8 lg:grid-cols-2">
            ${div.services
              .map(
                (srv, sIdx) => `
              <article id="${srv.id}" data-stagger-item data-motion-card
                class="spx-panel flex flex-col overflow-hidden scroll-mt-24 ${
                  sIdx === div.services.length - 1 ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }">
                <div class="relative ${sIdx === div.services.length - 1 ? 'h-64 lg:col-span-5 lg:h-full' : 'h-56'} overflow-hidden">
                  <img src="${srv.image}" alt="${srv.name}" width="1200" height="675" loading="lazy"
                    class="h-full w-full object-cover opacity-85 transition-transform duration-700 hover:scale-105" />
                </div>
                <div class="flex flex-1 flex-col justify-between p-7 sm:p-8 ${sIdx === div.services.length - 1 ? 'lg:col-span-7' : ''}">
                  <div>
                    <div class="font-mono text-[10px] tracking-[0.2em] text-[#71717A]">${div.code} · 0${sIdx + 1}</div>
                    <h3 class="mt-2 text-2xl font-bold text-white">${srv.name}</h3>
                    <p class="mt-3 text-sm leading-relaxed text-[#E4E4E7]">${srv.summary}</p>
                    <p class="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">${srv.overview}</p>

                    <div class="mt-6 border-t border-white/15 pt-4">
                      ${srv.specs
                        .map(
                          (sp) => `
                        <div class="flex items-center justify-between border-b border-white/10 py-2 text-xs">
                          <span class="font-mono text-[#71717A]">SPEC</span>
                          <span class="text-white">${sp}</span>
                        </div>`
                        )
                        .join('')}
                    </div>
                  </div>
                  <div class="mt-6">
                    <a href="contact.html?inquiry=${encodeURIComponent(srv.name)}" class="text-xs font-bold tracking-[0.14em] text-white hover:opacity-70">
                      REQUEST BRIEF →
                    </a>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderDivisions();
  initSiteChrome();
  initIcons();
  initMotionSystem();
});
