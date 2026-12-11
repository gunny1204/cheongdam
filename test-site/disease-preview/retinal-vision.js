(() => {
  const demo = document.querySelector('[data-retinal-vision]');
  if (!demo) return;

  const steps = [
    { name: '정상 시야', detail: '같은 장면이 또렷하게 보입니다.' },
    { name: '비문증 예시', detail: '작은 점이나 실 같은 그림자가 떠다니는 듯 보일 수 있습니다.' },
    { name: '광시증 예시', detail: '시야 가장자리에서 번쩍이는 빛을 느낄 수 있습니다.' },
    { name: '시야 가림 예시', detail: '시야 한쪽이 커튼처럼 가려질 수 있습니다.' }
  ];
  const buttons = [...demo.querySelectorAll('[data-vision-step]')];
  const title = demo.querySelector('[data-vision-title]');
  const detail = demo.querySelector('[data-vision-detail]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer;
  let played = false;

  function show(index) {
    current = index;
    demo.dataset.state = String(index);
    title.textContent = steps[index].name;
    detail.textContent = steps[index].detail;
    buttons.forEach((button, buttonIndex) => {
      button.setAttribute('aria-pressed', String(buttonIndex === index));
    });
  }

  function stop() {
    if (timer) window.clearInterval(timer);
    timer = undefined;
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => {
    stop();
    show(index);
  }));

  show(0);
  if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting || played) return;
    played = true;
    observer.disconnect();
    timer = window.setInterval(() => {
      if (current >= steps.length - 1) return stop();
      show(current + 1);
    }, 2800);
  }, { threshold: 0.55 });
  observer.observe(demo);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
})();
