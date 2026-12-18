// Framer Motion (Vanilla JS DOM) animation system for ORENA SPACE SYSTEMS
// Uses official `motion` package (animate, inView, stagger, scroll, hover, press)
import { animate, inView, stagger, scroll, hover, press } from '../vendor/motion.js';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const EASE_AEROSPACE = [0.22, 1, 0.36, 1];

/**
 * Mount a razor-thin top orbital scroll progress bar linked to Framer Motion `scroll()`
 */
function initScrollProgressBar() {
  if (document.getElementById('orena-scroll-progress')) return;
  const bar = document.createElement('div');
  bar.id = 'orena-scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  bar.className =
    'pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#2563EB] via-[#4A9EFF] to-[#91C7FF] shadow-[0_0_12px_rgba(37,99,235,0.55)]';
  bar.style.transform = 'scaleX(0)';
  document.body.appendChild(bar);

  if (!prefersReducedMotion()) {
    scroll(
      animate(bar, { scaleX: [0, 1] }, { ease: 'linear' })
    );
  }
}

/**
 * Attach cursor-tracked light sheen + magnetic icon nudge on `[data-motion-card]`
 */
export function bindInteractiveCards(scope = document) {
  if (prefersReducedMotion()) return;
  const cards = scope.querySelectorAll('[data-motion-card]');
  cards.forEach((card) => {
    if (card.dataset.motionBound) return;
    card.dataset.motionBound = '1';

    card.addEventListener(
      'pointermove',
      (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      },
      { passive: true }
    );
  });

  hover('[data-motion-card]', (element) => {
    animate(element, { y: -6 }, { duration: 0.3, ease: EASE_AEROSPACE });
    const arrow = element.querySelector('[data-lucide="arrow-right"]');
    if (arrow) animate(arrow, { x: 4 }, { duration: 0.25, ease: EASE_AEROSPACE });
    return () => {
      animate(element, { y: 0 }, { duration: 0.34, ease: EASE_AEROSPACE });
      if (arrow) animate(arrow, { x: 0 }, { duration: 0.25, ease: EASE_AEROSPACE });
    };
  });
}

/**
 * Smoothly animate filtered/dynamically rendered card grids
 */
export function animateListEntrance(container, selector = 'article') {
  if (!container) return;
  const items = container.querySelectorAll(selector);
  if (!items.length) return;
  bindInteractiveCards(container);

  if (prefersReducedMotion()) {
    items.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  animate(
    items,
    { opacity: [0, 1], y: [18, 0], scale: [0.985, 1] },
    { duration: 0.52, delay: stagger(0.06), ease: EASE_AEROSPACE }
  );
}

/**
 * Initialize page-wide Framer Motion animations
 */
export function initMotionSystem() {
  const reduced = prefersReducedMotion();

  initScrollProgressBar();

  // Page entrance fade + subtle upward settle
  const main = document.querySelector('main');
  if (main && !reduced) {
    animate(
      main,
      { opacity: [0.01, 1] },
      { duration: 0.5, ease: EASE_AEROSPACE }
    );
  }

  // Hero staggered entrance (`[data-hero-stagger]`) with crisp de-blur
  const heroItems = document.querySelectorAll('[data-hero-stagger]');
  if (heroItems.length > 0) {
    if (reduced) {
      heroItems.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.filter = 'none';
      });
    } else {
      animate(
        heroItems,
        {
          opacity: [0, 1],
          y: [28, 0],
          filter: ['blur(6px)', 'blur(0px)'],
        },
        {
          duration: 0.85,
          delay: stagger(0.095, { startDelay: 0.1 }),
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
      el.style.filter = 'none';
      return;
    }

    el.style.opacity = '0';
    el.style.transform = 'translateY(24px) scale(0.985)';

    const delay = Number(el.dataset.revealDelay || 0);
    inView(
      el,
      () => {
        if (el.dataset.revealed) return;
        el.dataset.revealed = '1';
        animate(
          el,
          {
            opacity: [0, 1],
            y: [24, 0],
            scale: [0.985, 1],
            filter: ['blur(4px)', 'blur(0px)'],
          },
          { duration: 0.72, delay, ease: EASE_AEROSPACE }
        );
      },
      { amount: 'some', margin: '0px 0px -36px 0px' }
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
      c.style.transform = 'translateY(22px) scale(0.985)';
    });

    inView(
      group,
      () => {
        if (group.dataset.revealed) return;
        group.dataset.revealed = '1';
        animate(
          children,
          { opacity: [0, 1], y: [22, 0], scale: [0.985, 1] },
          {
            duration: 0.65,
            delay: stagger(0.075),
            ease: EASE_AEROSPACE,
          }
        );
      },
      { amount: 'some', margin: '0px 0px -36px 0px' }
    );
  });

  bindInteractiveCards(document);

  if (!reduced) {
    // Tactile press spring on all interactive buttons & filter pills
    press('.btn-primary, .btn-outline, .btn-hero-primary, .btn-hero-outline, .filter-pill', (element) => {
      animate(element, { scale: 0.96 }, { duration: 0.12 });
      return () => {
        animate(element, { scale: 1 }, { duration: 0.24, ease: EASE_AEROSPACE });
      };
    });

    // Subtle lift on primary CTA buttons
    hover('.btn-primary, .btn-hero-primary', (element) => {
      animate(element, { y: -2 }, { duration: 0.22, ease: EASE_AEROSPACE });
      return () => {
        animate(element, { y: 0 }, { duration: 0.22, ease: EASE_AEROSPACE });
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
    { opacity: [0, 1], y: [20, 0], scale: [0.965, 1] },
    { duration: 0.36, ease: EASE_AEROSPACE }
  );
}

export async function animateModalClose(backdrop, panel) {
  if (!backdrop || !panel) return;
  if (prefersReducedMotion()) return;
  await Promise.all([
    animate(backdrop, { opacity: 0 }, { duration: 0.18 }).finished,
    animate(panel, { opacity: 0, y: 14, scale: 0.975 }, { duration: 0.18 }).finished,
  ]);
}

export { animate, inView, stagger, scroll };
