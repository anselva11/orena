// Framer Motion (Vanilla JS DOM) animation system for ORENA SPACE SYSTEMS
// Uses official `motion` package (animate, inView, stagger, scroll, hover, press)
import { animate, inView, stagger, hover, press } from '../vendor/motion.js';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const EASE_AEROSPACE = [0.22, 1, 0.36, 1];

/**
 * Initialize page-wide Framer Motion animations:
 * - Page entrance transition
 * - Hero staggered reveals
 * - Scroll-triggered `[data-reveal]` and `[data-stagger-group]`
 * - Subtle interactive hover/press telemetry micro-interactions
 */
export function initMotionSystem() {
  const reduced = prefersReducedMotion();

  // Page entrance fade
  const main = document.querySelector('main');
  if (main && !reduced) {
    animate(
      main,
      { opacity: [0.01, 1] },
      { duration: 0.55, ease: EASE_AEROSPACE }
    );
  }

  // Hero staggered entrance (`[data-hero-stagger]`)
  const heroItems = document.querySelectorAll('[data-hero-stagger]');
  if (heroItems.length > 0) {
    if (reduced) {
      heroItems.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    } else {
      animate(
        heroItems,
        { opacity: [0, 1], y: [24, 0] },
        {
          duration: 0.85,
          delay: stagger(0.1, { startDelay: 0.12 }),
          ease: EASE_AEROSPACE,
        }
      );
    }
  }

  // Scroll-triggered single elements (`[data-reveal]`)
  const revealEls = document.querySelectorAll('[data-reveal]');
  revealEls.forEach((el) => {
    if (reduced) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';

    const delay = Number(el.dataset.revealDelay || 0);
    inView(
      el,
      () => {
        if (el.dataset.revealed) return;
        el.dataset.revealed = '1';
        animate(
          el,
          { opacity: [0, 1], y: [24, 0] },
          { duration: 0.72, delay, ease: EASE_AEROSPACE }
        );
      },
      { amount: 'some', margin: '0px 0px -40px 0px' }
    );
  });

  // Scroll-triggered staggered grids/lists (`[data-stagger-group]`)
  const staggerGroups = document.querySelectorAll('[data-stagger-group]');
  staggerGroups.forEach((group) => {
    const children = group.querySelectorAll('[data-stagger-item]');
    if (children.length === 0) return;

    if (reduced) {
      children.forEach((c) => {
        c.style.opacity = '1';
        c.style.transform = 'none';
      });
      return;
    }

    children.forEach((c) => {
      c.style.opacity = '0';
      c.style.transform = 'translateY(20px)';
    });

    inView(
      group,
      () => {
        if (group.dataset.revealed) return;
        group.dataset.revealed = '1';
        animate(
          children,
          { opacity: [0, 1], y: [20, 0] },
          {
            duration: 0.65,
            delay: stagger(0.085),
            ease: EASE_AEROSPACE,
          }
        );
      },
      { amount: 'some', margin: '0px 0px -40px 0px' }
    );
  });

  // Subtle magnetic lift on hoverable aerospace cards (`[data-motion-card]`)
  if (!reduced) {
    hover('[data-motion-card]', (element) => {
      animate(element, { y: -4 }, { duration: 0.28, ease: EASE_AEROSPACE });
      return () => {
        animate(element, { y: 0 }, { duration: 0.32, ease: EASE_AEROSPACE });
      };
    });

    press('.btn-primary, .btn-outline', (element) => {
      animate(element, { scale: 0.98 }, { duration: 0.12 });
      return () => {
        animate(element, { scale: 1 }, { duration: 0.2, ease: EASE_AEROSPACE });
      };
    });
  }
}

/**
 * Animate modal / drawer appearance with Framer Motion
 */
export function animateModalOpen(backdrop, panel) {
  if (!backdrop || !panel) return;
  if (prefersReducedMotion()) {
    backdrop.style.opacity = '1';
    panel.style.opacity = '1';
    panel.style.transform = 'none';
    return;
  }
  animate(backdrop, { opacity: [0, 1] }, { duration: 0.24, ease: 'easeOut' });
  animate(
    panel,
    { opacity: [0, 1], y: [18, 0], scale: [0.97, 1] },
    { duration: 0.34, ease: EASE_AEROSPACE }
  );
}

export async function animateModalClose(backdrop, panel) {
  if (!backdrop || !panel) return;
  if (prefersReducedMotion()) return;
  await Promise.all([
    animate(backdrop, { opacity: 0 }, { duration: 0.18 }).finished,
    animate(panel, { opacity: 0, y: 12, scale: 0.98 }, { duration: 0.18 }).finished,
  ]);
}

export { animate, inView, stagger };
