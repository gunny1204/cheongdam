/* Optional, one-time entrances. No CSS hides content while JavaScript loads. */
(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || typeof Element.prototype.animate !== 'function' || !('IntersectionObserver' in window)) return;

  const active = new Map();
  const pending = new Map();
  const ease = 'cubic-bezier(.22, 1, .36, 1)';
  let enabled = true;

  function animate(element, frames, options = {}) {
    if (!element || !enabled) return;
    // Keyboard users should never have to wait for a focused link to appear.
    if (element.contains(document.activeElement)) return;
    active.get(element)?.cancel();
    const animation = element.animate(frames, {
      duration: 850,
      easing: ease,
      fill: 'backwards',
      ...options
    });
    active.set(element, animation);
    element.dataset.motionState = 'entering';
    // Background tabs can suspend animation timelines. Never leave text transparent.
    const fallback = window.setTimeout(() => animation.cancel(),
      (options.duration ?? 850) + (options.delay ?? 0) + 250);
    const release = () => {
      window.clearTimeout(fallback);
      if (active.get(element) === animation) {
        active.delete(element);
        element.dataset.motionState = 'done';
      }
    };
    animation.addEventListener('finish', release, { once: true });
    animation.addEventListener('cancel', release, { once: true });
  }

  function reveal(element, direction = 'up', delay = 0) {
    const distance = window.matchMedia('(max-width: 800px)').matches ? 16 : 28;
    const offset = direction === 'left' ? `translate3d(-${distance}px,0,0)`
      : direction === 'right' ? `translate3d(${distance}px,0,0)`
      : `translate3d(0,${distance}px,0)`;
    element.dataset.motion = direction;
    animate(element, [
      { opacity: 0, transform: offset },
      { opacity: 1, transform: 'translate3d(0,0,0)' }
    ], { delay });
  }

  // Hero text settles in reading order; its final position and dimensions do not change.
  document.querySelectorAll('.hero-copy > *').forEach((element, index) => {
    reveal(element, 'up', 100 + index * 130);
  });
  const heroImage = document.querySelector('.hero-slide.is-active img');
  animate(heroImage, [{ transform: 'scale(1.035)' }, { transform: 'scale(1)' }], { duration: 1800 });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const config = pending.get(entry.target);
      if (!config) return;
      observer.unobserve(entry.target);
      pending.delete(entry.target);
      reveal(entry.target, config.direction, config.delay);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

  function watch(element, direction = 'up', delay = 0) {
    if (!element) return;
    pending.set(element, { direction, delay });
    element.dataset.motion = direction;
    element.dataset.motionState = 'waiting';
    observer.observe(element);
  }
  document.querySelectorAll('main .section-heading').forEach(element => watch(element));
  document.querySelectorAll('.doctor-row').forEach(row => {
    const reverse = row.classList.contains('reverse');
    watch(row.querySelector('.doctor-photo'), reverse ? 'right' : 'left');
    watch(row.querySelector('.doctor-panel'), reverse ? 'left' : 'right', 140);
  });
  document.querySelectorAll('.care-card').forEach((element, index) => watch(element, 'up', (index % 2) * 100));
  watch(document.querySelector('.space-viewer'));
  watch(document.querySelector('.space-thumbs'), 'up', 100);
  watch(document.querySelector('.info-list'), 'right', 100);
  watch(document.querySelector('.visit-photo'), 'left');
  watch(document.querySelector('.visit-copy'), 'right', 140);

  document.addEventListener('focusin', event => {
    for (const [element, animation] of active) {
      if (element.contains(event.target)) animation.finish();
    }
    for (const element of pending.keys()) {
      if (element.contains(event.target)) {
        observer.unobserve(element);
        pending.delete(element);
        element.dataset.motionState = 'done';
      }
    }
  });

  // Respect a preference changed while the page is open, including the image zoom.
  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    enabled = false;
    observer.disconnect();
    for (const element of pending.keys()) element.dataset.motionState = 'done';
    pending.clear();
    for (const animation of active.values()) animation.cancel();
    active.clear();
  });
})();
