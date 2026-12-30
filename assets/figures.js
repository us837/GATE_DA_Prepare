/* Diagrams for the lessons, drawn as SVG so they stay sharp and follow the light/dark theme. */
(function () {
const F = {}; window.FIGS = F;
const f1 = n => Math.round(n * 10) / 10;
const S = (w, h, body, cap) => `<figure class="fig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${(cap || 'diagram').replace(/"/g, '')}" style="max-width:${w}px">${body}</svg>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
const T = (x, y, t, c = '', a = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" class="${c}" text-anchor="${a}">${t}</text>`;
const L = (x1, y1, x2, y2, c = 'ln', arrow) => {
  let s = `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" class="${c}"/>`;
  if (arrow) {
    const a = Math.atan2(y2 - y1, x2 - x1), k = 8;
    s += `<path d="M${f1(x2)} ${f1(y2)}L${f1(x2 - k * Math.cos(a - .42))} ${f1(y2 - k * Math.sin(a - .42))}M${f1(x2)} ${f1(y2)}L${f1(x2 - k * Math.cos(a + .42))} ${f1(y2 - k * Math.sin(a + .42))}" class="${c.replace('dash', '')}"/>`;
  }
  return s;
};
const C = (x, y, r, c = 'ln nf') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" class="${c}"/>`;
const E = (x, y, a, b, c = 'ln nf', rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" class="${c}" transform="rotate(${rot} ${x} ${y})"/>`;
const R = (x, y, w, h, c = 'ln nf', r = 3) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" class="${c}"/>`;
const P = (d, c = 'a nf') => `<path d="${d}" class="${c}"/>`;
const B = (x, y, w, h, t, c = 'ln fa', tc = '') => R(x, y, w, h, c) + T(x + w / 2, y + h / 2 + 5, t, tc);
const N = (x, y, t, c = 'ln fa', r = 17) => C(x, y, r, c) + T(x, y + 5, t);
const curve = (f, a, b, X, Y, c = 'a nf', close) => {
  let d = '', n = 90;
  for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; d += (i ? 'L' : 'M') + f1(X(x)) + ' ' + f1(Y(f(x))); }
  if (close != null) d += `L${f1(X(b))} ${f1(Y(close))}L${f1(X(a))} ${f1(Y(close))}Z`;
  return P(d, c);
};
const graph = (n, e, o = {}) => {
  const r = o.r || 17; let s = '';
  for (const [a, b, t, dir, cl] of e) {
    const [x1, y1] = n[a], [x2, y2] = n[b], D = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / D, uy = (y2 - y1) / D;
    s += L(x1 + ux * r, y1 + uy * r, x2 - ux * (r + 2), y2 - uy * (r + 2), cl || 'ln', dir);
    if (t != null && t !== '') s += T((x1 + x2) / 2 - uy * 12, (y1 + y2) / 2 + ux * 12 + 5, t, 'tb');
  }
  for (const k in n) s += N(n[k][0], n[k][1], n[k][3] != null ? n[k][3] : k, n[k][2] || 'ln fa', r);
  return s;
};
const phi = (x, m = 0, s = 1) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * 2.5066);
const pts = (a, c, r = 4.5) => a.map(p => C(p[0], p[1], r, c)).join('');

/* ---------- Probability ---------- */
F.count = S(560, 150, B(200, 8, 160, 34, 'Does order matter?', 'ln fb', 'tb') + L(240, 42, 130, 78, 'ln', 1) + L(320, 42, 430, 78, 'ln', 1) + T(165, 60, 'yes', 'tm') + T(395, 60, 'no', 'tm') +
  B(40, 80, 180, 34, 'Permutation  nPr') + B(340, 80, 180, 34, 'Combination  nCr') + T(130, 136, 'AB and BA are 2 answers', 'tm') + T(430, 136, 'AB and BA are 1 answer', 'tm'), 'One question decides the formula');
F.venn = S(560, 180, R(10, 10, 255, 140) + C(105, 80, 48, 'a fa') + C(165, 80, 48, 'b fb') + T(82, 85, 'A') + T(188, 85, 'B') + T(135, 85, 'both', 'ts') + T(28, 30, 'S') + T(137, 172, 'Events can overlap', 'tm') +
  R(295, 10, 255, 140) + C(365, 80, 42, 'a fa') + C(480, 80, 42, 'b fb') + T(365, 85, 'A') + T(480, 85, 'B') + T(422, 172, 'Mutually exclusive: no overlap', 'tm'));
F.bayestree = S(600, 230, N(40, 110, '', 'ln fb', 8) + L(48, 106, 190, 55, 'ln') + L(48, 114, 190, 170, 'ln') + T(110, 68, '0.01', 'tb') + T(110, 160, '0.99', 'tb') + B(190, 38, 80, 32, 'Sick') + B(190, 154, 80, 32, 'Healthy') +
  L(270, 50, 390, 28) + L(270, 58, 390, 86) + L(270, 166, 390, 144) + L(270, 174, 390, 204) + T(328, 28, '0.9', 'tb') + T(328, 88, '0.1', 'tb') + T(328, 144, '0.05', 'tb') + T(328, 206, '0.95', 'tb') +
  B(390, 12, 44, 30, '+', 'b fb', 'tb') + B(390, 72, 44, 30, '−') + B(390, 128, 44, 30, '+', 'b fb', 'tb') + B(390, 190, 44, 30, '−') + T(445, 32, '0.01 × 0.9 = 0.009', '', 'start') + T(445, 148, '0.99 × 0.05 = 0.0495', '', 'start'), 'Only the two “+” paths matter after a positive test. Answer = 0.009 ÷ (0.009 + 0.0495)');
{
  const X = x => 40 + x * 45, Y = y => 130 - y * 260, f = x => x * Math.exp(-x / 1.1) / 1.21, G = x => 1 - Math.exp(-x / 1.1) * (1 + x / 1.1), X2 = x => 320 + x * 45, Y2 = y => 130 - y * 100;
  F.pdfcdf = S(580, 175, curve(f, .8, 2.2, X, Y, 'nl fb', 0) + curve(f, 0, 5, X, Y) + L(40, 130, 275, 130) + L(40, 130, 40, 20) + T(150, 168, 'PDF: area between a and b = probability', 'tm') + T(X(.8), 145, 'a', 'ts') + T(X(2.2), 145, 'b', 'ts') +
    curve(G, 0, 5, X2, Y2) + L(320, 130, 555, 130) + L(320, 130, 320, 20) + L(320, 30, 555, 30, 'ln2') + T(310, 34, '1', 'ts') + L(320, 80, X2(1.85), 80, 'ln2') + L(X2(1.85), 80, X2(1.85), 130, 'ln2') + T(306, 84, '0.5', 'ts') + T(X2(1.85), 145, 'median', 'ts') + T(440, 168, 'CDF: climbs from 0 to 1', 'tm'));
}
{
  const bin = (n, p) => { const o = []; for (let k = 0; k <= n; k++) { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); o.push(c * p ** k * (1 - p) ** (n - k)); } return o; };
  const poi = m => { const o = []; let t = Math.exp(-m); for (let k = 0; k <= 10; k++) { o.push(t); t *= m / (k + 1); } return o; };
  const bars = (a, x, c) => a.map((v, i) => R(x + i * 22, 130 - v * 380, 16, v * 380, c, 1) + (i % 2 ? '' : T(x + i * 22 + 8, 146, i, 'ts'))).join('');
  F.binom = S(560, 170, bars(bin(10, .5), 20, 'a fa') + L(14, 130, 266, 130) + T(140, 166, 'Binomial(10, 0.5), mean 5', 'tm') + bars(poi(3), 310, 'b fb') + L(304, 130, 556, 130) + T(430, 166, 'Poisson(3), mean 3', 'tm'));
}
{
  const X = x => 280 + x * 70, Y = y => 140 - y * 280;
  F.normal = S(560, 185, curve(phi, -2, 2, X, Y, 'nl fa', 0) + curve(phi, -1, 1, X, Y, 'nl fb', 0) + curve(phi, -3.6, 3.6, X, Y) + L(20, 140, 540, 140) + [-3, -2, -1, 0, 1, 2, 3].map(i => L(X(i), 140, X(i), 145) + T(X(i), 160, i ? (i > 0 ? '+' : '−') + Math.abs(i) + 'σ' : 'μ', 'ts')).join('') + T(280, 110, '68%', 'tb') + T(280, 180, '95% lies between −2σ and +2σ', 'tm'));
  const t1 = x => (1 + x * x / 2) ** -1.5 * .3536, X1 = x => 140 + x * 30, X3 = x => 320 + x * 20;
  const chi = k => x => x <= 0 ? 0 : x ** (k / 2 - 1) * Math.exp(-x / 2) / (2 ** (k / 2) * [0, 1.7725, 1, .8862, 1, 1.3293, 2][k]);
  F.tchi = S(560, 175, curve(phi, -4, 4, X1, Y) + curve(t1, -4, 4, X1, Y, 'b nf') + L(15, 140, 265, 140) + T(208, 50, 'normal', 'ta') + T(232, 108, 't (2 df)', 'tbb') + T(140, 165, 't has heavier tails', 'tm') +
    curve(chi(2), 0.01, 11.5, X3, y => 140 - y * 230) + curve(chi(5), 0.01, 11.5, X3, y => 140 - y * 230, 'b nf') + L(315, 140, 555, 140) + T(362, 50, 'χ², 2 df', 'ta', 'start') + T(430, 95, 'χ², 5 df', 'tbb', 'start') + T(435, 165, 'chi-squared is never negative', 'tm'));
  F.tails = S(560, 175, curve(phi, 1.96, 3.6, X, Y, 'nl fr', 0) + curve(phi, -3.6, -1.96, X, Y, 'nl fr', 0) + curve(phi, -3.6, 3.6, X, Y) + L(20, 140, 540, 140) + L(X(1.96), 140, X(1.96), 90, 'ln2') + L(X(-1.96), 140, X(-1.96), 90, 'ln2') + T(280, 95, 'do not reject H₀') + T(470, 95, 'reject H₀', 'tr') + T(90, 95, 'reject H₀', 'tr') + T(X(1.96), 158, '+1.96', 'ts') + T(X(-1.96), 158, '−1.96', 'ts') + T(280, 172, 'two-tailed z-test at 5%', 'tm'));
}
{
  const cl = (ox, f, t) => { let s = ''; [[.12, .3], [.2, .62], [.3, .35], [.38, .75], [.47, .4], [.55, .62], [.63, .3], [.72, .7], [.8, .5], [.88, .72]].forEach(([x, y]) => { const q = f(x, y); s += C(ox + 15 + q[0] * 130, 135 - q[1] * 115, 4, 'a fa'); }); return R(ox, 10, 160, 130) + s + T(ox + 80, 160, t, 'tm'); };
  F.corr = S(560, 170, cl(5, (x, y) => [x, x * .9 + (y - .5) * .15], 'ρ close to +1') + cl(200, (x, y) => [x, .95 - x * .85 + (y - .5) * .15], 'ρ close to −1') + cl(395, x => [x, .1 + 3.2 * (x - .5) ** 2 + .05], 'ρ ≈ 0, but clearly related!'));
}
F.clt = S(580, 165, (() => { let s = ''; [[0, 'data', x => x < 0 ? 0 : Math.exp(-x) * .55, -.2, 4], [200, 'mean of 5', x => phi(x, 1.05, .45) * .55, -.2, 3.2], [400, 'mean of 30', x => phi(x, 1, .19) * .28, -.2, 3.2]].forEach(([o, t, f, a, b]) => { const X = x => o + 15 + (x - a) * 150 / (b - a), Y = y => 130 - y * 175; s += curve(f, a + .21, b, X, Y, 'a fa', 0) + L(o + 8, 130, o + 172, 130) + T(o + 90, 154, t, 'tm'); }); return s + L(172, 75, 198, 75, 'ln', 1) + L(372, 75, 398, 75, 'ln', 1); })(), 'Skewed data, but the average of many values has a bell shape and gets narrower');

