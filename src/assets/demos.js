// Interactive blocks. Each reads its text from the JSON the build puts beside it.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => { const { data, ...p } = props, e = Object.assign(document.createElement(tag), p); for (const k in data) e.dataset[k] = data[k]; e.append(...kids.filter(k => k != null)); return e; };
const data = r => JSON.parse($('script[type="application/json"]', r).textContent);
const money = n => n.toLocaleString('en-US').replace(/,/g, '\u00a0');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COL = ['#1a6cad', '#a34c07', '#15803d', '#b42318'];

/* ---------- live board ---------- */
const board = $('#board');
if (board) {
  const t = data(board), body = $('.b-body', board), state = {}, extra = new Set();
  let tab = 'tickets';
  const rows = () => state[tab] ??= t.tabs[tab].rows.map(([name, who, st], i) => ({ name, who, st, prio: i % 3, date: `2027-01-${String(8 + i * 3).padStart(2, '0')}`, done: i === 3, note: '' }));
  const chip = (list, colors, r, key, label) => {
    const b = el('button', { type: 'button', className: 'chip', textContent: list[r[key]] });
    b.style.background = colors[r[key]]; b.setAttribute('aria-label', `${label}: ${list[r[key]]}`);
    b.onclick = () => { r[key] = (r[key] + 1) % list.length; b.textContent = list[r[key]]; b.style.background = colors[r[key]]; b.setAttribute('aria-label', `${label}: ${list[r[key]]}`); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); sum(); };
    return b;
  };
  const sum = () => {
    const bar = $('.b-sum', body), n = [0, 0, 0, 0]; rows().forEach(r => n[r.st]++);
    bar.replaceChildren(...n.map((c, i) => { const s = el('i', { title: `${t.tabs[tab].st[i]}: ${c}` }); s.style.cssText = `flex:${c};background:${COL[i]}`; return s; }));
  };
  const draw = focusNew => {
    const c = t.tabs[tab], cols = t.cols.filter(([k]) => extra.has(k));
    const head = el('tr', {}, el('th', { textContent: board.querySelector(`[data-tab="${tab}"]`).textContent, scope: 'col' }), el('th', { textContent: t.who, scope: 'col' }), el('th', { textContent: t.st, scope: 'col' }), ...cols.map(([, n]) => el('th', { textContent: n, scope: 'col' })));
    const tb = rows().map(r => {
      const who = el('button', { type: 'button', className: 'who', textContent: t.people[r.who] }); who.onclick = () => { r.who = (r.who + 1) % t.people.length; who.textContent = t.people[r.who]; };
      return el('tr', {}, el('td', { textContent: r.name }), el('td', {}, who), el('td', { className: 'full' }, chip(c.st, COL, r, 'st', t.st)), ...cols.map(([k, n]) => {
        if (k === 'prio') return el('td', { className: 'full' }, chip(t.prio, ['#52657d', '#4f46e5', '#7c3aed'], r, 'prio', n));
        const i = el('input', { type: k === 'date' ? 'date' : k === 'done' ? 'checkbox' : 'text', ariaLabel: `${n}: ${r.name}` });
        if (k === 'done') { i.checked = r.done; i.onchange = () => r.done = i.checked; } else { i.value = r[k]; i.oninput = () => r[k] = i.value; }
        return el('td', {}, i);
      }));
    });
    const inp = el('input', { type: 'text', placeholder: t.ph, ariaLabel: t.add, className: 'b-new', maxLength: 60 });
    inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); rows().push({ name: inp.value.trim(), who: 0, st: 0, prio: 0, date: '', done: false, note: '' }); draw(true); } };
    body.replaceChildren(el('div', { className: 'scroll', tabIndex: 0 }, el('table', {}, el('thead', {}, head), el('tbody', {}, ...tb))), inp, el('div', { className: 'b-sum' }));
    sum(); if (focusNew) $('.b-new', body).focus();
    board.style.setProperty('--m', getComputedStyle($(`[data-tab="${tab}"]`, board)).getPropertyValue('--c'));
    $$('[data-tab]', board).forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab));
  };
  $$('[data-tab]', board).forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
  $$('[data-col]', board).forEach(b => b.onclick = () => { const k = b.dataset.col; extra.has(k) ? extra.delete(k) : extra.add(k); b.setAttribute('aria-pressed', extra.has(k)); draw(); });
  draw();
}

