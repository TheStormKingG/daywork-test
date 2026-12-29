// Joins the rules (flow.js) to the screens (screens.js): what each press does, and drawing the phones.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { sums, money } = Sums, F = Flow, P = F.PEOPLE, { C, t } = Screens;
const KEY = 'daywork-test-2', real = () => F.iso(new Date());

const place = (tab, lang) => ({ tab, lang, open: null, rep: null, sheet: null });
const fresh = () => {
  const day = real();
  return { v: 2, day, D: F.start(day), cur: 'yorman', right: 'ravi', skills: ['mason', 'load'], myRate: 9000, free: [1, 2, 3, 4, 5], form: { q: F.quote({ date: F.plus(day, 1) }), rev: null },
    ui: { yorman: place('jobs', 'es'), ravi: place('jobs', 'en'), marisol: place('cases', 'es'), owner: place('control', 'en') } };
};
let S = fresh(), last = {}, pinTimer; // `last` remembers which button opened a sheet, so focus can go back to it
const wide = matchMedia('(min-width:860px)');
const shown = (who) => (wide.matches ? who === 'yorman' || who === S.right : who === S.cur);
const whoIn = (slot) => (slot === 'L' ? 'yorman' : S.right);
const pins = {}; // PIN digits stay out of S, so they are never kept

/* ---------- drawing ---------- */
const aim = (who) => Object.assign(C, { who, S, D: S.D, ui: S.ui[who], lang: S.ui[who].lang, pin: pins[who] || '', talking: talking === who });
// On a computer two phones show at once, so one person can change a job while the other has a sheet open on it.
const FITS = {
  setup: (j) => ['sent', 'agree'].includes(j.st), ask: (j) => ['sent', 'agree'].includes(j.st) && !j.ask, page: (j) => j.st === 'force' && !j.page && !j.stop && F.outs(j) < 14,
  cancel: (j) => j.st === 'force' && !j.ev.some((e) => e.k === 'in'), stop: (j) => j.st === 'force' && !j.stop && j.ev.some((e) => e.k === 'in'), bill: (j) => j.st === 'done', bad: (j) => j.st === 'billed' && !j.pays.length,
  pay: (j) => j.st === 'billed', pin: (j, f) => (f.then === 'accept' ? j.st === 'agree' && !j.ask && f.v === j.v : f.then === 'pageYes' ? !!j.page : j.st === 'billed'), paper: (j, f) => Screens.papers(j).some((x) => `${x.k}:${x.i}` === f.ref), share: (j, f) => f.k === 'quote' || (f.k === 'bill' ? !!F.bill(j) : j.pays.length > 0), report: () => true, told: () => true,
};
const tidy = (who) => { const u = S.ui[who], h = u.sheet; if (!h || h.name === 'del') return; const j = u.open && F.seen(S.D, who).find((x) => x.id === u.open); if (!j || !FITS[h.name](j, h.f)) { u.sheet = null; pins[who] = ''; } };
const draw = (enter) => {
  Object.keys(S.ui).forEach(tidy);
  document.body.dataset.show = S.cur === 'yorman' ? 'L' : 'R';
  for (const p of $$('.phone')) {
    const slot = p.dataset.slot, who = whoIn(slot); aim(who);
    const scr = $('.scr', p), over = $('.over', p), fresh = enter === who || enter === true || p.dataset.who !== who, top = fresh ? 0 : scr.scrollTop, pop = $('.pop', over)?.scrollTop || 0, more = $('details', scr)?.open;
    const had = p.contains(document.activeElement) && document.activeElement.dataset.id, had2 = over.childElementCount;
    const v = Screens.phone();
    p.dataset.who = who; p.lang = C.lang; p.setAttribute('aria-label', `${P[who].first}’s phone`);
    scr.innerHTML = v.screen; scr.className = 'scr' + (fresh ? ' enter' : ''); $('nav', p).innerHTML = v.menu; $('nav', p).hidden = !v.menu;
    over.innerHTML = v.over; over.classList.toggle('still', !!had2);
    if (more && !fresh && $('details', scr)) $('details', scr).open = true;
    scr.scrollTop = top; if ($('.pop', over)) $('.pop', over).scrollTop = pop;
    for (const e of $$('[id]', p)) { e.dataset.id = e.id; e.id = slot + '-' + e.id; } // two phones can show at once
    for (const e of $$('label[for]', p)) e.htmlFor = slot + '-' + e.htmlFor;
    scr.inert = $('nav', p).inert = !!v.over;
    if (v.over && !had2) $('.pop button', over)?.focus({ preventScroll: true });
    else if (had) $(`[data-id="${had}"]`, p)?.focus({ preventScroll: true });
    p.parentElement.querySelector('.cap').textContent = `${P[who].full}, ${ROLE[P[who].role]}`;
  }
  hint(); menu();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
};
const toastIn = (p, m) => { const e = $('#toast'); e.textContent = m; e.hidden = false; clearTimeout(toastIn.t); toastIn.t = setTimeout(() => (e.hidden = true), 4500); };

