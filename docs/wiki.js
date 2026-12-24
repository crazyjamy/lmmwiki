// 이력으로 옮긴 요정 절의 예전 주소를 새 문서로 보내고, 링크로 들어온 이력은 펼친다
(() => {
  const moved = { 'art-icons.html': 'fairies-art-history.html', 'motion.html': 'fairies-motion-history.html' };
  const reveal = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    const next = moved[location.pathname.split('/').pop()];
    if (!target) {
      if (next && /^(guide|moa|nari|lumi|fairy|fairies|soft-moa|shop-moa)-/.test(id + '-')) location.replace(next + location.hash);
      return;
    }
    const near = target.closest('details') || target.parentElement.nextElementSibling;
    if (near && near.matches('details.history') && !near.open) {
      near.open = true;
      target.scrollIntoView();
    }
  };
  reveal();
  addEventListener('hashchange', reveal);
})();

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
