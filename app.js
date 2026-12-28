// Screens, timed runs and saving. Questions come from gen.js and the banks, planning from core.js.
{
'use strict';
const N = NMAT, { SUBS, KEYS, DEF, DATES, READY, MOCK, dkey, date, days, plus } = N;
const $ = (s, r = document) => r.querySelector(s), app = $('#app'), dlg = $('#dlg');
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const LS = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }, del(k) { try { localStorage.removeItem(k); } catch {} } };
const pct = x => Math.round(x * 100) + '%', plural = (n, w) => `${n.toLocaleString('en-US')} ${w}${n === 1 ? '' : 's'}`, cap = s => s[0].toUpperCase() + s.slice(1);
const long = k => date(k).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }), short = k => date(k).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return [s / 3600, s / 60 % 60, s % 60].map(x => String(Math.floor(x)).padStart(2, '0')).join(':'); };
const secs = ms => ms < 9e4 ? Math.round(ms / 1000) + ' s' : (ms / 6e4).toFixed(1) + ' min';
const CAUSE = { know: 'Didn’t know it', read: 'Misread it', rush: 'Ran out of time', slip: 'Careless slip', guess: 'Guessed' };
const FIX = { know: 'Read the notes for that topic before the next set.', read: 'Underline what is asked, on the whiteboard, before you look at the choices.', rush: 'Practice skipping: mark it at 60 seconds and move on.', slip: 'Write one more line of working on calculation items.', guess: 'Cross out two choices before you guess.' };
const TESTS = ['diag', 'p1', 'p2', 'half', 'full'], uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
$('#defs').innerHTML = N.HATCH;

// ---------- data ----------
const old = LS.get('nmat-os-v1') || {};
let prof = { ...DEF, ...old.prof }, sessions = old.sessions || {}, ai = old.ai || {}, lib = old.lib || [], dirty = new Set(old.dirty || []), D, base = null, sample = null;
let sync = window.claude?.use ? 'load' : 'local', live = { profile: false, sessions: false, ai: false }, run = null, today = dkey(Date.now()), flushing = false;
const KEY = /^(g:\w+:\d+|[ab]:\w+:\d+)\|(ver|ind|qua|per|bio|phy|soc|che)\|\d\|-?\d\|[01]\|\d+$/;
const okSession = s => s && /^[\w-]+$/.test(s.id) && Number.isFinite(s.at) && Array.isArray(s.it) && s.it.every(x => KEY.test(x) && Object.keys(SUBS[x.split('|')[1]].topics)[x.split('|')[2]]);
const sig = s => s.it.join() + JSON.stringify(Object.entries(s.why || {}).sort());
function loadAI() { for (const b of Object.values(ai)) { const T = SUBS[b.s] && SUBS[b.s].topics[b.t]; if (T && Array.isArray(b.items)) for (const x of b.items) if (/^a:\w+$/.test(x.id) && Array.isArray(x.d)) N.AI[x.id] = { id: x.id, s: b.s, t: b.t, q: esc(x.q), c: esc(x.c), d: x.d.map(esc), why: esc(x.why) }; } }
function recount() { for (const id in sessions) if (!okSession(sessions[id])) delete sessions[id]; D = N.derive(sessions); }
const keep = () => { LS.set('nmat-os-v1', { prof, sessions, ai, lib, dirty: [...dirty] }); gpush(); };
function save(id) { dirty.add(id); keep(); flush(); }
const clean = x => JSON.parse(JSON.stringify(x));

async function flush() {
  if (!base || flushing || !live.profile || !live.sessions) return; flushing = true;
  try {
    while (dirty.size) {
      const id = [...dirty][0], isAI = id.startsWith('ai-'), data = id === 'profile' ? prof : isAI ? ai[id] : sessions[id];
      dirty.delete(id);
      try { if (data) await (id === 'profile' ? base : base.collection(isAI ? 'ai' : 'sessions').doc(id)).set(clean(data)); } catch (e) { dirty.add(id); throw e; }
    }
    status('saved');
  } catch { status('wait'); setTimeout(flush, 30000); }
  flushing = false; keep();
}
function status(s) { sync = s; const el = $('#sync'); if (el) el.textContent = syncText(); }
const keeps = (LS.set('nmat-try', 1), LS.get('nmat-try') === 1);
const syncText = () => ({ load: 'Loading your saved work…', saved: 'Saved to your Claude account.', local: keeps ? 'Saved on this device only.' : 'This browser cannot keep your work. Before you close this page, open Settings and save a progress file.', wait: 'Not saved to your account yet. Kept on this device and trying again.' })[sync];

async function connect() {
  if (!window.claude?.use) return;
  const slow = setTimeout(() => { if (sync === 'load') { status('local'); refresh(); } }, 10000);
  claude.use('sample').then(s => { sample = s; if (s) refresh(); }).catch(() => {});
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]), me = user && await user.id();
    if (!db || !me) { clearTimeout(slow); status('local'); return refresh(); }
    base = db.doc(`data/users/${me}/profile`);
    const bad = () => { clearTimeout(slow); status('wait'); refresh(); }, ready = k => { live[k] = true; if (live.profile && live.sessions) { const first = sync !== 'saved'; clearTimeout(slow); status('saved'); flush(); if (first) refresh(); } };
    base.onSnapshot(s => {
      if (s.exists) { const r = s.data(); if (!dirty.has('profile') || (r.at || 0) > prof.at) { const next = { ...DEF, ...clean(r) }, diff = JSON.stringify(next) !== JSON.stringify(prof); prof = next; dirty.delete('profile'); keep(); if (diff) refresh(); } }
      if (!s.metadata?.fromCache) ready('profile');
    }, bad);
    const list = (name, get, set, same) => base.collection(name).onSnapshot(q => {
      const cur = get(), ids = new Set(); let diff = false;
      q.docs.forEach(d => { ids.add(d.id); const x = clean(d.data()); if (!dirty.has(d.id) && x.id === d.id && (!cur[d.id] || !same(cur[d.id], x))) { cur[d.id] = x; diff = true; } });
      if (!q.metadata?.fromCache) { for (const id in cur) if (!ids.has(id) && !dirty.has(id)) { if (live[name]) delete cur[id]; else dirty.add(id); diff = true; } }
      if (diff) { set(); keep(); refresh(); }
      if (!q.metadata?.fromCache) ready(name);
    }, bad);
    base.collection('more').doc('library').onSnapshot(s => { if (s.exists) { const f = clean(s.data()).files, diff = JSON.stringify(f) !== JSON.stringify(lib); if (Array.isArray(f) && diff) { lib = f; keep(); refresh(); } } }, () => {});
    list('sessions', () => sessions, recount, (a, b) => sig(a) === sig(b));
    list('ai', () => ai, () => { loadAI(); recount(); }, () => true);
  } catch { clearTimeout(slow); status('local'); refresh(); }
}

// ---------- question display ----------
const items = new Map(), item = key => { if (!items.has(key)) items.set(key, N.build(key)); return items.get(key); };
const L = i => 'ABCDE'[i], hasFig = it => /<svg/.test((it.fig || '') + it.o[0]);
// Fixed prompts (figures, series, mirror) are covered by the directions above the item, so the exam window leaves them out.
const FIXED = /^(Figure|Number|Hidden|Mirror|Identical)/;
const stem = (it, inWindow) => `${it.passage ? `<div class="passage"><h3>${it.passage.title}</h3><p>${it.passage.text.replace(/\n+/g, '</p><p>')}</p></div>` : ''}${inWindow && FIXED.test(it.t) ? '' : `<p class="q">${it.t === 'Analogies' ? it.q.replace(/\s*_{2,}$/, '') : it.q}</p>`}${it.fig ? `<div class="fig">${it.fig}</div>` : ''}`;
const plain = h => h.replace(/<\/sup>/g, ')').replace(/<sup>/g, '^(').replace(/<\/tr>/g, '\n').replace(/<\/(td|th|span|caption|p)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, '\'').trim();
const optClass = it => 'opts' + (/<svg/.test(it.o[0]) ? ' pics' : '');
// Options after an answer: right one marked with a tick, a wrong pick with a cross, so color is never the only signal.
const marked = (it, pick) => `<ol class="${optClass(it)} done">${it.o.map((o, i) => `<li class="opt ${i === it.a ? 'right' : i === pick ? 'wrong' : ''}"><i class="rad ${i === pick ? 'on' : ''}"></i><b>(${L(i)})</b><span>${o}</span>${i === it.a ? '<em>✓ Answer</em>' : i === pick ? '<em>✕ Yours</em>' : ''}</li>`).join('')}</ol>`;
const choose = (it, act) => `<div class="${optClass(it)}">${it.o.map((o, i) => `<button type="button" class="opt" data-act="${act}" data-i="${i}"><i class="rad"></i><b>(${L(i)})</b><span>${o}</span></button>`).join('')}</div>`;
const causes = (id, i, cur) => `<div class="cause" role="group" aria-label="What went wrong?"><span>What went wrong?</span>${Object.entries(CAUSE).map(([k, v]) => `<button type="button" class="chip" data-act="cause" data-ses="${id}" data-i="${i}" data-c="${k}" aria-pressed="${cur === k}">${v}</button>`).join('')}</div>`;
const tutorBtn = (key, pick) => sample && !hasFig(item(key)) ? `<div class="tutor"><button type="button" class="link" data-act="tutor" data-key="${key}" data-pick="${pick}">Explain it another way</button><div class="say" aria-live="polite"></div></div>` : '';

// ---------- encouragement ----------
// Lines change by day or by count, never at random, so the page reads the same if you reload it.
const DAILY = ['We got this', 'One day at a time', 'Small sets add up', 'You are closer than you think', 'Keep showing up', 'Steady wins this', 'You can do hard things', 'Trust the work', 'Future doctor at work', 'Breathe, then begin'];
const YES = ['That’s it', 'Exactly right', 'Nailed it', 'Clean work', 'You knew that'], NOPE = ['Better to miss it here than on test day.', 'Now you know it. That is how the score moves.', 'Good one to catch early.', 'This one comes back until it is yours.', 'One less surprise on test day.'];
const pick = (l, n) => l[((n % l.length) + l.length) % l.length], you = () => prof.name ? ', ' + esc(prof.name) : '', count = n => `<span data-n="${n}">${n.toLocaleString('en-US')}</span>`;
function encourage(left) {
  const f = D.att.filter(x => !x.rep && x.kind !== 'review'), now = N.count(f.slice(-60)), was = N.count(f.slice(-120, -60)), up = Math.round((now.acc - was.acc) * 100), gap = prof.last ? 40 - prof.last.pr : 0;
  if (was.n >= 40 && up >= 3) return `You are ${plural(up, 'point')} more accurate than you were 60 questions ago. It’s working.`;
  if (D.right >= 25) return `${D.right.toLocaleString('en-US')} right answers so far, and ${plural(left, 'day')} to add more.`;
  return gap > 0 ? `Last time you were ${plural(gap, 'percentile point')} away. You have ${plural(left, 'day')} to close that gap.` : `You have ${plural(left, 'day')}. That is enough time to do this well.`;
}
const verdict = (acc, test) => acc >= .9 ? 'Outstanding' : acc >= READY ? 'That’s good shape' : acc >= .5 ? 'Getting there' : test ? 'Now we know where to push' : 'Good work showing up';

