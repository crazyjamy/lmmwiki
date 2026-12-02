// 위키 목차: 좁은 화면의 목차 열기, 지금 읽는 소제목 표시
(() => {
  const side = document.getElementById('wiki-side');
  const toggle = document.querySelector('.side-toggle');
  if (side && toggle) {
    toggle.addEventListener('click', () => {
      const open = side.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      if (open) side.scrollIntoView({ block: 'start' });
    });
    side.addEventListener('click', (event) => {
      if (event.target.closest('a[href^="#"]') && matchMedia('(max-width: 52rem)').matches) {
        side.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const links = [...document.querySelectorAll('.wiki-toc a, .wiki-side .side-sections a')];
  const ids = [...new Set(links.map((a) => decodeURIComponent(a.hash.slice(1))))];
  const targets = ids.map((id) => document.getElementById(id)).filter(Boolean);
  if (!targets.length || !('IntersectionObserver' in window)) return;
  const tocList = document.querySelector('.wiki-toc');
  const mark = (id) => {
    links.forEach((a) => a.classList.toggle('is-current', decodeURIComponent(a.hash.slice(1)) === id));
    const active = tocList && tocList.querySelector('a.is-current');
    if (active) {
      const box = tocList.getBoundingClientRect();
      const r = active.getBoundingClientRect();
      if (r.top < box.top || r.bottom > box.bottom) tocList.scrollTop += r.top - box.top - box.height / 3;
    }
  };
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible.length) mark(visible[0].target.id);
  }, { rootMargin: '-80px 0px -70% 0px' });
  targets.forEach((t) => observer.observe(t));
})();
