// Planner, scoring and review schedule. Everything is worked out from the session log, so there is one source of truth.
(function (N) {
'use strict';
const { SUBS, idOf } = N, KEYS = Object.keys(SUBS), DAY = 864e5, pad = n => String(n).padStart(2, '0');
const dkey = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const date = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const days = (a, b) => Math.round((date(b) - date(a)) / DAY);
const plus = (k, n) => { const d = date(k); d.setDate(d.getDate() + n); return dkey(d); };
const DEF = { exam: '2027-05-02', school: '2027-01-25', minBreak: 150, minSchool: 45, name: '', last: null, check: {}, at: 0 };
// CEM's posted schedule for the April–May 2027 cycle.
const DATES = ['2027-04-10', '2027-04-11', '2027-04-14', '2027-04-17', '2027-04-18', '2027-04-21', '2027-04-24', '2027-04-25', '2027-04-27', '2027-04-30', '2027-05-02', '2027-05-04', '2027-05-08'];
const READY = .75; // CEM's bulletin: 75% right on its practice set means "in good shape".
const GAPS = [1, 3, 7, 16];
const RANKS = [['First year', 0], ['Second year', 500], ['Third year', 1500], ['Clerk', 3500], ['Intern', 7000], ['Resident', 12000], ['Fellow', 20000], ['Consultant', 30000]];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), five = x => Math.round(x / 5) * 5;

// A session stores each answer as "key|subtest|topic index|choice|right|ms". Choice −1 means left blank.
const pack = x => [x.key, x.s, Object.keys(SUBS[x.s].topics).indexOf(x.t), x.pick, x.ok ? 1 : 0, Math.round(x.ms)].join('|');
const unpack = str => { const [key, s, t, pick, ok, ms] = str.split('|'); return { key, id: idOf(key), s, t: Object.keys(SUBS[s].topics)[t], pick: +pick, ok: ok === '1', blank: pick === '-1', ms: +ms }; };

function derive(sessions) {
  const all = Object.values(sessions).sort((a, b) => a.at - b.at), att = [], seen = new Map(), perDay = {}, why = {}, D = { all, att, seen, perDay, why, learned: new Set(), xp: 0, right: 0 }, box = new Map();
  for (const ses of all) {
    if (ses.kind === 'bonus') { D.xp += ses.xp || 0; continue; }
    const day = dkey(ses.at);
    if (ses.kind === 'lesson') { if (!D.learned.has(ses.les)) D.xp += 30; D.learned.add(ses.les); perDay[day] = (perDay[day] || 0) + (+ses.n || 0); continue; } // reading checks count as work done, not toward mastery
    (ses.it || []).forEach((str, i) => {
      const x = { ...unpack(str), at: ses.at, kind: ses.kind, ses: ses.id, rep: false }; x.rep = seen.has(x.id); att.push(x); seen.set(x.id, ses.at);
      if (!x.blank) { perDay[day] = (perDay[day] || 0) + 1; D.xp += x.ok ? 10 : 3; if (x.ok) D.right++; }
      if (x.s !== 'per') {
        const b = box.get(x.id);
        if (!x.ok) box.set(x.id, { key: x.key, s: x.s, t: x.t, box: 0, last: day });
        else if (b && days(b.last, day) >= GAPS[b.box]) { b.last = day; if (++b.box >= GAPS.length) box.delete(x.id); }
      }
      const w = ses.why && ses.why[i]; if (w) why[w] = (why[w] || 0) + 1;
    });
    D.xp += { diag: 100, p1: 150, p2: 150, half: 150, full: 400 }[ses.kind] || 0;
  }
  D.deck = [...box.entries()].map(([id, b]) => ({ id, ...b, due: plus(b.last, GAPS[b.box]) }));
  return D;
}
const count = l => { const n = l.length, ok = l.filter(x => x.ok).length; return { n, ok, acc: n ? ok / n : 0, ms: n ? l.reduce((a, x) => a + x.ms, 0) / n : 0 }; };
// Only first tries count toward mastery: repeats and review would flatter the number.
const first = (D, before) => D.att.filter(x => !x.rep && x.kind !== 'review' && x.at < before);
const subStat = (D, s, before = Infinity) => count(first(D, before).filter(x => x.s === s).slice(-60));
const topStat = (D, s, t, before = Infinity) => count(first(D, before).filter(x => x.s === s && x.t === t).slice(-20));
// 0 to 1. Starts from the last real NMAT score and hands over to practice results during the first 60 answers.
function health(D, prof, s, before) {
  const st = subStat(D, s, before), w = clamp(st.n / 60, 0, 1), ss = prof.last && prof.last[s];
  return w * clamp(st.acc / READY, 0, 1) + (1 - w) * (ss ? clamp((ss - 335) / 225, 0, 1) : 0);
}
const ranking = (D, prof, before) => KEYS.map(s => [health(D, prof, s, before), KEYS.indexOf(s), s]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
const weakTopic = (D, s, before) => { const T = SUBS[s].topics; return Object.keys(T).map(t => { const x = topStat(D, s, t, before); return [(x.ok + 1) / (x.n + 3), -T[t].n, t]; }).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][2]; };

function phase(prof, day) {
  const left = days(day, prof.exam);
  return left < 0 ? 'after' : left === 0 ? 'exam' : left <= 6 ? 'taper' : left <= 35 ? 'mocks' : day < prof.school ? 'break' : 'school';
}
function road(prof) {
  const m = plus(prof.exam, -35), t = plus(prof.exam, -6);
  return [['break', 'Break sprint', 'Learn the basics first. After that, a test every Saturday.', null, prof.school], ['school', 'School mode', 'Short daily sets so nothing fades.', prof.school, m], ['mocks', 'Mock season', 'One full mock every Saturday, errors on Sunday.', m, t], ['taper', 'Taper', 'Light review, gear check, sleep.', t, prof.exam], ['exam', 'Test day', '', prof.exam, null]];
}

function streak(D, day) {
  const on = k => (D.perDay[k] || 0) >= 10, start = Object.keys(D.perDay).sort()[0]; let n = 0, k = day, spare = 0;
  if (!start) return 0;
  if (on(k)) n++; k = plus(k, -1);
  while (k >= start) { if (on(k)) { n++; spare = Math.max(0, spare - 1); } else if (spare === 0) spare = 7; else break; k = plus(k, -1); } // one missed day in seven does not break it
  return n;
}
function rank(xp) { let i = RANKS.length - 1; while (RANKS[i][1] > xp) i--; const next = RANKS[i + 1]; return { i, name: RANKS[i][0], next: next && next[0], left: next ? next[1] - xp : 0, part: next ? (xp - RANKS[i][1]) / (next[1] - RANKS[i][1]) : 1 }; }

function diagPlan(prof, D) {
  if (!prof.last) return Object.fromEntries(KEYS.map(s => [s, 6]));
  const r = ranking(D, prof); return Object.fromEntries(r.map((s, i) => [s, i < 4 ? 9 : i === 4 ? 5 : 3]));
}
const MOCK = { p1: ['Part 1 mock', '120 questions, 2 h 15 min', 135], p2: ['Part 2 mock', '120 questions, 1 h 30 min', 90], full: ['Full mock', '240 questions, 3 h 55 min with the break', 235], half: ['Half mock', '120 questions, 1 h 58 min with the break', 118] };

// Lessons in the order to take them: the weakest four subtests take turns, then the other four. Set by the last real score, so the order never shuffles.
function syllabus(prof) {
  const r = ranking(derive({}), prof), turns = l => { const q = l.map(s => N.LESSONS.filter(x => x.s === s)), out = []; while (q.some(x => x.length)) q.forEach(x => { if (x.length) out.push(x.shift()); }); return out; };
  return { core: turns(r.slice(0, 4)), rest: turns(r.slice(4)) };
}
// Today's plan depends only on what was done before today, so it holds still while you work through it.
function quests(D, prof, now) {
  const day = dkey(now), t0 = +date(day), ph = phase(prof, day), wd = date(day).getDay(), idx = days('2026-12-26', day), r = ranking(D, prof, t0), weak = r.slice(0, 4), rest = r.slice(4), out = [];
  if (ph === 'after' || ph === 'exam') return [];
  const before = derive(Object.fromEntries(D.all.filter(x => x.at < t0).map(x => [x.id, x]))), due = before.deck.filter(x => x.due <= day).length, min = ph === 'break' ? prof.minBreak : prof.minSchool;
  const review = max => { if (due >= 3) out.push({ kind: 'review', n: Math.min(due, max), title: 'Clear your review pile', why: `${due} missed question${due > 1 ? 's are' : ' is'} due. Getting them right again is where points come from.` }); };
  const drill = (s, n, why) => { const t = weakTopic(before, s, t0); out.push({ kind: 'drill', s, t, n: clamp(n, 5, 30), title: SUBS[s].name, why: why || `Heavier on ${t.toLowerCase()}.` }); };
  const mock = k => out.push({ kind: k, n: k === 'full' ? 240 : 120, title: MOCK[k][0], why: MOCK[k][1] + '. Whiteboard only, phone in another room.' });
  const S = syllabus(prof), todo = l => l.filter(x => !before.learned.has(x.id)), core = todo(S.core), more = [...core, ...todo(S.rest)], study = ph === 'break' || ph === 'school';
  const learn = n => more.slice(0, n).forEach(x => out.push({ kind: 'lesson', les: x.id, s: x.s, t: x.t, n: x.cards.length + 10, cards: x.cards.length, title: x.title, why: `${SUBS[x.s].name}. ${x.cards.length} short cards, then 10 questions on them.` }));
  const A = weak[idx % 4], B = weak[(idx + 2) % 4], C = rest[idx % 4], done = k => before.all.some(x => x.kind === k);
  if (study && core.length) { review(15); learn(clamp(Math.round(min / 38), 1, 4)); } // teach first, test after
  else if (!done('diag') && ph !== 'taper') { out.push({ kind: 'diag', n: Object.values(diagPlan(prof, before)).reduce((a, b) => a + b), title: 'Take the diagnostic', why: 'Finds which topics inside each subtest cost you points.' }); drill(weak[0], 10); }
  else if (ph === 'taper') { if (days(day, prof.exam) > 1) { review(15); drill(A, 10, 'Light touch. Stop while it still feels easy.'); } }
  else if (wd === 6) { mock(ph === 'mocks' || (ph === 'break' && days(day, prof.school) <= 7) ? 'full' : Math.floor(idx / 7) % 2 ? 'p1' : 'p2'); }
  else if (wd === 0) { review(ph === 'mocks' ? 25 : 20); drill(A, ph === 'break' ? 20 : 15); }
  else if (study && more.length) { review(ph === 'break' ? 15 : 10); if (min >= 100) { drill(A, five(min * .15)); drill(B, five(min * .1)); learn(2); } else { if (min >= 60) drill(A, five(min / 6)); learn(1); } }
  else if (ph === 'break') { review(15); drill(A, five(min * .2)); drill(B, five(min * .2)); drill(C, five(min * .1), 'Keeps a strong subtest strong.'); }
  else { review(10); drill(A, five(min / 3)); if (min >= 75) drill(B, five(min / 6)); if (idx % 3 === 0) drill(C, 5, 'Keeps a strong subtest strong.'); }
  const got = {}; D.all.forEach(x => { if (x.q) got[x.q] = (got[x.q] || 0) + (x.kind === 'lesson' ? +x.n || 0 : (x.it || []).length); });
  return out.map((q, i) => { const id = `${day}:${q.kind}:${q.les || q.s || ''}`, g = got[id] || 0; return { ...q, i, id, got: Math.min(g, q.n), done: g >= q.n * .8, min: MOCK[q.kind] ? MOCK[q.kind][2] : q.kind === 'diag' ? 45 : q.cards ? q.cards * 2 + 14 : Math.round(q.n * 1.4) }; });
}

// ---------- score estimate ----------
const phi = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), p = 1 - Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * t * (.319381530 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z < 0 ? 1 - p : p; };
const inv = p => { let a = -4, b = 4; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (phi(m) < p) a = m; else b = m; } return (a + b) / 2; };
// shortcut: treats GPS as the plain average of eight subtests, anchored to the last real report. CEM publishes no formula; replace if it ever does.
function estimate(last, now) {
  const off = 500 + 100 * inv(last.pr / 100) - last.gps, g = last.gps + KEYS.reduce((a, s) => a + (now[s] - last[s]), 0) / 8, need = p => 500 + 100 * inv(p / 100) - off;
  return { gps: Math.round(g), pr: clamp(Math.round(100 * phi((g + off - 500) / 100)), 1, 99), line: Math.ceil(need(40)), goal: Math.ceil(need(50)) };
}

