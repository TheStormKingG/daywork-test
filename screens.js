// What each screen shows. Every function returns HTML and changes nothing.
// `C` is set before each drawing: whose phone it is, its language and its place in the app.
(function (root) {
  const { sums, money } = root.Sums, F = root.Flow, P = F.PEOPLE, icon = root.icon;
  const JOBS = ['mason', 'paint', 'yard', 'clean', 'load', 'wood'];
  const C = { who: 'yorman', lang: 'es', ui: null, S: null, D: null, talking: false, pin: '' };
  const tr = (lang, k, v = {}) => (root.Words[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  const t = (k, v) => tr(C.lang, k, v);
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const loc = () => (C.lang === 'es' ? 'es-419' : 'en-US');
  const day = (d, o) => cap(new Date(d + 'T12:00:00').toLocaleDateString(loc(), o));
  const full = (d) => day(d, { weekday: 'long', day: 'numeric', month: 'long' }).replace(/\d.*$/, (x) => x.replace(/ /g, '\u00a0')).replace(/ (?=\d+$)/, '\u00a0');
  const inline = (d) => (C.lang === 'es' ? full(d).toLowerCase() : full(d)); // Spanish writes days and months small
  const short = (d) => (d === C.D.today ? t('today') : d === F.plus(C.D.today, 1) ? t('tomorrow') : new Date(d + 'T12:00:00').toLocaleDateString(loc(), { day: 'numeric', month: 'short' }).replace('.', '').replace(' ', '\u00a0'));
  const clock = (m) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')}\u00a0${m >= 720 ? 'PM' : 'AM'}`;
  const days = (n) => t(n === 1 ? 'nDay' : 'nDays', { d: n }).replace(' ', '\u00a0');
  const code = (k, w, n) => F.paper({ quote: 'COT', agree: 'COT', page: 'COT', bill: 'FAC', rec: 'REC' }[k], w, n);

  /* ---------- small parts ---------- */
  const btn = (a, label, o = {}) => `<button class="b ${o.k || 'main'}" data-a="${a}"${o.v !== undefined ? ` data-v="${o.v}"` : ''} id="${o.id || a + (o.v ?? '')}"${o.off ? ' disabled' : ''}>${o.i ? icon(o.i) : ''}<span>${label}</span></button>`;
  const listen = () => `<button class="b listen" data-a="listen" id="listen">${icon('listen')}<span>${t(C.talking ? 'stopTalk' : 'listen')}</span></button>`;
  const hero = (h, p, o = {}) => `<header class="hero ${o.back ? 'has-back' : o.face ? 'has-face' : ''}">${o.back ? `<button class="r back" data-a="back" id="back" aria-label="${t('back')}">${icon('back')}</button>` : o.face ? `<div class="face" aria-hidden="true">${o.face}</div>` : ''}<div><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div>${listen()}</header>`;
  const step = (k, label, val) => `<div class="step"><span class="lab">${label}</span><div><button class="r" data-a="dec" data-k="${k}" id="dec-${k}" aria-label="${t('less')}: ${label}">${icon('minus')}</button><output>${val}</output><button class="r" data-a="inc" data-k="${k}" id="inc-${k}" aria-label="${t('more')}: ${label}">${icon('plus')}</button></div></div>`;
  const seg = (a, now, opts, label) => `<fieldset class="seg"><legend>${label}</legend><div>${opts.map(([v, l, lg]) => `<button data-a="${a}" data-v="${v}" id="${a}-${v}" aria-pressed="${v === now}"${lg ? ` lang="${lg}"` : ''}>${l}</button>`).join('')}</div></fieldset>`;
  const cash = (k, label, val) => `<div class="cash"><label for="f-${k}">${label}</label><div><button class="r" data-a="dec" data-k="${k}" id="dec-${k}" aria-label="${t('less')}: ${label}">${icon('minus')}</button><span class="in"><i>G$</i><input id="f-${k}" data-k="${k}" inputmode="numeric" autocomplete="off" value="${money(val).slice(2)}"></span><button class="r" data-a="inc" data-k="${k}" id="inc-${k}" aria-label="${t('more')}: ${label}">${icon('plus')}</button></div></div>`;
  const foot = (x) => `<p class="foot">${x || t('foot')}</p>`;
  const body = (h) => `<section class="sheet1">${h}</section>${foot()}`;
  const tiles = (a, on) => `<div class="tiles">${JOBS.map((j) => `<button data-a="${a}" data-v="${j}" id="${a}-${j}" aria-pressed="${on(j)}">${icon(j)}<span>${t(j)}</span></button>`).join('')}</div>`;
  const lang = () => seg('lang', C.lang, [['es', 'Español', 'es'], ['en', 'English', 'en']], t('lang'));
  const numbers = () => `<h2>${t('numbers')}</h2><dl class="nums"><div><dt>${t('n911')}</dt><dd>911</dd></div><div><dt>${t('nTip')}</dt><dd>624-0079</dd></div><div><dt>${t('nLab')}</dt><dd>226-6115</dd></div></dl>`;
  const wall = `<svg viewBox="0 0 160 104" aria-hidden="true"><rect width="160" height="104" fill="#9fd0ea"/><circle cx="132" cy="20" r="11" fill="#ffe08a"/><path d="M0 84h160v20H0z" fill="#b98a5b"/>${[0, 1, 2, 3].map((r) => Array.from({ length: 6 - (r === 3 ? 3 : 0) }, (_, c) => `<rect x="${8 + c * 24 + (r % 2 ? 12 : 0)}" y="${70 - r * 15}" width="23" height="14" fill="${(r + c) % 3 ? '#c9ccd1' : '#b7bbc2'}"/>`).join('')).join('')}<path d="M8 84h156" stroke="#0002" stroke-width="3"/></svg>`;
  const house = `<svg viewBox="0 0 160 104" aria-hidden="true"><rect width="160" height="104" fill="#bfe3ee"/><path d="M0 88h160v16H0z" fill="#7fae62"/><path d="M38 60v30M122 60v30M80 60v30" stroke="#7d5a3c" stroke-width="5"/><rect x="28" y="38" width="104" height="30" fill="#f2b84b"/><rect x="28" y="38" width="42" height="30" fill="#f7efe0"/><path d="M20 40 80 12l60 28z" fill="#b5413a"/><path d="M80 12l60 28H80z" fill="#9c332d"/><rect x="42" y="46" width="14" height="14" fill="#4f7f94"/><rect x="104" y="46" width="14" height="14" fill="#4f7f94"/><rect x="76" y="46" width="12" height="22" fill="#fff"/></svg>`;

  /* ---------- first time ---------- */
  const sign = () => {
    const at = C.ui.sign || 'risk';
    if (at === 'no') return hero(t('rNoT'), '') + body(`<p>${t('rNoP')}</p>${numbers()}${btn('sign', t('back'), { v: 'risk', k: 'second' })}`);
    if (at === 'phone') return hero(t('sPhone'), t('sPhoneP')) + body(`<p class="phone-no">${icon('phone')}<b>${P.yorman.phone}</b></p><button class="tick" data-a="adult" id="adult" role="checkbox" aria-checked="${!!C.ui.adult}"><i>${C.ui.adult ? icon('check') : ''}</i><span>${t('s18')}</span></button>${btn('sign', t('sSend'), { v: 'code', off: !C.ui.adult })}${btn('sign', t('back'), { v: 'risk', k: 'second' })}`);
    if (at === 'code' || at === 'pin') return hero(t(at === 'code' ? 'sCode' : 'sPin'), t(at === 'code' ? 'sCodeP' : 'sPinP')) + body(pad());
    const rows = [['user', 'r1'], ['people', 'r2'], ['shield', 'r3'], ['office', 'r4'], ['globe', 'r5'], ['heart', 'r6']];
    return hero(t('rTitle'), t('rLead')) + `<section class="sheet1">${lang()}<ul class="risks">${rows.map(([i, k]) => `<li>${icon(i)}<p>${t(k)}</p></li>`).join('')}</ul>${btn('sign', t('rGo'), { v: 'phone' })}${btn('sign', t('rNo'), { v: 'no', k: 'second' })}</section>${foot(t('rDraft'))}`;
  };
  const pad = () => `<div class="dots" role="status" aria-label="${C.pin.length} / 6">${Array.from({ length: 6 }, (_, i) => `<i class="${i < C.pin.length ? 'on' : ''}"></i>`).join('')}</div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'e'].map((k) => (k === '' ? '<span></span>' : k === 'e' ? `<button data-a="key" data-v="e" id="k-e" aria-label="${t('erase')}">${icon('erase')}</button>` : `<button data-a="key" data-v="${k}" id="k-${k}">${k}</button>`)).join('')}</div>`;

  /* ---------- the list of jobs ---------- */
  const turn = (j) => {
    const s = F.side(j, C.who), mine = (x) => !!x && x !== C.who;
    if (j.late) return false;
    if (['sent', 'agree'].includes(j.st)) { if (j.ask) return mine(j.ask.by); return j.st === 'sent' ? s === 'h' : !j.acc[s]; }
    if (j.st === 'force') return mine(j.page?.by) || (j.stop?.state === 'asked' && mine(j.stop.by)) || (s === 'w' && !j.page && !j.stop && (F.here(j) || C.D.today >= F.plus(j.q.date, F.outs(j))));
    if (j.st === 'done') return s === 'w'; if (j.st === 'billed') return s === 'w' || !j.said;
    return j.st === 'paid' && s === 'h' && j.again === null;
  };
  const card = (j) => {
    const o = P[F.otherOf(j, C.who)], b = F.bill(j), amount = b && j.st === 'billed' ? F.owed(j) : b ? b.total : sums(j.q).total, open = F.OPEN.includes(j.st);
    const state = j.shadow === 'none' ? t('unsent') : t('st_' + j.st);
    return `<li><button class="job ${open ? '' : 'old'}" data-a="open" data-v="${j.id}" id="open-${j.id}"><span class="duo ${j.acc.w && j.acc.h ? 'on' : ''}" aria-hidden="true"><i></i><i></i></span><span><b>${t(j.q.job)}</b><small>${j.st === 'sent' ? o.first : o.full} · ${short(j.q.date)}</small><em class="${turn(j) ? 'go' : ''}">${turn(j) ? t('turn') : state}</em></span><strong>${money(amount)}</strong></button></li>`;
  };
  const jobs = () => {
    const all = F.seen(C.D, C.who).slice().reverse(), live = all.filter((j) => F.OPEN.includes(j.st) || (j.st === 'paid' && turn(j))), past = all.filter((j) => !live.includes(j)), w = P[C.who].role === 'w';
    live.sort((a, b) => turn(b) - turn(a));
    return hero(t('hello', { n: P[C.who].first }), full(C.D.today)) + body(`<h2>${t('live')}</h2>${live.length ? `<ul class="jobs">${live.map(card).join('')}</ul>` : `<p class="sub">${t('none')}</p>`}${w ? btn('new', t('newQuote'), { i: 'quote' }) : ''}${past.length ? `<h2>${t('past')}</h2><ul class="jobs">${past.map(card).join('')}</ul>` : ''}`);
  };

  /* ---------- quote form ---------- */
  const totals = () => {
    const s = sums(C.S.form.q);
    const note = s.ok ? `<p class="fine">${icon('check')}<span>${t('okPay')}</span></p>` : `<p class="bad" role="alert">${icon('alert')}<span>${t('low', { h: s.hours, m: money(s.least) })}</span></p>`;
    return `${s.materials ? `<p class="line"><span>${t('labor')}</span><b>${money(s.labor)}</b></p><p class="line"><span>${t('mats')}</span><b>${money(s.materials)}</b></p>` : ''}<p class="line sum"><span>${t('total')}</span><b>${money(s.total)}</b></p>${note}`;
  };
  const form = () => {
    const { q, rev } = C.S.form, j = rev && C.D.jobs.find((x) => x.id === rev), first = F.plus(C.D.today, 1);
    const dates = [0, 1, 2, 3, 4].map((n) => F.plus(first, n));
    return hero(t(rev ? 'qEdit' : 'qTitle'), `${t('qFor')} <b>${P[j ? j.h : 'ravi'].full}</b>`, { back: !!rev }) + body(`<h2>${t('qWhat')}</h2>${tiles('kind', (k) => q.job === k)}
      <h2>${t('qWhen')}</h2><div class="dates">${dates.map((d, i) => `<button data-a="date" data-v="${d}" id="date-${i}" aria-pressed="${q.date === d}"><b>${+d.slice(8)}</b><span>${i ? day(d, { weekday: 'short' }).replace('.', '') : t('tomorrow')}</span></button>`).join('')}</div>
      ${seg('mode', q.mode, [['day', t('byDay')], ['job', t('byJob')]], t('qHow'))}
      <div class="pair">${step('days', t('qDays'), q.days)}${step('hours', t('qHours'), q.hours)}</div>
      ${q.mode === 'day' ? cash('rate', t('qRate'), q.rate) : cash('amount', t('qAmount'), q.amount)}
      ${seg('mat', q.hasMaterials ? 'y' : 'n', [['y', t('yes')], ['n', t('no')]], t('qMat'))}
      ${q.hasMaterials ? cash('materials', t('qMatCost'), q.materials) : ''}
      <div class="totals" aria-live="polite">${totals()}</div>${btn('send', rev ? t('qSave', { v: j.v + 1 }) : t('qSend'), { i: 'send', off: !sums(q).ok })}`);
  };

  /* ---------- one job, from quote to receipt ---------- */
  const terms = (j, q, g, place, l = C.lang) => {
    const keep = C.lang; C.lang = l;
    const s = sums(q), n = P[j.h].first, w = P[j.w].first;
    const rows = [[q.job, 'tJob', t(q.job)], ['cal', 'tStart', full(q.date)], ['clock', 'tHours', t('hoursL', { e: clock(F.endMin(q.hours)), d: days(q.days) })], ['money', 'tPay', t('payL', { t: money(s.labor) })], ['load', 'tMats', s.materials ? t('matsW', { m: money(s.materials), w }) : t('matsH', { n })]];
    if (g) rows.push(['ride', 'tRide', t(g.ride ? 'rideY' : 'rideN', { n, w })], ['food', 'tFood', t(g.food ? 'foodY' : 'foodN')], ['tools', 'tTools', t(g.tools ? 'toolsY' : 'toolsN', { n, w })], ['pin', 'tPlace', t(place)]);
    const out = `<dl class="terms">${rows.map(([i, k, v]) => `<div${k === 'tPay' ? ' class="big"' : ''}>${icon(i)}<dt>${t(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>${g ? `<div class="danger">${icon('alert')}<p><b>${t('danger')}.</b> ${t('dg_' + q.job)} ${t('gear', { n, g: t('gr_' + q.job) })}</p></div>` : ''}`;
    C.lang = keep; return out;
  };
  // What this person is told, and what they can press, at this moment.
  const now = (j) => {
    const s = F.side(j, C.who), o = P[F.otherOf(j, C.who)], n = o.first, w = s === 'w', b = (...a) => btn(...a), by = (x) => x === C.who;
    if (j.st === 'sent' || j.st === 'agree') {
      if (j.ask) return by(j.ask.by) ? { h: t('iAskedT', { c: t(j.ask.what) }), p: t('iAskedP', { n }), b: b('undo', t('undo'), { k: 'second' }) }
        : { h: t('askedT', { n, c: t(j.ask.what) }), p: t('askedP'), b: b('fix', t('doChange'), { i: 'edit' }) + b('keep', t('keep'), { k: 'second' }), go: 1 };
      const kept = j.kept && !by(j.kept) ? `<p class="hint">${t('keptP', { n })}</p>` : '';
      if (j.st === 'sent') return w ? { h: t('waitH', { n }), p: j.shadow === 'none' ? t('unsent') : t('sentP'), b: b('revise', t('editQ'), { k: 'second', i: 'edit' }) + b('withdraw', t('takeBack'), { k: 'quiet' }) }
        : { h: t('priceT', { n }), p: t('priceP'), x: kept, b: b('sheet', t('yesQ'), { v: 'setup', i: 'agree' }) + b('sheet', t('askC'), { v: 'ask', k: 'second', i: 'edit' }) + b('decline', t('noQ'), { k: 'quiet' }), go: 1 };
      if (j.acc[s]) return { h: t('waitH', { n }), p: t('mineOk', { n }), b: '' };
      return { h: t('readT'), p: t('readP', { v: j.v }), x: kept, b: b('accept', t('accept'), { i: 'check' }) + b('sheet', t('askC'), { v: 'ask', k: 'second', i: 'edit' }) + b(w ? 'withdraw' : 'decline', t('noQ'), { k: 'quiet' }), go: 1, low: 1 };
    }
    if (j.st === 'force') {
      const off = j.pageOff && !by(j.pageOff) ? `<p class="hint">${t('pgOff', { n })}</p>` : '';
      if (j.page) { const p = t('pgP', { a: days(j.q.days), x: money(F.labor(j)), b: days(j.page.days), y: money(j.page.pay) }); return by(j.page.by) ? { h: t('pgMine', { n }), p, b: b('pageNo', t('undo'), { k: 'second' }) } : { h: t('pgT', { n }), p, b: b('pageYes', t('accept'), { i: 'check' }) + b('pageNo', t('pgNo'), { k: 'second' }), go: 1 }; }
      if (j.stop) {
        const m = { h: j.stop.hours, m: money(F.part(j, j.stop.hours)) };
        if (j.stop.state === 'refused') return { h: t('haltR'), p: t('haltRP'), b: '' };
        return by(j.stop.by) ? { h: t('haltW', { n }), p: t('haltB', m), b: '' } : { h: t('haltA', { n }), p: t('haltB', m), b: b('stopYes', t('haltYes'), { i: 'check' }) + b('stopNo', t('haltNo'), { k: 'second' }), go: 1 };
      }
      const start = j.ev.some((e) => e.k === 'in'), date = F.plus(j.q.date, F.outs(j)), last = j.ev.filter((e) => e.k === 'in').at(-1);
      const more = b('sheet', t('chg'), { v: 'page', k: 'second', i: 'edit' }) + (start ? b('sheet', t('halt'), { v: 'stop', k: 'quiet' }) : b('sheet', t('cancel'), { v: 'cancel', k: 'quiet' }));
      if (F.here(j)) return w ? { h: t('inT', { h: clock(last.min) }), p: t('inP'), b: b('out', t('finish'), { i: 'check' }) + more, x: off, go: 1 } : { h: t('hInT', { n, h: clock(last.min) }), p: t('hP', { n }), b: more, x: off };
      if (C.D.today < date) return { h: t('startsT', { d: full(date) }), p: start ? t('dayOf', { a: F.workDay(j), b: j.q.days }) : t('startsP'), b: more, x: off };
      return w ? { h: t('arriveT'), p: t('arriveP'), b: b('in', t('arrive'), { i: 'arrive' }) + more, x: off, go: 1 } : { h: t('hNoT', { n }), p: t('hP', { n }), b: more, x: off };
    }
    if (j.st === 'done') return w ? { h: t('billT'), p: t('billP'), b: b('sheet', t('billGo'), { v: 'bill', i: 'bill' }), go: 1 } : { h: t('billW', { n }), p: t('billWP'), b: '' };
    if (j.st === 'billed') {
      const m = money(F.owed(j));
      return w ? { h: t('oweW', { n, m }), p: j.said ? t('saidW', { n }) : t('oweWP'), b: b('sheet', t('gotPaid'), { v: 'pay', i: 'money' }) + b('share', t('shareBill'), { v: 'bill', k: 'second', i: 'share' }) + (j.pays.length ? '' : b('sheet', t('badBill'), { v: 'bad', k: 'quiet' })), go: 1 }
        : j.said ? { h: t('saidH'), p: t('saidHP', { n }), b: '' } : { h: t('oweH', { m }), p: t('oweHP', { n }), b: b('said', t('iPaid'), { k: 'second', i: 'money' }), go: 1 };
    }
    if (j.st === 'paid') return w ? { h: j.pays.at(-1).wait ? t('recWait') : t('paidT'), p: t('paidPW'), b: j.pays.at(-1).wait ? '' : b('share', t('shareRec'), { v: 'rec', i: 'share' }) }
      : { h: t('paidT'), p: t('paidPH', { n }), b: j.again === null ? `<fieldset class="seg"><legend>${t('againT', { n })}</legend><div><button data-a="again" data-v="y" id="again-y" aria-pressed="false">${t('yes')}</button><button data-a="again" data-v="n" id="again-n" aria-pressed="false">${t('no')}</button></div></fieldset>` : `<p class="hint">${t(j.again ? 'againY' : 'againN', { n })}</p>`, go: j.again === null };
    return { h: t('overT'), p: j.st === 'cancelled' ? t('cancelled', { n: P[j.end.by].first, c: t(j.end.why) }) : t('st_' + j.st), b: '' };
  };
  const happened = (j) => {
    const L = j.ev.map((e) => ({ in: ['arrive', t('ev_in', { d: e.d })], out: ['check', t('ev_out', { d: e.d })], stop: ['stopw', t('ev_stop', { h: e.h })], pay: ['money', t('ev_pay', { m: money(e.m || 0) })], said: ['money', t('ev_said', { n: P[j.h].first })], ok: ['agree', t('ev_ok', { v: e.v })] }[e.k].concat(e)));
    return L.length ? `<h2>${t('done')}</h2><ul class="ev">${L.map(([i, x, e]) => `<li>${icon(i)}<span>${x}</span><time>${e.wait ? icon('nosig') : ''}${short(e.date)}, ${clock(e.min)}</time></li>`).join('')}</ul>` : '';
  };
  const papers = (j) => {
    const L = j.old.map((o, i) => ({ k: o.agreed ? 'agree' : 'quote', i, v: o.v, q: o.q, give: o.agreed && o.give, st: 's_replaced', at: o.at }));
    const quoteOnly = ['sent', 'declined', 'expired', 'withdrawn'].includes(j.st) && !j.quoted;
    if (j.quoted) L.push({ k: 'quote', i: 'q', v: j.quoted.v, q: j.quoted.q, st: 's_ok', at: j.sentAt });
    const both = j.acc.w && j.acc.h, dead = ['cancelled', 'withdrawn', 'declined'].includes(j.st);
    L.push(quoteOnly ? { k: 'quote', i: 'now', v: j.v, q: j.q, st: j.st === 'sent' ? 'st_sent' : 'st_' + j.st, at: j.sentAt } : { k: 'agree', i: 'now', v: j.v, q: first(j), give: j.give, st: dead ? 's_cancel' : both ? 's_ok' : 's_open', at: j.acc.h || j.sentAt });
    j.pages.forEach((p, i) => L.push({ k: 'page', i, page: p, st: 's_ok', at: p.at }));
    j.inv.forEach((b, i) => L.push({ k: 'bill', i, bill: b, st: b.off ? 's_cancel' : F.owed(j) === 0 ? 's_paid' : j.pays.length ? 's_part' : 's_due', at: b.at }));
    j.pays.forEach((p, i) => L.push({ k: 'rec', i, pay: p, st: p.disputed ? 's_disp' : p.wait ? 's_wait' : 's_rec', at: p.at }));
    return L;
  };
  // the agreement keeps its own terms, even after a change page
  const first = (j) => (j.pages.length ? { ...j.q, days: j.pages[0].days[0], amount: j.pages[0].pay[0] } : j.q);
  const no = (j, x) => (x.k === 'bill' ? code('bill', j.w, x.bill.no) : x.k === 'rec' ? (x.pay.wait ? '' : code('rec', j.w, x.pay.no)) : code(x.k, j.w, j.no));
  const label = (x) => (C.lang === 'es' && ['agree', 'rec'].includes(x.k) ? t(x.st).replace(/ada$/, 'ado') : t(x.st)); // el acuerdo, el recibo
  const paperList = (j) => `<h2>${t('papers')}</h2><ul class="papers">${papers(j).map((x) => `<li><button data-a="paper" data-v="${x.k}:${x.i}" id="paper-${x.k}-${x.i}">${icon({ quote: 'quote', agree: 'agree', page: 'swap', bill: 'bill', rec: 'receipt' }[x.k])}<span><b>${t('k_' + x.k)}</b><small>${x.v ? t('ver', { v: x.v }) : no(j, x)}</small></span><em class="${x.st}">${label(x)}</em></button></li>`).join('')}</ul>`;
  const circles = (j) => {
    const past = !['sent', 'agree', 'declined', 'expired', 'withdrawn'].includes(j.st) || (j.acc.w && j.acc.h), small = !['sent', 'agree', 'force'].includes(j.st);
    const one = (s) => { const ok = past || (j.st === 'agree' && j.acc[s]) || (j.st === 'sent' && s === 'w'), p = P[j[s]], me = j[s] === C.who, hid = j.st === 'sent' && !me; return `<div class="side ${s} ${ok ? 'ok' : ''}"><b>${hid || small || j.st === 'sent' ? p.first : p.full}</b><small>${t('role' + s)}${me ? ' · ' + t('you') : ''}</small>${small || j.st === 'sent' ? '' : `<em>${ok ? icon('check') + t('accepted') : t('waiting')}</em>`}</div>`; };
    return `<section class="two ${past ? 'joined' : ''} ${small || j.st === 'sent' ? 'sm' : ''}">${one('w')}<span class="join" aria-hidden="true">${icon(j.st === 'paid' ? 'check' : 'agree')}</span>${one('h')}</section>`;
  };
  const track = (j) => { const at = { sent: 0, agree: 1, force: 2, done: 3, billed: 4, paid: 5 }[j.st]; return at === undefined ? '' : `<ol class="track">${[1, 2, 3, 4, 5].map((n) => `<li class="${n <= at ? 'ok' : n === at + 1 ? 'at' : ''}"${n === at + 1 ? ' aria-current="step"' : ''}><i>${n <= at ? icon('check') : ''}</i>${t('p' + n)}</li>`).join('')}</ol>`; };
  const one = (j) => {
    const o = P[F.otherOf(j, C.who)], x = now(j), early = ['sent', 'agree'].includes(j.st), open = ['force', 'done', 'billed'].includes(j.st);
    const box = `<div class="now ${x.go ? 'go' : ''}" role="status"><h2>${x.h}</h2><p>${x.p}</p>${x.x || ''}</div>${x.b}`;
    const see = open ? `<dl class="terms meet"><div>${icon('pin')}<dt>${t('tPlace')}</dt><dd>${t('address')}</dd></div><div>${icon('phone')}<dt>${o.first}</dt><dd>${o.phone}</dd></div></dl>` : '';
    const what = terms(j, j.q, j.st === 'sent' ? null : j.give, early ? 'area' : 'areaOnly');
    return hero(t(j.q.job), `${t('qFor') && (F.side(j, C.who) === 'w' ? t('qFor') : t('from'))} <b>${j.st === 'sent' ? o.first : o.full}</b>`, { back: 1 }) + circles(j)
      + body(`${track(j)}${x.low ? what + box : box + (early ? what : '')}${see}${happened(j)}${early ? '' : `<details class="more"><summary>${t('details')}${icon('next')}</summary>${what}</details>`}${paperList(j)}${open || j.st === 'paid' ? btn('sheet', t('wrong'), { v: 'report', k: 'quiet', i: 'flag' }) : ''}`);
  };

  /* ---------- a paper on its own ---------- */
  const doc = (j, ref, l) => {
    const keep = C.lang; C.lang = l;
    const x = papers(j).find((y) => `${y.k}:${y.i}` === ref), W1 = P[j.w], H1 = P[j.h], line = (a, b, c = '') => `<p class="line ${c}"><span>${a}</span><b>${b}</b></p>`;
    let mid = '';
    if (x.k === 'quote') mid = terms(j, x.q, null) + (sums(x.q).materials ? line(t('labor'), money(sums(x.q).labor)) + line(t('mats'), money(sums(x.q).materials)) : '') + line(t('total'), money(sums(x.q).total), 'sum');
    if (x.k === 'agree') mid = terms(j, x.q, x.give, 'areaOnly') + (x.i === 'now' ? ['w', 'h'].filter((s) => j.acc[s]).map((s) => `<p class="mark">${icon('check')}<span>${t('accLine', { n: P[j[s]].full, d: `${short(j.acc[s].date)}, ${clock(j.acc[s].min)}` })}</span></p>`).join('') : '');
    if (x.k === 'page') mid = `<p>${t('chgP')}</p>` + line(days(x.page.days[0]), money(x.page.pay[0]), 'was') + line(days(x.page.days[1]), money(x.page.pay[1]), 'sum');
    if (x.k === 'bill') { const paid = x.bill.off ? 0 : F.paidSum(j); mid = line(`${t(j.q.job)}, ${t('hoursN', { h: x.bill.hours })}`, money(x.bill.labor)) + (x.bill.materials ? line(t('mats'), money(x.bill.materials)) : '') + line(t('total'), money(x.bill.total), 'sum') + (paid ? line(t('paidSo'), money(paid)) + line(t('left'), money(x.bill.total - paid)) : ''); }
    if (x.k === 'rec') mid = line(t(j.q.job), money(x.pay.amount), 'sum') + `<p class="mark">${icon('check')}<span>${t('recLine', { w: W1.full, d: inline(x.pay.at.date) })}</span></p>` + (x.pay.disputed ? `<p class="bad">${icon('alert')}<span>${t('dispLine')}</span></p>` : '');
    const flip = ['bill', 'rec'].includes(x.k), at = x.at ? day(x.at.date, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const out = `<article class="doc ${['s_replaced', 's_cancel'].includes(x.st) ? 'void' : ''}" lang="${l}"><header><span class="duo on" aria-hidden="true"><i></i><i></i></span><h2>${t('k_' + x.k)}</h2><p>${no(j, x)}${x.v ? ' · ' + t('ver', { v: x.v }) : ''}</p><em class="${x.st}">${label(x)}</em></header><dl class="who"><div><dt>${t('from')}</dt><dd>${W1.full}</dd></div><div><dt>${t('to')}</dt><dd>${x.k === 'quote' && !j.quoted ? H1.first : H1.full}</dd></div>${at ? `<div><dt>${t('date')}</dt><dd>${at}</dd></div>` : ''}</dl>${mid}</article>`;
    C.lang = keep; return { html: out, x };
  };

  /* ---------- pop-up sheets ---------- */
  const sheet = () => {
    const h = C.ui.sheet; if (!h) return '';
    const j = C.ui.open && F.seen(C.D, C.who).find((x) => x.id === C.ui.open), o = j && P[F.otherOf(j, C.who)], f = h.f || {};
    const list = (a, xs) => `<div class="asks">${xs.map(([v, l, i]) => `<button data-a="${a}" data-v="${v}" id="${a}-${v}">${i ? icon(i) : ''}<span>${l}</span></button>`).join('')}</div>`;
    const sw = (k, l) => `<button class="tick" data-a="flip" data-v="${k}" id="flip-${k}" role="checkbox" aria-checked="${f[k]}"><i>${f[k] ? icon('check') : ''}</i><span>${l}</span></button>`;
    const B = {
      pin: () => [t('pinT'), `<p class="sub">${t('sCodeP')}</p>${pad()}`],
      setup: () => [t('setT'), `<p class="sub">${t('setP', { n: o.first })}</p>${sw('ride', t('setRide'))}${sw('food', t('setFood'))}${sw('tools', t('setTools'))}${sw('gear', t('setGear', { g: t('gr_' + j.q.job) }))}${f.gear ? '' : `<p class="bad" role="alert">${icon('alert')}<span>${t('gearNeed')}</span></p>`}${btn('setup', j.st === 'agree' ? t('setNew', { v: j.v + 1 }) : t('setGo'), { off: !f.gear })}`],
      ask: () => { const w = F.side(j, C.who) === 'w'; return [t('whatC'), list(w ? 'askW' : 'ask', (w ? ['c_mine', 'c_ride', 'c_food', 'c_tools', 'c_gear'] : ['c_pay', 'c_hours', 'c_day']).map((k) => [k, cap(t(k))]))]; },
      page: () => { const s = sums({ ...j.q, mode: 'job', days: f.pdays, amount: f.ppay }); return [t('chgT'), `<p class="sub">${t('chgP')}</p>${step('pdays', t('qDays'), f.pdays)}${cash('ppay', t('chgPay'), f.ppay)}<div class="live">${pageNote(s)}</div>${btn('page', t('chgGo'), { off: !s.ok || (f.pdays === j.q.days && f.ppay === F.labor(j)) })}`]; },
      cancel: () => [t('cancelT'), `<p class="sub">${t('cancelP', { n: o.first })}</p>${list('cancel', [['w_rain', t('w_rain')], ['w_sick', t('w_sick')], ['w_plan', t('w_plan')], ['other', t('other')]])}`],
      stop: () => [t('haltT'), `<p class="sub">${t('haltP')}</p>${step('shours', t('haltH'), f.shours)}<p class="line sum"><span>${t('tPay')}</span><b>${money(F.part(j, f.shours))}</b></p>${btn('stop', t('haltGo', { h: f.shours }))}`],
      bill: () => { const b = F.draftBill(j); return [t('billT'), `<p class="sub">${t('billP')}</p><p class="line"><span>${t(j.q.job)}, ${t('hoursN', { h: b.hours })}</span><b>${money(b.labor)}</b></p>${b.materials ? `<p class="line"><span>${t('mats')}</span><b>${money(b.materials)}</b></p>` : ''}<p class="line sum"><span>${t('total')}</span><b>${money(b.total)}</b></p>${btn('bill', t('billSend'), { i: 'send' })}`]; },
      bad: () => [t('badT'), `<p>${t('badP', { x: code('bill', j.w, F.bill(j).no) })}</p>${btn('unbill', t('badGo'))}${btn('shut', t('back'), { k: 'second', id: 'keepbill' })}`],
      pay: () => [t('payT'), `<p class="sub">${t('payP', { m: money(F.owed(j)) })}</p>${cash('got', t('gotPaid'), f.got)}<div class="live">${payNote(j, f.got)}</div>${btn('paid', t('payGo', { m: money(f.got) }), { i: 'check', off: !f.got || f.got > F.owed(j) })}`],
      share: () => { const x = f.k === 'quote' ? { m: 'm_quote', t: sums(j.q).total } : f.k === 'bill' ? { m: 'm_bill', t: F.bill(j).total, x: code('bill', j.w, F.bill(j).no) } : { m: 'm_rec', t: j.pays.at(-1).amount, x: code('rec', j.w, j.pays.at(-1).no) }; return [t('shareT', { n: o.first }), `<div class="chat"><p>${t(x.m, { w: P[j.w].first, j: t(j.q.job).toLowerCase(), t: money(x.t), x: x.x })}</p></div><p class="sub">${t('shareP')}</p>${btn('shut', t('ready'), { id: 'ready' })}`]; },
      paper: () => { const l = f.lang || C.lang, d = doc(j, f.ref, l), mine = j.w === C.who; return [t('k_' + d.x.k), `<button class="b quiet flip" data-a="flipLang" id="flipLang">${icon('globe')}<span>${tr(l, 'otherLang')}</span></button>${d.html}${mine && d.x.k === 'rec' && !d.x.pay.disputed && !d.x.pay.wait ? btn('forced', t('recPrivate'), { k: 'quiet', i: 'flag' }) : ''}`]; },
      report: () => { const w = F.side(j, C.who) === 'w'; return [t('repT'), `<p class="sub">${t('repP')}</p>${list('report', [...(w && ['billed', 'done'].includes(j.st) ? ['notpaid'] : []), 'hurt', 'nobody', ...(w && j.pays.length ? ['forced'] : []), 'other'].map((k) => [k, t('i_' + k)]))}`]; },
      told: () => [t('repDone'), `${f.kind === 'hurt' ? `<p class="bad" role="alert">${icon('alert')}<span>${t('hurtNow')}</span></p>` : ''}<p>${t('repDoneP')}</p>${numbers()}${btn('shut', t('ready'), { id: 'ready' })}`],
      del: () => [t('delT'), `<ul class="plain"><li>${t('delP1')}</li><li>${t('delP2')}</li><li>${t('delP3')}</li></ul>${btn('gone', t('delGo'), { i: 'trash' })}${btn('shut', t('back'), { k: 'second', id: 'stay' })}`],
    }[h.name]();
    return `<div class="veil" data-a="shut"></div><div class="pop" role="dialog" aria-modal="true" aria-label="${B[0]}"><button class="r x" data-a="shut" id="shut" aria-label="${t('close')}">${icon('x')}</button><h2 class="t">${B[0]}</h2>${B[1]}</div>`;
  };
  const pageNote = (s) => (s.ok ? `<p class="fine">${icon('check')}<span>${t('okPay')}</span></p>` : `<p class="bad" role="alert">${icon('alert')}<span>${t('low', { h: s.hours, m: money(s.least) })}</span></p>`);
  const payNote = (j, got) => (got > F.owed(j) ? `<p class="bad" role="alert">${icon('alert')}<span>${t('payMax', { m: money(F.owed(j)) })}</span></p>` : got < F.owed(j) ? `<p class="line"><span>${t('left')}</span><b>${money(F.owed(j) - got)}</b></p>` : '');

  /* ---------- the worker's record and profile ---------- */
  const tally = (a) => `<dl class="tally">${a.map(([n, l]) => `<div><dd>${n}</dd><dt>${l}</dt></div>`).join('')}</dl>`;
  const mine = () => { const r = C.D.record.filter((x) => !C.D.hid.includes(x.id)); return [[r.reduce((a, x) => a + x.days, 0), t('paidDays')], [r.length, t('jobsDone')], [r.filter((x) => x.again).length, t('again')]]; };
  const record = () => {
    const out = C.ui.asOther, r = C.D.record.filter((x) => !out || !C.D.hid.includes(x.id));
    return hero(t('recT'), t('recP')) + body(`${tally(mine())}<ul class="recs">${r.map((x) => { const h = C.D.hid.includes(x.id), dis = C.D.jobs.find((j) => j.id === x.id)?.pays.some((p) => p.disputed); return `<li class="${h ? 'hid' : ''}">${icon(x.job)}<span><b>${t(x.job)}, ${days(x.days)}</b><small>${h ? t('hidden') : `${P[x.h].full} · ${short(x.date)}`}</small>${dis ? `<small class="s_disp">${t('disputedNow')}</small>` : ''}</span>${out ? '' : `<button class="b tiny" data-a="hide" data-v="${x.id}" id="hide-${x.id}">${icon(h ? 'eye' : 'eyeoff')}<span>${t(h ? 'show' : 'hide')}</span></button>`}</li>`; }).join('')}</ul>${btn('asOther', t(out ? 'recAll' : 'recShown'), { k: 'second', i: out ? 'back' : 'eye' })}`);
  };
  const me = () => {
    const S = C.S, names = Array.from({ length: 7 }, (_, i) => F.plus('2027-01-03', i)); // a Sunday-first week, for day names only
    return hero(P.yorman.full, t('meLead'), { face: 'Y' }) + body(`${tally(mine())}<h2>${t('skills')}</h2><p class="sub">${t('skillsP')}</p>${tiles('skill', (j) => S.skills.includes(j))}${cash('myRate', t('myRate'), S.myRate)}
      <h2>${t('freeDays')}</h2><div class="week">${names.map((d, i) => `<button data-a="free" data-v="${i}" id="free-${i}" aria-pressed="${S.free.includes(i)}" aria-label="${day(d, { weekday: 'long' })}">${day(d, { weekday: 'short' }).replace('.', '').slice(0, C.lang === 'es' ? 2 : 3)}</button>`).join('')}</div>
      <h2>${t('shots')}</h2><div class="shots"><figure>${wall}<figcaption><b>${t('wallCap')}</b>${icon('check')}${t('confirmed')}</figcaption></figure><figure>${house}<figcaption><b>${t('paintCap')}</b>${icon('check')}${t('confirmed')}</figcaption></figure></div>${lang()}${numbers()}${btn('sheet', t('del'), { v: 'del', k: 'quiet', i: 'trash' })}`);
  };
  const gone = () => hero(t('goneT'), '') + body(`<p>${t('goneP', { d: inline(C.D.gone.last) })}</p><ul class="plain"><li>${t('delP2')}</li><li>${t('delP3')}</li></ul>${btn('ungone', t('goneUndo'), { i: 'back' })}`);

  /* ---------- the hirer ---------- */
  const moneyView = () => {
    const all = F.seen(C.D, C.who), withBill = all.filter((j) => F.bill(j)), owe = withBill.reduce((a, j) => a + F.owed(j), 0), paid = withBill.reduce((a, j) => a + F.paidSum(j), 0), wait = all.filter((j) => j.st === 'done');
    const row = (j, main, small) => `<li><button class="job" data-a="open" data-v="${j.id}" id="open-${j.id}"><span class="duo ${F.bill(j) && !F.owed(j) ? 'on' : ''}" aria-hidden="true"><i></i><i></i></span><span><b>${P[j.w].full}</b><small>${small}</small></span><strong>${main}</strong></button></li>`;
    return hero(t('nMoney'), '') + body(`<div class="purse"><p><span>${t('owed')}</span><b>${money(owe)}</b></p><p><span>${t('paidTot')}</span><b>${money(paid)}</b></p></div><h2>${t('perPerson')}</h2><ul class="jobs">${withBill.slice().reverse().sort((a, b) => F.owed(b) - F.owed(a)).map((j) => row(j, F.owed(j) ? money(F.owed(j)) : icon('check'), F.owed(j) ? t('ofTotal', { a: money(F.paidSum(j)), b: money(F.bill(j).total) }) : `${t('st_paid')}, ${money(F.bill(j).total)}`)).join('')}${wait.map((j) => row(j, '', t('noBill'))).join('')}</ul>`);
  };
  const hirer = () => { const all = F.seen(C.D, C.who), paid = all.filter((j) => j.st === 'paid').length; return hero(P[C.who].full, t('hMe'), { face: P[C.who].first[0] }) + body(`<p class="kind">${icon('mason')}<b>${t('hKind')}</b></p><p class="fine">${icon('shield')}<span>${t('hCheck')}</span></p><div class="gap"></div>${tally([[4 + paid, t('hJobs')], [3 + paid, t('hSame')], [all.filter((j) => j.st === 'billed').length, t('hOpen')]])}${lang()}${numbers()}`); };

  /* ---------- the helper ---------- */
  const caseRow = (r) => { const j = C.D.jobs.find((x) => x.id === r.job); return `<li><button class="job ${r.open ? '' : 'old'}" data-a="case" data-v="${r.id}" id="case-${r.id}"${r.open ? '' : ' disabled'}><span class="duo" aria-hidden="true"><i></i><i></i></span><span><b>${t('i_' + r.kind)}</b><small>${P[j.w].first}, ${P[j.h].first} · ${short(r.at.date)}</small>${r.boss && r.open ? `<em>${t('passed')}</em>` : r.out ? `<em>${t(r.out, { w: P[j.w].first, h: r.h })}</em>` : ''}</span>${r.open ? icon('next') : icon('check')}</button></li>`; };
  const cases = () => {
    const r = C.ui.rep && C.D.reps.find((x) => x.id === C.ui.rep);
    if (r) {
      const j = C.D.jobs.find((x) => x.id === r.job), w = P[j.w], h = P[j.h], outs = { said: ['o_got', 'o_not'], hours: ['o_hours'], forced: ['o_mark', 'o_leave'] }[r.kind] || ['o_ok'];
      const callB = (who, k) => r.calls.includes(who) ? `<p class="fine">${icon('check')}<span>${t('called', { n: P[who].first })}</span></p>` : `<div class="call"><p>${t(k, { n: P[who].first })}<b>${P[who].phone}</b></p>${btn('call', t('call', { n: P[who].first }), { v: who, i: 'phone', k: who === j.w ? 'main' : 'second' })}</div>`;
      const facts = r.kind === 'hours' ? t('haltB', { h: j.stop.hours, m: money(F.part(j, j.stop.hours)) }) : F.bill(j) ? t('ofTotal', { a: money(F.paidSum(j)), b: money(F.bill(j).total) }) : t('st_' + j.st);
      return hero(t('i_' + r.kind), t('cBy', { n: P[r.by].full }), { back: 1 }) + body(`<p class="hint log">${icon('eye')}<span>${t('cLog')}</span></p><dl class="terms">${[[j.q.job, 'tJob', t(j.q.job)], ['user', 'rolew', w.full], ['user', 'roleh', h.full], ['money', 'tPay', facts]].map(([i, k, v]) => `<div>${icon(i)}<dt>${t(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>${r.note ? `<p class="hint">${t(r.note, { w: w.first })}</p>` : ''}<div class="calls">${callB(j.w, 'cFirst')}${callB(j.h, 'cThen')}</div><h2>${t('cWhat')}</h2><div class="asks">${[...outs, ...(r.boss ? [] : ['o_boss'])].map((k) => `<button data-a="settle" data-v="${k}" id="settle-${k}"><span>${t(k, { w: w.first, h: j.stop?.hours })}</span></button>`).join('')}</div>${r.boss ? `<p class="fine">${icon('check')}<span>${t('passed')}</span></p>` : ''}`);
    }
    const open = C.D.reps.filter((x) => x.open), done = C.D.reps.filter((x) => !x.open);
    return hero(t('cT'), t('cP')) + body(`${open.length ? `<ul class="jobs">${open.map(caseRow).join('')}</ul>` : `<p>${t('cNone')}</p>`}${done.length ? `<h2>${t('cDone')}</h2><ul class="jobs">${done.map(caseRow).join('')}</ul>` : ''}`);
  };
  const say = () => hero(t('sayT'), '') + body(`<p>${t('sayP')}</p><blockquote>${t('sayQ')}</blockquote><p>${t('sayNo')}</p>${C.D.official ? `<p class="fine">${icon('check')}<span>${t('sayDone')}</span></p>` : btn('official', t('sayGo'), { i: 'alert' })}${lang()}${numbers()}`);

  /* ---------- the owner ---------- */
  const control = () => {
    const D = C.D, open = D.reps.filter((r) => r.open);
    return hero(t('oT'), t('oP')) + body(`<div class="now ${D.paused ? 'go' : ''}"><h2>${t(D.paused ? 'appOff' : 'appOn')}</h2><p>${t('oCases', { a: open.length, b: open.filter((r) => r.boss).length })}</p></div>${btn('pauseApp', t(D.paused ? 'startAll' : 'pauseAll'), { i: D.paused ? 'play' : 'pause' })}${D.official ? `<div class="danger">${icon('office')}<p><b>${t('oOff')}.</b> ${t('oOffP')}</p></div>` : ''}<h2>${t('oPeople')}</h2><ul class="recs">${Object.keys(P).filter((k) => k !== 'owner').map((k) => `<li>${icon({ w: 'tools', h: 'mason', p: 'heart' }[P[k].role])}<span><b>${P[k].full}</b><small>${t('role' + P[k].role.toUpperCase())}${D.off[k] ? ' · ' + t('paused') : ''}</small></span><button class="b tiny" data-a="pauseOne" data-v="${k}" id="pauseOne-${k}" aria-label="${t(D.off[k] ? 'unpause' : 'pause')}: ${P[k].full}">${icon(D.off[k] ? 'play' : 'pause')}<span>${t(D.off[k] ? 'unpause' : 'pause')}</span></button></li>`).join('')}</ul>${lang()}`);
  };
  const looks = () => hero(t('lT'), t('lP')) + body(`<ul class="ev">${C.D.looks.map((l) => `<li>${icon('eye')}<span>${t('lRow', { n: P[l.who].first, w: P[l.of].first })}</span><time>${short(l.date)}, ${clock(l.min)}</time></li>`).join('')}</ul>`);
  const halted = (own) => hero(t(own ? 'pauYou' : 'pauT'), '') + body(`<p>${t(own ? 'pauYouP' : 'pauP')}</p>${numbers()}`);

  const TABS = { w: [['jobs', 'home', 'nJobs', jobs], ['quote', 'quote', 'nQuote', form], ['record', 'book', 'nRecord', record], ['me', 'user', 'nMe', me]], h: [['jobs', 'home', 'nJobs', jobs], ['money', 'money', 'nMoney', moneyView], ['me', 'user', 'nMe', hirer]], p: [['cases', 'flag', 'nCases', cases], ['say', 'help', 'nSay', say]], o: [['control', 'pause', 'nControl', control], ['looks', 'eye', 'nLooks', looks]] };
  // Whole phone for one person: { screen, menu, over, key }
  const phone = () => {
    const role = P[C.who].role, D = C.D, u = C.ui, tabs = TABS[role];
    const bare = (h) => ({ screen: h, menu: '', over: '' });
    if (role !== 'o' && (D.paused || D.off[C.who])) return bare(halted(!D.paused));
    if (C.who === 'yorman' && !D.signed) return bare(sign());
    if (C.who === 'yorman' && D.gone) return bare(gone());
    const j = u.open && F.seen(D, C.who).find((x) => x.id === u.open), cut = C.who === 'yorman' && D.offline ? `<p class="cut" role="status">${icon('nosig')}<span><b>${t('offT')}.</b> ${t('offP')}</span></p>` : '';
    return { screen: cut + (j ? one(j) : tabs.find((x) => x[0] === u.tab)[3]()), menu: tabs.map(([k, i, l]) => `<button data-a="tab" data-v="${k}" id="tab-${k}"${u.tab === k ? ' aria-current="page"' : ''}>${icon(i)}<span>${t(l)}</span></button>`).join(''), over: sheet() };
  };
  root.Screens = { C, t, tr, phone, totals, pageNote, payNote, papers, now, TABS, doc };
})(globalThis);
