import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem } from '../motion-ui.js';
import { DIVISIONS } from '../data.js';

function renderDivisions() {
  const host = document.getElementById('divisions-detail-host');
  if (!host) return;

  host.innerHTML = DIVISIONS.map((div, dIdx) => {
    const bgClass = dIdx % 2 === 0 ? 'bg-[#020713]/45' : 'bg-[#061326]/50 backdrop-blur-[2px]';
    return `
      <section id="${div.id}" class="relative border-t border-telemetry ${bgClass} py-24 scroll-mt-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <!-- Division Banner Header -->
          <div data-reveal class="grid items-center gap-10 lg:grid-cols-12">
            <div class="lg:col-span-6">
              <span class="eyebrow-tag">${div.code}</span>
              <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">${div.title}</h2>
              <p class="mt-5 text-base leading-relaxed text-[#A8B5C8] sm:text-lg">${div.description}</p>
              <div class="mt-7 flex flex-wrap gap-3">
                <a href="contact.html?inquiry=${encodeURIComponent(div.title)}" class="btn-primary">
                  <span>Inquire About ${div.title}</span>
                  <i data-lucide="arrow-right" class="h-4 w-4"></i>
                </a>
                <a href="solutions.html" class="btn-outline">
                  <span>Related Solutions</span>
                </a>
              </div>
            </div>
            <div class="lg:col-span-6">
              <div class="overflow-hidden rounded-2xl border border-telemetry bg-[#08182B]">
                <img src="${div.image}" alt="${div.imageAlt}" width="1280" height="720" loading="lazy"
                  class="h-72 w-full object-cover sm:h-80" />
              </div>
            </div>
          </div>

          <!-- Services Breakdown -->
          <div data-stagger-group class="mt-16 grid gap-8 lg:grid-cols-2">
            ${div.services
              .map(
                (srv, sIdx) => `
              <article id="${srv.id}" data-stagger-item data-motion-card
                class="animated-border-card flex flex-col overflow-hidden rounded-2xl scroll-mt-24 ${
                  sIdx === div.services.length - 1 ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }">
                <div class="relative ${sIdx === div.services.length - 1 ? 'h-64 lg:col-span-5 lg:h-full' : 'h-56'} overflow-hidden">
                  <img src="${srv.image}" alt="${srv.name}" width="1200" height="675" loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                  <div class="absolute inset-0 bg-gradient-to-t from-[#08182B] via-[#08182B]/25 to-transparent"></div>
                  <div class="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-lg border border-[#91C7FF]/30 bg-[#020713]/80 text-[#4A9EFF] backdrop-blur-md">
                    <i data-lucide="${srv.icon}" class="h-5 w-5"></i>
                  </div>
                </div>
                <div class="flex flex-1 flex-col justify-between p-7 ${sIdx === div.services.length - 1 ? 'lg:col-span-7' : ''}">
                  <div>
                    <div class="font-mono text-[10px] tracking-[0.18em] text-[#91C7FF]">${div.code} · SERVICE 0${sIdx + 1}</div>
                    <h3 class="mt-2 text-2xl font-bold text-white">${srv.name}</h3>
                    <p class="mt-3 text-sm leading-relaxed text-white/90">${srv.summary}</p>
                    <p class="mt-2.5 text-sm leading-relaxed text-[#A8B5C8]">${srv.overview}</p>

                    <div class="mt-5 border-t border-telemetry pt-4">
                      <div class="font-mono text-[10px] tracking-[0.18em] text-[#A8B5C8]">TECHNICAL OVERVIEW</div>
                      <ul class="mt-2.5 space-y-1.5">
                        ${srv.specs
                          .map(
                            (sp) => `
                          <li class="flex items-center gap-2 text-xs text-[#A8B5C8]">
                            <span class="h-1.5 w-1.5 rounded-full bg-[#4A9EFF]"></span>
                            <span>${sp}</span>
                          </li>`
                          )
                          .join('')}
                      </ul>
                    </div>
                  </div>
                  <div class="mt-6">
                    <a href="contact.html?inquiry=${encodeURIComponent(srv.name)}" class="inline-flex items-center gap-2 text-sm font-medium text-[#91C7FF] transition-colors hover:text-white">
                      <span>Request Technical Consultation</span>
                      <i data-lucide="arrow-right" class="h-4 w-4"></i>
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
