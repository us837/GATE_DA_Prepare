(function () {
'use strict';
const { iso, parse, add, diff, makePlan, nextRev } = Plan;
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LES = Object.fromEntries(LESSONS.map(l => [l.id, l])), SEC = Object.keys(SECTIONS), view = $('#view');
const AVG = Object.fromEntries(SEC.map(s => [s, (WEIGHT[2024][s] + WEIGHT[2025][s] + WEIGHT[2026][s]) / 3]));
const BANK = LESSONS.flatMap(l => l.q.map((q, i) => ({ ...q, s: l.s, id: l.id + '.' + i, l: l.id })));
const QBY = Object.fromEntries([...BANK, ...MOCK1.map((q, i) => ({ ...q, id: 'mock1.' + i }))].map(q => [q.id, q]));
const EXAMS = { p2024: 'GATE DA 2024 (official paper)', p2025: 'GATE DA 2025 (official paper)', p2026: 'GATE DA 2026 (official paper)', mock1: 'Full mock test 1', mix: 'Mixed mock from lesson questions' };
const today = () => iso(new Date());
const nice = (d, o) => parse(d).toLocaleDateString('en-IN', o || { weekday: 'short', day: 'numeric', month: 'short' });
const hm = m => m < 60 ? Math.round(m) + ' min' : (m / 60).toFixed(1).replace('.0', '') + ' h';
const col = s => `style="--c:var(--s${SECTIONS[s].c})"`, tag = s => `<span class="tag" ${col(s)}>${SECTIONS[s].n}</span>`;

/* ---------- saved data ---------- */
const KEY = 'gate-da-desk-v1';
const fresh = () => ({ v: 1, exam: '2027-02-14', hours: 3, theme: 'light', plan: null, final: null, finalStart: null, from: null, done: {}, rev: {}, notes: {}, mins: {}, wrong: {}, tried: {}, tests: [], run: null, extra: {} });
let st;
try { st = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { st = fresh(); }
let warned = false;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { if (!warned) { warned = true; toast('Your browser is not saving progress. Use Settings → Export.'); } } };
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2600); }
function replan(msg) {
  const p = makePlan(LESSONS, st.done, today(), st.exam, st.hours);
  st.plan = p.map; st.final = p.final; st.finalStart = p.finalStart; st.from = st.from || today(); save(); if (msg) toast(msg); return p;
}
if (!st.plan) replan();

