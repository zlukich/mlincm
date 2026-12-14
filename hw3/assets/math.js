/* Reusable: renders TeX in \( ... \) and \[ ... \] with KaTeX (loaded from jsDelivr).
   Usage: <script src="../assets/math.js"></script> at the end of <body>. Offline, the raw TeX stays readable. */
(function () {
  const v = '0.16.11', base = `https://cdn.jsdelivr.net/npm/katex@${v}/dist/`;
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = base + 'katex.min.css'; document.head.appendChild(css);
  const load = src => new Promise((ok, err) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = err; document.head.appendChild(s); });
  load(base + 'katex.min.js').then(() => load(base + 'contrib/auto-render.min.js')).then(() => {
    renderMathInElement(document.body, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'] });
  }).catch(() => {});
})();