/* ---------- the test bar, in English, not part of the app ---------- */
const ROLE = { w: 'worker', h: 'hirer', p: 'helper', o: 'runs the app' };
const HINT = { paused: 'You paused the app. Open it again.', sign: 'Read the notice, then sign in.', quote: 'Make a quote for Ravi.', reply: 'Ravi answers the quote.', accept: '{n} reads and accepts.', answer: '{n} answers the request.', help: 'Marisol calls both people.', morning: 'Jump to the morning of the job.', arrive: 'Tap “I arrived” for Yorman.', finish: 'Tap “I finished” for Yorman.', bill: 'Yorman makes the invoice.', paid: 'Ravi pays by hand. Yorman confirms.', again: 'Would Ravi hire again?', signal: 'Yorman’s signal comes back.', end: 'That’s the whole job. Try the helper.' };
const hint = () => {
  const n = F.next(S.D), who = n.who, me = P[wide.matches ? 'yorman' : S.cur], b = $('#step');
  $('#who-i').textContent = me.first[0]; $('#who').dataset.role = me.role; $('#who').setAttribute('aria-label', `You are ${me.first}, ${ROLE[me.role]}. Change person`);
  $('#hint').innerHTML = `<b>${wide.matches ? 'Next step' : `${me.first}, ${ROLE[me.role]}`}</b>${HINT[n.k].replace('{n}', who ? P[who].first : '')}`;
  const act = n.act || (n.k === 'sign' && shown('yorman') ? 'skip' : who && !shown(who) ? 'be' : n.k === 'end' && !shown('marisol') ? 'help' : '');
  b.hidden = !act; b.dataset.act = act; b.dataset.who = who || '';
  b.textContent = { skip: 'Skip', be: `Be ${P[who]?.first}`, morning: 'Jump', signal: 'Turn on', help: 'Be Marisol' }[act] || '';
};
const be = (who) => {
  hush(); S.cur = who; if (who !== 'yorman') S.right = who;
  const j = S.D.jobs.find((x) => x.id === S.D.last), u = S.ui[who];
  if (j && F.side(j, who) && F.next(S.D).who === who) { if (u.open !== j.id) u.sheet = null; u.open = j.id; u.tab = 'jobs'; }
  draw(who);
};
$('#step').onclick = (e) => {
  const { act, who } = e.currentTarget.dataset;
  if (act === 'skip') { S.D.signed = true; draw('yorman'); }
  if (act === 'be') be(who); if (act === 'help') be('marisol');
  if (act === 'morning') { F.morning(S.D); if (S.cur !== 'yorman' && !wide.matches) S.cur = 'yorman'; S.ui.yorman.open = S.D.last; S.ui.yorman.tab = 'jobs'; S.ui.yorman.sheet = null; draw('yorman'); }
  if (act === 'signal') { F.signal(S.D); draw(); }
};
const menu = () => {
  const m = $('#menu'); if (m.hidden) return;
  const had = m.contains(document.activeElement) && document.activeElement.id;
  m.innerHTML = `<div class="veil" data-m="shut"></div><div class="card" role="dialog" aria-modal="true" aria-label="Test menu"><h2>Whose phone?</h2><div class="folk">${[['yorman', 'Worker'], ['ravi', 'Hirer'], ['marisol', 'Helper'], ['owner', 'Runs the app']].map(([k, l]) => `<button data-m="be" data-v="${k}" id="m-${k}" aria-pressed="${shown(k)}"><i data-role="${P[k].role}">${P[k].first[0]}</i><span><b>${P[k].first}</b>${l}</span></button>`).join('')}</div>
  <h2>Things to try</h2><div class="folk wide"><button data-m="signal" id="m-signal" role="switch" aria-checked="${S.D.offline}">${icon(S.D.offline ? 'nosig' : 'sig')}<span><b>${S.D.offline ? 'Turn Yorman’s signal back on' : 'Cut Yorman’s signal'}</b>See what is kept on the phone</span></button><button data-m="again" id="m-again">${icon('undo')}<span><b>Start again</b>Puts everything back as it was</span></button></div><p>Everyone here is made up. Nothing is sent and nobody is called.</p><button class="shut" data-m="shut" id="m-shut">Close</button></div>`;
  if (had) document.getElementById(had)?.focus();
};
const openMenu = (on) => { $('#menu').hidden = !on; menu(); $('main').inert = on; (on ? $('#m-yorman') : $('#who')).focus({ preventScroll: true }); };
$('#who').onclick = () => openMenu(true);
$('#menu').onclick = (e) => {
  const b = e.target.closest('[data-m]'); if (!b) return; const m = b.dataset.m;
  if (m === 'signal') { F.signal(S.D); return draw(); }
  if (m === 'again') { hush(); S = fresh(); for (const k in pins) delete pins[k]; }
  openMenu(false); if (m === 'be') be(b.dataset.v); if (m === 'again') draw(true);
};
wide.addEventListener?.('change', () => draw());