function badges(D, prof, now) {
  const n = D.att.filter(x => !x.blank).length, m = k => D.all.filter(x => x.kind === k).length, best = Math.max(0, ...D.all.filter(x => ['p1', 'p2', 'half', 'full'].includes(x.kind)).map(x => count(x.it.map(unpack)).acc)), st = streak(D, dkey(now)), S = KEYS.map(s => subStat(D, s)), ok = S.filter(x => x.n >= 60 && x.acc >= READY).length;
  return [['First cut', 'Finish the diagnostic', m('diag'), 1], ['Warm hands', 'Answer 100 questions', n, 100], ['On rounds', 'Keep a 7-day streak', st, 7], ['Half thousand', 'Answer 500 questions', n, 500], ['Long call', 'Finish a full mock', m('full'), 1], ['Pulse', 'Get one subtest to 75% over 60 questions', ok, 1], ['Month on duty', 'Keep a 30-day streak', st, 30], ['Two thousand', 'Answer 2,000 questions', n, 2000], ['Good shape', 'Score 75% on any mock', Math.round(best * 100), 75], ['Fully oxygenated', 'Get all eight subtests to 75%', ok, 8]].map(([name, how, v, of]) => ({ name, how, v: Math.min(v, of), of, on: v >= of }));
}

Object.assign(N, { KEYS, DEF, DATES, READY, GAPS, RANKS, MOCK, dkey, date, days, plus, pack, unpack, derive, count, subStat, topStat, health, ranking, weakTopic, phase, road, streak, rank, diagPlan, syllabus, quests, estimate, badges });
})(NMAT);