/* ---------- Linear algebra ---------- */
const ax = (x, y, w, h) => L(x - w, y, x + w, y, 'ln2') + L(x, y - h, x, y + h, 'ln2');
F.span = S(560, 170, ax(130, 85, 110, 66) + L(130, 85, 200, 55, 'a', 1) + L(130, 85, 60, 115, 'b', 1) + T(208, 55, 'v₁', 'ta') + T(50, 138, 'v₂', 'tbb') + T(130, 168, 'Dependent: only a line', 'tm') +
  R(312, 26, 216, 124, 'nl fa') + ax(420, 90, 110, 62) + L(420, 90, 500, 70, 'a', 1) + L(420, 90, 450, 30, 'b', 1) + T(512, 70, 'v₁', 'ta') + T(462, 28, 'v₂', 'tbb') + T(420, 168, 'Independent: the whole plane', 'tm'));
F.det = S(520, 160, L(40, 130, 220, 130, 'ln2') + L(40, 130, 40, 20, 'ln2') + R(40, 80, 50, 50, 'a fa', 0) + T(65, 110, 'area 1', 'ts') + L(230, 75, 285, 75, 'ln', 1) + T(257, 65, 'A', 'tb') + P('M310 130L430 110L470 40L350 60Z', 'b fb') + T(390, 92, 'area = |det A|', 'tb') + T(260, 155, 'The determinant tells how much the matrix stretches area', 'tm'));
F.lines = S(570, 150, [[0, 'one solution', [[20, 110, 150, 30], [20, 30, 150, 110]]], [195, 'no solution', [[20, 90, 150, 30], [20, 120, 150, 60]]], [390, 'infinitely many', [[20, 110, 150, 40], [20, 110, 150, 40]]]].map(([o, t, l]) => R(o + 5, 10, 165, 115) + L(o + l[0][0], l[0][1], o + l[0][2], l[0][3], 'a') + L(o + l[1][0], l[1][1], o + l[1][2], l[1][3], 'b dash') + T(o + 88, 144, t, 'tm')).join(''));
F.eig = S(580, 180, ax(130, 95, 115, 80) + L(130, 95, 170, 55, 'a', 1) + L(130, 95, 210, 15, 'a dash', 1) + T(150, 50, 'v', 'ta') + T(222, 30, 'Av = 2v', 'ta', 'start') + L(130, 95, 100, 60, 'b', 1) + L(130, 95, 135, 25, 'b dash', 1) + T(88, 60, 'x', 'tbb') + T(112, 30, 'Ax', 'tbb') + T(290, 70, 'Eigenvector v: same line, only longer', 'ta', 'start') + T(290, 100, 'Normal vector x: turns away', 'tbb', 'start'));
F.proj = S(560, 185, P('M40 150L330 150L420 110L130 110Z', 'nl fa') + L(110, 135, 300, 128, 'a', 1) + L(110, 135, 300, 35, 'ln', 1) + L(300, 35, 300, 125, 'b dash') + T(195, 78, 'b', 'tb') + T(215, 150, 'p = Pb (the shadow)', 'ta') + T(312, 82, 'error e, at 90° to the plane', 'tbb', 'start') + T(230, 178, 'p is the point of the plane closest to b', 'tm'));
F.quad = S(570, 150, [['bowl: minimum', x => x * x], ['hill: maximum', x => 1 - x * x], ['saddle: neither', null]].map(([t, f], i) => { const o = i * 190 + 95, X = x => o + x * 60, Y = y => 110 - y * 80; return (f ? curve(f, -1, 1, X, Y) + E(o, i ? 110 : 30, 60, 9, 'a nf') : P(`M${o - 65} 30Q${o} 95 ${o + 65} 30`, 'a nf') + P(`M${o - 45} 115Q${o} 15 ${o + 45} 115`, 'b nf') + C(o, 64, 4, 'ln fb')) + T(o, 142, t, 'tm'); }).join(''));
F.svd = S(600, 150, [[70, 45, 45, 0, 'unit circle'], [220, 45, 45, 0, 'Vᵀ: rotate'], [370, 62, 24, 0, 'Σ: stretch'], [525, 62, 24, -30, 'U: rotate']].map(([x, a, b, r, t], i) => { const an = [20, -20, 0, -30][i] * Math.PI / 180, l = i < 2 ? 45 : 62, m = i < 2 ? 45 : 24, an2 = (i === 0 ? -70 : i === 1 ? -90 : i === 2 ? -90 : -120) * Math.PI / 180, an1 = (i === 0 ? 20 : i < 3 ? 0 : -30) * Math.PI / 180; return E(x, 65, a, b, 'ln fa', r) + L(x, 65, x + l * Math.cos(an1), 65 + l * Math.sin(an1), 'a', 1) + L(x, 65, x + m * Math.cos(an2), 65 + m * Math.sin(an2), 'b', 1) + T(x, 144, t, 'tm') + (i < 3 ? T(x + 76, 70, '→') : ''); }).join(''));