/* ---------- what manual work costs ---------- */
const lo = $('#loss');
if (lo) {
  const plans = JSON.parse(lo.dataset.plans), [mn, cur, hrs] = JSON.parse(lo.dataset.u), I = k => $(`[name=${k}]`, lo), o = (k, v) => $(`[data-o=${k}]`, lo).textContent = v;
  const go = () => {
    const n = +I('n').value, m = +I('m').value, s = +I('s').value, cost = Math.round(n * s * m / 480);
    const best = plans.map(p => ({ ...p, sum: Math.max(+lo.dataset.min, p.flat ? p.price : p.price * n) })).reduce((a, b) => b.sum < a.sum ? b : a), top = Math.max(cost, best.sum);
    o('n', n); o('m', `${m} ${mn}`); o('s', `${money(s)} ${cur}`);
    $('.big1', lo).textContent = `${money(cost)} ${cur}`; $('.hrs1', lo).textContent = `${money(Math.round(n * m * 21 / 60))} ${hrs}`;
    $('.big2', lo).textContent = `${money(best.sum)} ${cur}`; $('.pn', lo).textContent = best.name;
    $('.b1', lo).style.width = cost / top * 100 + '%'; $('.b2', lo).style.width = best.sum / top * 100 + '%';
  };
  $$('input', lo).forEach(x => x.oninput = go); go();
}

/* ---------- customise ---------- */
const cu = $('#custom');
if (cu) {
  $$('input[type=checkbox]', cu).forEach(i => i.onchange = () => { const r = $(`[data-f="${i.value}"]`, cu); r.hidden = !i.checked; });
  $$('input[type=radio]', cu).forEach(i => i.onchange = () => $('.tcard', cu).style.setProperty('--m', i.value));
}

