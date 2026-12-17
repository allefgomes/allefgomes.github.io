/* Site behaviour: copy buttons, code block labels, scroll reveals and the reading progress bar. */
(() => {
  const root = document.documentElement;

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const prev = btn.textContent, text = btn.dataset.copy;
      const done = ok => { btn.textContent = ok ? (root.dataset.copied || 'Copied') : text; setTimeout(() => { btn.textContent = prev; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => done(true), () => done(false));
      else done(false);
    });
  });

  // Rouge only emits a language-* class, so copy it into data-lang for the CSS label.
  document.querySelectorAll('.prose .highlighter-rouge[class*="language-"]').forEach(el => {
    const m = el.className.match(/language-(\S+)/);
    if (m && m[1] !== 'plaintext') el.dataset.lang = m[1];
  });

  const items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  const bar = document.getElementById('progress');
  if (bar) {
    const draw = () => { const max = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`; };
    addEventListener('scroll', draw, { passive: true });
    draw();
  }
})();