/* ---------- read aloud ---------- */
let talking = null;
const hush = () => { if (talking) { window.speechSynthesis?.cancel(); talking = null; } };
const speak = (who, p) => {
  const syn = window.speechSynthesis; if (talking) { const same = talking === who; hush(); if (same) return draw(); }
  aim(who); const voice = syn?.getVoices().find((v) => v.lang.toLowerCase().startsWith(C.lang));
  if (!syn || (syn.getVoices().length && !voice)) return toastIn(p, t('noVoice'));
  const parts = $$('h1,h2,h1+p,.sub,.now p,.risks p,.terms div,.danger p,.tally div,.line,.fine,.bad,.job>span:nth-child(2),.job strong,.ev li,.sheet1>p,blockquote,.recs li>span,.plain li', $('.scr', p)).filter((e) => !e.closest('details:not([open])'));
  const text = parts.map((e) => (e.children.length ? [...e.children].map((c) => c.textContent.trim()).filter(Boolean).join(': ') || e.textContent : e.textContent).replace(/G\$([\d,]+)/g, (_, n) => n.replace(/,/g, '')).trim()).filter(Boolean).join('. ');
  // long text stops early in some browsers, so it is read one piece at a time
  const bits = text.match(/[^.]+\.?/g) || []; talking = who; syn.cancel();
  bits.forEach((b, i) => { const u = new SpeechSynthesisUtterance(b); u.lang = voice?.lang || (C.lang === 'es' ? 'es-419' : 'en-US'); if (voice) u.voice = voice; u.rate = .95; const end = () => { if (i === bits.length - 1 && talking === who) { talking = null; draw(); } }; u.onend = end; u.onerror = end; syn.speak(u); });
  draw();
};