/* ---------- Calculus ---------- */
F.contdiff = S(570, 150, [['smooth: both', 'M20 110Q80 -10 150 90'], ['corner: only continuous', 'M20 40L85 105L150 40'], ['jump: neither', null]].map(([t, d], i) => { const o = i * 195; return `<g transform="translate(${o + 5} 0)">` + R(0, 10, 170, 115) + (d ? P(d) : P('M20 100L85 75') + P('M85 40L150 25') + C(85, 75, 4, 'a fa') + C(85, 40, 4, 'a hole')) + T(85, 144, t, 'tm') + '</g>'; }).join(''));
{
  const X = x => 250 + x * 60, Y = y => 90 - y * 45;
  F.taylor = S(500, 185, L(10, 90, 490, 90, 'ln2') + L(250, 8, 250, 170, 'ln2') + curve(Math.sin, -4, 4, X, Y, 'ln nf') + curve(x => x, -1.8, 1.8, X, Y, 'a dash nf') + curve(x => x - x ** 3 / 6, -2.9, 2.9, X, Y, 'b nf') + T(372, 18, 'x', 'ta') + T(362, 158, 'x − x³/6', 'tbb') + T(440, 62, 'sin x', 'tb') + T(250, 182, 'More terms copy the curve further from 0', 'tm'));
  const X4 = x => 40 + x * 60, f = x => 1.1 * Math.sin(x * 1.05) * (1 + x / 9) + .12 * x;
  let hi = 0, lo = 0; for (let x = 0; x < 5; x += .01) if (f(x) > f(hi)) hi = x; lo = hi; for (let x = hi; x < 7; x += .01) if (f(x) < f(lo)) lo = x;
  const Y4 = y => 105 - y * 30, tan = x => L(X4(x) - 30, Y4(f(x)), X4(x) + 30, Y4(f(x)), 'b') + C(X4(x), Y4(f(x)), 4, 'b fb');
  F.maxmin = S(540, 180, curve(f, 0, 7.4, X4, Y4) + tan(hi) + tan(lo) + T(X4(hi), Y4(f(hi)) - 14, 'local maximum: f′ = 0, f″ < 0'.replace('<', '&lt;'), 'tbb') + T(X4(lo), Y4(f(lo)) + 24, 'local minimum: f′ = 0, f″ > 0', 'tbb') + C(X4(7.4), Y4(f(7.4)), 5, 'a fa') + T(X4(7.4) - 14, Y4(f(7.4)) + 6, 'end point: check it too', 'ta', 'end'));
}