/* ---------- fleet ---------- */
const fl = $('#fleet');
if (fl) {
  const t = data(fl), NS = 'http://www.w3.org/2000/svg', svg = $('svg.map', fl), chart = $('svg.chart', fl), range = $('input[type=range]', fl);
  // each car: path + day plan [from h, to h, kind 0 drive /1 parked /2 idling, s0, s1]
  const cars = [
    { d: 'M90 330 C150 300 170 240 240 235 S360 270 400 200 S520 110 600 130 S700 210 640 290 S470 380 380 340', plan: [[8, 9, 1, 0, 0], [9, 10, 0, 0, .34], [10, 11.5, 1, .34, .34], [11.5, 12.4, 0, .34, .66], [12.4, 12.8, 2, .66, .66], [12.8, 15, 1, .66, .66], [15, 16.2, 0, .66, 1], [16.2, 18, 1, 1, 1]] },
    { d: 'M640 350 C600 300 520 320 470 260 S330 190 260 150 S120 90 110 170 S190 300 250 330', plan: [[8, 8.5, 1, 0, 0], [8.5, 9.8, 0, 0, .4], [9.8, 10.2, 2, .4, .4], [10.2, 12, 1, .4, .4], [12, 13.1, 0, .4, .7], [13.1, 14.5, 1, .7, .7], [14.5, 15.7, 0, .7, 1], [15.7, 18, 1, 1, 1]] },
    { d: 'M130 110 C220 80 300 140 330 210 S430 330 520 310 S690 260 660 170 S540 60 470 100', plan: [[8, 10, 1, 0, 0], [10, 11, 0, 0, .3], [11, 12, 1, .3, .3], [12, 13.3, 0, .3, .72], [13.3, 15.5, 1, .72, .72], [15.5, 15.9, 2, .72, .72], [15.9, 17, 0, .72, 1], [17, 18, 1, 1, 1]] }
  ];
  let car = 0, now = 9.6, kind = 'speed', timer;
  const at = h => cars[car].plan.find(p => h >= p[0] && h < p[1]) ?? cars[car].plan.at(-1);
  const speed = h => { const [a, b, k] = at(h); if (k) return 0; const x = (h - a) / (b - a); return Math.max(4, Math.round(Math.min(1, x * 9, (1 - x) * 9) * (58 + 26 * Math.sin(x * 9 + car) + 13 * Math.sin(x * 31)))); };
  const pos = h => { const [a, b, , s0, s1] = at(h), x = Math.min(1, (h - a) / (b - a)); return s0 + (s1 - s0) * x * x * (3 - 2 * x); };
  const fuel = h => { const p = cars[car].plan, stops = p.filter(x => x[2] === 1); let f = 31 - pos(h) * 17; if (h > stops[1][0] + .4) f += 22; if (h > stops[2][0] + .9) f -= 9; return Math.round(f * 10) / 10; };
  const path = $('.route', svg), dot = $('.car', svg), sx = h => (h - 8) * 80;
  const clock = h => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor(h % 1 * 60)).padStart(2, '0')}`;
  const zone = { x: 600, y: 170, r: 100 };
  const paint = () => {
    const L = path.getTotalLength(), s = pos(now), p = path.getPointAtLength(L * s), k = at(now)[2];
    dot.setAttribute('transform', `translate(${p.x} ${p.y})`); dot.dataset.k = k;
    $('.done', svg).style.strokeDasharray = `${L * s} ${L}`;
    $('[data-r=time]', fl).textContent = clock(now); $('[data-r=speed]', fl).textContent = `${speed(now)} ${t.kmh}`; $('[data-r=fuel]', fl).textContent = `${fuel(now)} ${t.l}`;
    const inz = Math.hypot(p.x - zone.x, p.y - zone.y) < zone.r;
    $('[data-r=state]', fl).textContent = t.st[k]; $('.zone-on', fl).textContent = inz ? t.inzone : '\u00a0';
    $('.cur', chart).setAttribute('x1', sx(now)); $('.cur', chart).setAttribute('x2', sx(now));
    range.value = now; range.setAttribute('aria-valuetext', `${clock(now)}, ${t.st[k]}, ${speed(now)} ${t.kmh}`);
  };
  const plot = () => {
    const f = kind === 'speed' ? speed : fuel, max = kind === 'speed' ? 110 : 60, y = v => 120 - v / max * 105; let d = '';
    for (let h = 8; h <= 18; h += .04) d += `${d ? 'L' : 'M'}${sx(h).toFixed(1)} ${y(f(h)).toFixed(1)}`;
    $('.line', chart).setAttribute('d', d); $('.fill', chart).setAttribute('d', d + 'L800 120L0 120Z');
    const lim = $('.lim', chart); lim.style.display = kind === 'speed' ? '' : 'none'; lim.setAttribute('y1', y(80)); lim.setAttribute('y2', y(80));
    const stops = cars[car].plan.filter(x => x[2] === 1), g = $('.marks', chart); g.replaceChildren();
    if (kind === 'fuel') [[stops[1][0] + .4, t.refill, '#15803d', 14], [stops[2][0] + .9, t.drain, '#b42318', 112]].forEach(([h, s, c, ty]) => { const e = document.createElementNS(NS, 'text'); e.setAttribute('x', sx(h) + 8); e.setAttribute('y', ty); e.setAttribute('fill', c); e.textContent = s; const l = document.createElementNS(NS, 'line'); l.setAttribute('x1', sx(h)); l.setAttribute('x2', sx(h)); l.setAttribute('y1', 4); l.setAttribute('y2', 120); l.setAttribute('stroke', c); l.setAttribute('stroke-width', 2); g.append(l, e); });
  };
  const load = () => {
    $$('.route,.done', svg).forEach(p => p.setAttribute('d', cars[car].d));
    const L = path.getTotalLength(), stops = cars[car].plan.filter(p => p[2] === 1), g = $('.stops', svg), list = $('.stoplist', fl), over = $('.over', svg);
    g.replaceChildren(); list.replaceChildren();
    stops.forEach((s, i) => {
      const p = path.getPointAtLength(L * s[3]), n = 'ABCD'[i], e = document.createElementNS(NS, 'g');
      e.setAttribute('transform', `translate(${p.x} ${p.y})`); e.innerHTML = `<circle r="15"/><text y="5" text-anchor="middle">${n}</text>`; g.append(e);
      const b = el('button', { type: 'button' }, el('b', { textContent: n }), el('span', { textContent: t.names[(i + car) % 4] }), el('small', { textContent: `${clock(s[0])}–${clock(s[1])}` })); b.onclick = () => { stop(); now = Math.min(17.99, s[0] + .01); paint(); }; list.append(el('li', {}, b));
    });
    let d = ''; for (let h = 8; h < 18; h += .02) if (speed(h) > 80) { const a = path.getPointAtLength(L * pos(h)), b = path.getPointAtLength(L * pos(h + .025)); d += `M${a.x} ${a.y}L${b.x} ${b.y}`; }
    over.setAttribute('d', d); plot(); paint();
  };
  const play = $('.play', fl), stop = () => { cancelAnimationFrame(timer); timer = 0; play.textContent = t.play; };
  play.onclick = () => { if (timer) return stop(); if (now > 17.8) now = 8; play.textContent = t.pause; let last = performance.now(); const go = n => { now += (n - last) / 1000 * (calm ? .4 : .7); last = n; if (now >= 17.99) { now = 17.99; paint(); return stop(); } paint(); timer = requestAnimationFrame(go); }; timer = requestAnimationFrame(go); };
  range.oninput = () => { stop(); now = Math.min(17.99, +range.value); paint(); };
  $$('[name=car]', fl).forEach(r => r.onchange = () => { stop(); car = +r.value; load(); });
  $$('[data-layer]', fl).forEach(c => c.onchange = () => svg.classList.toggle('no-' + c.dataset.layer, !c.checked));
  $$('[name=ch]', fl).forEach(r => r.onchange = () => { kind = r.value; plot(); });
  load();
}

/* ---------- visit route ---------- */
const ro = $('#route');
if (ro) {
  const t = data(ro), S = t.stops, first = S.map((_, i) => i), P = S.map(s => [(s[2] - 44.712) * 5600 + 40, (41.742 - s[1]) * 7000 + 25]);
  let order = [...first]; const traf = $('[name=traf]', ro), list = $('ol', ro), legs = $('.legs', ro), pins = $('.pins', ro), said = $('.said', ro), gm = $('.gm', ro);
  const base = (a, b) => Math.round(4 + Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]) / 13), jam = (a, b) => traf.checked ? [0, 3, 0, 8, 2][(a + b) % 5] : 0;
  const total = o => o.slice(1).reduce((s, x, i) => s + base(o[i], x) + jam(o[i], x), 0);
  const best = () => { let win = [...order]; const rec = (d, r) => { if (!r.length) { if (total(d) < total(win)) win = d; return; } r.forEach(x => rec([...d, x], r.filter(y => y !== x))); }; rec([0], first.slice(1)); return win; };
  const go = f => {
    list.replaceChildren(...order.map((x, i) => {
      const li = el('li', {}, el('b', { className: 'let', textContent: 'ABCDEF'[i] }), el('span', {}, S[x][0], S[x][3] ? el('small', { textContent: `${t.stay} ${S[x][3]} ${t.min}` }) : null));
      if (i) {
        const p = order[i - 1], j = jam(p, x); li.prepend(el('p', { className: 'leg' }, `${base(p, x) + j} ${t.min}`, j ? el('em', { textContent: ` +${j} ${t.min} ${t.jam}` }) : null));
        const mv = (d, l, c) => { const b = el('button', { type: 'button', textContent: c, title: l, ariaLabel: `${l}: ${S[x][0]}`, disabled: i + d < 1 || i + d >= order.length }); b.onclick = () => { [order[i], order[i + d]] = [order[i + d], order[i]]; said.textContent = '\u00a0'; go([x, d]); }; return b; };
        const box = el('div', { className: 'mv' }, mv(-1, t.up, '‹'), mv(1, t.down, '›')); li.append(box);
        if (f?.[0] === x) queueMicrotask(() => { const [u, d] = $$('button', box), w = f[1] < 0 ? u : d; (w.disabled ? (w === u ? d : u) : w).focus(); });
      }
      return li;
    }));
    legs.innerHTML = order.slice(1).map((x, i) => { const a = P[order[i]], b = P[x], c = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * .16, (a[1] + b[1]) / 2 - (b[0] - a[0]) * .16]; return `<path d="M${a}Q${c} ${b}"${jam(order[i], x) > 5 ? ' class="jam"' : ''}/>`; }).join('');
    pins.innerHTML = order.map((x, i) => `<g transform="translate(${P[x]})"><circle r="17"/><text y="6" text-anchor="middle">${'ABCDEF'[i]}</text></g>`).join('');
    $('.tot b', ro).textContent = `${total(order)} ${t.min}`;
    const ll = x => `${S[x][1]},${S[x][2]}`; gm.href = `https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${ll(order[0])}&destination=${ll(order.at(-1))}&waypoints=${encodeURIComponent(order.slice(1, -1).map(ll).join('|'))}`;
  };
  $('.sort', ro).onclick = () => { const was = total(order); order = best(); const d = was - total(order); said.textContent = d ? `${t.saved} ${d} ${t.min}` : t.best; go(); };
  $('.reset', ro).onclick = () => { order = [...first]; said.textContent = '\u00a0'; go(); };
  traf.onchange = () => { said.textContent = '\u00a0'; go(); }; go();
}

/* ---------- finance ---------- */
const fi = $('#fin');
if (fi) {
  const t = data(fi), btns = $$('.tx button', fi), inv = $$('.inv li', fi), how = $('.how', fi), done = new Set();
  const run = i => {
    done.add(i); const [, , , pays, rest, why] = t.tx[i];
    inv.forEach(l => l.classList.remove('hit')); btns.forEach((b, j) => { b.setAttribute('aria-pressed', j === i); b.classList.toggle('used', done.has(j)); });
    pays.forEach(([n, sum]) => { const l = inv[n], full = sum >= t.iv[n][2]; l.classList.add('hit'); l.dataset.s = full ? 'paid' : 'part'; $('.s', l).textContent = full ? t.paid : `${t.part}: ${money(sum)} ${t.cur}`; $('i', l).style.width = Math.min(100, sum / t.iv[n][2] * 100) + '%'; });
    how.textContent = why; if (rest) $('.adv b', fi).textContent = `${money(rest)} ${t.cur}`;
  };
  btns.forEach((b, i) => b.onclick = () => run(i));
  $('.all', fi).onclick = async e => { e.target.disabled = true; for (let i = 0; i < btns.length; i++) { run(i); await new Promise(r => setTimeout(r, calm ? 0 : 1100)); } e.target.disabled = false; };
  $('.reset', fi).onclick = () => { done.clear(); btns.forEach(b => { b.setAttribute('aria-pressed', false); b.classList.remove('used'); }); inv.forEach(l => { l.dataset.s = ''; l.classList.remove('hit'); $('.s', l).textContent = t.open; $('i', l).style.width = 0; }); how.textContent = t.h; $('.adv b', fi).textContent = `0 ${t.cur}`; };
}

/* ---------- sms ---------- */
const sm = $('#smsd');
if (sm) {
  const t = data(sm), ta = $('textarea', sm), out = $('.bub', sm), cnt = $('.cnt', sm);
  const show = () => { let s = ta.value; t.tags.forEach(([k, v]) => s = s.replaceAll(k, v)); out.textContent = s || '…'; const uni = /[^\x00-\x7F]/.test(s), n = s.length, one = uni ? 70 : 160, many = uni ? 67 : 153; cnt.textContent = `${n} ${t.chars}, ${n <= one ? 1 : Math.ceil(n / many)} ${t.parts}`; };
  $$('[name=ev]', sm).forEach(r => r.onchange = () => { ta.value = t.events[r.value][1]; show(); });
  $$('.tag', sm).forEach(b => b.onclick = () => { ta.setRangeText(b.textContent, ta.selectionStart, ta.selectionEnd, 'end'); ta.focus(); show(); });
  $$('[name=prov]', sm).forEach(r => r.onchange = () => $('.via', sm).textContent = r.value);
  ta.oninput = show; show();
}

/* ---------- hr ---------- */
const hr = $('#hrd');
if (hr) {
  const t = data(hr), days = $$('.cal button', hr), warn = $('.warn', hr), act = $('.act', hr), steps = $$('.appr li', hr); let a = 15, b = 17, st = -1;
  const paint = () => {
    const lo = Math.min(a, b ?? a), hi = Math.max(a, b ?? a); let n = 0, clash = false;
    days.forEach((d, i) => { const k = i + 1, on = k >= lo && k <= hi, we = i % 7 > 4; d.setAttribute('aria-pressed', on); if (on && !we) { n++; if (d.classList.contains('away')) clash = true; } });
    $('[data-r=n]', hr).textContent = n; $('[data-r=left]', hr).textContent = 18 - n; warn.textContent = clash ? t.warn : '\u00a0';
    act.textContent = st < 0 ? t.send : st < 3 ? t.next : t.again; act.disabled = !n;
    steps.forEach((s, i) => s.classList.toggle('on', i <= st));
  };
  days.forEach((d, i) => d.onclick = () => { st = -1; if (b === null) b = i + 1; else { a = i + 1; b = null; } paint(); });
  act.onclick = () => { st = st < 3 ? st + 1 : -1; paint(); }; paint();
}

/* ---------- crm ---------- */
const cr = $('#crmd');
if (cr) {
  const t = data(cr), deals = t.deals.map(([n, v, c]) => ({ n, v, c })), cols = $$('.kcol', cr); let drag = null;
  const draw = f => {
    cols.forEach((c, i) => {
      const mine = deals.filter(d => d.c === i); $('.tot', c).textContent = `${money(mine.reduce((s, d) => s + d.v, 0))} ${t.cur}`;
      $('ul', c).replaceChildren(...mine.map(d => {
        const mv = (s, l, ch) => { const b = el('button', { type: 'button', textContent: ch, ariaLabel: `${l}: ${d.n}`, title: l, disabled: i + s < 0 || i + s > 3 }); b.onclick = () => { d.c += s; draw([d, s]); }; return b; };
        const li = el('li', { draggable: true }, el('b', { textContent: d.n }), el('span', { textContent: `${money(d.v)} ${t.cur}` }), el('div', {}, mv(-1, t.back, '‹'), mv(1, t.fwd, '›')));
        li.ondragstart = e => { drag = d; e.dataTransfer.setData('text/plain', d.n); li.classList.add('drag'); }; li.ondragend = () => { drag = null; cols.forEach(x => x.classList.remove('over')); li.classList.remove('drag'); };
        if (f?.[0] === d) queueMicrotask(() => { const bs = $$('button', li); (bs[f[1] > 0 ? 1 : 0].disabled ? bs[f[1] > 0 ? 0 : 1] : bs[f[1] > 0 ? 1 : 0]).focus(); });
        return li;
      }));
    });
  };
  cols.forEach((c, i) => { c.ondragover = e => { if (drag) { e.preventDefault(); c.classList.add('over'); } }; c.ondragleave = e => { if (!c.contains(e.relatedTarget)) c.classList.remove('over'); }; c.ondrop = e => { e.preventDefault(); if (drag) { drag.c = i; drag = null; c.classList.remove('over'); draw(); } }; });
  draw();
}

/* ---------- pricing ---------- */
const pr = $('#pricer');
if (pr) {
  const t = data(pr), B = t.billing, us = $('[name=users]', pr), cs = $('[name=cars]', pr), picks = $$('input[type=checkbox]', pr), cards = $$('.plan'), terms = $$('[name=term]');
  const go = () => {
    const k = terms[1].checked ? B.monthly : 1, n = +us.value, cars = +cs.value, want = picks.filter(p => p.checked), fleet = want.some(p => p.value === 'fleet'), P = v => Math.round(v * k);
    $('.cars', pr).hidden = !fleet; $('.n', pr).textContent = `${n} ${t.ppl}`; $('.cn', pr).textContent = `${cars} ${t.car}`;
    const more = fleet ? Math.max(0, cars - B.cars) * B.car : 0;
    const all = t.plans.map(p => { const add = want.filter(w => !p.inc.includes(w.value)); return { p, add, sum: Math.max(P(B.min), p.flat ? P(p.price) : P(p.price * n)) + add.reduce((s, w) => s + P(t.addons[w.value] * (w.value === 'fleet' ? 1 : n)), 0) + P(more) }; });
    const best = all.reduce((a, b) => b.sum < a.sum || b.sum === a.sum && b.p.inc.length > a.p.inc.length ? b : a), top = Math.max(...all.map(x => x.sum));
    cards.forEach((c, i) => c.classList.toggle('best', all[i] === best));
    $('.rn', pr).textContent = best.p.name; $('.rt', pr).textContent = `${money(best.sum)} ${t.mon}`; $('.rp span', pr).textContent = `${money(Math.round(best.sum / n))} ${t.mon}`;
    $('.rx', pr).textContent = best.add.length || more ? `${t.plus}: ${[...best.add.map(a => a.dataset.name), more && `${cars - B.cars} ${t.carx}`].filter(Boolean).join(', ')}` : t.none;
    $('.bars4', pr).replaceChildren(...all.map(x => { const i = el('i'); i.style.width = x.sum / top * 100 + '%'; return el('li', { className: x === best ? 'on' : '' }, el('span', { textContent: x.p.name }), el('div', {}, i), el('b', { textContent: money(x.sum) })); }));
    $$('[data-price]').forEach(e => e.textContent = money(P(+e.dataset.price)));
    sessionStorage.setItem('want', JSON.stringify(want.map(p => p.dataset.name)));
  };
  [us, cs].forEach(r => r.oninput = go); [...picks, ...terms].forEach(p => p.onchange = go); go();
  $$('[data-plan]').forEach(a => a.addEventListener('click', () => sessionStorage.setItem('plan', a.dataset.plan)));
}

/* ---------- reports ---------- */
const rp = $('#rep');
if (rp) {
  const t = data(rp), out = $('.rows', rp), qs = $$('[name=q]', rp); let k = 'inv', q = 0;
  const go = () => {
    const pickQ = v => q ? v[q - 1] : v.reduce((a, b) => a + b, 0); let rows;
    if (k === 'inv' || k === 'vat') rows = t.months.map((m, i) => [m, k === 'vat' ? Math.round(t.billed[i] * 18 / 118) : t.billed[i], null, Math.floor(i / 3) + 1]).filter(r => !q || r[3] === q);
    else if (k === 'rev') rows = t.rev.map(([n, a, b]) => [n, pickQ(a), pickQ(b)]);
    else if (k === 'age') rows = t.age.map(([n, v]) => [n, v]);
    else rows = t.tic.map(([n, a]) => [n, pickQ(a)]);
    const max = Math.max(...rows.flatMap(r => [r[1], r[2] || 0])), unit = k === 'tic' ? '' : ' ' + t.cur;
    out.replaceChildren(...rows.map(r => {
      const bar = (v, c) => { const i = el('i', { className: c }); i.style.width = v / max * 100 + '%'; return i; };
      const has = r[2] != null, li = el('li', {}, el('span', { textContent: r[0] }), el('div', { className: 'bars' }, bar(r[1], 'now'), has ? bar(r[2], 'was') : null), el('b', { textContent: money(r[1]) + unit }));
      if (has) li.append(el('small', { textContent: `${t.prev}: ${money(r[2])}${unit}` })); return li;
    }));
    $('.sum', rp).textContent = money(rows.reduce((a, r) => a + r[1], 0)) + unit; $('.about', rp).textContent = t.list.find(l => l[0] === k)[2];
    qs.forEach(x => x.disabled = k === 'age'); $('.asof', rp).hidden = k !== 'age';
  };
  $$('[name=rep]', rp).forEach(r => r.onchange = () => { k = r.value; go(); }); qs.forEach(r => r.onchange = () => { q = +r.value; go(); }); go();
}

/* ---------- reconciliation statement ---------- */
const ac = $('#actd');
if (ac) {
  const t = data(ac), rows = t.rows.map(r => [...r]), [from, to] = $$('input[type=date]', ac), pre = $$('.pre button', ac), body = $('tbody', ac);
  const day = d => d.split('-').reverse().join('.'), num = n => n ? money(n) : '';
  const go = () => {
    let bal = 0, open = 0, deb = 0, cre = 0; const list = [];
    for (const [d, k, n, v, a, b] of rows) {
      if (to.value && d > to.value) continue;
      bal += a - b; if (from.value && d < from.value) { open = bal; continue; }
      deb += a; cre += b; list.push(el('tr', {}, el('td', { textContent: day(d) }), el('td', {}, el('span', { className: 'kind ' + k, textContent: t.kinds[k] })), el('td', {}, n, v ? el('small', { textContent: v }) : null), el('td', { className: 'n', textContent: num(a) }), el('td', { className: 'n', textContent: num(b) }), el('td', { className: 'n bal', textContent: money(bal) })));
    }
    if (from.value) list.unshift(el('tr', { className: 'open' }, el('td', { textContent: day(from.value) }), el('td', { colSpan: 4, textContent: t.opening }), el('td', { className: 'n bal', textContent: money(open) })));
    if (!deb && !cre) list.push(el('tr', {}, el('td', { colSpan: 6, textContent: t.empty })));
    body.replaceChildren(...list); $('.deb', ac).textContent = money(deb); $('.cre', ac).textContent = money(cre);
    const end = $('.end', ac); end.dataset.s = bal > 0 ? 'owed' : bal < 0 ? 'advance' : 'settled'; $('b', end).textContent = `${money(Math.abs(bal))} ${t.cur}`; $('span', end).textContent = t[end.dataset.s];
    pre.forEach((b, i) => b.setAttribute('aria-pressed', t.pre[i][1] === from.value && t.pre[i][2] === to.value));
  };
  pre.forEach((b, i) => b.onclick = () => { from.value = t.pre[i][1]; to.value = t.pre[i][2]; go(); });
  [from, to].forEach(i => i.onchange = go);
  $('.addtr', ac).onclick = () => { const i = $('input[type=number]', ac), v = Math.round(+i.value); if (v > 0) { rows.push(['2026-12-28', 'transfer', `TR-${7600 + rows.length}`, '', 0, v]); [from.value, to.value] = [t.pre[0][1], t.pre[0][2]]; go(); } else i.focus(); };
  go();
}

/* ---------- mcp ---------- */
const mc = $('#mcpd');
if (mc) {
  const t = data(mc), talk = $('.talk', mc), qs = $$('.qs button', mc), roles = $$('[name=role]', mc); let cur = 0;
  const go = () => {
    const x = t.qs[cur], no = x.fin && roles[1].checked, ans = el('div', { className: 'ans' }, el('p', { textContent: no ? t.no : x.a }));
    if (!no) ans.append(el('small', {}, t.used + ': ', el('code', { textContent: x.u })));
    if (x.done && !no) { const b = el('button', { type: 'button', className: 'btn', textContent: t.ok }); b.onclick = () => { b.replaceWith(el('p', { className: 'made', textContent: x.done })); }; ans.append(b); }
    talk.replaceChildren(el('p', { className: 'ask', textContent: x.q }), ans); qs.forEach((b, i) => b.setAttribute('aria-pressed', i === cur));
  };
  qs.forEach((b, i) => b.onclick = () => { cur = i; go(); }); roles.forEach(r => r.onchange = go); go();
}

/* ---------- webhook to ticket ---------- */
const hk = $('#hook');
if (hk) {
  const t = data(hk), rs = $$('[name=hk]', hk), box = $('.hk', hk), pick = () => t.ev[rs.findIndex(r => r.checked)];
  const show = () => { const [title, d, s] = pick(); $('.jcode', hk).textContent = JSON.stringify({ title, description: d.trim(), severity: s }, null, 2); box.replaceChildren(el('p', { className: 'fine', textContent: t.wait })); };
  rs.forEach(r => r.onchange = show); show();
  $('.btn', hk).onclick = () => { const [title, d, s] = pick(); box.replaceChildren(el('article', { className: 'tk' }, el('b', { textContent: title }), el('p', { textContent: d }), el('p', { className: 'tg' }, el('span', { textContent: t.st }), el('span', { className: s, textContent: t.sev[s] }), el('small', { textContent: `${t.from}: ${t.src}` })))); };
}

/* ---------- integration catalogue ---------- */
const find = $('#find');
if (find) {
  const btns = $$('.cats button'), cards = $$('.cg li'); let cat = '';
  const go = () => {
    const w = find.value.toLowerCase().trim().split(/\s+/).filter(Boolean); let n = 0;
    cards.forEach(c => { c.hidden = !(!cat || c.dataset.cat === cat) || !w.every(x => c.dataset.find.includes(x)); if (!c.hidden) n++; });
    $$('.cg').forEach(g => g.hidden = !$('li:not([hidden])', g)); $('#nofind').hidden = n > 0; $('#found').textContent = `${n} ${$('#found').dataset.w}`;
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.c === cat));
    history.replaceState(null, '', cat ? '#' + cat : location.pathname);
  };
  btns.forEach(b => b.onclick = () => { cat = b.dataset.c; go(); }); find.oninput = go;
  if (btns.some(b => b.dataset.c && '#' + b.dataset.c === location.hash)) { cat = location.hash.slice(1); go(); }
}

/* a "write to us" button on a module page names that module */
$$('[data-one]').forEach(a => a.addEventListener('click', () => { sessionStorage.setItem('want', JSON.stringify([a.dataset.one])); sessionStorage.removeItem('plan'); }));

/* choices made elsewhere arrive in the contact form */
const msg = $('form textarea[name=msg]');
if (msg) {
  let auto = '';
  const fill = () => {
    if (msg.value !== auto) return;
    const want = JSON.parse(sessionStorage.getItem('want') || '[]'), plan = sessionStorage.getItem('plan');
    auto = [want.length && `${msg.dataset.want}: ${want.join(', ')}`, plan && `${msg.dataset.plan}: ${plan}`].filter(Boolean).join('\n'); msg.value = auto;
  };
  fill();
}

// Security page: a sign-in attempt lands on top of the activity list.
const watch = document.getElementById('watch');
if (watch) {
  const list = watch.querySelector('ol'), filters = [...watch.querySelectorAll('[data-f]')];
  const apply = f => { filters.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); for (const li of list.children) li.hidden = f !== 'all' && li.dataset.k !== f; };
  filters.forEach(b => b.addEventListener('click', () => apply(b.dataset.f)));
  watch.querySelectorAll('.who button').forEach(b => b.addEventListener('click', () => {
    const li = document.createElement('li'); li.dataset.k = b.dataset.cat; li.className = 'fresh';
    for (const [tag, text, cls] of [['span', b.dataset.kind, 'k'], ['b', b.dataset.text], ['code', b.dataset.ip], ['time', watch.dataset.now]]) { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; li.append(e); }
    list.prepend(li); while (list.children.length > 7) list.lastChild.remove();
    apply('all');
  }));
}