/* ---------- presses ---------- */
const LIMIT = { days: [1, 14, 1], hours: [2, 10, 1], rate: [0, 60000, 500], amount: [0, 900000, 1000], materials: [0, 900000, 1000], myRate: [0, 60000, 500], pdays: [1, 14, 1], ppay: [0, 900000, 1000], shours: [1, 1, 1], got: [0, 900000, 500] };
const box = (who, k) => (k === 'myRate' ? S : ['pdays', 'ppay', 'shours', 'got'].includes(k) ? S.ui[who].sheet.f : S.form.q);
const put = (who, k, v) => {
  let [a, b] = LIMIT[k]; const j = jobOf(who);
  if (k === 'shours') b = F.hoursAll(j) - 1; if (k === 'pdays') a = F.outs(j) + 1;
  box(who, k)[k] = Math.min(b, Math.max(a, v));
};
const jobOf = (who) => S.D.jobs.find((x) => x.id === S.ui[who].open);
const say = (who, err) => { aim(who); const j = jobOf(who); toastIn(null, t(err, { n: j ? P[j.w].first : '' })); };
// Runs one rule. On success it closes the sheet and redraws; if not, it says why.
const tryAct = (who, type, a) => { try { return F.act(S.D, who, type, a); } catch { return 'moved'; } }; // the other person may have changed it a moment ago
const run = (who, type, a = {}, then) => { const err = tryAct(who, type, { job: S.ui[who].open, ...a }); if (err === 'pauT') return draw(true); if (err) { say(who, err); if (err === 'moved') { S.ui[who].sheet = null; draw(); } return false; } S.ui[who].sheet = null; then?.(); draw(then?.enter ? who : undefined); return true; };
const sheet = (who, name, f = {}) => { S.ui[who].sheet = { name, f }; draw(); };
const askPin = (who, then, f = {}) => { if (who === 'yorman' && S.D.offline && then !== 'paid') return say(who, 'needSig'); pins[who] = ''; sheet(who, 'pin', { v: jobOf(who).v, ...f, then }); };
const pinOk = (who) => {
  const u = S.ui[who], f = u.sheet.f, j = jobOf(who); pins[who] = '';
  const type = f.then, ok = run(who, type, { v: f.v, amount: f.got });
  if (ok === false) { u.sheet = null; return draw(); }
  for (const p of $$('.phone')) if (['L', 'R'].includes(p.dataset.slot) && whoIn(p.dataset.slot) === who) { $('.scr', p).scrollTop = 0; if (j.st !== 'agree') $('.scr', p).classList.add('just'); }
};
const revise = (who) => { const j = jobOf(who); S.form = { q: { ...j.q }, rev: j.id }; if (S.form.q.date <= S.D.today) S.form.q.date = F.plus(S.D.today, 1); Object.assign(S.ui[who], { tab: 'quote', open: null, sheet: null }); draw(who); };
const toggle = (a, v) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);
const blank = () => { S.form = { q: F.quote({ date: F.plus(S.D.today, 1), rate: S.myRate || 9000 }), rev: null }; };

