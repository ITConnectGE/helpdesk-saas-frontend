// Markup of the interactive blocks. src/assets/demos.js brings them to life.
const J = o => `<script type="application/json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const nb = n => n.toLocaleString('en-US').replace(/,/g, '\u00a0');
const radios = (h, name, items, first = 0) => items.map(([v, l], j) => `<label><input type="radio" name="${name}" value="${h(v)}"${j === first ? ' checked' : ''}><span>${h(l)}</span></label>`).join('');
const checks = (h, items) => items.map(([k, l]) => `<label><input type="checkbox" data-layer="${k}" checked><span>${h(l)}</span></label>`).join('');

export const boardDemo = ({ t, h, M }) => { const b = t.board; return `<div id="board" class="demo">${J(b)}
<div class="b-tabs">${Object.keys(b.tabs).map(k => { const m = M.find(x => x.k === k); return `<button type="button" data-tab="${k}" style="--c:${m.c}" aria-pressed="${k === 'tickets'}">${h(m.name)}</button>`; }).join('')}</div>
<div class="b-body"></div><div class="b-cols"><span>${h(b.addCol)}:</span>${b.cols.map(([k, n]) => `<button type="button" data-col="${k}" aria-pressed="false">${h(n)}</button>`).join('')}</div></div>`; };

const streets = `<g class="st"><path d="M0 90H800M0 215H800M0 335H800M110 0V420M270 0V420M430 0V420M560 0V420M700 0V420M0 390L330 0M420 420L800 40"/></g>`;

export const demos = {
  fleet: ({ t, h }) => { const f = t.fleet; return `<div id="fleet" class="demo">${J(f)}