/* ---------- small markdown ---------- */
const tex = (t, d) => { try { return katex.renderToString(t, { displayMode: d, throwOnError: true, strict: false }); } catch (e) { console.error('math', t, e.message); return `<code>${esc(t)}</code>`; } };
function inline(s) {
  const keep = [], k = h => '\u0001' + (keep.push(h) - 1) + '\u0001';
  s = s.replace(/`([^`]+)`/g, (_, c) => k(`<code>${esc(c)}</code>`)).replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => k(tex(t, true))).replace(/\$([^$]+?)\$/g, (_, t) => k(tex(t, false)));
  s = esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\\\*/g, '*');
  for (let i = 0; i < 2; i++) s = s.replace(/\u0001(\d+)\u0001/g, (_, i) => keep[i]);
  return s;
}
const cellsOf = l => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim());
function md(src) {
  const L = src.split('\n'); let h = '', i = 0;
  const list = (re, tagn) => { let o = `<${tagn}>`; while (i < L.length && re.test(L[i])) { let t = L[i++].replace(re, ''), sub = []; while (i < L.length && /^ {2,}\S/.test(L[i])) sub.push(L[i++].replace(/^ {2,3}/, '')); o += `<li>${inline(t)}${sub.length ? md(sub.join('\n')) : ''}</li>`; } return o + `</${tagn}>`; };
  while (i < L.length) {
    const l = L[i]; let m;
    if (!l.trim()) i++;
    else if (l.startsWith('~~~')) { const c = []; i++; while (i < L.length && !L[i].startsWith('~~~')) c.push(L[i++]); i++; h += `<pre>${esc(c.join('\n'))}</pre>`; }
    else if ((m = l.match(/^:::(\w+) ?(.*)/))) { const c = []; i++; while (i < L.length && L[i] !== ':::') c.push(L[i++]); i++; h += `<div class="box ${m[1]}"><b>${m[1] === 'mistake' ? 'Common mistake' : 'Example: ' + inline(m[2])}</b>${md(c.join('\n'))}</div>`; }
    else if ((m = l.match(/^\{\{fig:(\w+)\}\}/))) { h += FIGS[m[1]] || ''; i++; }
    else if (l.startsWith('## ')) { h += `<h2>${inline(l.slice(3))}</h2>`; i++; }
    else if (l.startsWith('|')) { const r = []; while (i < L.length && L[i].startsWith('|')) r.push(cellsOf(L[i++])); h += `<div class="tw"><table><thead><tr>${r[0].map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${r.slice(2).map(x => `<tr>${x.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
    else if (/^- /.test(l)) h += list(/^- /, 'ul');
    else if (/^\d+\. /.test(l)) h += list(/^\d+\. /, 'ol');
    else { const p = []; while (i < L.length && L[i].trim() && !/^(~~~|:::|\{\{|## |\||- |\d+\. )/.test(L[i])) p.push(L[i++]); if (!p.length) p.push(L[i++]); h += `<p>${inline(p.join('\n'))}</p>`; }
  }
  return h;
}

/* ---------- numbers ---------- */
const isDone = id => !!st.done[id];
function secProg(s) { const a = LESSONS.filter(l => l.s === s), t = a.reduce((x, l) => x + l.min, 0), d = a.filter(l => isDone(l.id)).reduce((x, l) => x + l.min, 0); return { n: a.length, dn: a.filter(l => isDone(l.id)).length, p: d / t }; }
function status() {
  const t = today(), left = LESSONS.filter(l => !isDone(l.id)), mins = left.reduce((x, l) => x + l.min, 0);
  const late = left.filter(l => st.plan[l.id] && st.plan[l.id] < t), days = diff(t, st.exam);
  const p = makePlan(LESSONS, st.done, t, st.exam, st.hours);
  return { left, mins, late, days, p, marks: SEC.reduce((x, s) => x + AVG[s] * secProg(s).p, 0) };
}
const revDue = d => Object.keys(st.done).filter(id => LES[id]).map(id => [id, nextRev(st.done[id], st.rev[id] || 0)]).filter(([, r]) => r && (d === today() ? r <= d : r === d)).map(x => x[0]);
function setDone(id, on, quiet) { if (on) st.done[id] = today(); else { delete st.done[id]; delete st.rev[id]; } save(); if (!quiet) toast(on ? 'Done. It will come back for revision in 3 days.' : 'Marked as not done.'); foot(); }
function foot() { const n = LESSONS.filter(l => isDone(l.id)).length; $('#foot').innerHTML = `<div class="bar" style="--c:var(--green)"><i style="width:${n / LESSONS.length * 100}%"></i></div><p>${n} of ${LESSONS.length} lessons done</p>`; }

/* ---------- tasks of one day ---------- */
function tasksFor(d) {
  const t = today(), out = [];
  const less = d < t ? Object.keys(st.done).filter(i => st.done[i] === d && LES[i]).concat(Object.keys(st.plan).filter(i => st.plan[i] === d && !isDone(i) && LES[i])) : Object.keys(st.plan).filter(i => st.plan[i] === d && LES[i]).concat(d === t ? Object.keys(st.done).filter(i => st.done[i] === d && st.plan[i] !== d && LES[i]) : []);
  less.forEach(i => out.push({ k: 'l', id: i, done: isDone(i), t: LES[i].t, href: '#/lesson/' + i, sub: `${SECTIONS[LES[i].s].n} · ${LES[i].min} min`, s: LES[i].s, late: d < t && !isDone(i) }));
  if (d >= t) revDue(d).forEach(i => out.push({ k: 'r', id: i, t: 'Revise: ' + LES[i].t, href: '#/lesson/' + i, sub: 'Read the formulas and redo the questions · 15 min', s: LES[i].s }));
  const f = (st.final || {})[d], x = (id, t, href, sub, s) => out.push({ k: 'x', id: d + id, done: !!st.extra[d + id], t, href, sub, s });
  if (f && f.test) x('t', 'Full test: ' + EXAMS[f.test], '#/tests', '3 hours in one sitting, then study your mistakes');
  if (f && f.rev) f.rev.forEach(s => x('v' + s, 'Revise section: ' + SECTIONS[s].n, '#/revise/' + s, 'Formula sheet, then 15 practice questions', s));
  if (f && f.light) x('z', 'Light day: read the formula sheet only', '#/revise', 'Keep your admit card and ID ready. Sleep early.');
  if (!f && d > (st.from || '') && d < (st.finalStart || st.exam) && parse(d).getDay() === 0) x('w', 'Weekly check: 20 mixed questions', '#/practice', 'Only from lessons you have finished · 40 min');
  return out;
}
const taskHtml = a => a.map(x => `<label class="task ${x.done ? 'done' : ''}"><input type="checkbox" data-task="${x.k}|${x.id}" ${x.done ? 'checked' : ''} aria-label="${esc(x.t)}"><span><a href="${x.href}">${esc(x.t)}</a><span class="soft">${x.late ? '<b style="color:var(--red)">Missed · </b>' : ''}${esc(x.sub)}</span></span></label>`).join('');
function bindTasks(after) {
  $$('[data-task]').forEach(e => e.onchange = () => {
    const [k, id] = e.dataset.task.split('|');
    if (k === 'l') setDone(id, e.checked); else if (k === 'r') { st.rev[id] = (st.rev[id] || 0) + 1; save(); toast('Revision ' + st.rev[id] + ' of 3 done.'); } else { if (e.checked) st.extra[id] = 1; else delete st.extra[id]; save(); }
    after();
  });
}

/* ---------- pages ---------- */
const pages = {};
pages[''] = () => {
  const s = status(), t = today(), T = tasksFor(t), first = !Object.keys(st.done).length;
  const seg = SEC.map(k => `<div ${col(k).replace('"--c', '"flex:' + AVG[k].toFixed(1) + ';--c')} title="${SECTIONS[k].n}: ${Math.round(secProg(k).p * 100)}% done"><i style="width:${secProg(k).p * 100}%"></i></div>`).join('');
  view.innerHTML = `<h1>Today, ${nice(t, { weekday: 'long', day: 'numeric', month: 'long' })}</h1>
  <div class="card hero"><div><div class="days">${Math.max(0, s.days)}</div><div>days to your exam<br>${nice(st.exam, { day: 'numeric', month: 'long', year: 'numeric' })}</div></div>
   <div><div class="marksline">You have covered about ${Math.round(s.marks)} of 100 marks</div><div class="seg">${seg}</div>
   <div class="legend">${SEC.map(k => `<span ${col(k)}><i></i>${SECTIONS[k].n} (${Math.round(AVG[k])})</span>`).join('')}</div>
   <p class="small soft">Width = average marks in the 2024, 2025 and 2026 papers. It fills up as you finish lessons.</p></div></div>
  ${s.days <= 0 ? '<div class="note">The exam date has passed. Set your next exam date in <a href="#/settings">Settings</a>.</div>' : ''}
  ${s.late.length ? `<div class="note bad"><b>${s.late.length} lesson${s.late.length > 1 ? 's are' : ' is'} behind schedule.</b> No problem. <button class="btn sm" id="re">Spread them over the coming days</button></div>` : ''}
  <div class="grid2"><div><div class="card"><h2>Do this today</h2>${T.length ? taskHtml(T) : `<p>${s.left.length ? 'Nothing is planned for today. Start the next lesson if you have time.' : 'All lessons are finished. Take a test or revise a weak section.'}</p>`}
   ${s.left.length ? `<p><a class="btn main" href="#/lesson/${(T.find(x => x.k === 'l' && !x.done) || { id: Plan.studyOrder(LESSONS).find(l => !isDone(l.id)).id }).id}">${first ? 'Start your first lesson' : 'Continue studying'}</a></p>` : ''}</div>
   ${first ? '<div class="card"><h2>How to use this desk</h2><ol><li>Open the lesson for today. Read it slowly with a pen in your hand.</li><li>If something is not clear, watch one video from that lesson.</li><li>Solve the questions at the end. Then press <b>Mark as done</b>.</li><li>The lesson comes back after 3, 10 and 30 days, so you do not forget it.</li><li>In the last weeks, take full tests and study your mistakes.</li></ol></div>' : ''}</div>
  <div><div class="card"><h2>How much is left</h2><p><b>${s.left.length}</b> lessons, about <b>${Math.round(s.mins / 60)} hours</b>.</p>${s.left.length && s.days > 0 ? `<p>To finish on time you need about <b>${hm(s.p.need)} a day</b> for lessons${s.p.tight ? `. You planned ${st.hours} h a day in total, so it is tight. Add time in <a href="#/settings">Settings</a>, or start with the sections that carry the most marks.` : `. Your plan of ${st.hours} h a day is enough.`}</p><p class="small soft">New lessons end on ${nice(add(st.finalStart, -1))}. After that: full tests and revision.</p>` : ''}</div>
   <div class="card"><h2>Sections</h2>${SEC.map(k => { const p = secProg(k); return `<p style="margin:.6em 0"><span class="row between small"><a href="#/learn/${k}">${SECTIONS[k].n}</a><span class="soft">${p.dn}/${p.n}</span></span><span class="bar" ${col(k)} style="display:block"><i ${col(k)}></i></span></p>`.replace(`<i ${col(k)}`, `<i style="width:${p.p * 100}%;background:var(--s${SECTIONS[k].c})"`); }).join('')}</div></div></div>`;
  bindTasks(route); const b = $('#re'); if (b) b.onclick = () => { replan('New plan ready.'); route(); };
};

let calM, calD;
pages.calendar = () => {
  const t = today(); calD = calD || t; calM = calM || calD.slice(0, 7);
  const f = parse(calM + '-01'), lead = (f.getDay() + 6) % 7, n = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate(); let g = '';
  for (let i = 0; i < lead; i++) g += '<span class="day void"></span>';
  for (let i = 1; i <= n; i++) {
    const d = calM + '-' + String(i).padStart(2, '0'), T = d <= st.exam ? tasksFor(d) : [], ex = d === st.exam, dn = T.filter(x => x.done).length;
    g += `<button class="day ${d < t ? 'past' : ''} ${d === t ? 'today' : ''} ${d === calD ? 'sel' : ''} ${ex ? 'exam' : ''}" data-d="${d}" aria-label="${nice(d)}, ${T.length} tasks, ${dn} done"><b>${i}</b>${ex ? '<span>EXAM DAY</span>' : T.slice(0, 3).map(x => `<span class="chip ${x.done ? 'done' : ''} ${x.late ? 'late' : ''}" ${x.s ? col(x.s) : 'style="--c:var(--hi)"'}>${esc(x.t)}</span>`).join('') + (T.length > 3 ? `<span class="soft">+${T.length - 3} more</span>` : '')}</button>`;
  }
  const T = tasksFor(calD), mins = st.mins[calD] || '', all = Object.values(st.mins).reduce((a, b) => a + +b, 0);
  let streak = 0, c = t; const active = d => +st.mins[d] > 0 || Object.values(st.done).includes(d); if (!active(c)) c = add(c, -1); while (active(c)) { streak++; c = add(c, -1); }
  view.innerHTML = `<div class="row between"><h1>Calendar</h1><div class="row"><button class="btn" id="pv" aria-label="Previous month">←</button><b style="min-width:9em;text-align:center">${f.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</b><button class="btn" id="nx" aria-label="Next month">→</button><button class="btn" id="td">Today</button></div></div>
  <p class="soft">Study streak: <b>${streak} day${streak === 1 ? '' : 's'}</b> · Total time noted: <b>${hm(all)}</b> · <button class="btn sm" id="re">Re-plan from today</button></p>
  <div class="grid2"><div><div class="cal">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(x => `<span class="dow">${x}</span>`).join('')}${g}</div>
  <div class="legend" style="margin-top:12px">${SEC.map(k => `<span ${col(k)}><i></i>${SECTIONS[k].n}</span>`).join('')}<span style="--c:var(--hi)"><i></i>Tests</span><span style="--c:var(--red)"><i></i>Missed</span></div></div>
  <div><div class="card"><h2>${nice(calD, { weekday: 'long', day: 'numeric', month: 'long' })}</h2>${calD === st.exam ? '<p><b>Exam day.</b> The gate allows you to sit 40 minutes before the start. Carry your admit card and original ID.</p>' : T.length ? taskHtml(T) : '<p class="soft">No tasks on this day.</p>'}
  <p><label class="small" for="mi">Minutes studied</label><br><input id="mi" class="inp" type="number" min="0" max="1440" value="${mins}" style="width:120px"></p><p><label class="small" for="nt">Your notes for this day</label><textarea id="nt" class="inp">${esc(st.notes[calD] || '')}</textarea></p></div></div></div>`;
  const mv = k => { const d = parse(calM + '-01'); d.setMonth(d.getMonth() + k); calM = iso(d).slice(0, 7); route(); };
  $('#pv').onclick = () => mv(-1); $('#nx').onclick = () => mv(1); $('#td').onclick = () => { calD = today(); calM = calD.slice(0, 7); route(); }; $('#re').onclick = () => { replan('New plan ready.'); route(); };
  $$('[data-d]').forEach(b => b.onclick = () => { calD = b.dataset.d; route(); const e = $(`[data-d="${calD}"]`); if (e) e.focus({ preventScroll: true }); });
  $('#mi').onchange = e => { const v = Math.max(0, Math.min(1440, +e.target.value || 0)); if (v) st.mins[calD] = v; else delete st.mins[calD]; save(); route(); };
  $('#nt').oninput = e => { if (e.target.value) st.notes[calD] = e.target.value; else delete st.notes[calD]; save(); };
  bindTasks(route);
};

const lrow = l => `<div class="lrow"><span class="tick ${isDone(l.id) ? 'y' : ''}" role="img" aria-label="${isDone(l.id) ? 'done' : 'not done'}">✓</span><a href="#/lesson/${l.id}">${esc(l.t)}</a><span class="small soft">${l.min} min</span></div>`;
pages.learn = s => {
  view.innerHTML = `<h1>Lessons</h1><p class="lead">The full GATE 2027 DA syllabus in ${LESSONS.length} lessons. Every lesson has a simple explanation, diagrams, examples, videos and questions.</p>
  ${SEC.map(k => `<section class="card" id="sec-${k}"><div class="row between"><h2>${SECTIONS[k].n}</h2><span class="tag" ${col(k)}>about ${Math.round(AVG[k])} marks</span></div>${LESSONS.filter(l => l.s === k).map(lrow).join('')}</section>`).join('')}`;
  if (s && $('#sec-' + s)) $('#sec-' + s).scrollIntoView();
};
const vid = v => { const [t, c] = VIDEOS[v], hi = /[\u0900-\u097F]|hindi/i.test(t) || /Gate Smashers|CodeWithHarry|5 Minutes/i.test(c); return `<a class="vid" href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener" data-v="${v}"><span class="th"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v}/mqdefault.jpg"></span><span class="vt"><b>${esc(t)}</b><br><span class="soft">${esc(c)}${hi ? ' · Hindi' : ''}</span></span></a>`; };
function bindVids() { if (!location.protocol.startsWith('http')) return; $$('[data-v]').forEach(a => a.onclick = e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const h = $('.th', a); h.classList.add('play'); h.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.v}?autoplay=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; }); }
const ncert = ([c, t]) => `<li><a href="https://ncert.nic.in/textbook/pdf/${c}.pdf" target="_blank" rel="noopener">${esc(t)}</a> (free PDF)</li>`;
pages.lesson = id => {
  const l = LES[id]; if (!l) return pages.learn();
  const o = LESSONS.filter(x => x.s === l.s), i = LESSONS.indexOf(l), p = LESSONS[i - 1], n = LESSONS[i + 1], dn = isDone(id);
  view.innerHTML = `<div class="reader"><article class="md"><div class="row">${tag(l.s)}<span class="small soft">${l.min} minutes with one video and the questions</span></div><h1 style="margin-top:8px">${esc(l.t)}</h1><p class="lead">${inline(l.why)}</p>${md(l.md)}
  <h2>Watch</h2><p class="soft small">One video is enough for most people. Watch more only if you are still stuck.</p><div class="grid3">${l.v.map(vid).join('')}</div>
  <h2>Read more</h2><ul>${l.ncert.map(ncert).join('')}${l.book.map(([b, c]) => { const x = BOOKS[b]; return `<li>${x[3] ? `<a href="${x[3]}" target="_blank" rel="noopener">${esc(x[0])}</a>` : `<b>${esc(x[0])}</b>`}, ${esc(x[1])}: ${esc(c)}</li>`; }).join('')}</ul>
  <h2>Check yourself</h2><div id="qs"></div>
  <div class="row between" style="margin-top:26px"><button class="btn ${dn ? 'ok' : 'main'}" id="dn">${dn ? '✓ Done. Click to undo' : 'Mark as done'}</button><span class="row">${p ? `<a class="btn" href="#/lesson/${p.id}">← ${esc(p.t.split(':')[0])}</a>` : ''}${n ? `<a class="btn" href="#/lesson/${n.id}">${esc(n.t.split(':')[0])} →</a>` : ''}</span></div></article>
  <aside class="toc"><b>${SECTIONS[l.s].n}</b>${o.map(x => `<a class="${x.id === id ? 'on' : ''}" href="#/lesson/${x.id}"><span>${isDone(x.id) ? '✓' : '○'}</span>${esc(x.t)}</a>`).join('')}</aside></div>`;
  l.q.forEach((q, j) => $('#qs').append(qCard(QBY[id + '.' + j], j + 1)));
  $('#dn').onclick = () => { setDone(id, !isDone(id)); const y = scrollY; route(); scrollTo(0, y); }; bindVids();
};

/* ---------- question card with instant feedback ---------- */
const TYPE = { mcq: 'One correct answer', msq: 'One or more correct answers', nat: 'Type a number' };
const num = v => { const s = String(v).trim().replace(/−/g, '-').replace(/^(-?\d*),(\d+)$/, '$1.$2'); return s === '' || !/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? null : +s; };
const isRight = (q, a) => q.t === 'mcq' ? a === q.a[0] : q.t === 'msq' ? !!a && a.length === q.a.length && q.a.every(x => a.includes(x)) : a != null && Math.abs(a - q.a) <= q.tol + 1e-9;
const ansText = q => q.t === 'nat' ? String(q.a) : q.a.map(i => 'ABCD'[i]).join(', ');
function record(q, ok) { st.tried[q.id] = ok ? 1 : 0; if (ok) delete st.wrong[q.id]; else st.wrong[q.id] = today(); save(); }
function qCard(q, n, done) {
  const e = document.createElement('div'); e.className = 'q'; let sel = [], locked = false;
  e.innerHTML = `<div class="qh"><b>Question ${n}</b><span>${q.m} mark${q.m > 1 ? 's' : ''}</span><span>${TYPE[q.t]}</span></div><div class="md">${md(q.q)}</div><div class="os">${q.t === 'nat' ? '<input class="nat" inputmode="decimal" aria-label="Your answer" placeholder="Your answer">' : q.o.map((o, i) => `<button class="opt" data-i="${i}" aria-pressed="false"><b>${'ABCD'[i]}</b><span>${inline(o)}</span></button>`).join('')}</div><div class="row"><button class="btn sm main ck">Check</button></div><div class="fb" aria-live="polite"></div>`;
  $$('.opt', e).forEach(b => b.onclick = () => { if (locked) return; const i = +b.dataset.i; sel = q.t === 'mcq' ? [i] : sel.includes(i) ? sel.filter(x => x !== i) : [...sel, i]; $$('.opt', e).forEach((x, j) => { x.classList.toggle('sel', sel.includes(j)); x.setAttribute('aria-pressed', sel.includes(j)); }); });
  const go = () => {
    if (locked) return; const a = q.t === 'nat' ? num($('.nat', e).value) : q.t === 'mcq' ? sel[0] : sel;
    if (a == null || (q.t === 'msq' && !sel.length)) return toast(q.t === 'nat' ? 'Type a number first, like 0.25' : 'Choose an answer first.');
    locked = true; const ok = isRight(q, a); record(q, ok); mark(e, q, a);
    $('.ck', e).remove(); $('.fb', e).innerHTML = `<div class="note ${ok ? 'good' : 'bad'}"><b>${ok ? 'Correct.' : 'Not correct. The answer is ' + ansText(q) + '.'}</b> ${inline(q.e)}</div>`; if (done) done(ok);
  };
  $('.ck', e).onclick = go; if (q.t === 'nat') $('.nat', e).onkeydown = x => { if (x.key === 'Enter') go(); };
  return e;
}
function mark(e, q, a) { $$('.opt', e).forEach((b, i) => { const y = q.a.includes(i), s = Array.isArray(a) ? a.includes(i) : a === i; b.classList.remove('sel'); if (y) b.classList.add('right'); else if (s) b.classList.add('wrong'); b.disabled = true; }); const n = $('.nat', e); if (n) n.disabled = true; }

/* ---------- practice ---------- */
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
pages.practice = () => {
  const w = Object.keys(st.wrong).filter(i => QBY[i]);
  view.innerHTML = `<h1>Practice</h1><p class="lead">Choose questions, answer, and read the solution at once. Wrong answers are saved in your mistake book.</p>
  <div class="card"><div class="row"><label>From <select id="ps" class="inp"><option value="done">Lessons I have finished</option><option value="all">All sections</option>${SEC.map(k => `<option value="${k}">${SECTIONS[k].n}</option>`).join('')}</select></label><label>How many <select id="pn" class="inp"><option>10</option><option selected>20</option><option>30</option></select></label><button class="btn main" id="go">Start practice</button></div></div>
  <div class="card"><div class="row between"><h2>Mistake book</h2>${w.length ? '<button class="btn" id="gw">Practise my mistakes</button>' : ''}</div><p>${w.length ? `You have <b>${w.length}</b> question${w.length > 1 ? 's' : ''} to fix. A question leaves this list when you answer it correctly.` : 'Empty for now. Questions you get wrong will appear here.'}</p>
  ${SEC.map(k => { const c = w.filter(i => QBY[i].s === k).length; return c ? `<span class="tag" ${col(k)} >${SECTIONS[k].n}: ${c}</span> ` : ''; }).join('')}</div><div id="pq"></div>`;
  if (!Object.keys(st.done).length) $('#ps').value = 'all';
  const run = list => {
    if (!list.length) return toast('No questions here yet. Finish a lesson first, or choose a section.');
    let i = 0, ok = 0; const box = $('#pq');
    const next = () => {
      if (i >= list.length) { box.innerHTML = `<div class="card"><h2>${ok} of ${list.length} correct</h2><p>${ok / list.length >= .8 ? 'Very good. This part is strong.' : ok / list.length >= .5 ? 'Good start. Read the solutions of the wrong ones again tomorrow.' : 'Go back to the lessons of the questions you missed, then try again.'}</p></div>`; return; }
      const q = list[i++]; box.innerHTML = `<p class="soft">${i} of ${list.length} · ${SECTIONS[q.s].n}</p>`;
      box.append(qCard(q, i, y => { ok += y; const r = document.createElement('div'); r.className = 'row'; r.innerHTML = `<button class="btn main">${i < list.length ? 'Next question' : 'See result'}</button>${q.l ? `<a class="btn" href="#/lesson/${q.l}">Open the lesson</a>` : ''}`; r.firstChild.onclick = next; box.append(r); r.firstChild.focus({ preventScroll: true }); })); box.scrollIntoView();
    }; next();
  };
  $('#go').onclick = () => { const v = $('#ps').value; run(shuffle(BANK.filter(q => v === 'all' || (v === 'done' ? isDone(q.l) : q.s === v))).slice(0, +$('#pn').value)); };
  if ($('#gw')) $('#gw').onclick = () => run(shuffle(w.map(i => QBY[i])));
};

/* ---------- tests ---------- */
function mixIds() { // same pattern as the real paper: 5+5 aptitude, 25 one-mark, 30 two-mark
  const want = { 1: { GA: 5, PS: 4, LA: 3, CO: 2, PD: 4, DB: 4, ML: 4, AI: 4 }, 2: { GA: 5, PS: 6, LA: 4, CO: 2, PD: 6, DB: 4, ML: 5, AI: 3 } }, out = [];
  for (const [m, ss] of [[1, ['GA']], [2, ['GA']], [1, SEC.filter(s => s !== 'GA')], [2, SEC.filter(s => s !== 'GA')]]) for (const s of ss) {
    const a = shuffle(BANK.filter(q => q.s === s && q.m === m && !out.includes(q.id))), b = shuffle(BANK.filter(q => q.s === s && q.m !== m && !out.includes(q.id)));
    out.push(...[...a, ...b].slice(0, want[m][s]).map(q => q.id));
  }
  return out;
}
function paperQs(y) { const p = PAPERS[y]; return p.k.split(' ').map((k, i) => { const q = { id: 'p' + y + '.' + i, s: i < 10 ? 'GA' : p.s[i - 10], m: i < 5 || (i > 9 && i < 35) ? 1 : 2, ext: true, o: ['', '', '', ''], e: '' }; if (k === '*') return { ...q, t: 'nat', all: true, a: 0, tol: 0 }; if (k[0] === '+') return { ...q, t: 'msq', a: [...k.slice(1)].map(c => 'ABCD'.indexOf(c)) }; if (k.includes(':')) { const [a, b] = k.split(':').map(Number); return { ...q, t: 'nat', a: +((a + b) / 2).toFixed(4), tol: (b - a) / 2, rng: a === b ? '' + a : a + ' to ' + b }; } return { ...q, t: 'mcq', a: ['ABCD'.indexOf(k)] }; }); }
const examQs = r => r.kind[0] === 'p' ? paperQs(+r.kind.slice(1)) : r.kind === 'mock1' ? MOCK1.map((q, i) => ({ ...q, id: 'mock1.' + i })) : r.ids.map((i, n) => ({ ...QBY[i], m: n < 5 || (n > 9 && n < 35) ? 1 : 2 }));
const got = a => Array.isArray(a) ? a.length > 0 : a != null;
function scoreOf(Q, ans) {
  let sc = 0, neg = 0, r = 0, w = 0; const by = {};
  Q.forEach((q, i) => { const a = ans[i], b = by[q.s] = by[q.s] || { got: 0, max: 0 }; b.max += q.m; let x = 0; if (q.all) { x = q.m; r++; } else if (got(a)) { if (isRight(q, a)) { x = q.m; r++; } else { w++; if (q.t === 'mcq') { x = -q.m / 3; neg -= x; } } } sc += x; b.got += x; });
  return { sc, neg, r, w, skip: Q.length - r - w, by };
}
pages.tests = () => {
  const row = (k, d, extra = '') => { const last = st.tests.filter(t => t.kind === k); return `<div class="card"><div class="row between"><h2>${EXAMS[k]}</h2>${last.length ? `<span class="tag" style="--c:var(--green)">Best ${Math.max(...last.map(t => t.sc)).toFixed(2)}</span>` : ''}</div><p>${d}</p><div class="row"><button class="btn main" data-ex="${k}">Start (3 hours)</button>${extra}</div></div>`; };
  const pl = y => `<a class="btn" href="${PAPERS[y].pdf}" target="_blank" rel="noopener">Question paper (PDF)</a><a class="btn" href="${PAPERS[y].key}" target="_blank" rel="noopener">Official key</a>`;
  view.innerHTML = `<h1>Mock tests</h1><p class="lead">65 questions, 100 marks, 3 hours, real GATE marking. Sit alone, keep your phone away and use only the calculator on the screen.</p>
  ${st.run ? `<div class="note"><b>You have an unfinished test:</b> ${EXAMS[st.run.kind]}. <button class="btn sm main" id="cont">Continue</button> <button class="btn sm" id="drop">Delete it</button></div>` : ''}
  ${row('mock1', 'New questions, written in the GATE style. Full solutions after you submit.')}${row('mix', 'A new paper every time, built from the lesson questions with the same marks pattern. Take it as often as you like.')}
  <h2 style="margin-top:30px">Official past papers</h2><p class="soft">These are the best practice you can get. Open the PDF in one window and fill in your answers here. You get your score from the official answer key.</p>
  ${row('p2024', 'The first DA paper. Question 59 gives marks to everyone, as in the official key.', pl(2024))}${row('p2025', 'More algebra and calculus.', pl(2025))}${row('p2026', 'The latest paper. Keep it for the last week.', pl(2026))}
  <p>Also try the <a href="https://gate2027.iitm.ac.in/mock_test_links" target="_blank" rel="noopener">official GATE 2027 mock screen</a> once, to learn the real buttons and calculator.</p>
  <div class="card"><h2>Your results</h2>${st.tests.length ? `<div class="tw"><table><thead><tr><th>Date</th><th>Test</th><th>Marks</th><th>Right / wrong / skipped</th><th></th></tr></thead><tbody>${st.tests.map((t, i) => `<tr><td>${nice(t.date)}</td><td>${EXAMS[t.kind]}</td><td><b>${t.sc.toFixed(2)}</b></td><td>${t.r} / ${t.w} / ${t.skip}</td><td><a href="#/result/${i}">Review</a></td></tr>`).reverse().join('')}</tbody></table></div>` : '<p class="soft">No tests yet. Take the first one after you finish about half of the lessons.</p>'}</div>`;
  $$('[data-ex]').forEach(b => b.onclick = () => { if (st.run && !confirm('This will delete your unfinished test. Start a new one?')) return; const k = b.dataset.ex; st.run = { kind: k, ids: k === 'mix' ? mixIds() : null, ans: {}, flag: {}, seen: { 0: 1 }, cur: 0, left: 10800 }; save(); exam(); });
  if ($('#cont')) { $('#cont').onclick = exam; $('#drop').onclick = () => { if (confirm('Delete the unfinished test?')) { st.run = null; save(); route(); } }; }
};
let tick;
function exam() {
  const r = st.run, Q = examQs(r), ext = r.kind[0] === 'p', y = r.kind.slice(1), e = document.createElement('div'); e.id = 'exam'; $('#exam') && $('#exam').remove(); document.body.append(e); document.body.style.overflow = 'hidden';
  e.innerHTML = `<header><b>${EXAMS[r.kind]}</b><span class="row"><button class="btn sm" id="cb">Calculator</button>${ext ? `<a class="btn sm" target="_blank" rel="noopener" href="${PAPERS[y].pdf}">Open question paper</a>` : ''}<span class="clock" id="ck" role="timer"></span><button class="btn sm" id="ps">Save and leave</button></span></header><div class="body" id="qb" tabindex="-1"></div><aside><div id="pl"></div><div class="key"><span><i class="ans"></i>Answered</span><span><i class="seen"></i>Seen, not answered</span><span><i class="mark"></i>Marked for review</span></div><p><button class="btn main" id="sb" style="width:100%">Submit test</button></p></aside><footer><button class="btn main" id="nx">Save and next</button><button class="btn" id="mk">Mark for review</button><button class="btn" id="cl">Clear answer</button><button class="btn" id="pv">Previous</button></footer>`;
  const pal = () => $('#pl').innerHTML = [['Aptitude', 0, 10], ['Data Science and AI', 10, 65]].map(([t, a, b]) => `<b class="small">${t}</b><div class="pal">${Q.slice(a, b).map((q, k) => { const i = a + k; return `<button data-g="${i}" class="${r.flag[i] ? 'mark' : got(r.ans[i]) ? 'ans' : r.seen[i] ? 'seen' : ''} ${i === r.cur ? 'cur' : ''}" aria-label="Question ${i + 1}">${i + 1}</button>`; }).join('')}</div>`).join('');
  const show = () => {
    const i = r.cur, q = Q[i], a = r.ans[i]; r.seen[i] = 1;
    $('#qb').innerHTML = `<div class="q"><div class="qh"><b>Question ${i + 1}</b><span>${q.m} mark${q.m > 1 ? 's' : ''}</span><span>${TYPE[q.t]}</span><span>${q.t === 'mcq' ? `Wrong: −${q.m === 1 ? '1/3' : '2/3'}` : 'No negative marks'}</span></div>${ext ? `<p>Read question <b>${i + 1}</b> in the question paper PDF and put your answer here.</p>` : `<div class="md">${md(q.q)}</div>`}${q.t === 'nat' ? `<input class="nat" inputmode="decimal" aria-label="Your answer" value="${a ?? ''}" placeholder="Your answer">` : q.o.map((o, j) => `<button class="opt ${q.t === 'mcq' ? (a === j ? 'sel' : '') : (a || []).includes(j) ? 'sel' : ''}" data-i="${j}"><b>${'ABCD'[j]}</b><span>${ext ? 'Option ' + 'ABCD'[j] : inline(o)}</span></button>`).join('')}</div>`;
    $$('.opt', $('#qb')).forEach(b => b.onclick = () => { const j = +b.dataset.i; if (q.t === 'mcq') r.ans[i] = j; else { const s = r.ans[i] || []; r.ans[i] = s.includes(j) ? s.filter(x => x !== j) : [...s, j]; } save(); show(); });
    const n = $('.nat', $('#qb')); if (n) n.oninput = () => { const v = num(n.value); if (v == null) delete r.ans[i]; else r.ans[i] = v; save(); pal(); };
    pal(); $('#qb').scrollTop = 0;
  };
  const go = i => { r.cur = Math.max(0, Math.min(64, i)); save(); show(); };
  const close = () => { clearInterval(tick); e.remove(); document.body.style.overflow = ''; if ($('#calc')) $('#calc').remove(); };
  const finish = () => { const s = scoreOf(Q, r.ans); if (!ext) Q.forEach((q, i) => { if (got(r.ans[i])) record(q, isRight(q, r.ans[i])); }); st.tests.push({ kind: r.kind, ids: r.ids, ans: r.ans, date: today(), used: 10800 - r.left, ...s }); st.run = null; save(); close(); location.hash = '#/result/' + (st.tests.length - 1); };
  $('#pl').onclick = x => { const g = x.target.dataset.g; if (g != null) go(+g); };
  $('#nx').onclick = () => { delete r.flag[r.cur]; go(r.cur + 1); }; $('#pv').onclick = () => go(r.cur - 1);
  $('#mk').onclick = () => { if (r.flag[r.cur]) delete r.flag[r.cur]; else r.flag[r.cur] = 1; go(r.cur + 1); }; $('#cl').onclick = () => { delete r.ans[r.cur]; save(); show(); };
  $('#ps').onclick = () => { save(); close(); route(); }; $('#cb').onclick = calc;
  $('#sb').onclick = () => { const n = Q.filter((q, i) => got(r.ans[i])).length; if (confirm(`You answered ${n} of 65 questions. Submit now?`)) finish(); };
  const draw = () => { const l = Math.max(0, Math.ceil(r.left)), c = $('#ck'); c.textContent = [l / 3600, l / 60 % 60, l % 60].map(x => String(Math.floor(x)).padStart(2, '0')).join(':'); c.classList.toggle('low', l < 600); };
  let last = Date.now(), k = 0; clearInterval(tick);
  tick = setInterval(() => { const n = Date.now(); r.left -= (n - last) / 1000; last = n; draw(); if (++k % 5 === 0) save(); if (r.left <= 0) { r.left = 0; toast('Time is over. Your test was submitted.'); finish(); } }, 1000);
  draw(); show();
}
function calcEval(s) { // small parser, no eval
  const t = s.replace(/π/g, '(pi)').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').match(/\d+\.?\d*(?:E[-+]?\d+)?|\.\d+|[a-z]+|[-+*/^()!%]/g) || []; let i = 0;
  const F = { sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, exp: Math.exp }, fac = n => n < 0 || n % 1 || n > 170 ? NaN : n < 2 ? 1 : n * fac(n - 1);
  const expr = () => { let v = term(); while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + term() : v - term(); return v; };
  const term = () => { let v = un(); while (t[i] === '*' || t[i] === '/') v = t[i++] === '*' ? v * un() : v / un(); return v; };
  const un = () => t[i] === '-' ? (i++, -un()) : t[i] === '+' ? (i++, un()) : pow();
  const pow = () => { let v = atom(); while (t[i] === '!' || t[i] === '%') v = t[i++] === '!' ? fac(v) : v / 100; return t[i] === '^' ? (i++, v ** un()) : v; };
  const atom = () => { const x = t[i++]; if (x === '(') { const v = expr(); if (t[i++] !== ')') throw 0; return v; } if (x === 'pi') return Math.PI; if (x === 'e') return Math.E; if (F[x]) { if (t[i++] !== '(') throw 0; const v = expr(); if (t[i++] !== ')') throw 0; return F[x](v); } if (x == null || isNaN(x)) throw 0; return +x; };
  const v = expr(); if (i < t.length || !isFinite(v)) throw 0; return v;
}
function calc() {
  if ($('#calc')) return $('#calc').remove(); const c = document.createElement('div'); c.id = 'calc';
  c.innerHTML = `<div class="row between"><b class="small">Calculator (angles in radians)</b><button class="btn sm" id="cx" aria-label="Close calculator">✕</button></div><input aria-label="Calculation" value=""><div class="k">${['sin(', 'cos(', 'tan(', 'ln(', 'log(', 'sqrt(', '^', '(', ')', '!', '7', '8', '9', '÷', 'C', '4', '5', '6', '×', '⌫', '1', '2', '3', '−', 'π', '0', '.', 'e', '+', '='].map(k => `<button>${k}</button>`).join('')}</div>`;
  document.body.append(c); const n = $('input', c); $('#cx').onclick = () => c.remove(); const eq = () => { try { n.value = String(+calcEval(n.value).toPrecision(10)); } catch (e) { toast('Check the calculation.'); } };
  $('.k', c).onclick = e => { const k = e.target.tagName === 'BUTTON' && e.target.textContent; if (!k) return; if (k === '=') eq(); else if (k === 'C') n.value = ''; else if (k === '⌫') n.value = n.value.slice(0, -1); else n.value += k; }; n.onkeydown = e => { if (e.key === 'Enter') eq(); }; n.focus();
}
pages.result = i => {
  const r = st.tests[i]; if (!r) return pages.tests(); const Q = examQs(r), ext = r.kind[0] === 'p';
  const weak = Object.entries(r.by).sort((a, b) => (b[1].max - b[1].got) - (a[1].max - a[1].got)).slice(0, 2).map(x => x[0]);
  view.innerHTML = `<h1>${EXAMS[r.kind]}</h1><p class="soft">${nice(r.date)} · time used ${hm(r.used / 60)}</p><div class="card hero"><div><div class="days">${r.sc.toFixed(2)}</div><div>marks out of 100</div></div><div><p><b>${r.r}</b> right, <b>${r.w}</b> wrong, <b>${r.skip}</b> skipped. You lost <b>${r.neg.toFixed(2)}</b> marks to negative marking.</p><p>Most marks are waiting in <b>${weak.map(s => SECTIONS[s].n).join('</b> and <b>')}</b>. Revise these next.</p></div></div>
  <div class="card"><h2>Marks by section</h2>${SEC.filter(s => r.by[s]).map(s => `<p style="margin:.6em 0"><span class="row between small"><a href="#/learn/${s}">${SECTIONS[s].n}</a><span>${r.by[s].got.toFixed(2)} of ${r.by[s].max}</span></span><span class="bar" style="display:block"><i style="width:${Math.max(0, r.by[s].got / r.by[s].max * 100)}%;background:var(--s${SECTIONS[s].c})"></i></span></p>`).join('')}</div>
  <h2 style="margin-top:28px">Every question</h2>${ext ? `<p>Open the <a href="${PAPERS[r.kind.slice(1)].pdf}" target="_blank" rel="noopener">question paper</a> to read the questions. Try each wrong one again before you search for a solution. <a href="https://www.youtube.com/playlist?list=PLEBuowGoCtr0kqyoZmi3zCcaz69jssOQm" target="_blank" rel="noopener">Video solutions</a> can help.</p><div class="tw"><table><thead><tr><th>Question</th><th>Section</th><th>Your answer</th><th>Correct</th><th>Result</th></tr></thead><tbody>${Q.map((q, j) => { const a = r.ans[j]; return `<tr><td>${j + 1}</td><td>${SECTIONS[q.s].n}</td><td>${!got(a) ? '–' : q.t === 'nat' ? a : [].concat(a).sort().map(x => 'ABCD'[x]).join(', ')}</td><td>${q.all ? 'Marks to all' : q.rng || ansText(q)}</td><td>${q.all || (got(a) && isRight(q, a)) ? '<b style="color:var(--green)">Right</b>' : got(a) ? '<b style="color:var(--red)">Wrong</b>' : 'Skipped'}</td></tr>`; }).join('')}</tbody></table></div>` : '<div id="rv"></div>'}`;
  if (!ext) Q.forEach((q, j) => { const a = r.ans[j], ok = got(a) && isRight(q, a), d = document.createElement('div'); d.className = 'q'; d.innerHTML = `<div class="qh"><b>Question ${j + 1}</b>${tag(q.s)}<span>${q.m} mark${q.m > 1 ? 's' : ''}</span></div><div class="md">${md(q.q)}</div>${q.o.map((o, k) => `<button class="opt"><b>${'ABCD'[k]}</b><span>${inline(o)}</span></button>`).join('')}<div class="note ${ok ? 'good' : got(a) ? 'bad' : ''}"><b>${ok ? 'Right.' : got(a) ? 'Wrong.' : 'Skipped.'} Answer: ${ansText(q)}.</b>${q.t === 'nat' && got(a) ? ` You wrote ${a}.` : ''} ${inline(q.e)}</div>`; mark(d, q, a); $('#rv').append(d); });
};

/* ---------- formula sheet: tables, display formulas and mistakes from every lesson ---------- */
function gist(src) {
  const L = src.split('\n'), out = []; let i = 0;
  while (i < L.length) {
    if (L[i].startsWith(':::mistake')) { while (L[i] !== ':::') out.push(L[i++]); out.push(':::', ''); i++; }
    else if (L[i].startsWith(':::')) { while (L[i] !== ':::') i++; i++; }
    else if (L[i].startsWith('~~~')) { i++; while (!L[i].startsWith('~~~')) i++; i++; }
    else if (L[i].startsWith('|')) { while (i < L.length && L[i].startsWith('|')) out.push(L[i++]); out.push(''); }
    else if (/^\$\$/.test(L[i]) || (/^- /.test(L[i]) && /\$|\*\*/.test(L[i]))) out.push(L[i++], ...(/^- /.test(L[i] || '') ? [] : ['']));
    else i++;
  }
  return out.join('\n');
}
pages.revise = s => {
  const cur = SECTIONS[s] ? s : 'PS';
  view.innerHTML = `<h1>Formula sheet</h1><p class="lead">Only the rules, tables and common mistakes from the lessons. Read one section in 15 minutes.</p><div class="row noprint">${SEC.map(k => `<a class="btn sm ${k === cur ? 'main' : ''}" href="#/revise/${k}">${SECTIONS[k].n}</a>`).join('')}<button class="btn sm" id="pr">Print this section</button></div>
  ${LESSONS.filter(l => l.s === cur).map(l => `<section class="card md"><h2 style="margin-top:0"><a href="#/lesson/${l.id}" style="color:inherit;text-decoration:none">${esc(l.t)}</a></h2>${md(gist(l.md))}</section>`).join('')}`;
  $('#pr').onclick = () => print();
};
pages.books = () => {
  const nc = {}; LESSONS.forEach(l => l.ncert.forEach(([c, t]) => (nc[c] = nc[c] || { t, s: new Set() }).s.add(l.s)));
  view.innerHTML = `<h1>Books and videos</h1><p class="lead">The lessons on this site come first. Use these when you want one more explanation. You do not need all of them.</p>
  <div class="card"><h2>NCERT chapters (free, official PDFs)</h2><p class="soft">Start here if a topic feels too hard. The language is simple and there are many solved examples.</p><ul>${Object.entries(nc).sort((a, b) => a[1].t.localeCompare(b[1].t, 'en', { numeric: true })).map(([c, x]) => ncert([c, x.t]).replace('</li>', ` ${[...x.s].map(tag).join(' ')}</li>`)).join('')}</ul></div>
  <div class="card"><h2>Books</h2><div class="tw"><table><thead><tr><th>Section</th><th>Book</th><th>How to use it</th></tr></thead><tbody>${Object.values(BOOKS).sort((a, b) => SEC.indexOf(a[2]) - SEC.indexOf(b[2])).map(b => `<tr><td>${tag(b[2])}</td><td>${b[3] ? `<a href="${b[3]}" target="_blank" rel="noopener">${esc(b[0])}</a>` : `<b>${esc(b[0])}</b>`}<br><span class="soft small">${esc(b[1])}</span></td><td>${esc(b[4])}</td></tr>`).join('')}</tbody></table></div><p class="small soft">Books without a link are not free. Try your college library first.</p></div>
  <div class="card"><h2>YouTube series</h2><div class="tw"><table><thead><tr><th>Section</th><th>Series</th><th>Language</th></tr></thead><tbody>${PLAYLISTS.map(p => `<tr><td>${tag(p[0])}</td><td><a href="https://www.youtube.com/playlist?list=${p[4]}" target="_blank" rel="noopener">${esc(p[1])}</a><br><span class="soft small">${esc(p[2])}</span></td><td>${p[3]}</td></tr>`).join('')}</tbody></table></div></div>`;
};
pages.exam = () => {
  view.innerHTML = `<h1>About the exam</h1><p class="lead">Facts from the GATE 2027 information brochure and website of IIT Madras, checked on 29 December 2026.</p>
  <div class="grid2"><div><div class="card md"><h2 style="margin-top:0">Pattern</h2>${md(`| | |
|---|---|
| Time | 3 hours, on a computer |
| Questions | 65 questions, 100 marks |
| General Aptitude | 10 questions, 15 marks (5 × 1 + 5 × 2) |
| Data Science and AI | 55 questions, 85 marks (25 × 1 + 30 × 2) |
| Calculator | Only the one on the screen |

| Type | Correct answers | Wrong answer |
|---|---|---|
| MCQ | Exactly one of four | −1/3 for 1 mark, −2/3 for 2 marks |
| MSQ | One or more of four. You must choose all of them and nothing else | 0 |
| NAT | Type a number | 0 |

There are no part marks in any type.`)}</div>
  <div class="card md"><h2 style="margin-top:0">Where the marks come from</h2><p>Counted question by question from the three official DA papers. Some questions touch two sections, so other lists can differ by a few marks.</p><div class="tw"><table><thead><tr><th>Section</th><th>2024</th><th>2025</th><th>2026</th><th>Average</th></tr></thead><tbody>${SEC.map(s => `<tr><td>${SECTIONS[s].n}</td>${[2024, 2025, 2026].map(y => `<td>${WEIGHT[y][s]}</td>`).join('')}<td><b>${AVG[s].toFixed(1)}</b></td></tr>`).join('')}</tbody></table></div></div>
  <div class="card md"><h2 style="margin-top:0">Plan for the 3 hours</h2>${md(`1. **First 20 minutes:** General Aptitude. 15 marks, and mostly quick.
2. **Next 100 minutes:** go through all subject questions once. Do the ones you know. Mark the long ones for review.
3. **Next 45 minutes:** return to the marked questions.
4. **Last 15 minutes:** never leave MSQ and NAT empty, because a wrong answer costs nothing.

For an MCQ, guess only when you can remove at least one or two options. With 4 options left, a blind guess gains nothing on average. With 2 left, a guess gains on average.`)}</div></div>
  <div><div class="card"><h2>Dates for GATE 2027</h2><ul><li><b>4 January 2027:</b> city allotment notice</li><li><b>Admit card:</b> date not announced yet</li><li><b>14 February 2027 (Sunday):</b> DA paper. DA1 is 9:30 am to 12:30 pm, DA2 is 2:30 pm to 5:30 pm. You write only one. The schedule is marked tentative, so trust your admit card.</li><li><b>19 March 2027:</b> results</li></ul><p class="note">Registration for GATE 2027 is closed. If you did not register, set your exam date to February 2028 in <a href="#/settings">Settings</a> and the plan will spread out.</p></div>
  <div class="card"><h2>On the exam day</h2><ul><li>You can take your seat 40 minutes before the start.</li><li>Login opens 20 minutes before the start.</li><li>You cannot log in later than 15 minutes after the start.</li><li>You cannot leave before the end.</li><li>No watch, phone, calculator or paper. A scribble pad is given.</li></ul></div>
  <div class="card"><h2>Official links</h2><ul><li><a href="https://gate2027.iitm.ac.in/" target="_blank" rel="noopener">GATE 2027 website</a></li><li><a href="https://goaps.iitm.ac.in/login" target="_blank" rel="noopener">Application login (GOAPS)</a></li><li><a href="https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/DA_GATE2027_Syllabus.pdf" target="_blank" rel="noopener">DA syllabus PDF</a></li><li><a href="https://gate2027.iitm.ac.in/static/doc/IB/GATE2027-IB.pdf" target="_blank" rel="noopener">Information brochure</a></li><li><a href="https://gate2024.iisc.ac.in/wp-content/uploads/2023/11/GATE2024DASampleQuestionPaperFinal.pdf" target="_blank" rel="noopener">Official DA sample paper (2024)</a></li></ul></div></div></div>`;
};
pages.settings = () => {
  view.innerHTML = `<h1>Settings</h1><div class="card"><h2>Your plan</h2><p><label>Exam date<br><input id="ex" class="inp" type="date" value="${st.exam}" min="${today()}"></label></p><p class="row"><button class="btn sm" data-e="2027-02-14">GATE 2027 DA: 14 Feb 2027</button><button class="btn sm" data-e="2028-02-13">GATE 2028: about Feb 2028 (date not announced)</button></p>
  <p><label>Hours you can study each day<br><input id="hr" class="inp" type="number" min="0.5" max="14" step="0.5" value="${st.hours}"></label></p><button class="btn main" id="sv">Save and make a new plan</button><p class="small soft">Finished lessons stay finished. Only the remaining lessons are moved.</p></div>
  <div class="card"><h2>Colours</h2><button class="btn" id="th">Switch to ${st.theme === 'dark' ? 'light' : 'dark'} mode</button></div>
  <div class="card"><h2>Backup</h2><p>Your progress is saved only in this browser. Export a copy once a week, and before you clear browser data or change computer.</p><div class="row"><button class="btn" id="xp">Export my progress</button><label class="btn">Import a backup<input type="file" id="im" accept=".json,application/json" hidden></label><button class="btn" id="rs" style="color:var(--red)">Delete all progress</button></div></div>`;
  $$('[data-e]').forEach(b => b.onclick = () => $('#ex').value = b.dataset.e);
  $('#sv').onclick = () => { const d = $('#ex').value, h = +$('#hr').value; if (!d || d <= today()) return toast('Choose an exam date in the future.'); if (!(h >= .5 && h <= 14)) return toast('Hours must be between 0.5 and 14.'); st.exam = d; st.hours = h; calD = calM = null; replan('New plan ready.'); location.hash = '#/'; };
  $('#th').onclick = () => { st.theme = st.theme === 'dark' ? 'light' : 'dark'; save(); document.documentElement.dataset.theme = st.theme; route(); };
  $('#xp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(st)], { type: 'application/json' })); a.download = 'gate-da-progress-' + today() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $('#im').onchange = async e => { try { const o = JSON.parse(await e.target.files[0].text()); if (o.v !== 1 || typeof o.done !== 'object' || !o.exam) throw 0; if (!confirm('Replace the progress in this browser with the backup?')) return; st = Object.assign(fresh(), o); if (!st.plan) replan(); save(); start(); toast('Backup loaded.'); } catch (x) { toast('This file is not a backup from this site.'); } };
  $('#rs').onclick = () => { if (confirm('Delete all lessons, tests and notes from this browser? This cannot be undone.')) { st = fresh(); replan(); start(); location.hash = '#/'; } };
};

/* ---------- start ---------- */
let lastHash = null;
function route() {
  const [, p = '', a] = location.hash.replace(/^#/, '').split('/'), same = lastHash === location.hash, y = scrollY; lastHash = location.hash;
  $('#side').classList.remove('open'); (pages[p] || pages[''])(a); foot();
  const nav = { lesson: 'learn', result: 'tests' }[p] || p; $$('#side nav a').forEach(x => { const on = x.getAttribute('href') === '#/' + nav; x.classList.toggle('on', on); if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
  const h = $('h1', view); document.title = (h ? h.textContent + ' · ' : '') + 'GATE DA Study Desk';
  if (same) scrollTo(0, y); else if (!(p === 'learn' && a)) { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 0); document.documentElement.style.scrollBehavior = ''; }
}
function start() { document.documentElement.dataset.theme = st.theme; lastHash = null; route(); }
$('#menu').onclick = e => { e.stopPropagation(); $('#side').classList.toggle('open'); };
document.addEventListener('click', e => { if (!$('#side').contains(e.target)) $('#side').classList.remove('open'); });
window.addEventListener('hashchange', route);
window.__desk = { calcEval, scoreOf, paperQs, mixIds, isRight, num, md, gist, MOCK1, exam };
start();
})();