/* ---------- Programming ---------- */
const cells = (x, y, a, w = 34, cl = () => 'ln nf') => a.map((v, i) => B(x + i * w, y, w, 30, v, cl(i))).join('');
F.refs = S(480, 130, B(20, 15, 40, 28, 'a', 'a fa') + B(20, 60, 40, 28, 'b', 'a fa') + B(20, 100, 40, 28, 'c', 'b fb') + cells(200, 30, [1, 2, 3], 38) + cells(200, 95, [1, 2], 38) + L(60, 29, 196, 42, 'a', 1) + L(60, 74, 196, 50, 'a', 1) + L(60, 114, 196, 111, 'b', 1) + T(335, 50, 'a and b: same list', 'tm', 'start') + T(300, 115, 'c = a[:] is a separate copy', 'tm', 'start'));
F.rectree = S(480, 180, graph({ 1: [240, 25, '', 'f(4)'], 2: [140, 75, '', 'f(3)'], 3: [345, 75, '', 'f(2)'], 4: [80, 120, '', 'f(2)'], 5: [195, 120, 'ln fg', 'f(1)'], 6: [305, 120, 'ln fg', 'f(1)'], 7: [385, 120, 'ln fg', 'f(0)'], 8: [45, 160, 'ln fg', 'f(1)'], 9: [115, 160, 'ln fg', 'f(0)'] }, [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7], [4, 8], [4, 9]], { r: 19 }), 'Call tree of fib(4): 9 calls. Green calls are base cases');
{
  const X = x => 50 + x * 40, Y = y => 160 - y * 1.45;
  F.bigo = S(520, 185, L(50, 160, 480, 160) + L(50, 160, 50, 12) + curve(x => 4 * Math.log2(x + 1), 0, 10, X, Y, 'g nf') + curve(x => 5 * x, 0, 10, X, Y, 'a nf') + curve(x => 2.6 * x * Math.log2(x + 1), 0, 10, X, Y, 'b nf') + curve(x => 2.2 * x * x, 0, 6.7, X, Y, 'r nf') + T(458, 145, 'log n', 'tg', 'start') + T(458, 90, 'n', 'ta', 'start') + T(458, 32, 'n log n', 'tbb', 'start') + T(300, 25, 'n²', 'tr') + T(265, 180, 'input size n →', 'tm') + T(20, 90, 'work', 'tm'));
}
F.binsearch = S(570, 175, [[0, 9, 4], [5, 9, 7], [5, 6, 5]].map(([lo, hi, m], i) => cells(20, 10 + i * 52, [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 38, j => j === m ? 'b fb' : j < lo || j > hi ? 'ln2 off' : 'ln fa') + T(415, 30 + i * 52, ['16 < 23 → go right', '56 > 23 → go left', '23 found'][i], 'tm', 'start')).join('') + T(210, 172, 'Each step throws away half of what is left', 'tm'));
F.stackqueue = S(560, 185, [0, 1, 2].map(i => B(80, 115 - i * 32, 90, 30, 'ABC'[i], i === 2 ? 'b fb' : 'ln fa')).join('') + P('M72 40L72 150L178 150L178 40', 'ln nf') + L(45, 25, 95, 45, 'a', 1) + L(150, 45, 200, 22, 'b', 1) + T(30, 18, 'push', 'ta') + T(222, 20, 'pop', 'tbb') + T(125, 175, 'Stack: C goes out first', 'tm') +
  [0, 1, 2].map(i => B(340 + i * 46, 70, 44, 40, 'CBA'[i], i === 2 ? 'b fb' : 'ln fa')).join('') + L(290, 90, 334, 90, 'a', 1) + L(482, 90, 526, 90, 'b', 1) + T(305, 72, 'enqueue', 'ta') + T(515, 72, 'dequeue', 'tbb') + T(408, 175, 'Queue: A goes out first', 'tm'));
F.bst = S(480, 170, graph({ 8: [240, 25, 'b fb'], 3: [140, 78], 10: [330, 78], 1: [85, 135], 6: [195, 135], 14: [390, 135] }, [[8, 3], [8, 10], [3, 1], [3, 6], [10, 14]]), 'Smaller keys go left, larger keys go right');
F.hash = S(560, 190, [0, 1, 2, 3, 4].map(i => B(40, 12 + i * 32, 40, 30, i, 'ln2')).join('') + B(110, 44, 46, 28, '11') + L(80, 58, 108, 58, 'ln', 1) + B(184, 44, 46, 28, '21', 'b fb') + L(156, 58, 182, 58, 'ln', 1) + B(110, 108, 46, 28, '13') + L(80, 122, 108, 122, 'ln', 1) + T(130, 185, 'Chaining: a list in each slot', 'tm') +
  [0, 1, 2, 3, 4].map(i => B(340, 12 + i * 32, 40, 30, i, 'ln2') + B(380, 12 + i * 32, 60, 30, ['', '11', '21', '13', ''][i], i === 2 ? 'b fb' : i === 1 || i === 3 ? 'ln fa' : 'ln2')).join('') + P('M445 58Q475 74 445 90', 'b nf') + T(480, 78, 'try next', 'tbb', 'start') + T(400, 185, 'Linear probing: next free slot', 'tm'));
F.sorts = S(520, 170, [['Selection', [1, 2, 5, 4, 3], 2, 'first part is final'], ['Bubble', [2, 1, 3, 4, 5], -2, 'last part is final'], ['Insertion', [2, 4, 5, 1, 3], 3, 'first part is sorted, not final']].map(([n, a, k, t], i) => T(20, 32 + i * 52, n, 'tb', 'start') + cells(110, 12 + i * 52, a, 38, j => (k > 0 ? j < k : j >= 5 + k) ? 'g fg' : 'ln nf') + T(320, 32 + i * 52, t, 'tm', 'start')).join(''), 'A middle moment of each sort. Green shows the part already in order');
F.merge = S(520, 215, cells(192, 5, [5, 2, 4, 1]) + cells(110, 55, [5, 2]) + cells(342, 55, [4, 1]) + [[70, 5], [180, 2], [302, 4], [412, 1]].map(([x, v]) => cells(x, 100, [v])).join('') + cells(110, 145, [2, 5], 34, () => 'g fg') + cells(342, 145, [1, 4], 34, () => 'g fg') + cells(192, 183, [1, 2, 4, 5], 34, () => 'g fg') + T(20, 75, 'split', 'tm', 'start') + T(20, 165, 'merge', 'tm', 'start') + L(225, 36, 150, 53) + L(295, 36, 370, 53) + L(130, 86, 90, 98) + L(160, 86, 195, 98) + L(362, 86, 322, 98) + L(392, 86, 427, 98) + L(90, 131, 130, 143) + L(195, 131, 160, 143) + L(322, 131, 362, 143) + L(427, 131, 392, 143) + L(180, 165, 192, 190) + L(340, 165, 328, 190));
{
  const n = o => ({ A: [o + 120, 25], B: [o + 65, 75], C: [o + 175, 75], D: [o + 35, 130], E: [o + 95, 130], F: [o + 175, 130] }), e = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F']];
  const nn = (o, ord) => { const q = n(o); return Object.keys(q).map(k => T(q[k][0] + 24, q[k][1] - 8, ord[k], 'tbb')).join(''); };
  F.bfsdfs = S(560, 185, graph(n(10), e) + nn(10, { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6 }) + T(130, 175, 'BFS: A B C D E F (level by level)', 'tm') + graph(n(300), e) + nn(300, { A: 1, B: 2, D: 3, E: 4, C: 5, F: 6 }) + T(420, 175, 'DFS: A B D E C F (go deep first)', 'tm'));
}
F.dijkstra = S(520, 175, graph({ S: [50, 85, 'b fb'], A: [185, 35], B: [185, 140], C: [330, 85], T: [465, 85, 'g fg'] }, [['S', 'A', 4, 1], ['S', 'B', 1, 1, 'a'], ['B', 'A', 2, 1, 'a'], ['B', 'C', 5, 1], ['A', 'C', 1, 1, 'a'], ['C', 'T', 3, 1, 'a']]), 'The blue path S → B → A → C → T is the shortest: 1 + 2 + 1 + 3 = 7');

/* ---------- Databases ---------- */
F.er = S(580, 180, B(70, 80, 100, 40, 'Student') + P('M245 100L295 72L345 100L295 128Z', 'b fb') + T(295, 105, 'Enrols') + B(420, 80, 100, 40, 'Course') + L(170, 100, 245, 100) + L(345, 100, 420, 100) + T(195, 92, 'M', 'tb') + T(395, 92, 'N', 'tb') +
  E(60, 30, 42, 17) + `<text x="60" y="35" text-anchor="middle" style="text-decoration:underline">RollNo</text>` + E(170, 30, 40, 17) + T(170, 35, 'Name') + E(120, 158, 45, 17) + E(120, 158, 40, 13) + T(120, 163, 'Phone') + E(470, 30, 42, 17) + `<text x="470" y="35" text-anchor="middle" style="text-decoration:underline">Code</text>` + L(75, 46, 105, 80) + L(158, 46, 135, 80) + L(120, 141, 120, 120) + L(470, 47, 470, 80), 'Key attributes are underlined. The double oval (Phone) can have many values');
const tbl = (x, y, w, rows, hl) => rows.map((r, i) => r.map((v, j) => B(x + j * w, y + i * 26, w, 26, v, i ? (hl && hl(i, j) ? 'ln fb' : 'ln nf') : 'ln fa', i ? '' : 'tb')).join('')).join('');
F.fk = S(560, 150, T(100, 14, 'Dept (parent)', 'tb') + tbl(30, 22, 70, [['did', 'dname'], [1, 'ML'], [2, 'DB']], (i, j) => j === 0) + T(410, 14, 'Student (child)', 'tb') + tbl(290, 22, 80, [['id', 'name', 'did'], [7, 'Asha', 1], [8, 'Ravi', 2], [9, 'Tara', 2]], (i, j) => j === 2) + L(288, 87, 176, 61, 'b', 1) + T(225, 100, 'must exist', 'tbb') + T(280, 146, 'did in Student is a foreign key. A new student with did = 5 is refused', 'tm'));
F.joins = S(580, 150, ['Inner join', 'Left outer', 'Right outer', 'Full outer'].map((t, i) => { const o = i * 145 + 72, id = 'cj' + i; return `<clipPath id="${id}"><circle cx="${o - 20}" cy="60" r="38"/></clipPath>` + C(o - 20, 60, 38, i === 1 || i === 3 ? 'ln fa' : 'ln nf') + C(o + 20, 60, 38, i >= 2 ? 'ln fa' : 'ln nf') + `<circle cx="${o + 20}" cy="60" r="38" class="nl solid" clip-path="url(#${id})"/>` + C(o - 20, 60, 38) + C(o + 20, 60, 38) + T(o, 124, t, 'tb') + T(o, 142, ['only matches', 'all of left', 'all of right', 'everything'][i], 'tm'); }).join(''));
F.sqlorder = S(600, 70, ['FROM', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'ORDER BY'].map((t, i) => B(5 + i * 100, 15, 82, 34, t, i === 4 ? 'b fb' : 'ln fa', 'ts') + (i < 5 ? L(88 + i * 100, 32, 103 + i * 100, 32, 'ln', 1) : '')).join('') + T(300, 66, 'The real order of execution', 'tm'));
F.closure = S(560, 80, [['A', 'start'], ['A B C', 'A→BC'], ['A B C D', 'B→D'], ['A B C D E', 'CD→E']].map(([t, u], i) => B(5 + i * 142, 10, 112, 36, t, i === 3 ? 'g fg' : 'ln fa', 'tb') + T(61 + i * 142, 66, i ? 'use ' + u : u, 'tm') + (i < 3 ? L(118 + i * 142, 28, 145 + i * 142, 28, 'ln', 1) : '')).join(''), 'Closure of A with A→BC, B→D, CD→E. It reaches everything, so A is a key');
F.nf = S(520, 170, [['1NF', 250, 78, 'nf'], ['2NF', 195, 60, 'fa'], ['3NF', 140, 42, 'fb'], ['BCNF', 80, 24, 'fg']].map(([t, a, b, c], i) => E(260, 90, a, b, 'ln ' + c) + T(260 - a + (i === 3 ? 80 : 30), i === 3 ? 95 : 95, t, 'tb')).join(''), 'Each normal form is stricter than the one around it');
F.bplus = S(580, 175, cells(250, 10, [20, 40], 40, () => 'b fb') + [[30, [5, 12]], [220, [20, 28]], [410, [40, 55, 60]]].map(([x, a]) => cells(x, 100, a, 44, () => 'ln fa')).join('') + L(252, 40, 75, 98, 'ln', 1) + L(290, 40, 265, 98, 'ln', 1) + L(328, 40, 475, 98, 'ln', 1) + L(120, 115, 217, 115, 'a dash', 1) + L(310, 115, 407, 115, 'a dash', 1) + T(130, 60, 'below 20', 'tm') + T(312, 75, '20 to 39', 'tm') + T(430, 60, '40 and above', 'tm') + T(290, 160, 'Leaves hold all keys and are linked, so range queries just walk to the right', 'tm'));
F.bins = S(560, 130, [4, 8, 15, 21, 21, 24, 25, 28, 34].map((v, i) => C(30 + v * 14, 45 - (i === 4 ? 14 : 0), 6, 'a fa')).join('') + L(20, 58, 530, 58) + [4, 14, 24, 34].map(v => L(30 + v * 14, 20, 30 + v * 14, 66, 'b') + T(30 + v * 14, 82, v, 'ts')).join('') + T(280, 104, 'Equal width: every bin is 10 wide, but holds a different number of points', 'tm') + T(280, 124, 'Equal frequency would put exactly 3 points in every bin', 'tm'));
F.star = S(560, 210, B(210, 75, 140, 62, '', 'b fb') + T(280, 96, 'SALES (fact)', 'tb') + T(280, 114, 'keys, quantity,', 'ts') + T(280, 128, 'amount', 'ts') + [[20, 10, 'Time', 'day, month, year'], [400, 10, 'Product', 'name, brand, type'], [20, 145, 'Store', 'city, state, country'], [400, 145, 'Customer', 'age group, segment']].map(([x, y, t, u]) => R(x, y, 140, 50, 'ln fa') + T(x + 70, y + 21, t, 'tb') + T(x + 70, y + 39, u, 'ts') + L(x < 200 ? 160 : 400, y + 25, x < 200 ? 210 : 350, y < 100 ? 88 : 124)).join(''), 'Star schema: one fact table in the middle, dimension tables around it');
{
  const cube = (x, y, n, s, c) => { let o = ''; const d = s * .45; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { o += R(x + i * s, y + j * s, s, s, 'ln ' + (c || 'fa'), 0); } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = x + i * s + j * d, b = y - j * d; o += P(`M${a} ${b}l${s} 0l${d} ${-d}l${-s} 0Z`, 'ln ' + (c || 'fb')); const p = x + n * s + j * d, q = y + i * s - j * d; o += P(`M${p} ${q}l${d} ${-d}l0 ${s}l${-d} ${d}Z`, 'ln ' + (c || 'fg')); } return o; };
  F.cube = S(560, 175, cube(40, 65, 3, 26) + T(80, 162, 'Product × City × Month', 'tm') + L(180, 90, 225, 60, 'ln', 1) + L(180, 110, 225, 125, 'ln', 1) + T(205, 55, 'slice', 'tm') + T(200, 142, 'roll-up', 'tm') + R(240, 22, 26, 26, 'ln fa', 0) + R(266, 22, 26, 26, 'ln fa', 0) + R(292, 22, 26, 26, 'ln fa', 0) + R(240, 48, 26, 26, 'ln fa', 0) + R(266, 48, 26, 26, 'ln fa', 0) + R(292, 48, 26, 26, 'ln fa', 0) + T(330, 52, 'one month only', 'tm', 'start') + cube(240, 115, 1, 40) + T(320, 140, 'less detail: country, not city', 'tm', 'start'));
  F.cubepaint = S(520, 175, cube(40, 70, 4, 22) + T(220, 45, 'corner cubes: 3 painted faces → 8', '', 'start') + T(220, 72, 'edge cubes: 2 painted faces → 12(n − 2)', '', 'start') + T(220, 99, 'face centres: 1 painted face → 6(n − 2)²', '', 'start') + T(220, 126, 'inside: 0 painted faces → (n − 2)³', '', 'start') + T(220, 155, 'For n = 4: 8 + 24 + 24 + 8 = 64 ✓', 'tb', 'start'));
}