// ---------- pictures ----------
// Heartbeat line for a set: a right answer is a beat, a miss is a small dip, unanswered stays flat.
function pulse(states, label) {
  const n = states.length, seg = { g: x => `M${x} 26h11l3-4 3 4h2l3 6 5-28 5 34 3-12h5`, b: x => `M${x} 26h13q7 9 14 0h13`, '': x => `M${x} 26h40`, at: x => `M${x} 26h40` };
  return `<svg class="pulse" viewBox="0 0 ${n * 40} 44" preserveAspectRatio="none" role="img" aria-label="${label}">${states.map((s, i) => `<path class="p${s || 'n'}" d="${seg[s](i * 40)}"/>`).join('')}</svg>`;
}
// Concentric rings, each [value, goal, class].
const rings = (list, label) => `<svg class="rings" viewBox="0 0 120 120" role="img" aria-label="${label}">${list.map(([v, of, c], i) => { const r = 52 - i * 14.5, p = Math.min(100, of ? v / of * 100 : 0); return `<g class="${c}"><circle class="rt0" cx="60" cy="60" r="${r}"/>${p ? `<circle class="rv" cx="60" cy="60" r="${r}" pathLength="100" stroke-dasharray="${p.toFixed(1)} 101"/>` : ''}</g>`; }).join('')}</svg>`;
const ORG = { // organ shape, label side, label height, leader line, crop for the small icon
  ind: ['<path d="M280 30c-7-7-21-5-24 4-9 1-13 11-7 18-1 9 9 14 17 10 4 5 10 5 14 1 4 4 10 4 14-1 8 4 18-1 17-10 6-7 2-17-7-18-3-9-17-11-24-4z"/><path class="cut" d="M280 31v31M262 40c5 0 7 4 5 8M298 40c-5 0-7 4-5 8M258 53c4-2 8 0 9 4M302 53c-4-2-8 0-9 4"/>', 0, 34, 'M112 27H190L252 42', '240 14 80 64'],
  per: ['<path d="M254 82q11-9 22 0-11 9-22 0zM284 82q11-9 22 0-11 9-22 0z"/><circle class="iris" cx="265" cy="82" r="3"/><circle class="iris" cx="295" cy="82" r="3"/>', 0, 104, 'M126 97H190L252 83', '250 60 60 44'],
  ver: ['<path d="M269 126l11 5 11-5v14c0 6-5 10-11 12-6-2-11-6-11-12z"/><path class="cut" d="M271 137h18M273 143h14"/>', 0, 174, 'M90 167H190L267 140', '262 120 36 38'],
  phy: ['<path d="M270 178c-14-6-36 14-40 52-1 14 2 24 8 24 12 0 26-8 33-18z"/><path d="M290 178c14-6 36 14 40 52 1 14-2 24-8 24-10 0-20-6-27-14z"/><path class="cut" d="M237 222c12-2 22-10 30-20M323 222c-10-2-18-8-24-15"/>', 0, 244, 'M92 237H200L230 236', '222 168 116 94'],
  che: ['<path d="M236 262c18-6 50-7 74 2 4 2 3 7-2 9-18 7-32 12-46 22-8 6-20 4-25-6-4-9-6-24-1-27z"/><path class="cut" d="M272 262c-2 8-2 14 1 22"/>', 0, 314, 'M116 307H190L238 284', '226 244 94 66'],
  qua: ['<g class="hand"><path d="M390 104c0-10 6-16 16-16s17 6 17 16v14c0 9-7 14-16 14s-17-5-17-14z"/><path class="f" d="M394 96L388 66M402 91L400 54M411 91L414 55M419 97L427 66M391 116L376 100"/></g>', 1, 42, 'M494 35H450L430 58', '364 44 76 94'],
  soc: ['<path d="M284 206c6-7 18-6 21 3 3 11-6 22-20 33-10-9-17-18-15-28 2-9 10-13 14-8z"/><path class="vein" d="M285 205c-2-8 2-14 9-15M291 203c4-6 9-6 12-4"/>', 1, 264, 'M494 257H380L306 222', '260 184 56 64'],
  bio: ['<path class="tube" d="M246 312c0-10 68-10 68 2s-60 4-60 15 58 2 58 14-54 4-54 14 44 4 26 16"/>', 1, 344, 'M480 337H380L318 337', '232 292 96 92']
};
const grad = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop class="s1"/><stop offset="1" class="s2"/></linearGradient>`;
const icon = s => `<svg class="organ mini" viewBox="${ORG[s][4]}" style="--h:${pct(N.health(D, prof, s))};--fill:url(#i-${s})" aria-hidden="true">${grad('i-' + s)}<g class="o">${ORG[s][0]}</g></svg>`;
function body() {
  const h = Object.fromEntries(KEYS.map(s => [s, N.health(D, prof, s)])), note = s => { const st = N.subStat(D, s); return st.n >= 20 ? `${pct(st.acc)} now` : prof.last ? `${prof.last[s]} last` : 'not tested yet'; };
  const line = (s, d) => `<path class="art" style="--h:${pct(h[s])}" d="${d}"/>`, rib = [0, 1, 2, 3, 4].map(i => { const y = 178 + i * 17, w = 48 + i * 3; return `M276 ${y}C${280 - w * .6} ${y - 8} ${280 - w} ${y + 4} ${280 - w - 2} ${y + 22}M284 ${y}C${280 + w * .6} ${y - 8} ${280 + w} ${y + 4} ${280 + w + 2} ${y + 22}`; }).join('');
  return `<svg class="body" viewBox="0 0 560 470" role="group" aria-label="A body whose organs stand for the eight subtests. They turn red as you improve.">
  <defs><linearGradient id="skin" gradientUnits="userSpaceOnUse" x1="170" y1="20" x2="400" y2="470"><stop class="k1"/><stop offset=".55" class="k2"/><stop offset="1" class="k3"/></linearGradient><radialGradient id="lit" gradientUnits="userSpaceOnUse" cx="262" cy="190" r="120"><stop class="l1"/><stop offset="1" class="l2"/></radialGradient></defs>
  <g class="skin"><path class="limb" d="M212 192C200 236 194 290 187 350"/><path class="limb hnd" d="M186 350l-3 34"/><path class="limb" d="M348 192C368 214 386 222 396 214C407 206 407 160 406 122"/>
  <path d="M280 18c30 0 46 24 44 54-1 22-10 38-20 48v18C304 156 326 164 348 173L358 198 332 232C330 290 338 320 342 360 346 400 350 430 350 470H210C210 430 214 400 218 360 222 320 230 290 228 232L202 198 212 173C234 164 256 156 256 138V120C246 110 237 94 236 72 234 42 250 18 280 18z"/></g>
  <circle cx="262" cy="190" r="120" fill="url(#lit)" class="lit"/><path class="bone" d="${rib}M276 168C256 158 236 164 220 174M284 168C304 158 324 164 340 174M280 178V262"/>
  <g class="tree">${line('ind', 'M288 206C284 170 276 150 274 120S278 80 280 60')}${line('qua', 'M296 200C322 180 344 186 366 206S398 216 404 180V132')}${line('bio', 'M288 240C284 262 282 280 280 312')}${line('che', 'M286 240C280 252 272 258 266 268')}<path class="art" style="--h:${pct(h.bio)}" d="M280 372C270 400 246 420 240 466M280 372C290 400 314 420 320 466"/></g>
  ${KEYS.map(s => { const [shape, side, y, lead] = ORG[s], x = side ? 560 : 0; return `<a href="#practice-${s}" class="organ o-${s}" style="--h:${pct(h[s])};--fill:url(#b-${s})" aria-label="${SUBS[s].name}: ${note(s)}. Open practice.">${grad('b-' + s)}<path class="lead" d="${lead}"/><g class="o">${shape}</g><text x="${x}" y="${y}" text-anchor="${side ? 'end' : 'start'}">${SUBS[s].short}<tspan x="${x}" dy="21">${note(s)}</tspan></text></a>`; }).join('')}</svg>`;
}

// ---------- today ----------
const CHECK = [
  ['reg', 'Confirm your registration', '<a href="https://www.cem-inc.org.ph/nmat/user" target="_blank" rel="noopener">Open your CEM account</a>. Check the application number, the test date and that the payment is posted. “Request new password” is on the same page.', 'Do this first'],
  ['ask', 'Ask your school two things in writing', 'The lowest percentile it accepts, and the last day it takes the result.', 'This week'],
  ['elig', 'Email proof of eligibility to CEM', 'Transcript or enrolment certificate as a PDF, to nmatrequirements@cem-inc.org.ph. Skip it if your account says it is cleared.', 'This week'],
  ['board', 'Get a small whiteboard, marker and eraser', 'It is the only scratch surface allowed on test day. Use it for every set from now on.', 'This week'],
  ['id', 'Check that your ID is valid through May 2027', 'It must be physical, with a photo.', 'By March'],
  ['set', 'Do the official practice set in your CEM account', 'CEM says 75% correct there means you are in good shape.', 'Late March'],
  ['demo', 'Run the demo test on the laptop you will use', 'Secure browser installed, one screen, a mouse and stable internet.', 'By April 1'],
  ['mail', 'Watch for the test invitation', 'It comes by email around April 7 to 8, between 2 and 4 PM. Check spam too.', 'April 7'],
  ['room', 'Book a quiet room for test day', 'You must be alone in it. Have a mobile hotspot as a backup.', 'April']
];
function hero(qs) {
  const left = days(today, prof.exam), toSchool = days(today, prof.school), next = qs.find(q => !q.done), wrap = x => `<section class="hero"><div class="say1">${x}</div>${body()}</section>`;
  if (left < 0) return wrap('<h1>You did it.</h1><p class="sub">Results come out June 4, 2027 in your CEM account. Look how far this body came.</p>');
  if (left === 0) return wrap(`<h1>We got this${you()}.</h1><p class="sub">Today is the day. Eat something. ID, whiteboard, marker, mouse, charger. Answer every item, mark the slow ones, and breathe out before you press start.</p>`);
  const btn = sync === 'load' && !D.all.length ? '<p class="wait">Loading your saved plan…</p>' : next ? `<p class="cta"><button class="go" type="button" data-act="quest" data-i="${next.i}">${next.got ? 'Continue today’s session' : 'Start today’s session'}</button><span>${next.title}, about ${next.min} min</span></p>` : qs.length ? '<p class="wait"><b>Done for today.</b> You did what you said you would. Go rest.</p>' : '<p class="wait"><b>Nothing to study today.</b> Lay out your ID, whiteboard, marker and mouse. Sleep early.</p>';
  return wrap(`<h1>${pick(DAILY, days('2026-12-26', today))}${you()}.</h1><p class="sub">${encourage(left)}</p><dl class="count"><div><dt>${left === 1 ? 'day' : 'days'} to test day<br>${date(prof.exam).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</dt><dd>${count(left)}</dd></div>${toSchool > 0 ? `<div><dt>${toSchool === 1 ? 'day' : 'days'} until classes<br>${date(prof.school).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</dt><dd>${count(toSchool)}</dd></div>` : ''}</dl>${btn}`);
}
function standing(qs) {
  const r = N.rank(D.xp), st = N.streak(D, today), t = D.att.filter(x => !x.blank && dkey(x.at) === today), les = D.all.filter(x => x.kind === 'lesson' && dkey(x.at) === today), sum = k => les.reduce((a, x) => a + (+x[k] || 0), 0), n = t.length + sum('n'), goal = Math.max(10, qs.reduce((a, q) => a + q.n, 0)), right = Math.ceil(goal * READY), week = Array.from({ length: 7 }, (_, i) => plus(today, i - 6)), on = week.filter(d => (D.perDay[d] || 0) >= 10).length, ok = t.filter(x => x.ok).length + sum('ok');
  const R = [[n, goal, 'r1', 'Questions'], [ok, right, 'r2', 'Right'], [on, 6, 'r3', 'Days this week']], all = R.every(x => x[0] >= x[1]);
  return `<section class="wrap trio" aria-label="Your standing"><article class="card ringcard">${rings(R, R.map(x => `${x[3]}: ${x[0]} of ${x[1]}`).join('. '))}<div><h2>${all ? 'All rings closed' : 'Close your rings'}</h2><ul>${R.map(x => `<li class="${x[2]}"><span>${x[3]}</span><b>${x[0]}<small> of ${x[1]}</small></b></li>`).join('')}</ul></div></article>
  <article class="card"><h2>${st ? `${plural(st, 'day')} in a row` : D.all.length ? 'Start again today' : 'Day one'}</h2><ol class="week">${week.map(d => `<li class="${(D.perDay[d] || 0) >= 10 ? 'on' : ''}"><i aria-hidden="true"></i><span>${date(d).toLocaleDateString('en-US', { weekday: 'narrow' })}</span></li>`).join('')}</ol><p>Ten questions count as a day. Missing one a week is fine.</p></article>
  <article class="card"><h2>${r.name}</h2><p class="bar" role="img" aria-label="${pct(r.part)} of the way to ${r.next || 'the top'}"><i style="width:${pct(Math.max(.03, r.part))}"></i></p><p>${r.next ? `${plural(r.left, 'point')} to ${r.next}` : 'Top rank'}. ${plural(D.right, 'right answer')} so far.</p></article></section>`;
}
function vToday() {
  const qs = N.quests(D, prof, Date.now()), ph = N.phase(prof, today), open = CHECK.filter(c => !prof.check[c[0]]).length, weak = N.ranking(D, prof).slice(0, 4).map(s => SUBS[s].short), left = D && N.syllabus(prof).core.filter(l => !D.learned.has(l.id)).length, a = d => d || (today < prof.school ? D.all.length ? dkey(D.all[0].at) : today : today);
  return hero(qs) + standing(qs) + (qs.length ? `<section class="wrap"><h2>Today’s session</h2><p class="lede">${left && ph !== 'mocks' && ph !== 'taper' ? `Learn it first, then practice it. ${plural(left, 'lesson')} to go before your first test.` : ph === 'break' ? `Built around your weakest four: ${weak.slice(0, 3).join(', ')} and ${weak[3]}.` : ph === 'school' ? 'Kept short because classes are on.' : ph === 'mocks' ? 'Mocks and their mistakes come first now.' : 'Light work only this week.'} Finish it all for 50 extra points.</p>
  <ol class="card plan">${qs.map(q => `<li class="${q.done ? 'ok' : ''}"><button type="button" data-act="quest" data-i="${q.i}">${q.s ? icon(q.s) : `<span class="glyph">${GLYPH[q.kind] || GLYPH.mock}</span>`}<span class="t"><b>${q.title}</b><span>${q.why}</span></span><span class="m">${q.done ? '<span class="tick">✓</span>' : q.got ? `${q.got} of ${q.n}` : `${q.les ? 'Lesson' : `${q.n} questions`}<i>, </i><br>${q.min} min`}</span></button></li>`).join('')}</ol></section>` : '') + `
  <section class="wrap"><h2>The road to ${short(prof.exam)}</h2><ol class="card road">${N.road(prof).slice(0, 4).map(([k, name, what, from, to]) => { const A = a(from), len = Math.max(1, days(A, to)); return `<li class="${k === ph ? 'now' : to <= today ? 'past' : ''}" style="flex-grow:${len}"><i class="seg0"><i style="width:${k === ph ? pct(Math.max(.04, Math.min(1, days(A, today) / len))) : to <= today ? '100%' : '0%'}"></i></i><b>${name}</b><span>${short(A)} to ${short(plus(to, -1))}</span><p>${what}</p></li>`; }).join('')}</ol></section>
  <section class="wrap"><h2>Paperwork and gear</h2><p class="lede">${open ? `${plural(open, 'thing')} left. A good score only counts if these are done.` : 'All clear. One less thing to worry about.'}</p><ul class="card check">${CHECK.map(([id, t, d, w]) => `<li><label><input type="checkbox" data-check="${id}" ${prof.check[id] ? 'checked' : ''}><span><b>${t}</b><span>${d}</span></span><em>${w}</em></label></li>`).join('')}</ul></section>
  <p class="foot"><span id="sync">${syncText()}</span></p>`;
}
const svg24 = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const GLYPH = { review: svg24('M4 12a8 8 0 1 0 2.6-5.9M4 4v4h4'), diag: svg24('M3 12h4l2.5-6 4 12L16 12h5'), mock: svg24('M12 21a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM12 9.5v4l2.5 1.5M9.5 2.5h5') };

// ---------- practice ----------
let size = LS.get('nmat-size') || 10;
const SIZES = [5, 10, 20, 30], nogen = t => !/^(Figure|Number|Hidden|Mirror|Identical|Data|Reading)/.test(t);
const seg = (label, list, i, act) => `<div class="seg" role="group" aria-label="${label}" style="--n:${list.length};--i:${i}">${list.map(([v, t], j) => `<button type="button" data-act="${act}" data-k="${v}" aria-pressed="${i === j}">${t}</button>`).join('')}</div>`;
function vPractice() {
  return `<section class="wrap head"><h1>Practice</h1><p class="lede">Weakest first. You see the answer after every question.</p><div class="line">${seg('Questions per set', SIZES.map(n => [n, n]), SIZES.indexOf(size), 'size')}<span>questions per set</span></div></section>
  <section class="wrap subs">${N.ranking(D, prof).map(s => { const S = SUBS[s], st = N.subStat(D, s); return `<article class="card" id="practice-${s}"><header>${icon(s)}<div><h2>${S.name}</h2><p>${st.n ? `${pct(st.acc)} of your last ${st.n} first tries` : prof.last ? `${prof.last[s]} on your last NMAT` : 'Not tested yet'}</p></div><button type="button" class="btn" data-act="drill" data-s="${s}">Mixed set</button></header><ul>${Object.keys(S.topics).map((t, i) => { const x = N.topStat(D, s, t); return `<li><button type="button" data-act="drill" data-s="${s}" data-t="${i}"><span>${t}</span><span class="r">${x.n ? `${pct(x.acc)} <small>of ${x.n}</small>` : '<small>New</small>'}</span></button></li>`; }).join('')}</ul></article>`; }).join('')}</section>
  ${sample ? `<section class="wrap"><h2>Fresh questions from Claude</h2><p class="lede">For topics where you have seen everything. Claude writes eight, solves them again without the key, and keeps only those where both answers agree. They can still be wrong, so they carry a label.</p><div class="card write"><label>Topic<select id="aitopic">${KEYS.map(s => { const l = Object.keys(SUBS[s].topics).filter(nogen); return l.length ? `<optgroup label="${SUBS[s].name}">${l.map(t => `<option value="${s}|${esc(t)}">${t}</option>`).join('')}</optgroup>` : ''; }).join('')}</select></label><button type="button" class="btn blue" data-act="write">Write eight</button><p id="aisay" aria-live="polite"></p></div></section>` : ''}`;
}

// ---------- mocks ----------
const total = s => N.count(s.it.map(N.unpack));
function vMocks() {
  const basics = N.syllabus(prof).core.filter(l => !D.learned.has(l.id)).length, past = D.all.filter(x => TESTS.includes(x.kind)), T = [['diag', 'Diagnostic', '45', 'min', `${Object.values(N.diagPlan(prof, D)).reduce((a, b) => a + b)} questions, weighted to your weakest four.`], ['half', 'Half mock', '1:58', 'h', '120 questions. Every subtest at half length, with a break.'], ['p1', 'Part 1', '2:15', 'h', '120 questions. Verbal, Inductive, Quantitative, Perceptual.'], ['p2', 'Part 2', '1:30', 'h', '120 questions. Biology, Physics, Social science, Chemistry.']];
  return `<section class="wrap head"><h1>Mock exams</h1><p class="lede">The same window, item counts and time limits as the computer-based NMAT. Answers stay hidden until you finish.${basics ? ` Your plan saves these until the lessons for your weakest four are done. ${plural(basics, 'lesson')} to go.` : ''}</p></section>
  <section class="wrap"><article class="card full"><div><h2>Full mock</h2><p>240 questions in 3 h 55 min, with the 10-minute break. Once Part 1 closes you cannot go back, same as the real test.</p><button type="button" class="btn blue" data-act="mock" data-k="full">Start the full mock</button></div>${pulse(['g', '', 'g', 'g', '', 'g'], 'Heartbeat line')}</article>
  <ul class="tests">${T.map(([k, n, w, u, d]) => `<li class="card"><p class="dur">${w}<small> ${u}</small></p><h2>${n}</h2><p>${d}</p><button type="button" class="btn" data-act="mock" data-k="${k}">Start</button></li>`).join('')}</ul></section>
  <section class="wrap"><h2>Your results</h2>${past.length ? `<p class="lede">The line marks 75%, the level CEM calls good shape.</p><div class="card">${bars(past.map(s => { const c = total(s); return [`<a href="#result-${s.id}">${esc(s.title)}</a>`, dkeyShort(s.at), c.acc, `${c.ok} of ${c.n}`]; }))}</div>` : '<p class="lede">Nothing yet, and that is fine. The first one is only there to show you where the points are.</p>'}</section>
  <section class="wrap"><h2>How close is this to the real thing?</h2><div class="card prose"><p>Part 1 is 120 items in 2 h 15 min, Part 2 is 120 items in 1 h 30 min, with a 10-minute break between. Those come from CEM’s bulletin. CEM does not publish how many questions each topic gets, so this app copies the mix in CEM’s own 2019 practice set.</p><p>The window copies <a href="${CEM}files/downloads/COAG_0826.pdf#page=13" target="_blank" rel="noopener">CEM’s test guide of August 2026</a>: the same five sections, buttons and colors, in the same places. Pages 13 to 18 and 47 to 51 show the real one, so compare them. The guide shows word and number items only. How it lays out picture items is our best guess.</p><p>All questions are original, so expect the same skills, not the same items. The written ones start repeating after a few full mocks, so results also show your score on first-time questions.</p></div></section>`;
}
const dkeyShort = t => short(dkey(t));
// Horizontal bars with the 75% line. Every value is printed, so the chart is also its own table.
const bars = rows => `<ul class="bars">${rows.map(([a, b, v, c]) => `<li><span class="n">${a}<small>${b}</small></span><span class="track"><i style="width:${pct(v)}"></i><u></u></span><span class="v"><b>${pct(v)}</b><small>${c}</small></span></li>`).join('')}</ul>`;

// ---------- review ----------
function vReview() {
  const due = D.deck.filter(x => x.due <= today), soon = [1, 2, 3, 4, 5, 6, 7].map(i => [plus(today, i), D.deck.filter(x => x.due === plus(today, i)).length]), top = Math.max(1, ...soon.map(x => x[1])), W = Object.entries(D.why).sort((a, b) => b[1] - a[1]), sum = W.reduce((a, x) => a + x[1], 0), from = KEYS.map(s => [s, D.deck.filter(x => x.s === s).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]), log = D.all.filter(x => x.it.length);
  return `<section class="wrap head"><h1>Review</h1><p class="lede">Every question you miss comes back after 1, 3, 7 and 16 days. Get it right each time and it is yours for good. Perceptual items are left out: those need fresh figures, not repeats.</p></section>
  <section class="wrap duo"><article class="card duecard"><p class="huge">${count(due.length)}</p><h2>due now</h2>${due.length ? `<p>Each one you fix is a point you lost last time.</p><button type="button" class="btn blue" data-act="review">Review ${Math.min(due.length, 20)}</button>` : `<p>${D.deck.length ? `${plural(D.deck.length, 'question')} waiting for ${D.deck.length === 1 ? 'its' : 'their'} day. You are on top of it.` : 'Missed questions land here on their own.'}</p>`}</article>
  <article class="card"><h2>Coming up</h2><ul class="soon">${soon.map(([d, n]) => `<li><b>${n || ''}</b><i style="height:${n ? Math.max(8, n / top * 90) : 3}px"></i><span>${date(d).toLocaleDateString('en-US', { weekday: 'short' })}</span></li>`).join('')}</ul></article></section>
  ${from.length ? `<section class="wrap"><h2>Where they come from</h2><ul class="card list">${from.map(([s, n]) => `<li>${icon(s)}<span>${SUBS[s].name}</span><b>${n}</b></li>`).join('')}</ul></section>` : ''}
  <section class="wrap"><h2>Why you miss</h2>${sum ? `<div class="card"><ul class="bars">${W.map(([k, n]) => `<li><span class="n">${CAUSE[k] || ''}</span><span class="track"><i style="width:${pct(n / sum)}"></i></span><span class="v"><b>${n}</b></span></li>`).join('')}</ul><p class="fine">Biggest cause: ${CAUSE[W[0][0]].toLowerCase()}. ${FIX[W[0][0]]}</p></div>` : '<p class="lede">Tag a few misses after your next set and the pattern shows up here.</p>'}</section>
  <section class="wrap"><h2>Past sets</h2>${log.length ? `<ul class="card log">${log.slice(-15).reverse().map(s => { const c = total(s); return `<li><a href="#result-${s.id}"><span>${esc(s.title)}</span><span>${dkeyShort(s.at)}</span><b>${c.ok} of ${c.n}</b></a></li>`; }).join('')}</ul>` : '<p class="lede">None yet.</p>'}</section>`;
}

// ---------- learn ----------
const KIND = { lecture: 'Lecture', practice: 'Practice set', answers: 'Answer key', formulas: 'Formula sheet', guide: 'Guide', video: 'Video' };
// CEM's public practice set: first PDF page and number of items for each subtest. The answer key is page 72.
const CEM = 'https://www.cem-inc.org.ph/nmat/', SET = CEM + 'files/downloads/PS_NMAT_0619_-_102219.pdf', PAGE = { ver: 3, ind: 13, qua: 20, per: 29, bio: 43, phy: 50, soc: 57, che: 64 }, cemN = s => SUBS[s].part === 1 ? 40 : 50;
const okFile = f => f && typeof f.title === 'string' && /^https:\/\/(drive|docs)\.google\.com\//.test(f.url);
function vLearn(s) {
  s = SUBS[s] ? s : N.ranking(D, prof)[0]; const S = SUBS[s], mine = lib.filter(f => okFile(f) && (f.s === s || f.s === 'all')).sort((a, b) => (a.s === 'all') - (b.s === 'all') || a.rank - b.rank), list = N.LESSONS.filter(l => l.s === s), did = N.LESSONS.filter(l => D.learned.has(l.id)).length, books = [...new Set(list.flatMap(l => (l.src || []).map(x => x[0])))];
  return `<section class="wrap head"><h1>Learn</h1><p class="lede">${did ? `${did} of ${N.LESSONS.length} lessons done.` : 'Start with a lesson. Tests come later.'}</p><nav class="pick" aria-label="Subtest">${KEYS.map(k => `<a href="#learn-${k}" ${k === s ? 'aria-current="page"' : ''}>${SUBS[k].short}</a>`).join('')}</nav></section>
  <section class="wrap"><h2>Lessons</h2><p class="lede">Short cards with a quick check after each one, then ten questions on the same thing.</p><ol class="card log">${list.map(l => `<li><a href="#lesson-${l.id}"><span>${l.title}</span><span>${plural(l.cards.length, 'card')}</span><b>${D.learned.has(l.id) ? '✓ Done' : les?.id === l.id && les.i ? 'Continue' : 'Start'}</b></a></li>`).join('')}</ol>${books.length ? `<p class="fine">Checked against ${books.map(bookLink).join(', ').replace(/, ([^,]*)$/, ' and $1')} from OpenStax. They are free, so use them when you want more.</p>` : ''}</section>
  <section class="wrap"><article class="card tactic">${icon(s)}<div><h2>${S.name}</h2><p>30 items in ${S.min} minutes. That is ${Math.round(S.min * 2)} seconds each.</p><ul class="tips">${N.TIPS[s].map(x => `<li>${x}</li>`).join('')}</ul></div></article></section>
  <section class="wrap"><h2>From the test makers</h2><p class="lede">CEM wrote this practice set, so nothing is closer to the real test. It is from 2019 and has more items per subtest than today’s exam.</p><ul class="card log"><li><a href="${SET}#page=${PAGE[s]}" target="_blank" rel="noopener"><span>${S.name}: ${cemN(s)} official items</span><span>Starts on page ${PAGE[s]}</span><b>Practice set</b></a></li><li><a href="${SET}#page=72" target="_blank" rel="noopener"><span>Official answer key</span><span>Page 72</span><b>Answer key</b></a></li><li><a href="${CEM}brief-description-test" target="_blank" rel="noopener"><span>What the NMAT tests</span><span>Skills, sections and times</span><b>Guide</b></a></li></ul></section>
  <section class="wrap topics">${Object.keys(S.topics).map((t, i) => `<article class="card"><header><h3>${t}<small>${S.topics[t].cem} of ${cemN(s)} items in CEM’s set</small></h3><button type="button" class="btn" data-act="drill" data-s="${s}" data-t="${i}" data-n="5">Try 5</button></header><ul class="tips">${N.NOTES[s][t].map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('')}</section>
  ${mine.length ? `<section class="wrap"><h2>Files to read</h2><p class="lede">Best ones first. Read one, then try five questions here.</p><ul class="card log">${mine.map(f => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener"><span>${esc(f.title)}</span><span>${f.best ? esc(cap(f.best)) : ''}</span><b>${KIND[f.kind] || 'File'}</b></a></li>`).join('')}</ul></section>` : ''}`;
}

// ---------- lessons ----------
// One card teaches one idea, then asks about it. les remembers the place: { id, i: card, a: { card: choice } }.
// shortcut: only the last opened lesson keeps its place, add one record per lesson if that ever annoys.
let les = LS.get('nmat-lesson');
const bookLink = b => `<a href="https://openstax.org/details/books/${N.BOOKS[b][1]}" target="_blank" rel="noopener">${N.BOOKS[b][0]}</a>`;
const ask = (l, i) => { const c = l.cards[i]; if (c.key) return item(c.key); const o = N.rngOf(parseInt(N.hash(l.id + i), 36)).shuffle([c.c, ...c.d]); return { q: c.q, o, a: o.indexOf(c.c), why: c.why }; };
const solved = key => { const it = item(key); return `<div class="solved">${stem(it)}${marked(it, -1)}<div class="why">${it.why}</div></div>`; };
const practiceLesson = (l, n) => startDrill(l.s, l.t, n, questOf(l.id), l.title, null, l.re), questOf = id => N.quests(D, prof, Date.now()).find(q => q.les === id)?.id;
function vLesson(id) {
  const l = N.lessonOf(id); if (!l) return '<section class="wrap head"><h1>Lesson not found</h1><p><a href="#learn">Back to Learn</a></p></section>';
  if (les?.id !== id || !(les.i <= l.cards.length)) les = { id, i: 0, a: {} };
  const n = l.cards.length, i = les.i, right = l.cards.filter((c, j) => les.a[j] === ask(l, j).a).length, line = () => pulse(l.cards.map((c, j) => les.a[j] === undefined ? j === i ? 'at' : '' : les.a[j] === ask(l, j).a ? 'g' : 'b'), `${right} of ${n} checks right`);
  if (i === n) {
    const next = [...N.syllabus(prof).core, ...N.syllabus(prof).rest].find(x => !D.learned.has(x.id)), miss = l.cards.map((c, j) => [c, j]).filter(([, j]) => les.a[j] !== ask(l, j).a);
    return `<section class="wrap drill lesson"><header><a class="link" href="#learn-${l.s}">All lessons</a>${line()}<p>Done</p></header><h1>${right === n ? 'You’ve got this one' : 'Good. Now use it'}${you()}.</h1><p class="lede">${right} of ${n} checks right. Ten questions now will make it stick.</p><p class="line"><button type="button" class="btn blue" data-act="use" data-les="${id}">Practice it, 10 questions</button>${next ? `<a class="btn" href="#lesson-${next.id}">Next lesson: ${next.title}</a>` : ''}<button type="button" class="link" data-act="again">Read it again</button></p>
    ${miss.length ? `<h2>Worth a second look</h2><ul class="card log">${miss.map(([c, j]) => `<li><button type="button" data-act="card" data-i="${j}"><span>${c.h}</span><b>Card ${j + 1}</b></button></li>`).join('')}</ul>` : ''}${l.src ? `<p class="fine">Checked against ${l.src.map(([b, ch]) => `${bookLink(b)}, chapter${/\D/.test(ch) ? 's' : ''} ${ch}`).join('; ')}. OpenStax books are free to read.</p>` : ''}</section>`;
  }
  return win(lesView());
}
function lesView() {
  const l = N.lessonOf(les.id), n = l.cards.length, i = les.i, c = l.cards[i], it = ask(l, i), pk = les.a[i], done = pk !== undefined, ok = pk === it.a, right = l.cards.filter((x, j) => les.a[j] === ask(l, j).a).length, open = l.cards.findIndex((x, j) => les.a[j] === undefined);
  return { title: l.title, secs: [{ name: 'Lesson', tot: n, att: Object.keys(les.a).length }], now: 0, i, hold: !done, pages: l.cards.map((x, j) => ({ an: les.a[j] !== undefined, off: open >= 0 && j > open })),
    info: 'Read the card first. Then answer the quick check. Next opens after you answer.', end: ['closeles', 'Close Lesson'], last: done ? ['card', 'Finish Lesson', n] : null,
    left: { head: `Card ${i + 1}`, body: `<article class="teach"><p class="tt"><b>${SUBS[l.s].name.toUpperCase()}</b><u>${l.title}</u></p><h2>${c.h}</h2>${N.cardHTML(c.body, solved)}</article>` },
    right: { head: 'Quick check', body: `${stem(it)}${done ? marked(it, pk) : choose(it, 'check')}${done ? `<div class="fb" aria-live="polite"><h2 class="${ok ? 'g' : 'b'}">${ok ? '✓ ' + pick(YES, i + right) : `✕ It’s ${L(it.a)}`}</h2><div class="why">${it.why}</div></div>` : ''}` } };
}
function check(j) { if (les.a[les.i] !== undefined) return; les.a[les.i] = j; LS.set('nmat-lesson', les); paint(); toNext(); }
function card(i) {
  const l = N.lessonOf(les.id), n = l.cards.length; les.i = i; off = null;
  if (i === n && !les.saved) { // every check is answered by now, because Next only shows after an answer
    const id = uid(); les.saved = id; sessions[id] = { id, at: Date.now(), kind: 'lesson', les: l.id, title: l.title, q: questOf(l.id) || '', n, ok: l.cards.filter((c, j) => les.a[j] === ask(l, j).a).length, it: [] }; recount(); save(id); reward();
  }
  LS.set('nmat-lesson', les); paint(true);
}

// ---------- progress ----------
let what = null;
function estimateBlock() {
  if (!prof.last) return '<section class="wrap"><h2>What it takes</h2><p class="lede">Add your last NMAT scores in Settings to see how far 40 is.</p></section>';
  what = what || Object.fromEntries(KEYS.map(s => [s, prof.last[s]]));
  return `<section class="wrap"><h2>What it takes</h2><p class="lede">Slide a subtest to see what it does to your percentile.</p><div class="card takes"><div class="est" id="est" aria-live="polite">${estText()}</div><div class="sliders">${N.ranking(N.derive({}), prof).map(s => `<label><span>${SUBS[s].name}</span><input type="range" min="200" max="800" step="5" value="${what[s]}" data-what="${s}" style="--v:${(what[s] - 200) / 6}%"><output>${what[s]}</output></label>`).join('')}</div><p class="line"><button type="button" class="btn blue" data-act="lift">Raise the weakest four by 50</button><button type="button" class="link" data-act="unlift">Back to last result</button></p><p class="fine">An estimate. CEM publishes no formula, so this averages the eight subtests and is anchored to your real result.</p></div></section>`;
}
function estText() { const e = N.estimate(prof.last, what); return `<p class="huge">${e.pr}</p><p class="unit">estimated percentile</p><div class="scale"><i style="width:${e.pr}%"></i><u style="left:40%"><span>40 to pass</span></u><u style="left:50%" class="g"><span>50 to be safe</span></u></div><p>${e.gps >= e.goal ? `General score ${e.gps}. That clears the safe line.` : e.gps >= e.line ? `General score ${e.gps}. Over 40. ${plural(e.goal - e.gps, 'point')} more puts you at 50, which leaves room for a bad day.` : `General score ${e.gps}, ${plural(e.line - e.gps, 'point')} short of 40. That is ${(e.line - e.gps) * 8} points spread over eight subtests. Very doable.`}</p>`; }
function vProgress() {
  const B = N.badges(D, prof, Date.now()), start = D.all.length ? dkey(D.all[0].at) : today, first = plus(start, -date(start).getDay()), span = Math.max(1, days(first, prof.exam) + 1), done = KEYS.map(s => [s, N.subStat(D, s)]), n = D.att.filter(x => !x.blank).length;
  return `<section class="wrap head"><h1>Progress</h1><p class="lede">${n ? `${plural(n, 'question')} answered and ${plural(D.xp, 'point')} earned. All of it counts.` : 'It starts with one set.'}</p></section>
  ${estimateBlock()}
  <section class="wrap"><h2>Subtests now</h2><p class="lede">Last 60 first tries. Repeats do not count. The line marks 75%.</p><div class="card">${bars(done.map(([s, c]) => [`<a href="#practice-${s}">${SUBS[s].name}</a>`, prof.last ? `Last NMAT ${prof.last[s]}` : '', c.acc, c.n ? `of ${c.n}, ${secs(c.ms)} each` : 'no data yet']))}</div></section>
  <section class="wrap"><h2>Days on duty</h2><div class="card"><div class="cal" role="img" aria-label="${plural(Object.keys(D.perDay).length, 'day')} with practice since ${short(start)}">${Array.from({ length: span }, (_, i) => { const d = plus(first, i), n = D.perDay[d] || 0; return `<i class="${d === prof.exam ? 'ex' : d === prof.school ? 'sc' : d === today ? 'td' : d > today ? 'fu' : ''}" style="--c:${n ? pct(Math.min(1, .25 + n / 80)) : '0%'}" title="${short(d)}: ${d === prof.exam ? 'test day' : d === prof.school ? 'classes resume' : plural(n, 'question')}"></i>`; }).join('')}</div><p class="fine key"><span><i class="td"></i>Today</span><span><i class="sc"></i>Classes resume</span><span><i class="ex"></i>Test day</span></p></div></section>
  <section class="wrap"><h2>Milestones</h2><ul class="badges">${B.map(b => `<li class="card ${b.on ? 'on' : ''}">${rings([[b.v, b.of, 'r1']], `${b.v} of ${b.of}`)}<b>${b.name}</b><span>${b.how}</span><em>${b.on ? '✓ Done' : `${b.v.toLocaleString('en-US')} of ${b.of.toLocaleString('en-US')}`}</em></li>`).join('')}</ul></section>`;
}

// ---------- results ----------
let show = 'miss';
const qlist = id => sessions[id].it.map((r, i) => { const x = N.unpack(r); return show === 'all' || !x.ok ? `<details data-ses="${id}" data-i="${i}"><summary><b>${i + 1}</b><span class="${x.ok ? 'g' : 'b'}">${x.ok ? '✓ Right' : x.blank ? '– Blank' : '✕ Wrong'}</span><span>${x.t}</span><span class="r">${secs(x.ms)}</span></summary><div class="in"></div></details>` : ''; }).join('') || '<p class="none">No misses in this set.</p>';
function vResult(id) {
  const s = sessions[id]; if (!s || !s.it.length) return '<section class="wrap head"><h1>Result not found</h1><p><a href="#today">Back to Today</a></p></section>';
  const it = s.it.map(N.unpack), c = N.count(it), test = TESTS.includes(s.kind), f = N.count(D.att.filter(x => x.ses === id && !x.rep)), subs = KEYS.filter(k => it.some(x => x.s === k)), blanks = it.filter(x => x.blank).length, miss = c.n - c.ok;
  const tops = {}; it.forEach(x => { (tops[x.s + '|' + x.t] = tops[x.s + '|' + x.t] || []).push(x); }); const worst = Object.entries(tops).map(([k, l]) => [k, N.count(l)]).filter(x => x[1].n >= 2 && x[1].acc < READY).sort((a, b) => a[1].acc - b[1].acc).slice(0, 3), qs = N.quests(D, prof, Date.now()), left = qs.find(q => !q.done);
  const line = c.acc >= READY ? 'Over the 75% line.' : test ? `${pct(READY)} is the target. That is ${plural(Math.ceil(READY * c.n) - c.ok, 'more right answer')}.` : miss ? it.some(x => !x.ok && x.s !== 'per') ? 'The ones you missed come back tomorrow.' : 'Speed comes with fresh figures, so do another set soon.' : 'Not a single miss.';
  return `<section class="wrap head result"><div class="dial">${rings([[c.ok, c.n, c.acc >= READY ? 'r2' : 'r1']], `${pct(c.acc)} right`)}<p>${count(Math.round(c.acc * 100))}<small>%</small></p></div><div><h1>${verdict(c.acc, test)}${you()}.</h1><p class="lede"><b>${c.ok} of ${c.n} right.</b> ${esc(s.title)}, ${dkeyShort(s.at)}. ${line}</p>${test && blanks ? `<p class="lede"><b>${plural(blanks, 'item')} left blank.</b> CEM’s bulletin lists no penalty for wrong answers. Always guess.</p>` : ''}${f.n !== c.n && f.n ? `<p class="lede">On questions you had never seen: ${pct(f.acc)} of ${f.n}.</p>` : ''}${qs.length && !left ? '<p class="lede"><b>That was the last one for today.</b> You did what you said you would. Go rest.</p>' : ''}<p class="line">${left ? `<button type="button" class="btn blue" data-act="quest" data-i="${left.i}">Next: ${left.title}</button>` : ''}<a class="btn" href="#today">Back to Today</a></p></div>${it.length <= 60 ? pulse(it.map(x => x.ok ? 'g' : x.blank ? '' : 'b'), `${c.ok} right, ${miss} missed`) : ''}</section>
  ${subs.length > 1 ? `<section class="wrap"><h2>By subtest</h2><div class="card">${bars(subs.map(k => { const x = N.count(it.filter(y => y.s === k)); return [SUBS[k].name, `${secs(x.ms)} each, ${Math.round(SUBS[k].min * 2)} s allowed`, x.acc, `${x.ok} of ${x.n}`]; }))}</div></section>` : ''}
  ${worst.length ? `<section class="wrap"><h2>Work on these</h2><p class="lede">This is where the next points are.</p><ul class="card log">${worst.map(([k, x]) => { const [a, t] = k.split('|'); return `<li><button type="button" data-act="drill" data-s="${a}" data-t="${Object.keys(SUBS[a].topics).indexOf(t)}" data-n="10"><span>${t}</span><span>${SUBS[a].name}</span><b>${x.ok} of ${x.n}</b></button></li>`; }).join('')}</ul></section>` : ''}
  <section class="wrap"><h2>Questions</h2><div class="line">${seg('Show', [['miss', `Missed ${miss}`], ['all', `All ${c.n}`]], show === 'all' ? 1 : 0, 'show')}</div><div class="card qs" data-id="${id}">${qlist(id)}</div></section>`;
}
function fillDetail(d) {
  const box = $('.in', d); if (!d.open || box.firstChild) return;
  const s = sessions[d.dataset.ses], x = N.unpack(s.it[d.dataset.i]), it = item(x.key);
  box.innerHTML = it ? `${it.ai ? '<p class="fine">Written by Claude</p>' : ''}${stem(it)}${marked(it, x.pick)}<div class="why">${it.why}</div>${tutorBtn(x.key, x.pick)}${x.ok ? '' : causes(s.id, d.dataset.i, (s.why || {})[d.dataset.i])}` : '<p>This question is no longer stored.</p>';
}

// ---------- runs ----------
// A run is one sitting: a drill with answers shown as you go, or a timed test. It survives a reload.
let last = 0;
const part = () => run.parts[run.p], cur = () => part().keys[run.i], mins = m => m * 6e4;
const stash = () => { savedAt = Date.now(); LS.set('nmat-runat', savedAt); gpush(); if (run) LS.set('nmat-run', run); else LS.del('nmat-run'); };
function begin(r) { run = { id: uid(), at: Date.now(), p: 0, i: 0, a: {}, m: {}, f: {}, ok: {}, used: 0, brk: 0, pre: 0, fin: 0, state: r.test ? 'intro' : 'go', ...r }; run.parts.forEach(p => { p.keys = p.keys.filter(item); }); if (!run.parts[0].keys.length) { run = null; return; } if (dlg.open) dlg.close(); last = Date.now(); unfilter(); stash(); paintRun(true); }
function startDrill(s, t, n, q, title, weights, re) {
  const keys = t ? N.draw(s, t, n, D.seen, new Set(), re) : N.drawSub(s, n, D.seen, new Set(), weights);
  begin({ kind: 'drill', title: title || (t ? t : SUBS[s].name), q, parts: [{ keys }] });
}
function startReview(n, q) {
  const l = D.deck.filter(x => x.due <= today).sort((a, b) => a.box - b.box || (a.due < b.due ? -1 : 1)).slice(0, n).map(x => x.key[0] === 'g' ? x.key : `${x.id}:${Math.floor(Math.random() * 2 ** 31)}`);
  if (l.length) begin({ kind: 'review', title: 'Review', q, parts: [{ keys: l }] });
}
function startTest(k, q) {
  const used = new Set(), sub = (list, n) => list.flatMap(s => N.drawSub(s, typeof n === 'number' ? n : n[s], D.seen, used)), P = (label, list, n, m) => ({ label, limit: mins(m), keys: sub(list, n) });
  const parts = k === 'diag' ? [P('Diagnostic', KEYS, N.diagPlan(prof, D), 45)] : k === 'p1' ? [P('Part 1', N.PART[1], 30, 135)] : k === 'p2' ? [P('Part 2', N.PART[2], 30, 90)] : k === 'half' ? [P('Part 1', N.PART[1], 15, 67.5), P('Part 2', N.PART[2], 15, 45)] : [P('Part 1', N.PART[1], 30, 135), P('Part 2', N.PART[2], 30, 90)];
  begin({ kind: k, test: true, rest: mins(k === 'full' ? 10 : 5), title: k === 'diag' ? 'Diagnostic' : MOCK[k][0], q, parts });
}
function startQuest(i) {
  const q = N.quests(D, prof, Date.now()).find(x => x.i === i); if (!q) return; const n = q.done ? q.n : Math.max(5, q.n - q.got);
  if (q.kind === 'lesson') { if (D.all.some(x => x.kind === 'lesson' && x.q === q.id)) practiceLesson(N.lessonOf(q.les), n); else go('lesson-' + q.les); }
  else if (q.kind === 'drill') startDrill(q.s, null, n, q.id, q.title, { [q.t]: 2.5 }); else if (q.kind === 'review') startReview(q.n, q.id); else startTest(q.kind, q.id);
}
// Adds the time since the last call to the question and the part. Capped so a sleeping laptop does not eat the exam; the clock also holds while the page is closed.
function lap() {
  const now = Date.now(), d = Math.min(now - last, 7e4); last = now; if (!run) return;
  if (run.state !== 'go') { const k = { intro: 'pre', break: 'brk', end: 'fin' }[run.state]; run[k] = (run[k] || 0) + d; }
  else if (!run.shown) { const k = cur(); if (k) run.m[k] = (run.m[k] || 0) + d; run.used += d; }
}
function tick() {
  if (!run) { const d = dkey(Date.now()); if (d !== today) { today = d; refresh(); } return; }
  lap(); if (run.test && run.state !== 'intro') { const S = sections()[secNow()]; if (S.used >= S.limit) return run.state === 'break' ? nextPart() : run.state === 'end' ? finish() : endPart(); }
  times(); const el = $('#saved'); if (el) el.textContent = Math.floor((Date.now() - savedAt) / 1000);
  if (Math.floor(Date.now() / 1000) % 5 === 0) stash();
}
// A timed part has one page more than it has items: the End of Part page.
function move(i) { lap(); run.i = Math.max(0, Math.min(part().keys.length - (run.test ? 0 : 1), i)); run.shown = !run.test && run.a[cur()] !== undefined; stash(); paintRun(true); }
function endPart() { lap(); if (dlg.open) dlg.close(); unfilter(); run.state = run.p < run.parts.length - 1 ? 'break' : 'end'; stash(); paintRun(true); }
function nextPart() { unfilter(); run.p++; run.i = 0; run.used = 0; run.brk = 0; run.state = 'go'; last = Date.now(); stash(); paintRun(true); }
function finish(partial) {
  lap(); const r = run, keys = r.parts.flatMap(p => p.keys).filter(k => r.a[k] !== undefined || (r.test && !partial));
  if (dlg.open) dlg.close(); run = null; stash(); document.body.classList.remove('running');
  if (!keys.length) return go('today');
  const ses = { id: r.id, at: r.at, end: Date.now(), kind: partial && r.test ? 'drill' : r.kind, q: r.q || '', title: partial && r.test ? r.title + ', unfinished' : r.title, it: keys.map(k => { const it = item(k), pick = r.a[k] ?? -1; return N.pack({ key: k, s: it.s, t: it.t, pick, ok: pick === it.a, ms: r.m[k] || 0 }); }), why: r.why || {} };
  sessions[ses.id] = ses; recount(); save(ses.id);
  reward(); show = 'miss'; go('result-' + ses.id);
}
function reward() {
  const qs = N.quests(D, prof, Date.now()), b = 'bonus-' + today; if (qs.length && qs.every(q => q.done) && !sessions[b]) { sessions[b] = { id: b, at: Date.now(), kind: 'bonus', title: 'Session complete', xp: 50, it: [] }; recount(); save(b); }
}

// ---------- exam window ----------
// Same parts in the same places as CEM's own test window (Candidate Online Assessment Guide, August 2026, pages 13 to 18
// and 47 to 51). Drills and lessons use it too, so nothing on test day looks new. CEM's logo stays out: this is practice.
const ic = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = {
  cloud: ic('M7 18.500a4.500 4.500 0 0 1-.6-9A6 6 0 0 1 18 10.500a4 4 0 0 1-.6 8zM9.500 13.700l2 2 3.500-3.700'), clock: ic('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.500V12l3 2'), full: ic('M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'),
  gear: ic('M12.220 2h-.440a2 2 0 0 0-2 2v.180a2 2 0 0 1-1 1.730l-.430.250a2 2 0 0 1-2 0l-.150-.080a2 2 0 0 0-2.730.730l-.220.380a2 2 0 0 0 .730 2.730l.150.100a2 2 0 0 1 1 1.720v.510a2 2 0 0 1-1 1.740l-.150.090a2 2 0 0 0-.730 2.730l.220.380a2 2 0 0 0 2.730.730l.150-.080a2 2 0 0 1 2 0l.430.250a2 2 0 0 1 1 1.730V20a2 2 0 0 0 2 2h.440a2 2 0 0 0 2-2v-.180a2 2 0 0 1 1-1.730l.430-.250a2 2 0 0 1 2 0l.150.080a2 2 0 0 0 2.730-.730l.220-.390a2 2 0 0 0-.730-2.730l-.150-.080a2 2 0 0 1-1-1.740v-.500a2 2 0 0 1 1-1.740l.150-.090a2 2 0 0 0 .730-2.730l-.220-.380a2 2 0 0 0-2.730-.730l-.150.080a2 2 0 0 1-2 0l-.430-.250a2 2 0 0 1-1-1.730V4a2 2 0 0 0-2-2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'),
  info: '<svg class="i solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1.300 15.500h-2.600v-7h2.600zM12 9a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3z"/></svg>', grid: '<svg class="i solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>',
  mark: ic('M7 4h10v16l-5-4-5 4z'), wipe: ic('M9 19h11M4.700 13.700l8.200-8.200a2 2 0 0 1 2.800 0l3.300 3.300a2 2 0 0 1 0 2.800L11.600 19H9.200l-4.500-4.500a.6.6 0 0 1 0-.8zM9 9.500l6 6'), down: '<svg class="i solid tri" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9h12l-6 7z"/></svg>',
  prev: ic('M15 5l-7 7 7 7'), next: ic('M9 5l7 7-7 7'), back: ic('M20 12H5M11 5.500L4.500 12l6.500 6.500'), fwd: ic('M4 12h15M13 5.500l6.500 6.500-6.500 6.500'), warn: ic('M12 4l9.500 16h-19zM12 10v5M12 17.500v.3')
};
// Directions above each item, in our own words. CEM prints a heading and directions on every item, and says there when a whiteboard is allowed.
const DIR = {
  'Analogies': 'Each item gives three words. The second word goes with the first in a certain way. Choose the word that goes with the third word in that same way.', 'Reading comprehension': 'Read the selection. Then answer the item from what the selection says or implies.',
  'Figure series': 'The figures change step by step. Find the pattern, then choose the figure that should come next.', 'Figure grouping': 'Four of the five figures are alike in some way. Choose the one that is different.', 'Number and letter series': 'Find the rule behind the series. Then choose the number or letter that should come next.',
  'Fundamental operations': 'For each item, choose the correct answer from the four choices.', 'Problem solving': 'Solve the problem. Then choose the correct answer from the four choices.', 'Data interpretation': 'Use the data below to answer the item.',
  'Hidden figure': 'Choose the drawing that contains the simple figure. The figure can sit anywhere in the drawing, but its size, shape and direction stay the same.', 'Mirror image': 'Choose the mirror image of the figure, as if a mirror stood along its right side.', 'Identical information': 'Choose the entry that is exactly the same as the one given, in order, spelling, numbers and punctuation.'
};
const heading = it => `<p class="tt"><b>TEST ${'ABCD'[N.PART[SUBS[it.s].part].indexOf(it.s)]}. ${SUBS[it.s].name.toUpperCase()}</b>${SUBS[it.s].part === 1 ? `<u>${it.t}</u>` : ''}${it.ai ? '<em>Written by Claude</em>' : ''}</p><p class="dir">${DIR[it.t] || 'Choose the best answer from the four choices.'}${it.calc ? ' <b>You may use your whiteboard for scratch work on this item.</b>' : ''}</p>`;

let filt = 'all', list = null, off = null, savedAt = Date.now(), W = null, fz = LS.get('nmat-fz') || 1;
const unfilter = () => { filt = 'all'; list = null; off = null; }, view = () => run ? runView() : lesView();
const shown = () => list || W.pages.map((_, i) => i), HIT = { all: () => true, an: p => p.an, fl: p => p.fl, un: p => !p.an };
const num = i => { const p = W.pages[i]; return `<button type="button" data-act="jump" data-i="${i}" class="${p.an ? 'an' : ''} ${p.fl ? 'fl' : ''}" ${i === W.i ? 'aria-current="true"' : ''} ${p.off ? 'disabled' : ''} aria-label="${i + 1}${p.an ? ', attempted' : ''}${p.fl ? ', revisit later' : ''}">${i + 1}</button>`; };
function strip() { // ten numbers at a time, like the exam
  const l = shown(), per = innerWidth < 861 ? 6 : 10, from = off ?? Math.floor(Math.max(0, l.indexOf(W.i)) / per) * per, go = (k, icon, on, t) => `<button type="button" class="chev" data-act="strip" data-k="${k}" ${on ? '' : 'disabled'} aria-label="${t}">${icon}</button>`;
  return `${go(from - per, I.prev, from > 0, 'Earlier numbers')}<div class="nums" role="group" aria-label="Page numbers">${l.slice(from, from + per).map(num).join('')}</div>${go(from + per, I.next, from + per < l.length, 'Later numbers')}`;
}
const step = d => { const l = shown(), at = l.indexOf(W.i); return at < 0 ? undefined : l[at + d]; };
function nav() {
  const p = step(-1), n = step(1);
  return `${p !== undefined ? `<button type="button" data-act="jump" data-i="${p}">Previous</button>` : ''}${n !== undefined ? `<button type="button" class="nx" data-act="jump" data-i="${n}" ${W.hold ? 'disabled' : ''}>Next</button>` : W.last ? `<button type="button" class="nx sect" data-act="${W.last[0]}" data-i="${W.last[2] ?? ''}">${W.last[1]}</button>` : ''}`;
}
const side = () => { const p = step(-1), n = step(1); return `${p !== undefined ? `<button type="button" class="arrow l" data-act="jump" data-i="${p}" aria-label="Previous">${I.back}</button>` : ''}${n !== undefined && !W.hold ? `<button type="button" class="arrow r" data-act="jump" data-i="${n}" aria-label="Next">${I.fwd}</button>` : ''}`; };
const attempted = () => { const l = shown(); return `Attempted: ${l.filter(i => W.pages[i].an).length}/${l.length}`; };
const grid = () => `<div class="ph"><b>Filter by</b><button type="button" class="shut" popovertarget="pgrid" popovertargetaction="hide" aria-label="Close">✕</button></div><div class="fseg">${[['all', 'All'], ['an', 'Attempted'], ['fl', 'Revisited'], ['un', 'Unattempted']].map(([k, t]) => `<button type="button" data-act="filter" data-k="${k}" aria-pressed="${filt === k}">${t}</button>`).join('')}</div><div class="gnums">${shown().map(num).join('')}</div><p class="legend"><span class="k1a">Attempted</span><span class="k2a">Revisited</span><span class="k3a">Unattempted</span></p>`;
const sizes = () => `<b>Font size</b><div class="fseg">${[[.9, 'Small'], [1, 'Standard'], [1.2, 'Large']].map(([v, t]) => `<button type="button" data-act="font" data-k="${v}" aria-pressed="${fz === v}">${t}</button>`).join('')}</div>`;
const status2 = S => `<div class="stat"><i><u style="width:${S.att / S.tot * 100}%"></u></i><span>${S.att} of ${S.tot}</span></div>`;
const left2 = S => S.limit === undefined ? '' : clock(S.limit - S.used);
function win(w) {
  W = w; const now = w.secs[w.now], pop = (id, width, body, cls = '') => `<div popover id="${id}" data-w="${width}" class="${cls}">${body}</div>`, timed = now.limit !== undefined;
  return `<header class="wh"><span class="logo">NMAT OS</span><p class="who"><span>${esc(prof.name) || 'Candidate'}</span><b>${esc(w.title)}</b><i>/ ${I.cloud} Saved: <span id="saved">0</span> seconds ago</i></p>
  ${timed ? `<button type="button" class="clk" popovertarget="ptime">${I.clock}<span>Section Time:</span><b id="clock">${left2(now)}</b>${I.down}</button>` : ''}${document.fullscreenEnabled ? `<button type="button" class="hi" data-act="full" aria-label="Full screen">${I.full}</button>` : ''}<button type="button" class="hi" popovertarget="psize" aria-label="Font size">${I.gear}</button><button type="button" class="fin" data-act="${w.end[0]}">${w.end[1]}</button></header>
  <div class="wf"><div class="wb"><div class="sl"><button type="button" class="sec" popovertarget="psec"><span>${w.now + 1}. ${esc(now.name)}</span>${I.down}</button><button type="button" class="sq" popovertarget="pinfo" aria-label="Section and test instructions">${I.info}</button></div><div class="strip" id="strip">${strip()}</div><button type="button" class="sq" popovertarget="pgrid" aria-label="Question filter and navigation">${I.grid}</button><div class="nav" id="nav">${nav()}</div></div>
  <p class="att" id="att">${attempted()}</p>
  <div class="wq"><section class="lq"><header><h1 class="qn">${w.left.head}</h1>${w.left.tool || ''}</header>${w.left.body}</section><section class="rq"><header><h2 class="qn">${w.right.head}</h2>${w.right.tool || ''}</header>${w.right.body}</section></div>
  <div id="side">${side()}</div><footer class="wfoot"><span>NMAT OS practice</span><span>Not an official CEM test</span></footer></div>
  ${timed ? pop('ptime', 230, timeText(), 'navy') : ''}${pop('psec', 330, `<ol class="slist">${w.secs.map((S, i) => `<li ${i === w.now ? 'aria-current="true"' : ''}><b>${i + 1}. ${esc(S.name)}</b><span>${S.limit === undefined ? '' : `Remaining Time: ${left2(S)}`}</span>${status2(S)}</li>`).join('')}</ol>`)}${pop('pinfo', 360, `<b>Instructions</b><p>${w.info}</p>`)}${pop('pgrid', 380, grid())}${pop('psize', 270, sizes())}`;
}
// Refreshes the numbers and buttons without touching the question, so a click never moves the page.
function bar() { W = view(); $('#strip').innerHTML = strip(); $('#nav').innerHTML = nav(); $('#side').innerHTML = side(); $('#att').textContent = attempted(); $('#pgrid').innerHTML = grid(); }
function swap(html, top) { // a redraw of the same screen keeps each pane where it was
  const at = top ? [] : [...app.querySelectorAll('.lq, .rq')].map(x => x.scrollTop); app.innerHTML = html; app.querySelectorAll('.lq, .rq').forEach((x, i) => { x.scrollTop = at[i] || 0; });
}
function toNext() { const b = $('#nav .nx'); if (b) b.focus({ preventScroll: true }); $('.fb')?.scrollIntoView({ block: 'nearest' }); }

// CEM's five sections: reminders, Part 1, break, Part 2, end page. A drill is one section on the exam's pace.
function sections() {
  const ok = run.ok || {}, made = P => P.keys.filter(k => run.a[k] !== undefined).length;
  if (!run.test) return run.parts.map(P => ({ name: run.title, limit: P.keys.reduce((a, k) => a + SUBS[item(k).s].min * 2000, 0), used: run.used, tot: P.keys.length, att: made(P) }));
  const now = secNow(), S = [{ name: 'Important Reminders', limit: mins(12), used: run.pre || 0, tot: 1, att: +!!ok.intro }];
  run.parts.forEach((P, p) => { if (p) S.push({ name: 'Test Break', limit: run.rest, used: run.brk, tot: 1, att: +!!ok['b' + p] }); S.push({ name: P.label, limit: P.limit, used: p === run.p && run.state === 'go' ? run.used : 0, tot: P.keys.length + 1, att: made(P) + !!ok['p' + p] }); });
  S.push({ name: 'End Test Page', limit: mins(1), used: run.fin || 0, tot: 1, att: +!!ok.end }); S.forEach((x, i) => { if (i < now) x.used = x.limit; }); return S;
}
const secNow = () => !run.test || run.state === 'intro' ? 0 : run.state === 'end' ? run.parts.length * 2 : run.p * 2 + (run.state === 'break' ? 2 : 1);
const pageId = () => run.state === 'go' ? 'p' + run.p : run.state === 'break' ? 'b' + (run.p + 1) : run.state, markId = () => run.state === 'go' && cur() || pageId();
const timeText = () => { const S = view().secs, n = view().now, l = S.map(x => Math.max(0, x.limit - x.used)); return `<p>Section Time left: ${clock(l[n])}</p><p>Test Time left: ${clock(l.slice(n).reduce((a, b) => a + b, 0))}</p>`; };
function times() { const S = sections()[secNow()], el = $('#clock'); if (el) el.textContent = left2(S); if ($('#ptime')?.matches(':popover-open')) $('#ptime').innerHTML = timeText(); }

const ticks = text => `<div class="opts">${[0, 1].map(i => `<label class="opt"><input type="checkbox" data-tick="${i}" ${(run.ok || {})[pageId()] === i + 1 ? 'checked' : ''}><span>${text}</span></label>`).join('')}</div>`;
// The pages around the items, in our own words but in CEM's order and colors.
const PAGE_TEXT = {
  intro: S => `<div class="page"><h2>IMPORTANT REMINDERS</h2><p><b>This is NOT yet the start of the test.</b> It starts when you press <b>Next Section</b>.</p><p>You are about to take the <b>${run.title}</b>. It has ${S.length} sections, and each one has its own time:</p><table class="dt"><tr><th>Section</th><th>Time</th></tr>${S.map((x, i) => `<tr><th>(${i + 1}) ${x.name}${x.tot > 1 ? `, ${x.tot - 1} items` : ''}</th><td>${clock(x.limit)}</td></tr>`).join('')}</table><ul class="tips"><li>Time you save in one section is not added to the next.</li><li>You cannot return to a section you have left.</li><li>Answer every item. A blank and a wrong answer cost the same.</li><li>Slow item? Choose a letter, press Revisit Later, and move on.</li><li>Whiteboard and marker only. No calculator, no paper. Phone in another room.</li><li>Sitting at a computer? Use a mouse, as you will on test day.</li></ul><p><b>Breathe out. We got this${you()}.</b></p><p>Tick a box when you are ready.</p></div>`,
  part: P => `<div class="page box navy"><h2>END OF ${P.label.toUpperCase()}</h2><p><b>Do not press Finish Test.</b></p><p>You have reached the end of ${P.label === 'Diagnostic' ? 'the diagnostic' : P.label}. Every answer is saved, including the items you marked Revisit Later.</p><p>Check the number grid for blanks before you move on. To continue, press <b class="tag grn">Next Section</b>.</p><p>You CANNOT go back once you press it.</p><p><u>Tick a box to confirm that you understand.</u></p></div>`,
  break: () => `<div class="page box blu"><h2>TEST BREAK</h2><p><b>Halfway. Well done.</b></p><p>This is your ${run.rest / 6e4}-minute break. Stand up, stretch, drink water, use the restroom, and rest your eyes on something far away.</p><p>Part 1 is closed, so let it go. When the time runs out, Part 2 starts by itself.</p><p><u>Tick a box to confirm that you understand.</u></p></div>`,
  end: () => `<div class="page box grn"><h2>END OF TEST</h2><p><b>You did it${you()}.</b></p><p>You have reached the end of the ${run.title.toLowerCase()}. Every answer is saved.</p><p><u>Tick a box to confirm that you understand.</u></p><p>To see your score, press <b class="tag red">Finish Test</b> or wait for the timer to run out.</p></div>`
};
function runView() {
  const P = part(), S = sections(), go = run.state === 'go', k = go ? cur() : undefined, id = pageId(), ok = run.ok || {}, n = P.keys.length, fl = run.f[markId()];
  const w = { title: run.title, secs: S, now: secNow(), i: go ? run.i : 0, end: ['close', 'Finish Test'], pages: [...(go ? P.keys.map(x => ({ an: run.a[x] !== undefined, fl: run.f[x] })) : []), ...(run.test ? [{ an: !!ok[id], fl: run.f[id] }] : [])] };
  const later = `<button type="button" class="tool later" data-act="flag" aria-pressed="${!!fl}">${I.mark}Revisit Later</button>`, wipe = on => `<button type="button" class="tool" data-act="clear" ${on ? '' : 'disabled'}>${I.wipe}Clear Response</button>`;
  if (run.test) w.last = run.state === 'intro' ? ['begin', 'Next Section'] : run.state === 'break' ? ['nextpart', 'Next Section'] : run.state === 'go' ? ['nextsec', 'Next Section'] : null;
  w.info = run.test ? 'Click the circle beside your answer. It saves by itself. Blue numbers are answered, orange ones are marked Revisit Later, and white ones are blank. Click a number, Previous, Next or an arrow to move.' : 'You see the answer right after you choose. The clock is the exam’s pace for this set. It stops while you read the explanation, and nothing happens if it runs out.';
  if (!k) {
    const [body, text] = run.state === 'intro' ? [PAGE_TEXT.intro(S), 'I have read the reminders and I am ready to start.'] : go ? [PAGE_TEXT.part(P), `I have completed ${P.label}. I understand that I cannot go back to it.`] : [PAGE_TEXT[run.state](), 'I understand the reminders on this page.'];
    return { ...w, left: { head: `Question ${w.i + 1}`, tool: later, body }, right: { head: 'Choose the best option(s)', tool: wipe(ok[id]), body: ticks(text) } };
  }
  const it = item(k), pk = run.a[k], done = pk !== undefined, q = { head: `Question ${run.i + 1}`, tool: later, body: heading(it) + stem(it, true) };
  if (run.test) return { ...w, left: q, right: { head: 'Select an option', tool: wipe(done), body: `<fieldset><legend class="vh">Select an option</legend><div class="${optClass(it)}">${it.o.map((o, i) => `<label class="opt"><input type="radio" name="o" value="${i}" ${pk === i ? 'checked' : ''}><b>(${L(i)})</b><span>${o}</span></label>`).join('')}</div></fieldset>` } };
  const K = P.keys, all = K.every(x => run.a[x] !== undefined), right = K.filter(x => run.a[x] === item(x).a).length, good = pk === it.a, pace = SUBS[it.s].min * 2;
  let row = 0; for (let i = run.i; i >= 0 && run.a[K[i]] === item(K[i]).a; i--) row++;
  return { ...w, last: [all ? 'finish' : 'close', 'See Result'], left: q, right: { head: 'Select an option', tool: wipe(false), body: `${done ? marked(it, pk) : choose(it, 'answer')}${done ? `<div class="fb" aria-live="polite"><h2 class="${good ? 'g' : 'b'}">${good ? `✓ ${row >= 3 ? `${row} in a row` : pick(YES, run.i + right)}` : `✕ It’s ${L(it.a)}`}</h2>${good ? '' : `<p class="cheer">${pick(NOPE, run.i)}</p>`}<div class="why">${it.why}</div><p class="fine">${it.t}. ${secs(run.m[k] || 0)}. The test allows about ${pace} seconds.${run.kind === 'review' ? good ? ' It moves further away.' : ' It comes back tomorrow.' : good || it.s === 'per' ? '' : ' It comes back tomorrow.'}</p>${tutorBtn(k, pk)}${good ? '' : causes('run', idx(k), (run.why || {})[idx(k)])}</div>` : ''}` } };
}
function paintRun(top) {
  document.body.classList.add('running'); app.className = 'x'; if (top) off = null; swap(win(runView()), top);
  if (top) { scrollTo(0, 0); app.focus({ preventScroll: true }); }
}
const idx = k => part().keys.filter(x => run.a[x] !== undefined).indexOf(k);
function answer(i) { if (!run || run.test || run.a[cur()] !== undefined || i >= item(cur()).o.length) return; lap(); run.a[cur()] = i; run.shown = true; stash(); paintRun(); toNext(); }
// The Finish Test panel: counts, a ring, and one line per section, as in CEM's Summary Page.
function closeRun() {
  lap(); const any = Object.keys(run.a).length, S = sections(), att = S.reduce((a, x) => a + x.att, 0), tot = S.reduce((a, x) => a + x.tot, 0), fl = Object.keys(run.f).length, final = !run.test || run.state === 'end' || (run.state === 'go' && run.p === run.parts.length - 1), blank = run.parts.flatMap(P => P.keys).filter(k => run.a[k] === undefined).length;
  if (!run.test && !any) return ACT.discard(); if (!run.test && !blank) return finish();
  const say = !any ? 'You have not answered anything yet. Leaving now keeps this test for another day.' : !run.test ? `${plural(blank, 'question')} not answered. ${blank === 1 ? 'It is' : 'They are'} left out of your result.` : !final ? 'There are sections you have not opened. On test day this button ends the whole exam, so use Next Section instead. If you finish here, your answers are kept as a practice set, not as a mock score.' : blank ? `${plural(blank, 'item')} still blank.${run.state === 'end' ? '' : ' Go back and choose a letter for each. A guess can only help.'}` : 'Every item has an answer.';
  dlg.className = 'side'; dlg.innerHTML = `<header>${I.warn}<h2>Finish Test</h2><span>${I.clock} Remaining Time: ${left2(S[secNow()])}</span><button type="button" class="shut" data-act="dclose" aria-label="Close">✕</button></header>
  <div class="sum"><svg viewBox="0 0 120 120" role="img" aria-label="${att} of ${tot} attempted"><circle cx="60" cy="60" r="39" pathLength="100"/><circle class="at" cx="60" cy="60" r="39" pathLength="100" stroke-dasharray="${att / tot * 100} 101"/></svg><div><p><b>${tot}</b> Questions</p><ul><li class="k1a">Attempted: ${att}/${tot}</li><li class="k2a">Marked for Revisit: ${fl}/${tot}</li><li class="k3a">Unattempted: ${tot - att}/${tot}</li></ul></div></div>
  <p class="say2">${say}</p><h3>Section Summary</h3><table class="secs"><tr><th>#</th><th>SECTION NAME</th><th>STATUS</th></tr>${S.map((x, i) => `<tr><td>${i + 1}.</td><td>${esc(x.name)}<small>Remaining Time: ${left2(x)}</small></td><td>${status2(x)}</td></tr>`).join('')}</table>
  ${run.test && final && any && blank ? `<p class="fine">Have to stop early? <button type="button" class="link" data-act="partial">Keep ${plural(any, 'answer')} as practice</button> or <button type="button" class="link" data-act="discard">throw this test away</button>.</p>` : ''}
  <footer><button type="button" class="btn red" data-act="${!any ? 'discard' : final ? 'finish' : 'partial'}">Finish Test</button><button type="button" class="btn" data-act="dclose">No, Back to Test</button></footer>`;
  dlg.showModal(); dlg.scrollTop = 0;
}
function askNext() {
  const P = part(), blank = P.keys.filter(k => run.a[k] === undefined).length; dlg.className = '';
  dlg.innerHTML = `<h2>Go to the next section?</h2><p>You cannot return to ${P.label === 'Diagnostic' ? 'these items' : P.label} after this.</p>${blank ? `<p><b>${plural(blank, 'item')} still blank.</b> A guess can only help.</p>` : ''}<div class="line"><button type="button" class="btn grn" data-act="endpart">Next Section</button><button type="button" class="btn" data-act="dclose">Stay here</button></div>`;
  dlg.showModal(); dlg.scrollTop = 0;
}

// ---------- Claude ----------
const aiErr = e => e?.code === 'rate_limited' ? 'Claude is busy. Try again in a minute.' : e?.code === 'not_granted' ? 'You turned this off for this page.' : 'That did not work. Try again.';
async function tutor(b) {
  const it = item(b.dataset.key), say = b.nextElementSibling, pick = +b.dataset.pick; b.disabled = true; say.textContent = 'Thinking…';
  const ask = `You are a patient tutor for the Philippine NMAT. A student ${pick < 0 ? 'left this blank' : pick === it.a ? 'got this right but wants it clearer' : `chose ${L(pick)}`}.\n\nSubtest: ${SUBS[it.s].name}, ${it.t}\n${it.passage ? 'Passage: ' + it.passage.text + '\n' : ''}Question: ${plain(it.q)}\n${it.fig ? plain(it.fig) + '\n' : ''}${it.o.map((o, i) => `${L(i)}. ${plain(o)}`).join('\n')}\nCorrect answer: ${L(it.a)}\nKey: ${plain(it.why)}\n\nExplain in under 120 words, short plain sentences, no headings or markdown. First say how to see the right answer in steps. ${pick >= 0 && pick !== it.a ? `Then say why ${L(pick)} is tempting and wrong. ` : ''}End with one rule to remember. If you think the key is wrong, say so first.`;
  try { const r = await sample(ask, { onText: ({ text }) => { say.textContent = text; } }); say.textContent = r.text; b.hidden = true; } catch (e) { say.textContent = aiErr(e); b.disabled = false; }
}
async function write(b) {
  const [s, t] = $('#aitopic').value.split('|'), say = x => { const el = $('#aisay'); if (el) el.textContent = x; }; b.disabled = true; say('Writing eight questions…');
  const had = Object.values(N.AI).concat(Object.values(N.BANK)).filter(x => x.s === s && x.t === t).slice(-40).map(x => plain(x.q)).join('\n');
  try {
    const raw = await sample.json(`Write 8 original multiple-choice questions for the Philippine NMAT, subtest ${SUBS[s].name}, topic "${t}". College-freshman level, answerable in ${SUBS[s].min * 2} seconds without a calculator, varied subtopics. Plain text only: no LaTeX, no markdown, no images. Choices similar in length. Do not repeat these:\n${had}\n\nReply with a JSON array of 8 objects: {"q": question, "c": correct choice, "d": [three wrong choices], "why": one or two short sentences}.`, { cache: false });
    const list = (Array.isArray(raw) ? raw : []).filter(x => x && typeof x.q === 'string' && typeof x.c === 'string' && typeof x.why === 'string' && Array.isArray(x.d) && x.d.length === 3 && new Set([x.c, ...x.d].map(String)).size === 4).map(x => { const o = [x.c, ...x.d.map(String)].sort(() => Math.random() - .5); return { x, o, a: o.indexOf(x.c) }; });
    say('Solving them again to check the key…');
    const chk = await sample.json(`Solve each question carefully. Reply with a JSON array of ${list.length} letters in order. Use "X" if a question has no correct choice or more than one.\n\n${list.map(({ x, o }, i) => `${i + 1}. ${x.q}\n${o.map((y, j) => `${L(j)}. ${y}`).join('\n')}`).join('\n\n')}`, { cache: false });
    const good = list.filter((y, i) => Array.isArray(chk) && String(chk[i]).trim().toUpperCase()[0] === L(y.a));
    if (!good.length) { say('None passed the check. Try again.'); b.disabled = false; return; }
    const id = 'ai-' + uid(); ai[id] = { id, at: Date.now(), s, t, items: good.map(({ x }) => ({ id: 'a:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), q: x.q, c: x.c, d: x.d.map(String), why: x.why })) };
    loadAI(); save(id); const el = $('#aisay'); if (el) el.innerHTML = `${plural(good.length, 'question')} kept. <button type="button" class="link" data-act="drill" data-s="${s}" data-t="${Object.keys(SUBS[s].topics).indexOf(t)}" data-n="${good.length}">Practice this topic</button>`;
  } catch (e) { say(aiErr(e)); }
  b.disabled = false;
}

// ---------- settings ----------
function settings() {
  const l = prof.last || {}; dlg.className = '';
  dlg.innerHTML = `<form id="set" method="dialog"><h2>Settings</h2><label>What should this app call you?<input type="text" name="name" maxlength="30" autocomplete="given-name" value="${esc(prof.name)}"></label><label>Exam date<select name="exam">${[...new Set([...DATES, prof.exam])].sort().map(d => `<option value="${d}" ${d === prof.exam ? 'selected' : ''}>${long(d)}</option>`).join('')}</select></label><label>Classes resume<input type="date" name="school" value="${prof.school}" required></label><div class="two"><label>Minutes a day on break<input type="number" name="minBreak" min="30" max="480" step="5" value="${prof.minBreak}" required></label><label>Minutes a day in school<input type="number" name="minSchool" min="15" max="240" step="5" value="${prof.minSchool}" required></label></div>
  <fieldset><legend>Last NMAT result</legend><div class="two">${KEYS.map(s => `<label>${SUBS[s].name}<input type="number" name="${s}" min="200" max="800" value="${l[s] ?? ''}"></label>`).join('')}<label>General score<input type="number" name="gps" min="200" max="800" value="${l.gps ?? ''}"></label><label>Percentile<input type="number" name="pr" min="1" max="99" value="${l.pr ?? ''}"></label></div><p class="fine">Fill in all ten to use them, or leave all ten empty.</p></fieldset>${gHtml()}<fieldset><legend>Use it offline</legend>${window.claude ? '<p class="fine">The offline copy is one file with the whole app and your progress inside. Save it on your computer, then double-click it. It opens with no internet.</p>' : '<p class="fine">This copy works with no internet. To add this work to your Claude version, save a progress file here and load it there.</p>'}<div class="line">${window.claude ? '<button type="button" class="btn" data-act="offline">Save offline copy</button>' : ''}<button type="button" class="btn" data-act="export">Save progress file</button></div><label>Load a progress file<input type="file" id="load" accept=".txt,text/plain"></label><p class="fine" id="offsay" role="status"></p></fieldset><p class="fine" id="seterr" role="alert"></p><p class="fine">${syncText()}</p><div class="line"><button type="submit" class="btn blue">Save</button><button type="button" class="btn" data-act="dclose">Cancel</button></div></form>`;
  dlg.showModal(); dlg.scrollTop = 0;
}
function saveSettings(form) {
  const f = Object.fromEntries(new FormData(form)), names = [...KEYS, 'gps', 'pr'], n = names.filter(k => f[k] !== '').length;
  if (n && n < names.length) { $('#seterr').textContent = `${plural(names.length - n, 'score')} missing. Fill in all ten, or empty them all.`; return false; }
  prof = { ...prof, at: Date.now(), name: String(f.name).trim(), exam: f.exam, school: f.school, minBreak: +f.minBreak, minSchool: +f.minSchool, last: n ? { ...prof.last, ...Object.fromEntries(names.map(k => [k, +f[k]])) } : null }; what = null; save('profile'); return true;
}

// ---------- offline copy ----------
// The offline copy is one file with every script, the font and your work inside. A progress file carries work between copies.
const FILES = ['gen', 'bank', 'bank2', 'bank3', 'bank4', 'learn', 'notes3', 'notes4', 'lessons', 'lessons2', 'lessons3', 'core', 'app'];
const pack = () => JSON.stringify({ prof, sessions, ai, lib });
async function copyFile() {
  const load = async (u, as) => { const r = await fetch(u); if (!r.ok) throw Error(u); return r[as](); }, blob = await load('noto.woff2', 'blob');
  const font = await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(blob); });
  const css = (await load('style.css', 'text')).replace('noto.woff2', font), js = await Promise.all(FILES.map(f => load(f + '.js', 'text')));
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>NMAT OS</title><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><style>${css}</style></head><body>${$('#top').outerHTML}<main id="app" tabindex="-1"></main><dialog id="dlg"></dialog><div id="defs"></div>${[`window.START = ${pack().replace(/</g, '\\u003c')};`, ...js].map(t => `<script>${t.replace(/<\/script/gi, '<\\/script')}</script>`).join('\n')}</body></html>`;
}
async function give(filename, data) { // Claude's frame blocks plain downloads and has its own way. Phones get the share sheet.
  if (window.claude?.use) { const d = await claude.use('downloads'); if (!d) throw { code: 'unavailable' }; return d.save({ filename, data }); }
  const f = new File([data], filename, { type: 'text/plain' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] });
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
}
async function saveOut(b, make, name) {
  const say = t => { const el = $('#offsay'); if (el) el.textContent = t; }; b.disabled = true; say('Getting the file ready…');
  try { await give(name, await make()); say(`${name} is saved.`); }
  catch (e) { say(e?.code === 'declined' || e?.name === 'AbortError' ? 'Not saved.' : e?.code === 'host_unavailable' ? 'This app cannot save files. Open the page in a browser instead.' : 'The file could not be saved. Try again, or open the page in a browser on a computer.'); }
  b.disabled = false;
}
// A loaded file is checked before any of it is used: it ends up in the page and in your saved work.
const marksUp = x => typeof x === 'string' ? /[<"]/.test(x) : !!x && typeof x === 'object' && Object.entries(x).flat().some(marksUp);
const okProf = p => !!p && [p.exam, p.school].every(d => /^\d{4}-\d\d-\d\d$/.test(d)) && [p.at, p.minBreak, p.minSchool].every(Number.isFinite) && (!p.last || [...KEYS, 'gps', 'pr'].every(k => Number.isFinite(p.last[k])));
function join(x) { // sets join by id and the newer settings win, so loading twice or in any order is safe
  if (!okProf(x?.prof) || !x.sessions || marksUp(x.prof) || marksUp(x.sessions)) return -1;
  let n = 0; const tags = s => Object.keys(s.why || {}).length;
  if (x.prof.at > (prof.at || 0)) { prof = { ...DEF, ...x.prof }; dirty.add('profile'); }
  for (const [id, s] of Object.entries(x.sessions)) if (okSession(s) && s.id === id && (!sessions[id] || tags(s) > tags(sessions[id]))) { if (!sessions[id]) n++; sessions[id] = s; dirty.add(id); }
  for (const [id, b] of Object.entries(x.ai || {})) if (b?.id === id && /^ai-\w+$/.test(id) && !ai[id]) { ai[id] = b; dirty.add(id); }
  if (!lib.length && Array.isArray(x.lib)) lib = x.lib.filter(okFile);
  loadAI(); recount(); what = null; keep(); return n;
}
async function loadIn(file) {
  let n = -1; try { n = join(JSON.parse(await file.text())); } catch {}
  if (n >= 0) { flush(); paint(); dlg.close(); settings(); }
  $('#offsay').textContent = n < 0 ? 'That is not an NMAT OS progress file.' : n ? `${plural(n, 'sitting')} added.` : 'Nothing new in that file. Everything was already here.';
}

// ---------- every device (secret GitHub gist) ----------
// One progress file in a secret gist. A device pulls it, merges with join() (safe in any order), then pushes. Open runs travel too.
// shortcut: a run you discard on one device stays open on the others until you discard it there; the gist list is read once, first 100 only.
const GK = 'nmat-gist', GNAME = 'NMAT OS progress', GFILE = 'progress.json';
let gOn = LS.get(GK), gTimer = 0, gBusy = false, gAgain = false, gMsg = '';
const gsay = t => { gMsg = t; const el = $('#gsay'); if (el) el.textContent = t; };
const gh = (path, o = {}) => fetch('https://api.github.com' + path, { ...o, headers: { Authorization: 'Bearer ' + gOn.token, Accept: 'application/vnd.github+json', ...(o.body ? { 'Content-Type': 'application/json' } : {}) } }).then(r => { if (!r.ok) throw { code: r.status }; return r.json(); });
function gpush() { if (gOn && !gTimer) gTimer = setTimeout(gsync, 10000); }
async function gsync() {
  clearTimeout(gTimer); gTimer = 0; if (!gOn) return false; if (gBusy) { gAgain = true; return false; } gBusy = true; let ok = false;
  try {
    if (!gOn.id) { gOn.id = (await gh('/gists?per_page=100')).find(g => g.description === GNAME)?.id; if (gOn.id) LS.set(GK, gOn); }
    let mine = '', changed = false;
    if (gOn.id) {
      const f = (await gh('/gists/' + gOn.id)).files?.[GFILE]; mine = f ? f.truncated ? await (await fetch(f.raw_url)).text() : f.content : '';
      let x = null; try { x = JSON.parse(mine); } catch {}
      if (x) {
        const before = JSON.stringify([prof, sessions, ai]), la = LS.get('nmat-runat') || 0;
        join(x); changed = before !== JSON.stringify([prof, sessions, ai]);
        if (run && sessions[run.id]) { run = null; stash(); changed = true; } // finished on another device
        else if (!run && x.run && x.runAt > la && !sessions[x.run.id] && x.run.parts?.every(p => p.keys.every(item))) { run = x.run; last = Date.now(); LS.set('nmat-run', run); LS.set('nmat-runat', x.runAt); paintRun(true); }
        if (changed && !run) refresh();
      }
    }
    const out = JSON.stringify({ prof, sessions, ai, lib, run, runAt: LS.get('nmat-runat') || 0 });
    if (out !== mine) { const body = JSON.stringify({ description: GNAME, public: false, files: { [GFILE]: { content: out } } }); const g = await gh(gOn.id ? '/gists/' + gOn.id : '/gists', { method: gOn.id ? 'PATCH' : 'POST', body }); if (!gOn.id) { gOn.id = g.id; LS.set(GK, gOn); } }
    gsay('Synced at ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.'); ok = true;
  } catch (e) {
    gsay(e?.code === 401 || e?.code === 403 || e?.code === 404 ? 'GitHub did not accept that token. Make a new one with the gist permission and paste it again.' : 'Not synced yet. Kept on this device and trying again.');
    if (!(e?.code >= 400 && e.code < 500)) gTimer = setTimeout(gsync, 60000);
  }
  gBusy = false; if (gAgain) { gAgain = false; gpush(); } return ok;
}
const gHtml = () => window.claude ? '' : `<fieldset><legend>Keep progress on every device</legend>${gOn ? `<p class="fine" id="gsay">${esc(gMsg || 'Turned on. Your progress and any unfinished test follow you to every device that has this on.')}</p><div class="line"><button type="button" class="btn" data-act="gnow">Sync now</button><button type="button" class="btn" data-act="goff">Turn off on this device</button></div>` : `<p class="fine">Saves your progress and your unfinished test to a secret GitHub gist, so any phone or computer can pick up where you stopped. On github.com open Settings, Developer settings, Personal access tokens, and make a classic token with only the gist permission. Paste it here, then do the same on your other devices. The token stays on this device.</p><label>GitHub token<input type="password" id="gtoken" autocomplete="off" autocapitalize="off" spellcheck="false"></label><div class="line"><button type="button" class="btn blue" data-act="gon">Turn on</button></div><p class="fine" id="gsay" role="status"></p>`}</fieldset>`;

// ---------- routing and events ----------
const VIEWS = { today: vToday, practice: vPractice, mocks: vMocks, review: vReview, learn: vLearn, progress: vProgress, result: vResult, lesson: vLesson };
const route = () => { const [v, ...r] = location.hash.slice(1).split('-'); return [VIEWS[v] ? v : 'today', r.join('-')]; };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function countUp() {
  if (calm.matches) return;
  app.querySelectorAll('span[data-n]').forEach(el => { const n = +el.dataset.n, t0 = performance.now(), f = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(n * (1 - (1 - p) ** 4)).toLocaleString('en-US'); if (p < 1 && el.isConnected) requestAnimationFrame(f); }; if (n) requestAnimationFrame(f); });
}
// Cross-fades one screen into the next where the browser can. The new screen is drawn either way.
function turn(draw) { if (calm.matches || document.hidden || !document.startViewTransition) draw(); else document.startViewTransition(draw).ready.catch(() => {}); }
function paint(top) {
  if (run) return; const [v, arg] = route(); swap(VIEWS[v](arg), top); const on = !!$('.wh'); document.body.classList.toggle('running', on); app.className = on ? 'x' : 'v-' + v;
  if (top) countUp();
  document.querySelectorAll('.tabs a').forEach(a => { if (a.hash === '#' + (v === 'lesson' ? 'learn' : v)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const n = D.deck.filter(x => x.due <= today).length, el = $('#due'); el.hidden = !n; el.textContent = n > 99 ? '99+' : n;
  if (top) { const at = v === 'practice' && arg && $('#practice-' + CSS.escape(arg)); if (at) at.scrollIntoView(); else scrollTo(0, 0); app.focus({ preventScroll: true }); }
}
// Redraws after data arrives, unless that would close something you have open.
function refresh() { if (run || dlg.open || $('details[open]') || $('.say:not(:empty)') || $(':popover-open') || /^(INPUT|SELECT)$/.test(document.activeElement?.tagName)) return; const y = scrollY; paint(); scrollTo(0, y); }
function go(h, force) { if (location.hash === '#' + h || force) { if (force) history.replaceState(null, '', '#' + h); paint(true); } else location.hash = h; }
addEventListener('hashchange', () => turn(() => paint(true)));

const slide = b => { const l = [...b.parentNode.children]; b.parentNode.style.setProperty('--i', l.indexOf(b)); l.forEach(x => x.setAttribute('aria-pressed', x === b)); }, fillRange = x => x.style.setProperty('--v', (x.value - 200) / 6 + '%');
const ACT = {
  gon: async b => { const t = $('#gtoken').value.trim(); if (!t) return gsay('Paste the token first.'); gOn = { token: t }; b.disabled = true; gsay('Connecting…'); if (await gsync()) { LS.set(GK, gOn); dlg.close(); settings(); } else { gOn = null; b.disabled = false; } },
  gnow: async b => { b.disabled = true; gsay('Syncing…'); await gsync(); b.disabled = false; }, goff: () => { gOn = null; gMsg = ''; LS.del(GK); dlg.close(); settings(); },
  settings, dclose: () => dlg.close(), offline: b => saveOut(b, copyFile, 'NMAT OS offline.html'), export: b => saveOut(b, pack, `NMAT OS progress ${today}.txt`), quest: b => startQuest(+b.dataset.i), mock: b => startTest(b.dataset.k), review: () => startReview(20),
  drill: b => { const s = b.dataset.s, t = b.dataset.t !== undefined ? Object.keys(SUBS[s].topics)[b.dataset.t] : null; startDrill(s, t, +b.dataset.n || size); },
  size: b => { size = +b.dataset.k; LS.set('nmat-size', size); slide(b); },
  show: b => { show = b.dataset.k; slide(b); const q = $('.qs'); q.innerHTML = qlist(q.dataset.id); },
  begin: () => { run.state = 'go'; run.at = last = Date.now(); stash(); paintRun(true); }, nextpart: nextPart, nextsec: askNext, endpart: endPart, close: closeRun, finish: () => finish(), partial: () => finish(true),
  strip: b => { off = +b.dataset.k; $('#strip').innerHTML = strip(); }, font: b => { fz = +b.dataset.k; LS.set('nmat-fz', fz); app.style.setProperty('--fz', fz); $('#psize').innerHTML = sizes(); },
  filter: b => { const k = b.dataset.k, l = W.pages.map((_, i) => i).filter(i => HIT[k](W.pages[i])); off = null; if (!l.length) { b.textContent = 'None'; return; } filt = k; list = k === 'all' ? null : l; if (list && !l.includes(W.i)) move(l[0]); else paintRun(); $('#pgrid').showPopover(); },
  full: () => { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}); }, closeles: () => go('learn-' + N.lessonOf(les.id).s),
  check: b => check(+b.dataset.i), card: b => card(+b.dataset.i), again: () => { les = { id: les.id, i: 0, a: {} }; card(0); }, use: b => practiceLesson(N.lessonOf(b.dataset.les), 10),
  discard: () => { if (dlg.open) dlg.close(); run = null; stash(); if (/^lesson/.test(location.hash.slice(1))) go('today', true); else paint(true); },
  answer: b => answer(+b.dataset.i), jump: b => run ? move(+b.dataset.i) : card(+b.dataset.i),
  flag: b => { if (!run) return; const k = markId(); if (run.f[k]) delete run.f[k]; else run.f[k] = 1; stash(); $('.later').setAttribute('aria-pressed', !!run.f[k]); bar(); },
  clear: () => { delete run.a[cur()]; if (run.ok) delete run.ok[pageId()]; stash(); paintRun(); },
  cause: b => { const { ses, i, c } = b.dataset, o = ses === 'run' ? run : sessions[ses]; o.why = { ...o.why }; const on = o.why[i] !== c; if (on) o.why[i] = c; else delete o.why[i]; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b && on)); if (ses === 'run') stash(); else { recount(); save(ses); } },
  tutor, write, lift: () => { N.ranking(N.derive({}), prof).slice(0, 4).forEach(s => { what[s] = Math.min(800, what[s] + 50); }); syncWhat(); }, unlift: () => { what = Object.fromEntries(KEYS.map(s => [s, prof.last[s]])); syncWhat(); }
};
function syncWhat() { document.querySelectorAll('[data-what]').forEach(x => { x.value = what[x.dataset.what]; fillRange(x); x.nextElementSibling.textContent = x.value; }); $('#est').innerHTML = estText(); }
addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) ACT[b.dataset.act]?.(b); });
addEventListener('toggle', e => { if (e.target.matches?.('.qs details')) fillDetail(e.target); }, true);
addEventListener('input', e => { const s = e.target.dataset?.what; if (s) { what[s] = +e.target.value; fillRange(e.target); e.target.nextElementSibling.textContent = e.target.value; $('#est').innerHTML = estText(); } });
addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'load') { if (t.files[0]) loadIn(t.files[0]); }
  else if (t.dataset.check) { prof = { ...prof, at: Date.now(), check: { ...prof.check, [t.dataset.check]: t.checked ? 1 : 0 } }; save('profile'); }
  else if (t.name === 'o' && run) { lap(); run.a[cur()] = +t.value; stash(); $('[data-act=clear]').disabled = false; bar(); }
  else if (t.dataset.tick && run) { run.ok = { ...run.ok }; if (t.checked) run.ok[pageId()] = +t.dataset.tick + 1; else delete run.ok[pageId()]; stash(); paintRun(); }
});
addEventListener('submit', e => { if (e.target.id !== 'set') return; e.preventDefault(); if (saveSettings(e.target)) { dlg.close(); paint(); } });
addEventListener('keydown', e => {
  if (!run && !dlg.open && route()[0] === 'lesson' && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.length === 1) { const i = 'abcde'.indexOf(e.key.toLowerCase()), b = i >= 0 && app.querySelectorAll('.opts button')[i]; if (b) b.click(); return; }
  if (!run || run.state !== 'go' || dlg.open || $(':popover-open') || e.metaKey || e.ctrlKey || e.altKey || e.target.tagName === 'SELECT') return;
  const k = e.key.toLowerCase(), i = 'abcde'.indexOf(k);
  if (k.length === 1 && i >= 0) { if (run.test) { const r = app.querySelectorAll('input[name=o]')[i]; if (r) r.click(); } else answer(i); }
  else if (k === 'arrowright' || k === 'arrowleft') { const i = step(k === 'arrowright' ? 1 : -1); if (i !== undefined) { e.preventDefault(); move(i); } } else if (k === 'r') ACT.flag();
});
// Menus open under their own button. The browser closes them on Escape or a click outside.
addEventListener('beforetoggle', e => { const p = e.target, b = p.id && e.newState === 'open' && $(`[popovertarget="${p.id}"]`); if (!b) return; const r = b.getBoundingClientRect(), w = Math.min(+p.dataset.w, innerWidth - 16); p.style.width = w + 'px'; p.style.top = r.bottom + 6 + 'px'; p.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px'; if (p.id === 'ptime') p.innerHTML = timeText(); }, true);
addEventListener('visibilitychange', () => { if (document.hidden) { lap(); stash(); gsync(); } else if (!run) gsync(); });
addEventListener('pagehide', () => { lap(); stash(); });

app.style.setProperty('--fz', fz); loadAI(); recount(); if (window.START) join(window.START); size = SIZES.includes(size) ? size : 10;
const saved = LS.get('nmat-run') || window.claude?.hot?.data?.run;
if (saved?.parts?.every(p => p.keys.every(item))) { run = saved; last = Date.now(); paintRun(true); } else paint(true);
window.claude?.hot?.snapshot?.(() => ({ run }));
setInterval(tick, 1000); connect(); gsync();
}
