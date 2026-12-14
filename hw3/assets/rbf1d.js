/* Reusable 1D Gaussian-RBF explorer.
   Markup: <div class="rbf1d" data-L="5" data-target="bar"></div>
   Fits u(x) = (x/L) * sum_k w_k exp(-(x-c_k)^2 / (2 s^2)), s = alpha*h, centres c_k = 0, h, ..., L,
   to a target by least squares (Householder QR), then plots u, the target, and the strain du/dx.
   Readouts: max strain error and max |w| (huge weights = ill-conditioning). */
(function () {
  const targets = { bar: { u: x => 0.1 * x, du: x => 0.1, label: 'u = 0.1·x (bar in uniform tension)' } };
  function lstsq(A, b) {               // Householder QR least squares; tiny pivots are truncated
    const m = A.length, n = A[0].length, R = A.map(r => r.slice()), y = b.slice();
    for (let k = 0; k < n; k++) {
      let nrm = 0; for (let i = k; i < m; i++) nrm += R[i][k] ** 2; nrm = Math.sqrt(nrm);
      if (nrm === 0) continue; const alpha = R[k][k] > 0 ? -nrm : nrm;
      const v = []; for (let i = k; i < m; i++) v.push(R[i][k]); v[0] -= alpha;
      const vn = v.reduce((s, t) => s + t * t, 0); if (vn === 0) continue;
      for (let j = k; j < n; j++) { let d = 0; for (let i = k; i < m; i++) d += v[i - k] * R[i][j]; d *= 2 / vn; for (let i = k; i < m; i++) R[i][j] -= d * v[i - k]; }
      let d = 0; for (let i = k; i < m; i++) d += v[i - k] * y[i]; d *= 2 / vn; for (let i = k; i < m; i++) y[i] -= d * v[i - k];
    }
    const w = new Array(n).fill(0), rmax = Math.max(...R.map((r, i) => i < n ? Math.abs(r[i]) : 0));
    for (let k = n - 1; k >= 0; k--) { if (Math.abs(R[k][k]) < 1e-13 * rmax) { w[k] = 0; continue; } let s = y[k]; for (let j = k + 1; j < n; j++) s -= R[k][j] * w[j]; w[k] = s / R[k][k]; }
    return w;
  }
  function plot(cv, xs, curves, ylab) {
    const c = cv.getContext('2d'), W = cv.width, H = cv.height, p = 34;
    c.clearRect(0, 0, W, H);
    let lo = Infinity, hi = -Infinity; curves.forEach(cu => cu.y.forEach(v => { lo = Math.min(lo, v); hi = Math.max(hi, v); }));
    if (hi - lo < 1e-9) { hi += 0.05; lo -= 0.05; } const pad = 0.08 * (hi - lo); lo -= pad; hi += pad;
    const X = x => p + (x - xs[0]) / (xs[xs.length - 1] - xs[0]) * (W - 1.5 * p), Y = v => H - p + (lo - v) / (hi - lo) * (H - 1.6 * p);
    c.strokeStyle = '#d9d6cf'; c.beginPath(); c.moveTo(p, H - p); c.lineTo(W - p / 2, H - p); c.moveTo(p, H - p); c.lineTo(p, p / 2); c.stroke();
    c.fillStyle = '#6b6b66'; c.font = '11px Georgia'; c.fillText(ylab, 4, 12); c.fillText(hi.toFixed(3), 2, p / 2 + 8); c.fillText(lo.toFixed(3), 2, H - p); c.fillText('x', W - p / 2 - 6, H - p + 14);
    curves.forEach(cu => { c.strokeStyle = cu.color; c.lineWidth = cu.width || 1.5; c.setLineDash(cu.dash || []); c.beginPath(); cu.y.forEach((v, i) => i ? c.lineTo(X(xs[i]), Y(v)) : c.moveTo(X(xs[i]), Y(v))); c.stroke(); });
    c.setLineDash([]);
  }
  document.querySelectorAll('.rbf1d').forEach(el => {
    const L = +(el.dataset.L || 5), tg = targets[el.dataset.target || 'bar'];
    el.innerHTML = `<div class="sidenote">Target: ${tg.label}. Clamp factor x/L applied.</div>
      <label>spacing h <select class="h"><option>1</option><option selected>0.5</option><option>0.25</option></select></label>
      &nbsp; <label>width α = s/h <input class="a" type="range" min="0.3" max="2.5" step="0.1" value="0.5"> <b class="av"></b></label>
      <canvas class="cu" width="640" height="170" style="width:100%"></canvas>
      <canvas class="ce" width="640" height="170" style="width:100%"></canvas>
      <div class="out sidenote"></div>`;
    const hs = el.querySelector('.h'), as = el.querySelector('.a'), av = el.querySelector('.av'), out = el.querySelector('.out');
    function run() {
      const h = +hs.value, a = +as.value, s = a * h; av.textContent = a.toFixed(1);
      const cs = []; for (let c = 0; c <= L + 1e-9; c += h) cs.push(c);
      const xs = []; for (let i = 0; i <= 400; i++) xs.push(L * i / 400);
      const A = xs.map(x => cs.map(c => x / L * Math.exp(-((x - c) ** 2) / (2 * s * s))));
      const w = lstsq(A, xs.map(tg.u));
      const u = xs.map(x => cs.reduce((t, c, k) => t + w[k] * x / L * Math.exp(-((x - c) ** 2) / (2 * s * s)), 0));
      const du = xs.map(x => cs.reduce((t, c, k) => { const e = Math.exp(-((x - c) ** 2) / (2 * s * s)); return t + w[k] * (e / L + x / L * (-(x - c) / (s * s)) * e); }, 0));
      plot(el.querySelector('.cu'), xs, [{ y: xs.map(tg.u), color: '#6b6b66', dash: [4, 3] }, { y: u, color: '#a3271f' }], 'u(x)');
      plot(el.querySelector('.ce'), xs, [{ y: xs.map(tg.du), color: '#6b6b66', dash: [4, 3] }, { y: du, color: '#2e6b3a' }], 'strain du/dx');
      const errE = Math.max(...du.map((v, i) => Math.abs(v - tg.du(xs[i]))));
      out.innerHTML = `max strain error: <b>${errE.toExponential(1)}</b> (target strain 0.1) &nbsp;·&nbsp; max |w<sub>k</sub>|: <b>${Math.max(...w.map(Math.abs)).toExponential(1)}</b> &nbsp;·&nbsp; ${cs.length} kernels`;
    }
    hs.onchange = run; as.oninput = run; run();
  });
})();