<div class="bar"><fieldset class="seg"><legend class="vh">${h(f.car)}</legend>${radios(h, 'car', f.cars.map((c, i) => [String(i), c]))}</fieldset><fieldset class="lay"><legend class="vh">${h(f.show)}</legend>${checks(h, f.layers)}</fieldset></div>
<div class="fgrid"><div class="mapbox"><svg class="map" viewBox="0 0 800 420" role="img" aria-label="${h(f.show)}"><rect width="800" height="420" class="land"/><path class="river" d="M0 300C180 380 300 330 420 380S650 420 800 350V420H0Z"/><rect class="park" x="450" y="20" width="95" height="90" rx="10"/><rect class="park" x="20" y="110" width="75" height="85" rx="10"/>${streets}
<g class="zone"><circle cx="600" cy="170" r="100"/></g><path class="route"/><path class="done"/><path class="over"/><g class="stops"></g><g class="car"><circle r="20" class="halo"/><circle r="9"/></g></svg><p class="zone-on"></p></div>
<div class="fside"><dl class="read"><div><dt>${h(f.time)}</dt><dd data-r="time"></dd></div><div><dt>${h(f.state)}</dt><dd data-r="state"></dd></div><div><dt>${h(f.speed)}</dt><dd data-r="speed"></dd></div><div><dt>${h(f.fuel)}</dt><dd data-r="fuel"></dd></div></dl><h3>${h(f.stops)}</h3><ol class="stoplist"></ol></div></div>
<div class="scrub"><button type="button" class="btn play">${h(f.play)}</button><input type="range" min="8" max="18" step="0.01" value="9.6" aria-label="${h(f.scrub)}"></div>
<div class="chartbox"><fieldset class="seg"><legend class="vh">${h(f.speed)}</legend>${radios(h, 'ch', f.ch)}</fieldset><svg class="chart" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true"><path class="fill"/><path class="line"/><line class="lim" x1="0" x2="800"/><g class="marks"></g><line class="cur" y1="0" y2="120"/></svg><div class="hrs" aria-hidden="true">${['08', '10', '12', '14', '16', '18'].map(x => `<span>${x}:00</span>`).join('')}</div></div></div>`; },

  route: ({ t, h, root }) => { const r = t.route; return `<div id="route" class="demo">${J(r)}
<div class="bar"><b>${h(r.who)}</b><label class="tog"><input type="checkbox" name="traf" checked><span>${h(r.traf)}</span></label></div>
<div class="fgrid"><div class="mapbox"><svg class="map" viewBox="0 0 640 420" role="img" aria-label="${h(r.who)}"><rect width="640" height="420" class="land"/><path class="river" d="M640 250C560 260 500 330 420 350S330 400 300 420H640Z"/><rect class="park" x="250" y="30" width="110" height="80" rx="10"/><g class="st"><path d="M0 70H640M0 180H640M0 290H640M90 0V420M230 0V420M370 0V420M500 0V420M0 400L380 0M200 420L640 90"/></g><g class="legs"></g><g class="pins"></g></svg><p class="zone-on">${h(r.note)}</p></div>
<div class="fside"><ol class="legsl"></ol></div></div>
<div class="acts2"><button type="button" class="btn sort">${h(r.sort)}</button><button type="button" class="ghost reset">${h(r.reset)}</button><a class="ghost gm" target="_blank" rel="noopener" href="https://www.google.com/maps"><img src="${root}assets/logos/gmaps.svg" alt="">${h(r.gm)}</a><p class="tot">${h(r.drive)}: <b></b></p></div><p class="said" role="status">&nbsp;</p><p class="fine">${h(r.hint)}</p></div>`; },

  finance: ({ t, h, root }) => { const f = t.fin; return `<div id="fin" class="demo">${J(f)}
<div class="two"><div><h3>${h(f.tr)}</h3><ul class="tx">${f.tx.map(x => `<li><button type="button" aria-pressed="false"><span>${h(x[0])}<small>${h(x[2])}</small></span><b>+${nb(x[1])} ${h(f.cur)}</b></button></li>`).join('')}</ul></div>
<div><h3>${h(f.inv)}</h3><ul class="inv">${f.iv.map(x => `<li><span>${x[0]}<small>${h(f.tx[x[1]][0])}</small></span><b>${nb(x[2])} ${h(f.cur)}<small class="s">${h(f.open)}</small></b><i></i></li>`).join('')}</ul></div></div>
<p class="how" role="status">${h(f.h)}</p><div class="acts2"><button type="button" class="btn all">${h(f.all)}</button><button type="button" class="ghost reset">${h(f.reset)}</button><p class="adv">${h(f.adv)}: <b>0 ${h(f.cur)}</b></p></div></div>
<h3 class="chT">${h(f.chainT)}</h3><ol class="chain">${f.chain.map(([l, x]) => `<li>${l ? `<img src="${root}assets/logos/${l === 'rs' ? 'rs.png' : 'bog.svg'}" alt="">` : ''}<p>${h(x)}</p></li>`).join('')}</ol>`; },

  sms: ({ t, h }) => { const s = t.sms; return `<div id="smsd" class="demo">${J(s)}<div class="two sm"><div><fieldset class="seg wrapx"><legend>${h(s.ev)}</legend>${radios(h, 'ev', s.events.map((e, i) => [String(i), e[0]]))}</fieldset>
<label class="fld"><span>${h(s.txt)}</span><textarea rows="4" maxlength="400">${h(s.events[0][1])}</textarea></label><p class="tags">${h(s.vars)}: ${s.tags.map(x => `<button type="button" class="tag">${h(x[0])}</button>`).join(' ')}</p><p class="cnt" role="status"></p><p class="fine">${h(s.hint)}</p>
<fieldset class="seg"><legend>${h(s.prov)}</legend>${radios(h, 'prov', [['smsoffice.ge', 'smsoffice.ge'], ['arcomm.ge', 'arcomm.ge']])}</fieldset></div>
<div class="ph"><div class="scr"><p class="nm">${h(s.from)}</p><p class="bub"></p><p class="via">smsoffice.ge</p></div></div></div></div>`; },

  hr: ({ t, h, i: ln }) => { const r = t.hr; return `<div id="hrd" class="demo">${J(r)}<div class="two"><div><h3>${h(r.h)}</h3><p class="mon">${h(r.mon)}</p><div class="cal">${r.dow[ln].map(d => `<span>${h(d)}</span>`).join('')}${Array.from({ length: 28 }, (_, i) => `<button type="button" aria-pressed="false" class="${i % 7 > 4 ? 'we' : ''}${[17, 18].includes(i) ? ' away' : ''}"${[17, 18].includes(i) ? ` title="${h(r.away)}"` : ''}>${i + 1}</button>`).join('')}</div><p class="key"><i></i>${h(r.away)}</p></div>
<div><dl class="read"><div><dt>${h(r.days)}</dt><dd data-r="n"></dd></div><div><dt>${h(r.left)}</dt><dd data-r="left"></dd></div></dl><p class="fine">${h(r.of)}</p><p class="warn" role="status"></p><ol class="appr">${r.steps.map(s => `<li>${h(s)}</li>`).join('')}</ol><button type="button" class="btn act"></button></div></div></div>`; },

  crm: ({ t, h }) => { const r = t.crm; return `<div id="crmd" class="demo">${J(r)}<h3>${h(r.h)}</h3><div class="kan">${r.cols.map(x => `<div class="kcol"><p><b>${h(x)}</b><span class="tot"></span></p><ul></ul></div>`).join('')}</div></div>`; },

  reports: ({ t, h }) => { const r = t.reports; return `<div id="rep" class="demo">${J(r)}<div class="rgrid"><fieldset class="vlist"><legend>${h(r.pick)}</legend>${radios(h, 'rep', r.list.map(x => [x[0], x[1]]))}</fieldset>
<div><fieldset class="seg"><legend class="vh">${h(r.per)}</legend>${radios(h, 'q', [['0', r.all], ...[1, 2, 3, 4].map(n => [String(n), `${['I', 'II', 'III', 'IV'][n - 1]} ${r.q}`])])}</fieldset><p class="fine about"></p><ul class="rows"></ul><p class="tl">${h(r.total)}: <b class="sum"></b> <span class="asof" hidden>${h(r.asof)}</span></p></div></div></div>`; },

  act: ({ t, h }) => { const a = t.act; return `<div id="actd" class="demo">${J(a)}<div class="bar"><b>${h(a.client)}</b><div class="pre">${a.pre.map((p, i) => `<button type="button" aria-pressed="false">${h(p[0])}</button>`).join('')}</div><label>${h(a.from)} <input type="date" value="2026-01-01"></label><label>${h(a.to)} <input type="date" value="2026-12-31"></label></div>
<div class="scroll" tabindex="0"><table class="led"><thead><tr>${a.cols.map((c, i) => `<th scope="col"${i > 2 ? ' class="n"' : ''}>${h(c)}</th>`).join('')}</tr></thead><tbody></tbody><tfoot><tr><td colspan="3">${h(a.turn)}</td><td class="n deb"></td><td class="n cre"></td><td></td></tr></tfoot></table></div>
<p class="end" role="status">${h(a.closing)}: <b></b> <span></span></p><div class="acts2"><label>${h(a.add)} <input type="number" min="1" max="99999" value="850" aria-label="${h(a.sum)}"></label><button type="button" class="ghost addtr">${h(a.addBtn)}</button></div></div>`; },

  mcp: ({ t, h }) => { const m = t.mcp; return `<div id="mcpd" class="demo">${J(m)}<fieldset class="seg"><legend>${h(m.as)}</legend>${radios(h, 'role', m.roles.map((r, i) => [String(i), r]))}</fieldset><div class="two"><div><h3>${h(m.ask)}</h3><div class="qs">${m.qs.map(q => `<button type="button" aria-pressed="false">${h(q.q)}</button>`).join('')}</div></div><div class="talk" aria-live="polite"></div></div></div>
<h3 class="chT">${h(m.howT)}</h3><ol class="chain">${m.how.map(x => `<li><p>${h(x)}</p></li>`).join('')}</ol>`; }
};

export const hookDemo = ({ t, h, src }) => { const k = t.hook; return `<div id="hook" class="demo">${J({ ...k, src })}<fieldset class="seg"><legend>${h(k.pick)}</legend>${radios(h, 'hk', k.ev.map((e, i) => [String(i), e[0]]))}</fieldset>
<div class="two"><div><h3>${h(k.sends)}</h3><pre class="jcode" tabindex="0"></pre><button type="button" class="btn">${h(k.btn)}</button></div><div><h3>${h(k.opens)}</h3><div class="hk" aria-live="polite"><p class="fine">${h(k.wait)}</p></div></div></div></div>`; };
