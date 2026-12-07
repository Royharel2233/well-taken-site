// Well Taken site. Progressive: with scripting off the page is complete and every part is visible.
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // Generated film grain: a small noise tile, set once as --grain.
  try {
    const c = document.createElement('canvas'); c.width = c.height = 160;
    const x = c.getContext('2d'), d = x.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (Math.random() - 0.5) * 120; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0);
    root.style.setProperty('--grain', `url(${c.toDataURL('image/png')})`);
  } catch (_) {}

  // Pinned run: the phone follows the panel in the middle of the screen.
  const panels = [...document.querySelectorAll('.panel')];
  const states = [...document.querySelectorAll('.state')];
  if (panels.length && 'IntersectionObserver' in window) {
    const show = (n) => {
      panels.forEach((p) => p.classList.toggle('is-on', p.dataset.for === n));
      states.forEach((s) => s.classList.toggle('is-on', s.dataset.state === n));
    };
    show('1');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) show(e.target.dataset.for); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    panels.forEach((p) => io.observe(p));
  }

  // Photograph fails to load: the dusk gradient behind it stays.
  document.querySelectorAll('.scene img').forEach((i) => {
    if (i.complete && !i.naturalWidth) i.remove();
    else i.addEventListener('error', () => i.remove(), { once: true });
  });
})();