const DO = {
  listen: (w, v, k, p) => speak(w, p),
  lang: (w, v) => { hush(); S.ui[w].lang = v; draw(); },
  tab: (w, v) => { hush(); Object.assign(S.ui[w], { tab: v, open: null, rep: null, sheet: null }); if (v === 'quote' && (S.form.rev || S.form.q.date <= S.D.today)) blank(); draw(w); },
  back: (w) => { hush(); const u = S.ui[w]; u.sheet = null; if (S.form.rev && w === 'yorman' && u.tab === 'quote') { u.open = S.form.rev; u.tab = 'jobs'; blank(); } else { u.open = null; u.rep = null; } draw(w); },
  open: (w, v) => { hush(); S.ui[w].open = v; if (S.ui[w].tab !== 'money') S.ui[w].tab = 'jobs'; draw(w); },
  new: (w) => DO.tab(w, 'quote'),
  // first time
  sign: (w, v) => { pins[w] = ''; S.ui[w].sign = v; draw(w); }, adult: (w) => { S.ui[w].adult = !S.ui[w].adult; draw(); },
  // forms
  kind: (w, v) => { S.form.q.job = v; draw(); }, date: (w, v) => { S.form.q.date = v; draw(); }, mode: (w, v) => { S.form.q.mode = v; draw(); }, mat: (w, v) => { S.form.q.hasMaterials = v === 'y'; draw(); },
  skill: (w, v) => { S.skills = toggle(S.skills, v); draw(); }, free: (w, v) => { S.free = toggle(S.free, +v); draw(); },
  inc: (w, v, k) => { const s = LIMIT[k][2]; put(w, k, (Math.floor(box(w, k)[k] / s) + 1) * s); draw(); }, dec: (w, v, k) => { const s = LIMIT[k][2]; put(w, k, (Math.ceil(box(w, k)[k] / s) - 1) * s); draw(); },
  flip: (w, v) => { const f = S.ui[w].sheet.f; f[v] = !f[v]; draw(); },
  // sheets
  sheet: (w, v) => {
    const j = jobOf(w); if (w === 'yorman' && S.D.offline && !['pay', 'del'].includes(v)) return say(w, 'needSig');
    sheet(w, v, v === 'setup' ? { ...j.give } : v === 'page' ? { pdays: j.q.days, ppay: F.labor(j) } : v === 'stop' ? { shours: Math.max(1, Math.min(F.hoursAll(j) - 1, j.q.hours * F.outs(j) + Math.ceil(j.q.hours / 2))) } : v === 'pay' ? { got: F.owed(j) } : {});
  },
  shut: (w, v, k, p) => { S.ui[w].sheet = null; pins[w] = ''; draw(); if (last[w]) $(`[data-id="${last[w]}"]`, p)?.focus({ preventScroll: true }); },
  paper: (w, v) => sheet(w, 'paper', { ref: v }), flipLang: (w) => { const f = S.ui[w].sheet.f, now = f.lang || S.ui[w].lang; f.lang = now === 'es' ? 'en' : 'es'; draw(); },
  share: (w, v) => sheet(w, 'share', { k: v }),
  key: (w, v) => {
    const now = pins[w] || ''; if (v !== 'e' && now.length === 6) return; pins[w] = v === 'e' ? now.slice(0, -1) : now + v; draw(); if (pins[w].length < 6) return;
    clearTimeout(pinTimer); pinTimer = setTimeout(() => {
      if ((pins[w] || '').length < 6) return;
      if (S.ui[w].sheet?.name === 'pin') return pinOk(w);
      pins[w] = ''; if (S.ui[w].sign === 'code') S.ui[w].sign = 'pin'; else if (S.ui[w].sign === 'pin') S.D.signed = true; draw(w);
    }, 260);
  },
  // the job
  send: (w) => {
    const { q, rev } = S.form;
    if (rev) { S.ui[w].open = rev; if (run(w, 'revise', { q }) !== false) { S.ui[w].tab = 'jobs'; blank(); draw(w); } else S.ui[w].open = null; return; }
    if (F.act(S.D, w, 'send', { to: 'ravi', q })) return; const id = S.D.last; blank(); Object.assign(S.ui[w], { tab: 'jobs', open: id, sheet: S.D.offline ? null : { name: 'share', f: { k: 'quote' } } }); draw(w);
  },
  revise, fix: (w) => (F.side(jobOf(w), w) === 'w' ? revise(w) : DO.sheet(w, 'setup')),
  askW: (w, v) => (v === 'c_mine' ? revise(w) : run(w, 'ask', { what: v })), ask: (w, v) => run(w, 'ask', { what: v }),
  setup: (w) => { const { ride, food, tools, gear } = S.ui[w].sheet.f; if (run(w, 'setup', { give: { ride, food, tools, gear } })) draw(w); },
  accept: (w) => askPin(w, 'accept'), pageYes: (w) => askPin(w, 'pageYes'), paid: (w) => askPin(w, 'paid', { got: S.ui[w].sheet.f.got }),
  page: (w) => { const f = S.ui[w].sheet.f; run(w, 'page', { days: f.pdays, pay: f.ppay }); }, cancel: (w, v) => run(w, 'cancel', { why: v }), stop: (w) => run(w, 'stop', { hours: S.ui[w].sheet.f.shours }),
  bill: (w) => { if (run(w, 'bill')) sheet(w, 'share', { k: 'bill' }); }, again: (w, v) => run(w, 'again', { yes: v === 'y' }),
  report: (w, v) => { if (run(w, 'report', { kind: v })) sheet(w, 'told', { kind: v }); }, forced: (w) => { if (run(w, 'report', { kind: 'forced' })) sheet(w, 'told', { kind: 'forced' }); },
  hide: (w, v) => run(w, 'hide', { id: v }), asOther: (w) => { S.ui[w].asOther = !S.ui[w].asOther; draw(w); },
  gone: (w) => { run(w, 'gone'); draw(w); }, ungone: (w) => { run(w, 'ungone'); draw(w); },
  // helper and owner
  case: (w, v) => { S.ui[w].rep = v; run(w, 'look', { rep: v }); draw(w); }, call: (w, v) => run(w, 'call', { rep: S.ui[w].rep, who: v }),
  settle: (w, v) => { const r = S.D.reps.find((x) => x.id === S.ui[w].rep), j = S.D.jobs.find((x) => x.id === r.job), err = tryAct(w, 'settle', { rep: r.id, out: v, hours: j.stop?.hours }); if (err) { aim(w); return toastIn(null, t(err, { n: err === 'cCallFirst' && r.calls.includes(j.w) ? P[j.h].first : P[j.w].first })); } if (!r.open) S.ui[w].rep = null; draw(r.open ? undefined : w); },
  pauseOne: (w, v) => run(w, 'pauseOne', { who: v }),
};
for (const k of ['undo', 'keep', 'decline', 'withdraw', 'pageNo', 'stopYes', 'stopNo', 'in', 'out', 'unbill', 'said', 'official', 'pauseApp']) DO[k] ??= (w) => run(w, k);

