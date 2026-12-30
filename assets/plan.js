/* Study planner: pure functions, no page code. Dates are 'YYYY-MM-DD' strings. */
(function (root) {
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const add = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const diff = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);   // days from a to b

  /* Two tracks run side by side (maths + ML, and programming + databases + AI), so no day is only one subject. */
  function studyOrder(lessons) {
    const by = s => lessons.filter(l => l.s === s), ga = by('GA');
    const A = [...by('PS'), ...by('LA'), ...by('CO'), ...by('ML')];
    const B = [...by('PD'), ...ga.slice(0, 1), ...by('DB'), ...ga.slice(1, 2), ...by('AI'), ...ga.slice(2)];
    const sum = x => x.reduce((t, l) => t + l.min, 0), ta = sum(A), tb = sum(B), out = [];
    let a = 0, b = 0, ma = 0, mb = 0;
    while (a < A.length || b < B.length) {
      if (b >= B.length || (a < A.length && ma / ta <= mb / tb)) { ma += A[a].min; out.push(A[a++]); }
      else { mb += B[b].min; out.push(B[b++]); }
    }
    return out;
  }

  /* Put the unfinished lessons on days from `from` to the exam. The last quarter is kept for mocks and revision. */
  function makePlan(lessons, done, from, exam, hours) {
    const left = studyOrder(lessons).filter(l => !done[l.id]), days = diff(from, exam);
    if (days <= 0) return { days: 0, map: {}, finalStart: exam, perDay: 0, tight: left.length > 0, final: {} };
    const reserve = days < 4 ? 1 : Math.min(60, Math.max(3, Math.round(days * .25)));
    const learn = Math.max(1, days - reserve), total = left.reduce((t, l) => t + l.min, 0);
    const need = total / learn, cap = hours * 60 * .8, perDay = Math.max(need, Math.min(cap, need * 2.5), 1);   // with a far exam, go slower
    const map = {}; let acc = 0, last = 0;
    for (const l of left) { const i = Math.min(learn - 1, Math.floor((acc + l.min / 2) / perDay)); map[l.id] = add(from, i); last = Math.max(last, i); acc += l.min; }
    const finalStart = add(from, left.length ? last + 1 : 0);
    return { days, map, finalStart, need, perDay, tight: need > cap * 1.05, final: finalPhase(finalStart, exam) };
  }

  const TESTS = ['p2024', 'mock1', 'p2025', 'mix', 'p2026'];
  /* After the lessons: full tests spread out, with section revision between them and a light last day. */
  function finalPhase(start, exam) {
    const n = diff(start, exam), out = {}, secs = ['PS', 'PD', 'ML', 'DB', 'LA', 'AI', 'GA', 'CO'];
    if (n <= 0) return out;
    const usable = n - 1, k = Math.min(TESTS.length, Math.max(usable > 0 ? 1 : 0, Math.floor(usable / 2)));
    for (let i = 0; i < k; i++) out[add(start, Math.min(usable - 1, Math.floor((i + .5) * usable / k)))] = { test: TESTS[TESTS.length - k + i] };
    let s = 0;
    for (let i = 0; i < usable; i++) { const d = add(start, i); if (!out[d]) { out[d] = { rev: [secs[s % 8], secs[(s + 1) % 8]] }; s += 2; } }
    out[add(exam, -1)] = { light: true };
    return out;
  }

  /* Spaced revision: 3, 10 and 30 days after you finish a lesson. */
  const GAPS = [3, 10, 30];
  const nextRev = (doneDate, count) => count < GAPS.length ? add(doneDate, GAPS[count]) : null;
  const api = { iso, parse, add, diff, studyOrder, makePlan, nextRev, GAPS };
  if (typeof module !== 'undefined') module.exports = api; else root.Plan = api;
})(this);
