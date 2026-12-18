import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem, animateListEntrance, animateModalOpen, animateModalClose } from '../motion-ui.js';
import { CAREERS_ROLES } from '../data.js';

let activeDivision = 'All';

function renderRoles() {
  const host = document.getElementById('careers-roles-host');
  if (!host) return;

  const list =
    activeDivision === 'All'
      ? CAREERS_ROLES
      : CAREERS_ROLES.filter((r) => r.division === activeDivision);

  host.innerHTML = list
    .map(
      (role) => `
      <article data-motion-card class="animated-border-card rounded-2xl p-6 sm:p-8">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div class="flex flex-wrap items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#1D4ED8]">
              <span>${role.division.toUpperCase()}</span>
              <span class="text-[#94A3B8]">•</span>
              <span class="text-[#64748B]">${role.type}</span>
            </div>
            <h3 class="mt-2 text-2xl font-bold text-[#0B1324]">${role.title}</h3>
            <p class="mt-1 flex items-center gap-1.5 text-xs text-[#475569]">
              <i data-lucide="map-pin" class="h-3.5 w-3.5 text-[#1D4ED8]"></i>
              <span>${role.location}</span>
            </p>
          </div>
          <button type="button" data-apply-role="${role.id}" class="btn-outline shrink-0 cursor-pointer">
            <span>Apply for Role</span>
            <i data-lucide="arrow-right" class="h-4 w-4 text-[#1D4ED8]"></i>
          </button>
        </div>
        <p class="mt-4 text-sm leading-relaxed text-[#475569]">${role.summary}</p>
        <ul class="mt-5 grid gap-2 border-t border-card-light pt-4 sm:grid-cols-3">
          ${role.requirements
            .map(
              (req) => `
            <li class="flex items-start gap-2 text-xs text-[#0B1324]/85">
              <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"></span>
              <span>${req}</span>
            </li>`
            )
            .join('')}
        </ul>
      </article>
    `
    )
    .join('');

  initIcons();
  bindRoleModal();
  animateListEntrance(host, 'article');
}

function bindFilters() {
  const btns = document.querySelectorAll('[data-career-filter]');
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDivision = btn.getAttribute('data-career-filter');
      btns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderRoles();
    });
  });
}

function bindRoleModal() {
  const modal = document.getElementById('career-modal');
  const backdrop = document.getElementById('career-modal-backdrop');
  const panel = document.getElementById('career-modal-panel');
  const closeBtn = document.getElementById('career-modal-close');
  const form = document.getElementById('career-apply-form');
  const feedback = document.getElementById('career-apply-feedback');
  if (!modal || !backdrop || !panel) return;

  const openModal = (roleTitle) => {
    document.getElementById('apply-role-title').textContent = roleTitle;
    document.getElementById('apply-role-input').value = roleTitle;
    feedback?.classList.add('hidden');
    form?.classList.remove('hidden');
    form?.reset();
    document.getElementById('apply-role-input').value = roleTitle;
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

  document.querySelectorAll('[data-apply-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-apply-role');
      const role = CAREERS_ROLES.find((r) => r.id === id);
      if (role) openModal(role.title);
    });
  });

  if (!modal.dataset.bound) {
    modal.dataset.bound = 'true';
    closeBtn?.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      form.classList.add('hidden');
      feedback?.classList.remove('hidden');
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderRoles();
  bindFilters();
  initSiteChrome();
  initIcons();
  initMotionSystem();
});
