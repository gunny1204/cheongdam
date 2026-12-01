(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('#mobile-menu');
  const menuTrigger = document.querySelector('.menu-trigger');
  const hours = document.querySelector('#hours-dialog');
  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 70);
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('pageshow', updateHeader);
  updateHeader();
  menuTrigger.addEventListener('click', () => {
    menu.showModal();
    document.body.classList.add('dialog-open');
    menuTrigger.setAttribute('aria-expanded', 'true');
  });
  function unlockMenu() {
    menuTrigger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('dialog-open');
  }
  function closeMenu() { unlockMenu(); menu.close(); }
  menu.querySelector('[data-close-menu]').addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  menu.addEventListener('close', unlockMenu);
  menu.addEventListener('cancel', unlockMenu);
  window.matchMedia('(min-width: 801px)').addEventListener('change', event => {
    if (event.matches && menu.open) closeMenu();
  });
  document.querySelectorAll('[data-open-hours]').forEach(button => button.addEventListener('click', () => {
    hours.showModal();
    document.body.classList.add('dialog-open');
  }));
  hours.addEventListener('close', () => document.body.classList.remove('dialog-open'));
  hours.addEventListener('cancel', () => document.body.classList.remove('dialog-open'));
  [menu, hours].forEach(dialog => dialog.addEventListener('click', event => {
    const r = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) {
      if (dialog === menu) closeMenu();
      else { document.body.classList.remove('dialog-open'); dialog.close(); }
    }
  }));
  const slides = [...document.querySelectorAll('.hero-slide')];
  let slideIndex = 0;
  function selectHero(index) {
    slideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== slideIndex;
      slide.classList.toggle('is-active', i === slideIndex);
    });
    document.querySelector('#hero-count').textContent = `${slideIndex + 1} / ${slides.length}`;
  }
  document.querySelectorAll('[data-hero]').forEach(button => button.addEventListener('click', () => {
    selectHero(slideIndex + (button.dataset.hero === 'next' ? 1 : -1));
  }));
  const gallery = [
    { file: 'examination.jpg', caption: '검사실' },
    { file: 'reception.jpg', caption: '병원 내부' },
    { file: 'operating-center.jpg', caption: '수술센터' },
    { file: 'microscope.jpg', caption: '수술 장비' }
  ];
  let spaceIndex = 0;
  const thumbnails = [...document.querySelectorAll('[data-space]')];
  function selectSpace(index) {
    spaceIndex = (index + gallery.length) % gallery.length;
    const item = gallery[spaceIndex];
    const image = document.querySelector('#space-image');
    image.src = `assets/${item.file}`;
    image.alt = `청담한빛안과 ${item.caption}`;
    document.querySelector('#space-caption').textContent = item.caption;
    document.querySelector('#space-count').textContent = `${spaceIndex + 1} / ${gallery.length}`;
    thumbnails.forEach((button, i) => button.setAttribute('aria-pressed', String(i === spaceIndex)));
  }
  thumbnails.forEach(button => button.addEventListener('click', () => selectSpace(Number(button.dataset.space))));
  document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
    selectSpace(spaceIndex + (button.dataset.gallery === 'next' ? 1 : -1));
  }));
  // Preserve the hero's stable focus and text: photos change only on explicit input.
  const navLinks = [...document.querySelectorAll('.desktop-nav a[href^="#"]')];
  const sectionObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => {
      if (link.hash === `#${visible.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-90px 0px -35% 0px', threshold: [0, 0.2, 0.5] });
  ['home', 'doctors', 'care', 'space', 'visit'].forEach(id => sectionObserver.observe(document.getElementById(id)));
})();
