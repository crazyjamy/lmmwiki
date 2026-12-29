// 이력으로 옮긴 절의 예전 주소를 새 문서로 보내고, 링크로 들어온 이력은 펼친다
(() => {
  const fairy = /^(guide|moa|nari|lumi|fairy|fairies|soft-moa|shop-moa)-/;
  const bond = /^(room3\d\d|dock340|pickup339|star-(review338|(soak|render|perf)337|\w+-live|emotion-motion)|(daily-|growth-)?bond-.+|relationship-care-followup-test|dense-reward-targets|story-emotion-motion|live-motion-policy|life-priority|motion-sec-(138|145|148|152|162))$/;
  const moved = {
    // 기획 문서는 본 문서에 없는 주소를 모두 변경 이력에서 찾는다
    'currency-adventure.html': [[/^(?!현재-기준)/, 'currency-adventure-history.html']],
    'dust-growth.html': [[/^(?!현재-기준)/, 'dust-growth-history.html']],
    'room-furniture.html': [[/^(?!현재-기준)/, 'room-furniture-history.html']],
    'save-release.html': [[/^(?!현재-기준)/, 'save-release-history.html']],
    'release-history.html': [[/^(2026-11-|v1|이전에-확인한|주요-배포)/, 'release-history-2026-11.html'], [/^(?!rel-)/, 'release-history-2026-12.html']],
    'monthly-constellations.html': [[/^(sky-[a-z]{3}|별자리-찾기|\d+일--.*|완성-엽서(-\d+)?|[가-힣]+자리--.*)$/, 'constellation-stories.html'], [/^(?!현재-기준)/, 'monthly-constellations-history.html']],
    'galaxy-stories.html': [[/^(?!현재-기준)/, 'galaxy-stories-history.html']],
    'stellar-life-backlog.html': [[/^(t24-|merge-sky)/, 'stellar-life-backlog-released-history.html']],
    'overview.html': [[/./, 'overview-history.html']],
    'open-questions.html': [[/./, 'open-questions-history.html']],
    'ux-roadmap.html': [[/^(?!현재-기준)/, 'ux-roadmap-history.html']],
    'shelter-tutorial.html': [[/./, 'shelter-tutorial-history.html']],
    'nari-missions.html': [[/^(?!현재-기준)/, 'nari-missions-history.html']],
    'components.html': [[/^(?!현재-기준)/, 'components-history.html']],
    'screens.html': [[/^(?!현재-기준)/, 'screens-history.html']],
    'principles.html': [[/./, 'principles-history.html']],
    'type-spacing.html': [[/./, 'type-spacing-history.html']],
    'tokens.html': [[/./, 'tokens-history.html']],
    'color.html': [[/./, 'color-history.html']],
    'art-icons.html': [[fairy, 'fairies-art-history.html'], [/./, 'art-icons-history.html']],
    'galaxy-growth-ux.html': [[/./, 'galaxy-growth-ux-history.html']],
    'motion.html': [[fairy, 'fairies-motion-history.html'], [bond, 'bond-history.html'], [/^(star|solar)-/, 'bond-study-history.html'], [/./, 'motion-history.html']],
  };
  const home = [[/./, 'wiki/index-history.html']];
  const design = [[/./, 'index-history.html']];
  // 검증 기록은 기간별 문서로 나뉘어 있어, 옮긴 주소를 본문에 연결된 기간 문서에서 찾는다
  const findPeriod = async (id) => {
    const pages = [...new Set([...document.querySelectorAll('main a[href^="sources-20"]')].map((a) => a.getAttribute('href').split('#')[0]))];
    const found = await Promise.all(pages.map((page) => fetch(page).then((r) => (r.ok ? r.text() : '')).then(
      (text) => new DOMParser().parseFromString(text, 'text/html').getElementById(id) && page, () => null)));
    const page = found.find(Boolean);
    if (page && decodeURIComponent(location.hash.slice(1)) === id) location.replace(page + location.hash);
  };
  const reveal = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    const next = (document.querySelector('main.wiki-home') ? home : /\/wiki\/design\/(index\.html)?$/.test(location.pathname) ? design : moved[location.pathname.split('/').pop()] || []).find(([old]) => old.test(id + '-') || old.test(id));
    if (!target) {
      if (next) location.replace(next[1] + location.hash);
      else if (/\/sources\.html$/.test(location.pathname)) findPeriod(id);
      return;
    }
    const near = target.closest('details') || target.querySelector(':scope > details.history') || target.parentElement.nextElementSibling;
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