/* ---------- Machine learning ---------- */
{
  const X = x => 40 + x * 46, Y = y => 155 - y * 13;
  F.biasvar = S(540, 195, L(40, 155, 510, 155) + L(40, 155, 40, 12) + curve(x => 9.5 * Math.exp(-x / 2.4), 0, 10, X, Y, 'a nf') + curve(x => .35 * Math.exp(x / 3.1), 0, 10, X, Y, 'b nf') + curve(x => 9.5 * Math.exp(-x / 2.4) + .35 * Math.exp(x / 3.1) + 1, 0.05, 9.7, X, Y, 'ln nf') + L(X(4.55), 20, X(4.55), 155, 'ln2') + T(X(4.55), 14, 'best model', 'tg') + T(72, 122, 'bias²', 'ta') + T(425, 145, 'variance', 'tbb') + T(415, 60, 'test error', 'tb') + T(100, 178, 'too simple: underfit', 'tm') + T(440, 178, 'too complex: overfit', 'tm'));
}
F.kfold = S(480, 160, [0, 1, 2, 3, 4].map(i => T(20, 25 + i * 26, 'round ' + (i + 1), 'ts', 'start') + [0, 1, 2, 3, 4].map(j => B(80 + j * 72, 8 + i * 26, 70, 23, i === j ? 'test' : 'train', i === j ? 'b fb' : 'ln2 fa', 'ts')).join('')).join('') + T(240, 156, '5-fold: every part is the test part exactly once', 'tm'));
F.confusion = S(440, 170, T(255, 14, 'Predicted', 'tb') + T(185, 34, 'positive', 'tm') + T(325, 34, 'negative', 'tm') + T(8, 76, 'Actual positive', 'tm', 'start') + T(8, 132, 'Actual negative', 'tm', 'start') + B(115, 44, 138, 54, 'TP: correct', 'ln fg') + B(257, 44, 138, 54, 'FN: missed', 'ln fr') + B(115, 102, 138, 54, 'FP: false alarm', 'ln fr') + B(257, 102, 138, 54, 'TN: correct', 'ln fg'));
{
  const p = [[60, 106], [110, 134], [150, 72], [210, 108], [260, 42], [320, 79], [380, 14]], ln = x => 132 - .29 * (x - 40);
  F.linreg = S(480, 175, L(35, 150, 440, 150) + L(35, 150, 35, 10) + p.map(q => L(q[0], q[1], q[0], ln(q[0]), 'r dash')).join('') + L(40, ln(40), 430, ln(430), 'a') + pts(p, 'ln fb', 5.5) + T(290, 125, 'red lines = residuals', 'tr', 'start') + T(238, 170, 'Least squares makes the sum of squared red lines as small as possible', 'tm'));
}
F.ridge = S(520, 175, [['Ridge (L2): circle', 0], ['Lasso (L1): diamond', 260]].map(([t, o], i) => L(o + 20, 105, o + 245, 105, 'ln2') + L(o + 95, 15, o + 95, 150, 'ln2') + (i ? P(`M${o + 95} 65L${o + 135} 105L${o + 95} 145L${o + 55} 105Z`, 'a fa') : C(o + 95, 105, 38, 'a fa')) + [[14, 9], [30, 20], [50, 34]].map(([a, b]) => E(o + 175, 45, a, b, 'b nf', i ? 35 : 35)).join('') + C(o + 175, 45, 3, 'b fb') + (i ? C(o + 95, 65, 5, 'r fr') : C(o + 125, 81, 5, 'r fr')) + T(o + 130, 170, t, 'tm')).join(''), 'The red point is the solution. Lasso often touches a corner, so one weight becomes exactly 0');
{
  const X = x => 250 + x * 34, s = x => 1 / (1 + Math.exp(-x));
  F.sigmoid = S(500, 170, L(30, 135, 470, 135) + L(30, 25, 470, 25, 'ln2') + L(250, 15, 250, 135, 'ln2') + curve(s, -6.3, 6.3, X, y => 135 - y * 110) + L(30, 80, 470, 80, 'ln2') + C(250, 80, 5, 'b fb') + T(20, 30, '1', 'ts') + T(16, 84, '0.5', 'ts') + T(20, 139, '0', 'ts') + T(120, 60, 'predict 0', 'tm') + T(390, 105, 'predict 1', 'tm') + T(250, 158, 'z = wᵀx + b      (z = 0 is the boundary)', 'tm'));
}
F.knn = S(440, 190, pts([[130, 60], [165, 95], [95, 110], [120, 150], [205, 45]], 'a fa', 7) + pts([[255, 75], [262, 120], [320, 60], [340, 120], [300, 150]], 'b fb', 7) + C(222, 92, 45, 'ln2 nf') + C(222, 92, 78, 'ln2 nf') + T(222, 98, '?', 'tb') + T(222, 186, 'Small circle k = 3: two orange, one blue → predict orange', 'tm').replace('orange, one', 'yellow, one').replace('predict orange', 'predict yellow'));
F.lda = S(500, 190, pts([[80, 110], [105, 95], [130, 100], [115, 120], [150, 85], [95, 130]], 'a fa', 6) + pts([[190, 60], [215, 45], [240, 55], [225, 75], [260, 40], [205, 85]].map(p => [p[0] - 5, p[1] + 60]), 'b fb', 6) + L(60, 40, 290, 165, 'ln2') + L(290, 165, 60, 40, 'ln2') + T(330, 60, 'Good direction:', 'tb', 'start') + T(330, 80, 'means far apart,', 'tm', 'start') + T(330, 98, 'each class tight', 'tm', 'start') + L(330, 130, 470, 130) + pts([[345, 130], [352, 130], [360, 130], [366, 130]], 'a fa', 5) + pts([[430, 130], [438, 130], [445, 130], [452, 130]], 'b fb', 5) + T(400, 155, 'after projection', 'tm') + T(170, 186, 'dashed line = projection axis', 'tm'));
F.svm = S(540, 215, P('M120 190L300 10L372 10L192 190Z', 'nl fg') + L(120, 190, 300, 10, 'ln2') + L(192, 190, 372, 10, 'ln2') + L(156, 190, 336, 10, 'a') + pts([[80, 60], [120, 40], [100, 110], [150, 80], [60, 140]], 'a fa', 7) + pts([[340, 150], [390, 110], [370, 170], [420, 60], [430, 150]], 'b fb', 7) + C(210, 100, 7, 'a fa') + C(210, 100, 11, 'r nf') + C(282, 100, 7, 'b fb') + C(282, 100, 11, 'r nf') + T(395, 25, 'width = 2 / ‖w‖', 'tb', 'start') + T(300, 208, 'red rings = support vectors', 'tr', 'start'));
F.dtree = S(500, 180, B(180, 8, 140, 34, 'Age &lt; 30?', 'b fb', 'tb') + L(210, 42, 120, 74, 'ln', 1) + L(290, 42, 380, 74, 'ln', 1) + T(150, 55, 'yes', 'tm') + T(350, 55, 'no', 'tm') + B(50, 76, 140, 34, 'Student?', 'b fb', 'tb') + B(335, 76, 90, 34, 'Buys', 'ln fg') + L(90, 110, 55, 140, 'ln', 1) + L(150, 110, 185, 140, 'ln', 1) + T(55, 125, 'yes', 'tm') + T(185, 125, 'no', 'tm') + B(10, 142, 90, 32, 'Buys', 'ln fg') + B(140, 142, 100, 32, 'Does not', 'ln fr'), 'Follow the answers from the top to a leaf');
{
  const l = [[70, [45, 95, 145]], [210, [25, 70, 120, 165]], [350, [70, 120]], [460, [95]]]; let s = '';
  for (let i = 0; i < 3; i++) for (const a of l[i][1]) for (const b of l[i + 1][1]) s += L(l[i][0] + 15, a, l[i + 1][0] - 15, b, 'ln2');
  l.forEach(([x, a], i) => a.forEach(y => s += C(x, y, 15, ['ln nf', 'a fa', 'a fa', 'b fb'][i])));
  F.mlp = S(530, 215, s + T(70, 205, 'input 3', 'tm') + T(210, 205, 'hidden 4', 'tm') + T(350, 205, 'hidden 2', 'tm') + T(460, 205, 'output 1', 'tm'), 'Weights: 3×4 + 4×2 + 2×1 = 22. Biases: 4 + 2 + 1 = 7. Total 29');
}
{
  const a = [[40, 60], [60, 85], [35, 100], [75, 55]], b = [[130, 110], [150, 85], [160, 120], [125, 75]];
  F.kmeans = S(580, 165, [['1. pick centres', 0, [60, 40], [95, 70]], ['2. assign points', 195, [60, 40], [95, 70]], ['3. move centres', 390, [52, 75], [141, 97]]].map(([t, o, c1, c2], i) => `<g transform="translate(${o} 0)">` + R(5, 10, 180, 130) + pts(a, i ? 'a fa' : 'ln nf', 6) + pts(b, i ? 'b fb' : 'ln nf', 6) + T(c1[0], c1[1] + 7, '✕', 'ta big') + T(c2[0], c2[1] + 7, '✕', 'tbb big') + T(95, 160, t, 'tm') + '</g>').join(''));
}
F.dendro = S(460, 200, L(50, 170, 440, 170, 'ln2') + [['1', 90], ['3', 160], ['7', 250], ['12', 350]].map(([t, x]) => T(x, 190, t, 'tb')).join('') + P('M90 170V130H160V170', 'a nf') + P('M125 130V90H250V170', 'a nf') + P('M187 90V70H350V170', 'a nf') + L(50, 110, 440, 110, 'r dash') + T(445, 104, 'cut here: 3 clusters', 'tr', 'end') + [[130, 2], [90, 4], [70, 5]].map(([y, v]) => T(40, y + 5, v, 'ts')).join('') + T(20, 20, 'merge distance', 'tm', 'start'), 'Dendrogram for the points 1, 3, 7, 12 with single linkage');
F.pca = S(500, 190, pts([[90, 140], [115, 120], [130, 128], [150, 100], [170, 108], [185, 82], [205, 90], [225, 60], [240, 70], [265, 45]], 'a fa', 6) + L(70, 156, 295, 28, 'b', 1) + L(177, 95, 155, 56, 'ln', 1) + T(305, 25, 'PC1: most spread', 'tbb', 'start') + T(120, 45, 'PC2: little spread', 'tm') + T(330, 100, 'Keep PC1, drop PC2.', 'tb', 'start') + T(330, 120, '2 numbers become 1', 'tm', 'start') + T(330, 138, 'with little loss.', 'tm', 'start'));

