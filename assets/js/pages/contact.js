import { initSiteChrome, initIcons } from '../layout.js';
import { initMotionSystem } from '../motion-ui.js';

function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('contact-feedback');
  const inquirySelect = document.getElementById('contact-inquiry-type');
  const resetBtn = document.getElementById('contact-reset-btn');

  // Pre-select inquiry type if linked from a specific solution or division
  const params = new URLSearchParams(window.location.search);
  const inquiryParam = params.get('inquiry');
  if (inquiryParam && inquirySelect) {
    const match = Array.from(inquirySelect.options).find((opt) =>
      opt.value.toLowerCase().includes(inquiryParam.toLowerCase()) ||
      inquiryParam.toLowerCase().includes(opt.value.toLowerCase())
    );
    if (match) {
      inquirySelect.value = match.value;
    } else {
      const customOpt = document.createElement('option');
      customOpt.value = inquiryParam;
      customOpt.textContent = inquiryParam;
      customOpt.selected = true;
      inquirySelect.appendChild(customOpt);
    }
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const nameVal = document.getElementById('contact-name')?.value?.trim() || 'Partner';
    const typeVal = inquirySelect?.value || 'General Inquiry';
    const summaryEl = document.getElementById('contact-feedback-summary');
    if (summaryEl) {
      summaryEl.textContent = `Thank you, ${nameVal}. Your ${typeVal} inquiry has been logged in this interface preview.`;
    }
    form.classList.add('hidden');
    feedback?.classList.remove('hidden');
  });

  resetBtn?.addEventListener('click', () => {
    form?.reset();
    feedback?.classList.add('hidden');
    form?.classList.remove('hidden');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initSiteChrome();
  initIcons();
  initContactForm();
  initMotionSystem();
});
