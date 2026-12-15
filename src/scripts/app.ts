const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function fillVisible() {
  for (const item of document.querySelectorAll('.reveal:not(.in)')) {
    const box = item.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.94 && box.bottom > 0) {
      item.classList.add('in');
    }
  }
}

function paint() {
  const bar = document.querySelector('.topbar');
  if (bar) bar.classList.toggle('is-scrolled', window.scrollY > 8);

  const progress = document.querySelector<HTMLElement>('.progress');
  const prose = document.querySelector<HTMLElement>('.prose');
  if (progress && prose) {
    const box = prose.getBoundingClientRect();
    const span = prose.offsetHeight - window.innerHeight * 0.5;
    const travelled = window.innerHeight * 0.5 - box.top;
    const share = span > 0 ? travelled / span : 0;
    progress.style.width = `${Math.min(Math.max(share, 0), 1) * 100}%`;
  }

  fillVisible();
}

window.addEventListener('scroll', paint, { passive: true });
window.addEventListener('resize', paint);
document.addEventListener('astro:page-load', paint);
document.addEventListener('astro:after-swap', paint);

if (reduce) {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('in'));
} else {
  paint();
}