/* ---------- AI ---------- */
F.searchtree = S(580, 200, graph({ S: [150, 25, 'b fb'], A: [90, 80], B: [210, 80], C: [55, 140], D: [125, 140], E: [180, 140], G: [245, 140, 'g fg'] }, [['S', 'A'], ['S', 'B'], ['A', 'C'], ['A', 'D'], ['B', 'E'], ['B', 'G']]) + T(320, 45, 'BFS:   S  A  B  C  D  E  G', '', 'start') + T(320, 80, 'DFS:   S  A  C  D  B  E  G', '', 'start') + T(320, 115, 'Iterative deepening:', '', 'start') + T(320, 137, 'S  |  S A B  |  S A C D B E G', '', 'start') + T(150, 190, 'S is the start, G is the goal', 'tm'));
F.astar = S(480, 190, graph({ S: [60, 90, 'b fb'], A: [205, 40], B: [205, 145], G: [400, 90, 'g fg'] }, [['S', 'A', 1, 1], ['S', 'B', 4, 1], ['A', 'B', 2, 1], ['A', 'G', 7, 1], ['B', 'G', 2, 1]]) + T(60, 128, 'h = 5', 'tbb') + T(205, 16, 'h = 4', 'tbb') + T(205, 180, 'h = 2', 'tbb') + T(400, 128, 'h = 0', 'tbb'), 'Numbers on arrows are real costs. h is the guess to the goal');
F.minimax = S(560, 195, graph({ r: [280, 25, 'a fa', '3'], a: [100, 85, 'b fb', '3'], b: [280, 85, 'b fb', '≤2'], c: [460, 85, 'b fb', '2'] }, [['r', 'a', '', 0, 'g'], ['r', 'b'], ['r', 'c']]) + [[100, [3, 12, 8]], [280, [2, '×', '×']], [460, [14, 5, 2]]].map(([x, a]) => a.map((v, i) => L(x + (i - 1) * 10, 101, x + (i - 1) * 48, 135, v === '×' ? 'ln2' : 'ln') + B(x + (i - 1) * 48 - 17, 136, 34, 28, v, v === '×' ? 'ln2 off' : 'ln nf')).join('')).join('') + T(310, 22, 'MAX', 'ta', 'start') + T(72, 90, 'MIN', 'tbb', 'end') + T(280, 188, '× = skipped by alpha–beta pruning', 'tm'));
F.bayesnet = S(580, 200, graph({ R: [150, 35, 'ln fa', 'Rain'], S: [60, 105, 'ln fa', 'Sprk'], W: [150, 170, 'b fb', 'Wet'] }, [['R', 'S', '', 1], ['R', 'W', '', 1], ['S', 'W', '', 1]], { r: 24 }) + T(190, 40, 'P(R) = 0.2', 'ts', 'start') + tbl(265, 60, 64, [['R', 'P(S)'], ['T', '0.01'], ['F', '0.4']]) + tbl(415, 60, 50, [['R', 'S', 'P(W)'], ['T', 'T', '0.99'], ['T', 'F', '0.8'], ['F', 'T', '0.9'], ['F', 'F', '0']]), 'Rain and the sprinkler both make the grass wet. Each node stores P(true | parents)');
F.dsep = S(580, 130, [['Chain', [40, 60], [95, 60], [150, 60], [['A', 'B'], ['B', 'C']], 'know B → blocked'], ['Fork', [235, 85], [290, 40], [345, 85], [['B', 'A'], ['B', 'C']], 'know B → blocked'], ['Collider', [430, 40], [485, 85], [540, 40], [['A', 'B'], ['C', 'B']], 'know B → opened']].map(([t, a, b, c, e, u], i) => graph({ A: a, B: [...b, 'b fb'], C: c }, e.map(q => [...q, '', 1]), { r: 15 }) + T(b[0], 14, t, 'tb') + T(b[0], 124, u, i === 2 ? 'tr' : 'tm')).join(''));
F.ve = S(610, 90, [['P(A) · P(B|A) · P(C|B)', 'write the factors'], ['f(B) · P(C|B)', 'multiply, then sum out A'], ['P(C)', 'multiply, then sum out B']].map(([t, u], i) => B([5, 250, 460][i], 14, [205, 170, 110][i], 36, t, i === 2 ? 'g fg' : 'ln fa') + T([107, 335, 515][i], 74, u, 'tm')).join('') + L(212, 32, 246, 32, 'ln', 1) + L(422, 32, 456, 32, 'ln', 1));
F.sampling = S(620, 120, [...Array(20)].map((_, i) => { const ok = [2, 5, 9, 11, 16].includes(i), q = [2, 5, 11, 16].includes(i); return C(30 + (i % 10) * 26, 30 + Math.floor(i / 10) * 32, 10, ok ? (q ? 'g fg' : 'b fb') : 'ln2 off'); }).join('') + T(310, 28, 'grey: does not match the evidence, rejected', 'tm', 'start') + T(310, 50, 'green: matches, and Q is true (4)', 'tg', 'start') + T(310, 72, 'yellow: matches, but Q is false (1)', 'tbb', 'start') + T(280, 108, 'Rejection sampling estimate: P(Q | e) ≈ 4 / 5 = 0.8', 'tb'));

/* ---------- Aptitude ---------- */
F.allig = S(420, 155, T(80, 30, 'Rs 20 (cheap)') + T(340, 30, 'Rs 32 (costly)') + B(170, 48, 80, 32, 'Rs 24', 'b fb', 'tb') + L(110, 38, 168, 55) + L(310, 38, 252, 55) + L(170, 78, 110, 100, 'ln', 1) + L(250, 78, 310, 100, 'ln', 1) + T(80, 120, '32 − 24 = 8') + T(340, 120, '24 − 20 = 4') + T(210, 148, 'Ratio cheap : costly = 8 : 4 = 2 : 1', 'tb'));
F.syll = S(520, 130, C(85, 60, 48, 'ln fa') + C(85, 68, 24, 'b fb') + T(85, 73, 'A') + T(85, 32, 'B') + T(85, 126, 'All A are B', 'tm') + C(235, 60, 38, 'b fb') + C(280, 60, 38, 'ln fa') + T(222, 65, 'A') + T(294, 65, 'B') + T(258, 126, 'Some A are B', 'tm') + C(400, 60, 34, 'b fb') + C(478, 60, 34, 'ln fa') + T(400, 65, 'A') + T(478, 65, 'B') + T(439, 126, 'No A is B', 'tm'));
})();