$('main').addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  const p = b.closest('.phone'), who = whoIn(p.dataset.slot); if (!b.closest('.over')) last[who] = b.dataset.id;
  DO[b.dataset.a](who, b.dataset.v, b.dataset.k, p);
});
// Typing an amount updates the sums without redrawing the box being typed in.
$('main').addEventListener('input', (e) => {
  const k = e.target.dataset.k; if (!k) return; const p = e.target.closest('.phone'), who = whoIn(p.dataset.slot), j = jobOf(who);
  put(who, k, Number(e.target.value.replace(/\D/g, ''))); aim(who); const v = box(who, k)[k];
  if (['rate', 'amount', 'materials'].includes(k)) { $('.totals', p).innerHTML = Screens.totals(); $('[data-id=send]', p).disabled = !sums(S.form.q).ok; }
  if (k === 'got') { $('.live', p).innerHTML = Screens.payNote(j, v); const b = $('[data-id=paid]', p); b.disabled = !v || v > F.owed(j); $('span', b).textContent = t('payGo', { m: money(v) }); }
  if (k === 'ppay') { const f = S.ui[who].sheet.f, s = sums({ ...j.q, mode: 'job', days: f.pdays, amount: v }); $('.live', p).innerHTML = Screens.pageNote(s); $('[data-id=page]', p).disabled = !s.ok || (f.pdays === j.q.days && v === F.labor(j)); }
});
$('main').addEventListener('change', (e) => { const k = e.target.dataset.k; if (k) e.target.value = money(box(whoIn(e.target.closest('.phone').dataset.slot), k)[k]).slice(2); });
document.addEventListener('keydown', (e) => {
  if (!$('#menu').hidden) { if (e.key === 'Escape') openMenu(false); return; }
  const p = document.activeElement.closest?.('.phone'); if (!p) return; const who = whoIn(p.dataset.slot);
  if (/^\d$/.test(e.key) && $('.keys', p) && document.activeElement.tagName !== 'INPUT') return DO.key(who, e.key);
  if (!S.ui[who].sheet) return;
  if (e.key === 'Escape') DO.shut(who, null, null, p);
  if (e.key === 'Tab') { const f = $$('.pop button:not([disabled]),.pop input', p), i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0).focus(); } }
});

/* ---------- start, and keep the place when the page reloads the same day ---------- */
const begin = (d) => {
  let s = d?.v === 2 ? d : null; if (!s) try { s = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (s?.v === 2 && s.day === real()) { S = s; for (const u of Object.values(S.ui)) if (u.sheet?.name === 'pin') u.sheet = null; }
  draw(true);
};
window.claude?.hot?.snapshot?.(() => S);
if (window.claude?.hot?.ready) window.claude.hot.ready(begin); else begin(window.claude?.hot?.data);
}
