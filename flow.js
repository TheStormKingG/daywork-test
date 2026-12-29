// What a job and its papers can do, and who may do it. No screen code in here, so it can be tested alone.
// A paper that was sent is never edited. It is replaced or cancelled, and both sides can see that.
(function (root) {
  const { sums } = root.Sums || require('./sums.js');
  // Made-up people. The phone numbers are not real.
  const PEOPLE = {
    yorman: { role: 'w', first: 'Yorman', full: 'Yorman Salas', code: '7K3P', phone: '000 0001' },
    luz: { role: 'w', first: 'Luz', full: 'Luz Ortega', code: 'M4RT', phone: '000 0002' },
    darwin: { role: 'w', first: 'Darwin', full: 'Darwin Peña', code: 'Q8HD', phone: '000 0003' },
    ravi: { role: 'h', first: 'Ravi', full: 'Ravi Persaud', phone: '000 0004' },
    anita: { role: 'h', first: 'Anita', full: 'Anita Thomas', phone: '000 0005' },
    marisol: { role: 'p', first: 'Marisol', full: 'Marisol Rivas', phone: '000 0006' },
    owner: { role: 'o', first: 'Owner', full: 'Owner' },
  };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const plus = (day, n) => { const d = new Date(day + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };
  const copy = (x) => JSON.parse(JSON.stringify(x));
  const endMin = (h) => (7 + h + 1) * 60; // 7 AM start and one hour for lunch
  const stamp = (D) => ({ date: D.today, min: D.min });
  const paper = (kind, w, n) => `${kind}-${PEOPLE[w].code}-${String(n).padStart(4, '0')}`;

  const quote = (over) => ({ job: 'mason', mode: 'day', days: 1, hours: 8, rate: 9000, amount: 9000, hasMaterials: false, materials: 12000, ...over });
  const give = () => ({ ride: true, food: true, tools: true, gear: true });
  const job = (id, w, h, no, q, over) => ({ id, w, h, no, q, v: 1, old: [], st: 'sent', give: give(), acc: { w: null, h: null }, ask: null, kept: null, page: null, pages: [], pageOff: null, ev: [], stop: null, inv: [], pays: [], said: null, end: null, again: null, ...over });

  const start = (today) => {
    const at = (n, min = 990) => ({ date: plus(today, n), min });
    return {
      today, min: 1010, offline: false, paused: false, official: null, off: {}, signed: false, gone: null, hid: [], n: 6,
      count: { yorman: { q: 12, i: 9, r: 9 }, luz: { q: 4, i: 3, r: 3 }, darwin: { q: 7, i: 5, r: 5 } },
      record: [
        { id: 'a', job: 'paint', h: 'anita', date: plus(today, -9), days: 2, again: true }, { id: 'b', job: 'mason', h: 'ravi', date: plus(today, -17), days: 4, again: true },
        { id: 'c', job: 'load', h: 'ravi', date: plus(today, -25), days: 1, again: true }, { id: 'd', job: 'mason', h: 'anita', date: plus(today, -38), days: 3, again: true }, { id: 'e', job: 'yard', h: 'anita', date: plus(today, -52), days: 2, again: false },
      ],
      jobs: [
        job('j1', 'yorman', 'anita', 10, quote({ job: 'paint', days: 2, rate: 8500, date: plus(today, -10) }), { st: 'paid', sentAt: at(-12), acc: { w: at(-11), h: at(-11) }, ev: [{ k: 'in', d: 1, ...at(-10, 412) }, { k: 'out', d: 1, ...at(-10, 960) }, { k: 'in', d: 2, ...at(-9, 409) }, { k: 'out', d: 2, ...at(-9, 965) }], inv: [{ no: 9, hours: 16, labor: 17000, materials: 0, total: 17000, at: at(-9), off: false }], pays: [{ no: 9, amount: 17000, at: at(-9) }], again: true }),
        job('j2', 'yorman', 'anita', 11, quote({ job: 'yard', rate: 7000, date: plus(today, -2) }), { st: 'expired', sentAt: at(-9), end: { at: at(-2) } }),
        job('j3', 'luz', 'ravi', 4, quote({ job: 'clean', days: 3, hours: 6, rate: 6000, date: plus(today, -4) }), { st: 'billed', sentAt: at(-6), acc: { w: at(-5), h: at(-5) }, ev: [{ k: 'out', d: 3, ...at(-2, 845) }], inv: [{ no: 3, hours: 18, labor: 18000, materials: 0, total: 18000, at: at(-2), off: false }], pays: [{ no: 3, amount: 10000, at: at(-2) }], said: at(-1) }),
        job('j4', 'darwin', 'ravi', 6, quote({ job: 'paint', days: 3, rate: 9000, date: plus(today, -13) }), { st: 'paid', sentAt: at(-15), acc: { w: at(-14), h: at(-14) }, ev: [{ k: 'out', d: 3, ...at(-11, 962) }], inv: [{ no: 4, hours: 24, labor: 27000, materials: 0, total: 27000, at: at(-11), off: false }], pays: [{ no: 5, amount: 27000, at: at(-11) }], again: true }),
        job('j5', 'darwin', 'anita', 7, quote({ job: 'load', days: 2, rate: 8000, date: plus(today, -1) }), { st: 'force', sentAt: at(-4), acc: { w: at(-3), h: at(-3) }, ev: [{ k: 'in', d: 1, ...at(-1, 415) }], stop: { by: 'darwin', hours: 7, state: 'refused' } }),
      ],
      reps: [
        { id: 'r1', job: 'j3', by: 'ravi', kind: 'said', at: at(-1, 1080), calls: [], open: true, out: null },
        { id: 'r2', job: 'j5', by: 'anita', kind: 'hours', at: at(-1, 1100), calls: [], open: true, out: null },
      ],
      looks: [{ who: 'marisol', of: 'luz', ...at(-1, 1085) }],
    };
  };

  const labor = (j) => sums(j.q).labor;
  const hoursAll = (j) => j.q.hours * j.q.days;
  const part = (j, h) => Math.round((labor(j) * h) / hoursAll(j)); // same hourly pay, so it stays above the minimum
  const bill = (j) => j.inv.find((i) => !i.off) || null;
  const paidSum = (j) => j.pays.reduce((a, p) => a + p.amount, 0);
  const owed = (j) => (bill(j) ? bill(j).total - paidSum(j) : 0);
  const outs = (j) => j.ev.filter((e) => e.k === 'out').length;
  const here = (j) => j.ev.filter((e) => e.k === 'in').length > outs(j);
  const workDay = (j) => outs(j) + 1; // the day being worked, or the next one
  const side = (j, who) => (who === j.w ? 'w' : who === j.h ? 'h' : null);
  const otherOf = (j, who) => (who === j.w ? j.h : j.w);
  const doneHours = (j) => (j.stop?.state === 'agreed' ? j.stop.hours : hoursAll(j));
  const draftBill = (j) => { const l = j.stop?.state === 'agreed' ? part(j, j.stop.hours) : labor(j), m = sums(j.q).materials; return { hours: doneHours(j), labor: l, materials: m, total: l + m }; };
  const OPEN = ['sent', 'agree', 'force', 'done', 'billed'];
  // The other side sees the job as it was before the taps still waiting on this phone.
  const seen = (D, who) => D.jobs.filter((j) => side(j, who) && !(j.shadow === 'none' && who !== j.w)).map((j) => (j.shadow && who !== j.w ? { ...j.shadow, late: true } : j));

  const OFFLINE_OK = ['send', 'in', 'out', 'paid'];
  // Returns null when it worked, or the name of the words that say why not.
  const act = (D, who, type, a = {}) => {
    const me = PEOPLE[who], j = a.job && D.jobs.find((x) => x.id === a.job);
    if (me.role !== 'o' && (D.paused || D.off[who])) return 'pauT';
    const cut = who === 'yorman' && !!D.offline;
    if (cut && !OFFLINE_OK.includes(type) && me.role === 'w') return 'needSig';
    if (j && j.shadow && who !== j.w) return 'waitSig';
    const s = j && side(j, who), now = () => stamp(D), bad = () => { throw new Error(`${who} can't ${type} at ${j ? j.st : '-'}`); };
    const need = (ok) => ok || bad();
    const before = cut && j ? j.shadow || copy(j) : null;
    const redo = () => { j.old.push({ v: j.v, q: copy(j.q), give: copy(j.give), agreed: j.st === 'agree', at: now() }); j.v += 1; j.acc = { w: null, h: null }; j.ask = null; j.kept = null; };
    const report = (kind, by = who) => { const r = { id: 'r' + (D.reps.length + 1), job: j.id, by, kind, at: now(), calls: [], open: true, out: null }; D.reps.unshift(r); return r; };
    const DO = {
      send() { need(me.role === 'w'); if (!sums(a.q).ok) return 'low'; const c = D.count[who]; c.q += 1; const n = job('j' + D.n++, who, a.to, c.q, copy(a.q), { sentAt: now() }); if (cut) n.shadow = 'none'; D.jobs.push(n); D.last = n.id; },
      revise() { need(s === 'w' && ['sent', 'agree'].includes(j.st)); if (!sums(a.q).ok) return 'low'; redo(); j.q = copy(a.q); },
      setup() { need(s === 'h' && ['sent', 'agree'].includes(j.st)); if (!a.give.gear) return 'gearNeed'; if (j.st === 'agree') redo(); else { j.quoted = { v: j.v, q: copy(j.q) }; j.st = 'agree'; j.ask = null; j.kept = null; } j.give = { ...a.give }; },
      decline() { need(s === 'h' && ['sent', 'agree'].includes(j.st)); j.st = 'declined'; j.end = { at: now(), by: who }; },
      withdraw() { need(s === 'w' && ['sent', 'agree'].includes(j.st)); j.st = 'withdrawn'; j.end = { at: now(), by: who }; },
      ask() { need(['sent', 'agree'].includes(j.st) && !j.ask); j.ask = { by: who, what: a.what }; j.acc = { w: null, h: null }; j.kept = null; },
      undo() { need(j.ask?.by === who); j.ask = null; },
      keep() { need(j.ask && j.ask.by !== who); j.ask = null; j.kept = who; },
      accept() { need(j.st === 'agree' && !j.ask && a.v === j.v); j.acc[s] = now(); if (j.acc.w && j.acc.h) { j.st = 'force'; j.ev.push({ k: 'ok', v: j.v, ...now() }); } },
      page() { need(j.st === 'force' && !j.page && !j.stop); const q = { ...j.q, mode: 'job', days: a.days, amount: a.pay }; if (!sums(q).ok) return 'low'; need(a.days > outs(j)); j.page = { by: who, days: a.days, pay: a.pay }; j.pageOff = null; },
      pageYes() { need(j.page && j.page.by !== who); j.pages.push({ n: j.pages.length + 1, by: j.page.by, days: [j.q.days, j.page.days], pay: [labor(j), j.page.pay], at: now() }); j.q = { ...j.q, mode: 'job', days: j.page.days, amount: j.page.pay }; j.page = null; },
      pageNo() { need(j.page); j.pageOff = j.page.by === who ? null : who; j.page = null; },
      cancel() { need(j.st === 'force' && !j.ev.some((e) => e.k === 'in')); j.st = 'cancelled'; j.page = null; j.end = { at: now(), by: who, why: a.why }; },
      in() { need(s === 'w' && j.st === 'force' && !here(j) && !j.stop && D.today >= plus(j.q.date, outs(j))); j.ev.push({ k: 'in', d: workDay(j), wait: cut, ...now() }); },
      out() { need(s === 'w' && here(j) && !j.stop); D.min = Math.max(D.min, endMin(j.q.hours)); j.ev.push({ k: 'out', d: workDay(j), wait: cut, ...now() }); if (outs(j) === j.q.days) { j.st = 'done'; j.page = null; } },
      stop() { need(j.st === 'force' && j.ev.some((e) => e.k === 'in') && !j.stop); need(a.hours >= 1 && a.hours < hoursAll(j)); j.stop = { by: who, hours: a.hours, state: 'asked' }; j.page = null; },
      stopYes() { need(j.stop?.state === 'asked' && j.stop.by !== who); j.stop.state = 'agreed'; j.st = 'done'; j.ev.push({ k: 'stop', h: j.stop.hours, ...now() }); },
      stopNo() { need(j.stop?.state === 'asked' && j.stop.by !== who); j.stop.state = 'refused'; report('hours'); },
      bill() { need(s === 'w' && j.st === 'done' && !bill(j)); const c = D.count[who]; c.i += 1; j.inv.push({ no: c.i, ...draftBill(j), at: now(), off: false }); j.st = 'billed'; },
      unbill() { need(s === 'w' && j.st === 'billed' && !j.pays.length); bill(j).off = true; j.said = null; j.st = 'done'; },
      said() { need(s === 'h' && j.st === 'billed' && !j.said); j.said = now(); j.ev.push({ k: 'said', ...now() }); report('said'); },
      paid() {
        need(s === 'w' && j.st === 'billed'); if (!(a.amount > 0 && a.amount <= owed(j))) return 'payMax';
        const c = D.count[who], p = { no: cut ? null : ++c.r, amount: a.amount, at: now(), wait: cut }; j.pays.push(p); j.ev.push({ k: 'pay', m: a.amount, wait: cut, ...now() });
        j.said = null; for (const r of D.reps) if (r.job === j.id && r.open && r.kind === 'said') { r.open = false; r.out = 'o_got'; }
        if (owed(j) === 0) { j.st = 'paid'; if (j.w === 'yorman') D.record.unshift({ id: j.id, job: j.q.job, h: j.h, date: D.today, days: Math.max(1, new Set(j.ev.filter((e) => e.k === 'in').map((e) => e.d)).size), again: null }); }
      },
      again() { need(s === 'h' && j.st === 'paid' && j.again === null); j.again = a.yes; const r = D.record.find((x) => x.id === j.id); if (r) r.again = a.yes; },
      report() { need(s); report(a.kind); },
      hide() { D.hid = D.hid.includes(a.id) ? D.hid.filter((x) => x !== a.id) : [...D.hid, a.id]; },
      gone() { D.gone = { at: now(), last: plus(D.today, 7) }; }, ungone() { D.gone = null; },
      // helper
      look() { need(me.role === 'p' || me.role === 'o'); const r = D.reps.find((x) => x.id === a.rep); D.looks.unshift({ who, of: D.jobs.find((x) => x.id === r.job).w, ...now() }); },
      call() { need(me.role === 'p'); const r = D.reps.find((x) => x.id === a.rep); if (!r.calls.includes(a.who)) r.calls.push(a.who); },
      settle() {
        need(me.role === 'p'); const r = D.reps.find((x) => x.id === a.rep), k = D.jobs.find((x) => x.id === r.job); need(r.open); if (!r.calls.includes(k.w)) return 'cCallFirst';
        if (a.out === 'o_got') { const e = act(D, k.w, 'paid', { job: k.id, amount: owed(k) }); if (e) return e; if (r.open) { r.open = false; r.out = 'o_got'; } return; }
        if (a.out === 'o_not') { r.kind = 'notpaid'; k.said = null; r.note = 'o_not'; return; }
        if (a.out === 'o_boss') { r.boss = true; return; }
        if (a.out === 'o_hours') { if (!r.calls.includes(k.h)) return 'cCallFirst'; k.stop = { ...k.stop, hours: a.hours, state: 'agreed' }; k.st = 'done'; k.ev.push({ k: 'stop', h: a.hours, ...now() }); r.h = a.hours; }
        if (a.out === 'o_mark') k.pays[k.pays.length - 1].disputed = true;
        r.open = false; r.out = a.out;
      },
      official() { D.official = now(); },
      // owner
      pauseApp() { need(me.role === 'o'); D.paused = !D.paused; },
      pauseOne() { need(me.role === 'o'); if (D.off[a.who]) delete D.off[a.who]; else D.off[a.who] = true; },
    };
    const err = DO[type]() || null;
    if (!err) { D.min += 2; if (before && j) j.shadow = before; }
    return err;
  };
  const signal = (D) => {
    D.offline = !D.offline; if (D.offline) return;
    for (const j of D.jobs) if (j.shadow) { delete j.shadow; j.ev.forEach((e) => delete e.wait); for (const p of j.pays) if (p.wait) { p.no = ++D.count[j.w].r; delete p.wait; } }
  };
  // The next step of the job being tried, for the hint at the top of the test copy.
  const next = (D) => {
    if (D.paused) return { who: 'owner', k: 'paused' };
    if (!D.signed) return { who: 'yorman', k: 'sign' };
    const j = D.jobs.find((x) => x.id === D.last); if (!j || ['declined', 'withdrawn', 'cancelled'].includes(j.st)) return { who: 'yorman', k: 'quote' };
    if (j.shadow && (j.shadow === 'none' || ['done', 'paid'].includes(j.st))) return { who: 'yorman', k: 'signal', act: 'signal' };
    const other = (x) => otherOf(j, x);
    if (j.ask) return { who: other(j.ask.by), k: 'answer' };
    if (j.st === 'sent') return { who: j.h, k: 'reply' };
    if (j.st === 'agree') return { who: j.acc.h ? j.w : j.h, k: 'accept' };
    if (j.st === 'force') {
      if (j.page) return { who: other(j.page.by), k: 'answer' };
      if (j.stop) return j.stop.state === 'asked' ? { who: other(j.stop.by), k: 'answer' } : { who: 'marisol', k: 'help' };
      if (D.today < plus(j.q.date, outs(j))) return { who: j.w, k: 'morning', act: 'morning' };
      return { who: j.w, k: here(j) ? 'finish' : 'arrive' };
    }
    if (j.st === 'done') return { who: j.w, k: 'bill' };
    if (j.st === 'billed') return j.said ? { who: 'marisol', k: 'help' } : { who: j.w, k: 'paid' };
    return j.again === null ? { who: j.h, k: 'again' } : { who: null, k: 'end' };
  };
  const morning = (D) => { const j = D.jobs.find((x) => x.id === D.last); D.today = plus(j.q.date, outs(j)); D.min = 413; };

  const api = { PEOPLE, start, act, signal, next, morning, seen, bill, owed, paidSum, outs, here, workDay, side, otherOf, labor, part, hoursAll, doneHours, draftBill, OPEN, paper, plus, iso, quote, endMin };
  if (typeof module !== 'undefined') module.exports = api;
  root.Flow = api;
})(globalThis);
