// node build.mjs  ->  writes the static site to docs/ (served by GitHub Pages)
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { content } from './src/content.mjs';
import { ui } from './src/ui.mjs';
import { modules, plans, addons, billing } from './src/modules.mjs';
import { integrations, cats } from './src/integrations.mjs';
import { art, street } from './src/art.mjs';
import { caps, media, clips } from './src/media.mjs';
import { fresh, also, newsText } from './src/news.mjs';
import { demos, boardDemo, hookDemo } from './src/demos.mjs';
// changes with the files, so returning visitors never mix a new page with old styles
const ver = createHash('sha1').update(['site.css', 'site.js', 'demos.js'].map(f => readFileSync(`src/assets/${f}`, 'utf8').replace(/\r/g, '')).join('')).digest('hex').slice(0, 8);
const site = JSON.parse(readFileSync('site.config.json', 'utf8'));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const h = s => esc(String(s).replaceAll('{name}', site.name).replaceAll('{company}', site.company));
const list = a => `<ul class="ticks">${a.map(x => `<li>${h(x)}</li>`).join('')}</ul>`;
const dl = a => `<dl>${a.map(([t, d]) => `<div><dt>${h(t)}</dt><dd>${h(d)}</dd></div>`).join('')}</dl>`;
const tel = site.phone.replace(/\s/g, '');
const logo = `<svg viewBox="0 0 26 26" aria-hidden="true"><path fill="#2185d0" d="M4 3h9v20H4a3 3 0 0 1-3-3v-4a3 3 0 0 0 0-6V6a3 3 0 0 1 3-3z"/><path fill="#1c3252" d="M14 3h8a3 3 0 0 1 3 3v4a3 3 0 0 0 0 6v4a3 3 0 0 1-3 3h-8z"/></svg>`;

const L = c => c.lang === 'ka' ? 0 : 1;
const tr = (x, i) => Array.isArray(x) && x.length === 2 && x.every(y => typeof y === 'string') ? x[i] : Array.isArray(x) ? x.map(y => tr(y, i)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, tr(v, i)])) : x;

const page = (c, { root, home, path, title, desc, body, current }) => {
  const ka = `${site.url}/${path}`, en = `${site.url}/en/${path}`;
  const other = c.lang === 'ka' ? `${root}en/${path}` : `${root}${path}`;
  return `<!DOCTYPE html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${h(title)}</title>
<meta name="description" content="${h(desc)}">
<link rel="canonical" href="${c.lang === 'ka' ? ka : en}">
<link rel="alternate" hreflang="ka" href="${ka}"><link rel="alternate" hreflang="en" href="${en}">
<meta property="og:title" content="${h(title)}"><meta property="og:description" content="${h(desc)}"><meta property="og:image" content="${site.url}/assets/img/ticket-${c.lang}.webp">
<meta name="theme-color" content="#1c3252">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/site.css?v=${ver}">
<script type="module" src="${root}assets/site.js?v=${ver}"></script><script type="module" src="${root}assets/demos.js?v=${ver}"></script>
</head>
<body>
<a class="skip" href="#main">${h(c.skip)}</a>
<header class="top"><div class="wrap">
<a class="brand" href="${home}">${logo}${h(site.name)}</a>
<button class="burger" type="button" aria-expanded="false">${h(c.menu)}</button>
<nav class="nav">${ui.nav.map(([u, t]) => `<a href="${home}${u}"${u === current ? ' aria-current="page"' : ''}>${h(t[L(c)])}</a>`).join('')}</nav>
<a class="lang" href="${other || './'}" lang="${c.other}" hreflang="${c.other}" aria-label="${h(c.otherLabel)}">${c.otherShort}</a>
<a class="btn" href="${home}#contact">${h(c.cta)}</a>
</div></header>
<main id="main">${body}</main>
<footer class="foot"><div class="wrap">
<div class="fb"><a class="brand" href="${home}">${logo}${h(site.name)}</a><p>${h(tr(ui.foot.p, L(c)))}</p></div>
<nav aria-labelledby="f-mod"><h2 id="f-mod">${h(ui.nav[0][1][L(c)])}</h2><ul class="fm">${modules.map(m => `<li><a href="${home}modules/${m.k}/">${h(m.name[L(c)])}</a></li>`).join('')}</ul></nav>
<nav aria-labelledby="f-site"><h2 id="f-site">${h(tr(ui.foot.site, L(c)))}</h2><ul>${ui.nav.slice(1).map(([u, x]) => `<li><a href="${home}${u}">${h(x[L(c)])}</a></li>`).join('')}</ul></nav>
<div><h2>${h(tr(ui.foot.contact, L(c)))}</h2><ul><li><a href="tel:${tel}">${site.phone}</a></li><li><a href="mailto:${site.email}">${site.email}</a></li><li>${h(c.addressVal)}</li></ul></div>
<div class="fl"><p>${h(c.footer)} <a href="${site.companyUrl}">${site.companyUrl.replace('https://', '')}</a></p><a href="${other || './'}" lang="${c.other}" hreflang="${c.other}">${h(c.otherLabel)}</a></div>
</div></footer>
<div class="mbar"><a href="tel:${tel}">${h(tr(ui.call, L(c)))}</a><a class="btn" href="${home}#contact">${h(c.cta)}</a></div>
</body></html>`;
};


const parts = (c, root) => {
  const d = c.demo, img = (n, alt, w = 1600, ht = 996, lazy = true) => `<img src="${root}assets/img/${n}-${c.lang}.webp" width="${w}" height="${ht}" alt="${h(alt)}"${lazy ? ' loading="lazy"' : ''}>`;
  const log = (a, staff) => `<ol class="log">${a.map(([k, t, x], i) => {
    const at = staff ? [0, 1, 2, 3, 4][i] : i;
    const cls = k === 'me' ? 'bubble me' : k === 'them' ? 'bubble' : k;
      return `<li class="${cls}" data-at="${at}"${at > 2 ? ' hidden' : ''}><time>${t}</time><p>${h(x)}</p>${k === 'note' ? `<small>${h(d.noteTag)}</small>` : ''}</li>`;
  }).join('')}</ol>`;
  const t = tr(ui, L(c));
  return {
    sides: `<div class="both" data-statuses="${esc(JSON.stringify(d.statuses))}" data-who="${esc(JSON.stringify([d.none, d.who]))}">
<div class="both-head"><div class="wrap"><h2>${h(d.title)}</h2><p>${h(d.hint)}</p>
<ol class="steps">${d.steps.map((s, i) => `<li${i <= 2 ? ' class="past"' : ''}><button type="button"${i === 2 ? ' aria-current="step"' : ''}>${h(s)}</button></li>`).join('')}</ol></div></div>
<div class="wrap sides">
<div class="side c"><h3>${h(d.client)}</h3><p class="subj">${h(d.subject)}</p>
<dl class="meta"><div><dt>${h(d.status)}:</dt><dd data-status>${h(d.statuses[2])}</dd></div></dl>${log(d.clientLog)}</div>
<div class="side s"><h3>${h(d.staff)}</h3><p class="subj">${h(d.clientWho)}</p>
<dl class="meta"><div><dt>${h(d.status)}:</dt><dd data-status>${h(d.statuses[2])}</dd></div><div><dt>${h(d.priority)}:</dt><dd>${h(d.high)}</dd></div><div><dt>${h(d.assignee)}:</dt><dd data-who-cell>${h(d.who)}</dd></div></dl>${log(d.staffLog, true)}</div>
</div></div>`,
    screens: `<section class="section" id="screens"><div class="wrap"><h2>${h(c.screensTitle)}</h2><p class="sub">${h(c.screensLead)}</p>
<div class="tour"><div class="tabs" role="tablist" aria-label="${h(c.screensTitle)}">${c.screens.map(([k, t], i) => `<button type="button" role="tab" id="t-${k}" aria-controls="p-${k}" aria-selected="${!i}">${h(t)}</button>`).join('')}</div>
<div>${c.screens.map(([k, t, p, l]) => `<div class="panel" role="tabpanel" id="p-${k}" aria-labelledby="t-${k}"><div class="shot"><a href="${root}assets/img/${k}-${c.lang}.webp">${img(k, t)}</a></div><div class="txt"><p>${h(p)}</p>${list(l)}</div></div>`).join('')}</div></div></div></section>`,
    portals: `<section class="section portals" id="portals"><div class="wrap"><h2>${h(c.portalsTitle)}</h2><div class="duo">${c.portals.map(([k, t, p, l], i) => {
    const pic = i ? `<div class="phone">${img(k, t, 780, 1682)}</div>` : `<div class="shot"><a href="${root}assets/img/${k}-${c.lang}.webp">${img(k, t, 1600, 1000)}</a></div>`;
    return `<article>${pic}<div><h3>${h(t)}</h3><p>${h(p)}</p>${list(l)}</div></article>`;
  }).join('')}</div></div></section>`,
    support: `<section class="section support"><div class="wrap"><h2>${h(c.supportTitle)}</h2>${dl(c.support)}</div></section>

<section class="section control" id="control"><div class="wrap"><h2>${h(c.controlTitle)}</h2>${dl(c.control)}</div></section>

<section class="section langs"><div class="wrap"><div><h2>${h(c.langTitle)}</h2><p class="sub">${h(c.langText)}</p></div>
<table class="pairs"><tbody>${c.langRows.map(([a, b]) => `<tr><td lang="ka">${h(a)}</td><td lang="en">${h(b)}</td></tr>`).join('')}</tbody></table></div></section>`,
    contact: `<section class="section contact" id="contact"><div class="wrap"><div><h2>${h(c.contactTitle)}</h2><p class="sub">${h(c.contactLead)}</p>
<dl><div><dt>${h(c.phone)}</dt><dd><a href="tel:${tel}">${site.phone}</a></dd></div><div><dt>${h(c.email)}</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div><div><dt>${h(c.address)}</dt><dd>${h(c.addressVal)}</dd></div></dl></div>
<form novalidate${site.leadUrl ? ` data-post="${h(site.leadUrl)}" data-busy="${h(c.form.busy)}" data-ok="${h(c.form.ok)}"` : ''} data-to="${site.email}" data-subject="${h(c.form.subject)}: ${h(site.name)}" data-err="${h(c.form.err)}">
${[['name', 'name', 1], ['company', 'organization', 0]].map(([k, ac, r]) => `<label>${h(c.form[k])}<input name="${k}" data-label="${h(c.form[k])}" autocomplete="${ac}"${r ? ' required' : ''}><span class="err" role="alert"></span></label>`).join('')}
<label class="full">${h(c.form.contact)}<input name="contact" data-label="${h(c.form.contact)}" required><span class="err" role="alert"></span></label>
<label class="full">${h(c.form.msg)}<textarea name="msg" rows="3" data-want="${h(t.preMods)}" data-plan="${h(t.prePlan)}" data-label="${h(c.form.msg)}"></textarea><span class="err" role="alert"></span></label>
<div class="full"><input class="vh" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn">${h(c.form.send)}</button><p class="hint">${h(site.leadUrl ? c.form.notePost : c.form.note)}</p><p id="ok" role="status" tabindex="-1" hidden></p><p id="sent" role="status" hidden>${h(c.form.done)} <a href="mailto:${site.email}">${site.email}</a></p></div>
</form></div></section>`
  };
};
const ico = m => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${m.icon}"/></svg>`;
const by = k => modules.find(m => m.k === k);
const logoOf = (x, root, i) => x.logo ? `<img src="${root}assets/logos/${x.logo}" alt="" class="lg-${x.k}">` : ico(by(x.m));
const band = (t, home, one = '') => `<section class="band"><div class="wrap"><div><h2>${h(t.bandT)}</h2><p>${h(t.bandP)}</p></div><p class="acts"><a class="btn light" href="${home}#contact"${one ? ` data-one="${h(one)}"` : ''}>${h(t.pickNone)}</a><a class="tel" href="tel:${tel}">${site.phone}</a></p></div></section>`;

const video = (c, root, k, t, label, solo) => `<div class="vid"><video ${solo ? 'loop ' : ''}muted playsinline controls preload="none" width="1280" height="800" poster="${root}assets/vid/${k}-${c.lang}.webp" src="${root}assets/vid/${k}-${c.lang}.mp4" aria-label="${h(label)}"></video><button type="button" class="vp" hidden data-play="${h(t.clip.play)}" data-pause="${h(t.clip.pause)}">${h(t.clip.play)}</button></div>`;
const clipsBlock = (c, root, t) => { const i = L(c);
  return `<section class="section clips" id="screens"><div class="wrap"><h2>${h(t.clip.h)}</h2><p class="sub">${h(t.clip.p)}</p><div class="cl" data-base="${root}assets/vid/" data-lang="${c.lang}">
${video(c, root, clips[0][0], t, clips[0][2][i])}<ol>${clips.map(([k, m, a, b], j) => `<li style="--c:${by(m).c}"><button type="button" data-clip="${k}" aria-pressed="${!j}">${ico(by(m))}<span><b>${h(a[i])}</b><small>${h(b[i])}</small></span><i></i></button></li>`).join('')}</ol></div></div></section>`; };
const gallery = (c, root, t, ks) => { const i = L(c); return `<ul class="gal${ks.length === 1 ? ' one' : ''}">${ks.map(k => `<li><a href="${root}assets/img/${k}-${c.lang}.webp" data-zoom="${h(t.clip.close)}"><img loading="lazy" width="1600" height="${k === 'portal' ? 1000 : ['ticket', 'visits', 'invoices', 'deals', 'calendar', 'analytics'].includes(k) ? 996 : 1000}" src="${root}assets/img/${k}-${c.lang}.webp" alt="${h(caps[k][i])}"></a><p>${h(caps[k][i])}</p></li>`).join('')}</ul>`; };

const code = s => `<pre tabindex="0"><code>${h(s)}</code></pre>`;
const devBlock = (t, link) => { const d = t.dev; return `<section class="section devs" id="api"><div class="wrap"><h2>${h(d.h)}</h2><p class="sub">${h(d.p)}</p><div class="duo2"><div><h3>${h(d.hook)}</h3><p>${h(d.hookP)}</p>${code(`curl -X POST https://helpdesk.example.com/api/webhooks/v1/TOKEN \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "${d.code}",
    "description": "${d.body}"
  }'`)}</div><div><h3>${h(d.api)}</h3><p>${h(d.apiP)}</p>${code(`curl https://helpdesk.example.com/api/v1/tickets \\
  -H "Authorization: Bearer TOKEN" \\
  -H "Accept: application/json"`)}</div></div>${link ? `<p class="more"><a href="${link}">${h(d.more)}</a></p>` : ''}</div></section>`; };
const triage = (t, link) => { const d = t.tri; return `<section class="section triage" id="zabbix"><div class="wrap"><h2>${h(d.h)}</h2><p class="sub">${h(d.p)}</p><ul><li class="th" aria-hidden="true"><span>${h(d.al)}</span><span>${h(d.hist)}</span><span>${h(d.act)}</span></li>${d.rows.map(([a, b, x, k]) => `<li><b>${h(a)}</b><span>${h(b)}</span><span class="do ${k}">${h(x)}</span></li>`).join('')}</ul><p class="fine">${h(d.note)}</p>${link ? `<p class="more"><a href="${link}">${h(d.more)}</a></p>` : ''}</div></section>`; };
const appBlock = t => `<section class="section appsec" id="app"><div class="wrap"><div><p class="dev">${h(t.app.st)}</p><h2>${h(t.app.h)}</h2><p class="sub">${h(t.app.p)}</p><ul>${t.app.f.map(x => `<li>${h(x)}</li>`).join('')}</ul><p class="fine">${h(t.app.now)}</p></div>${art('app')}</div></section>`;

const priceOf = (m, t) => { const k = m.sub || m.k; return k in addons ? `${t.add1}: ${addons[k]} ${k === 'fleet' ? `${t.price.flat}, ${t.upTo}` : t.price.per}` : t.from; };
const pains = (t, i) => `<section class="section pain"><div class="wrap"><h2>${h(t.pain.h)}</h2><ul><li class="th" aria-hidden="true"><span>${h(t.pain.now)}</span><span>${h(t.pain.then)}</span></li>${['tickets', 'portal', 'visits', 'bank', 'deals', 'fleet'].map(k => fresh.find(x => x[0] === k)).map(([, m, , q, a, b]) => `<li style="--c:${by(m).c}"><p class="q">${h(q[i])}</p><a href="modules/${m}/">${ico(by(m))}<span><b>${h(a[i])}</b><small>${h(b[i])}</small></span></a></li>`).join('')}</ul></div></section>`;
const lossBlock = t => { const x = t.loss, s = (k, l, a) => `<label class="usr"><span>${h(l)}</span><b data-o="${k}"></b><input type="range" name="${k}" ${a}></label>`, pl = plans.filter(p => ['business', 'unlimited'].includes(p.k)).map(p => ({ name: p.name, price: p.price, flat: p.flat }));
  return `<section class="section loss" id="loss" data-plans="${esc(JSON.stringify(pl))}" data-min="${billing.min}" data-u="${esc(JSON.stringify([x.min, x.cur, x.hrs]))}"><div class="wrap"><div><h2>${h(x.h)}</h2><p class="sub">${h(x.p)}</p><div class="pin">${s('n', x.n, 'min="2" max="60" value="10"')}${s('m', x.m, 'min="5" max="90" step="5" value="20"')}${s('s', x.s, 'min="1000" max="6000" step="100" value="2000"')}</div></div>
<div class="bill" aria-live="polite"><p>${h(x.out)}</p><b class="big1"></b><p class="hrs1"></p><i class="b1"></i><p class="vs">${h(x.sys)}, <span class="pn"></span></p><b class="big2"></b><i class="b2"></i><p class="acts"><a class="btn light" href="#contact">${h(x.cta)}</a></p></div><p class="fine">${h(x.fine)}</p></div></section>`; };
const homePlans = (t, i) => `<section class="section hplans" id="prices"><div class="wrap"><h2>${h(t.plansT)}</h2><p class="sub">${h(t.plansP)}</p><ul>${plans.map(p => `<li><h3>${p.name}</h3><p class="pr"><b>${p.price.toLocaleString('en-US').replace(/,/g, '\u00a0')}</b> ${h(p.flat ? t.price.flat : t.price.per)}</p><p>${h(p.p[i])}</p></li>`).join('')}</ul><p class="acts"><a class="btn" href="pricing/">${h(t.plansAll)}</a><a href="#contact">${h(t.pickNone)}</a></p><p class="fine">${h(t.price.fine)}</p></div></section>`;
const startFaq = t => `<section class="section start"><div class="wrap"><h2>${h(t.start.h)}</h2><ol>${t.start.s.map(([a, b]) => `<li><h3>${h(a)}</h3><p>${h(b)}</p></li>`).join('')}</ol></div></section>
<section class="section faq"><div class="wrap"><h2>${h(t.faq.h)}</h2><div>${t.faq.q.map(([a, b], j) => `<details${j ? '' : ' open'}><summary>${h(a)}</summary><p>${h(b)}</p></details>`).join('')}</div></div></section>`;

const homeBody = (c, root) => {
  const i = L(c), t = tr(ui, i), p = parts(c, root), M = tr(modules, i), D = { t, raw: ui, i, h, root, M, ints: tr(integrations, i) };
  return `
<section class="hero"><div class="wrap"><div><h1>${h(t.h1)}</h1><p class="lead">${h(t.lead)}</p>
<p class="acts"><a class="btn light" href="#contact">${h(t.pickNone)}</a><a href="pricing/">${h(t.seePrice)}</a></p><p class="fine">${h(t.heroFine)}</p></div>${video(c, root, 'tickets', t, clips[0][2][i], 1)}</div>${street}</section>
${pains(t, i)}
${clipsBlock(c, root, t)}
${lossBlock(t)}
<section class="section" id="modules"><div class="wrap"><h2>${h(t.modT)}</h2><p class="sub">${h(t.modP)}</p>
<div class="tiles">${['tickets', 'finance', 'visits', 'fleet', 'hr', 'crm', 'sms', 'reports', 'act', 'mcp'].map(k => { const m = M[modules.indexOf(by(k))]; return `<a class="tile t-${k}" style="--c:${m.c}" href="modules/${k}/">${ico(m)}<h3>${h(m.name)}</h3><p>${h(m.h)}</p></a>`; }).join('')}</div>
<p class="more"><a href="modules/">${h(t.modAll)}</a></p></div></section>
<section class="boardsec"><div class="wrap"><h2>${h(t.boardT)}</h2><p class="sub">${h(t.boardP)}</p>${boardDemo(D)}</div></section>
<section class="logos"><div class="wrap"><h2>${h(t.logosT)}</h2><ul>${integrations.filter(x => x.top).map(x => `<li><a href="integrations/${x.k}/">${logoOf(x, root, i)}<span>${h(x.name[i])}</span></a>${x.ready ? '' : `<small>${h(t.ask)}</small>`}</li>`).join('')}</ul><p class="more"><a href="integrations/">${h(t.logosAll)}</a></p></div></section>
${homePlans(t, i)}
${startFaq(t)}
${p.contact}`;
};

const customBlock = ({ t, h, root }) => `<section class="section" id="customize"><div class="wrap cust"><div><h2>${h(t.custT)}</h2><p class="sub">${h(t.custP)}</p></div>
<div id="custom"><fieldset class="opts"><legend>${h(t.custPick)}</legend>${t.cust.opts.map((o, j) => `<label><input type="checkbox" value="${o[0]}"${j ? '' : ' checked'}><span>${h(o[1])}</span></label>`).join('')}</fieldset>
<fieldset class="hues"><legend>${h(t.cust.brand)}</legend>${['#1c3252', '#0f766e', '#7c3aed', '#be185d'].map((x, j) => `<label style="--c:${x}"><input type="radio" name="hue" value="${x}" aria-label="${h(t.cust.brand)} ${j + 1}"${j ? '' : ' checked'}><i></i></label>`).join('')}</fieldset>
<article class="tcard" style="--m:#1c3252" aria-live="polite"><header>${h(t.cust.logo)}</header><h3>${h(t.cust.title)}</h3><dl>${t.cust.base.map(([a, b]) => `<div><dt>${h(a)}</dt><dd>${h(b)}</dd></div>`).join('')}${t.cust.opts.map((o, j) => `<div data-f="${o[0]}"${j ? ' hidden' : ''}><dt>${h(o[2])}</dt><dd>${h(o[3])}</dd></div>`).join('')}</dl></article></div></div></section>`;

const modulesBody = (c, root) => {
  const i = L(c), t = tr(ui, i), M = tr(modules, i);
  return `<section class="section lead-s"><div class="wrap"><h1>${h(t.mods.h)}</h1><p class="lead">${h(t.mods.p)}</p>
<ul class="mlist">${M.map(m => `<li style="--c:${m.c}"><a href="${m.k}/">${ico(m)}<div><h2>${h(m.name)}</h2><p>${h(m.h)}</p>${m.core ? `<small>${h(t.core)}</small>` : ''}</div></a><ul>${m.f.slice(0, 4).map(f => `<li>${h(f[0])}</li>`).join('')}</ul></li>`).join('')}</ul></div></section>${customBlock({ t, h, root })}${band(t, '../')}`;
};

const moduleBody = (c, root, k) => {
  const i = L(c), t = tr(ui, i), M = tr(modules, i), n = modules.findIndex(m => m.k === k), m = M[n], nx = M[(n + 1) % M.length], ints = modules[n].int.map(q => integrations.find(x => x.k === q));
  const D = { t, raw: ui, i, h, root, M, ints: tr(integrations, i) };
  const demo = m.demo === 'sides' ? parts(c, root).sides : m.demo ? `<div class="wrap">${['act', 'reports', 'mcp', 'route', 'fleet', 'finance', 'sms', 'hr', 'crm'].includes(m.demo) ? `<h2>${h(t.tryT)}</h2>` : ''}${demos[m.demo](D)}<p class="fine">${h(t.demoNote)}</p></div>` : '';
  const related = k === 'finance' ? ['act', 'reports'] : k === 'act' ? ['finance', 'reports'] : k === 'visits' ? ['fleet'] : k === 'fleet' ? ['visits'] : k === 'ai' ? ['mcp'] : k === 'mcp' ? ['ai'] : k === 'reports' ? ['act', 'analytics'] : [];
  return `<div style="--m:${m.c}"><section class="mhead"><div class="wrap"><div><p class="crumb"><a href="../">${h(t.mods.h)}</a></p><div class="mt">${ico(m)}<p>${h(m.name)}</p></div><h1>${h(m.h)}</h1><p class="lead">${h(m.p)}</p><a class="btn light" href="../../#contact" data-one="${h(m.name)}">${h(t.pickNone)}</a><p class="mprice"><a href="../../pricing/">${h(priceOf(modules[n], t))}</a></p></div>${art(k)}</div></section>
${media[k]?.[0] ? `<section class="section onec"><div class="wrap"><h2>${h(t.clip.one)}</h2><p class="sub">${h(clips.find(x => x[0] === media[k][0])[3][i])}</p>${video(c, root, media[k][0], t, clips.find(x => x[0] === media[k][0])[2][i], 1)}</div></section>` : ''}
${demo ? `<section class="${m.demo === 'sides' ? 'sidesec' : 'section tint'}">${demo}</section>` : ''}
<section class="section"><div class="wrap"><h2>${h(t.what)}</h2><dl class="feats">${m.f.map(([a, b]) => `<div><dt>${h(a)}</dt><dd>${h(b)}</dd></div>`).join('')}</dl>${related.length ? `<p class="rel">${related.map(r => { const q = M[modules.indexOf(by(r))]; return `<a href="../${r}/" style="--c:${q.c}">${ico(q)}${h(q.name)}</a>`; }).join('')}</p>` : ''}</div></section>
${media[k] ? `<section class="shotsec"><div class="wrap"><h2>${h(t.clip.real)}</h2>${gallery(c, root, t, media[k].slice(1))}</div></section>` : ''}
${ints.length ? `<section class="section intsec"><div class="wrap"><h2>${h(t.intT)}</h2><ul class="intl">${ints.map(x => `<li><div class="lg">${logoOf(x, root, i)}</div><p><a href="../../integrations/${x.k}/"><b>${h(x.name[i])}</b></a>${h(x.p[i])}${x.ready ? '' : ` <mark>${h(t.ask)}</mark>`}</p></li>`).join('')}</ul></div></section>` : ''}
<section class="extra"><div class="wrap"><div><h2>${h(t.xT)}</h2><p class="sub">${h(t.xP)}</p><p class="more"><a href="../../#contact" data-one="${h(m.name)}">${h(t.xCta)}</a></p></div><ul>${m.x.map(x => `<li>${h(x)}</li>`).join('')}</ul></div></section></div>
${band(t, '../../', m.name)}
<a class="nextm" style="--c:${nx.c}" href="../${nx.k}/"><span class="wrap"><small>${h(t.next)}</small><b>${h(nx.name)}</b><span>${h(nx.h)}</span></span></a>`;
};

const card = (x, root, i, t, href) => `<li data-cat="${x.cat}" data-find="${h([...x.name, ...x.p, ...by(x.m).name, ...cats.find(q => q[0] === x.cat)[1]].join(' ').toLowerCase())}"><a href="${href}${x.k}/"><div class="lg">${logoOf(x, root, i)}</div><h3>${h(x.name[i])}</h3><p>${h(x.p[i])}</p>${x.ready ? '' : `<mark>${h(t.ask)}</mark>`}</a></li>`;

const intsBody = (c, root) => {
  const i = L(c), t = tr(ui, i), I = t.ints;
  return `<section class="section lead-s"><div class="wrap"><h1>${h(I.h)}</h1><p class="lead">${h(I.p)}</p>
<div class="find"><label><span class="vh">${h(I.findL)}</span><input type="search" id="find" placeholder="${h(I.find)}" autocomplete="off"></label><p id="found" role="status" data-w="${h(I.count)}">${integrations.length} ${h(I.count)}</p></div>
<div class="cat"><div class="cats" role="group" aria-label="${h(I.cat)}"><button type="button" data-c="" aria-pressed="true">${h(I.all)} <small>${integrations.length}</small></button>${cats.map(([k, n]) => `<button type="button" data-c="${k}" aria-pressed="false">${h(n[i])} <small>${integrations.filter(x => x.cat === k).length}</small></button>`).join('')}</div>
<div>${cats.map(([k, n]) => `<section class="cg" data-g="${k}"><h2>${h(n[i])}</h2><ul class="ints">${integrations.filter(x => x.cat === k).map(x => card(x, root, i, t, '')).join('')}</ul></section>`).join('')}<p id="nofind" hidden>${h(I.none)} <a href="../#contact">${h(t.xCta)}</a></p><p class="fine">${h(I.note)}</p></div></div></div></section>
<section class="extra" style="--m:var(--navy)"><div class="wrap"><div><h2>${h(I.miss)}</h2></div><div><p>${h(I.missP)}</p><p class="more"><a href="../#contact">${h(t.xCta)}</a></p></div></div></section>`;
};

const intBody = (c, root, k) => {
  const i = L(c), t = tr(ui, i), I = t.ints, x = integrations.find(q => q.k === k), m = by(x.m), more = integrations.filter(q => q.cat === x.cat && q.k !== k).slice(0, 3);
  return `<div style="--m:${m.c}"><section class="section lead-s ih"><div class="wrap"><p class="crumb"><a href="../">${h(I.h)}</a></p><div class="lg big">${logoOf(x, root, i)}</div><h1>${h(x.name[i])}</h1><p class="lead">${h(x.p[i])}</p>
<dl class="facts"><div><dt>${h(I.state)}</dt><dd><span class="${x.ready ? 'ok' : 'ask'}">${h(x.ready ? t.ready : t.ask)}</span></dd></div><div><dt>${h(I.cat)}</dt><dd>${h(cats.find(q => q[0] === x.cat)[1][i])}</dd></div><div><dt>${h(I.mod)}</dt><dd><a href="../../modules/${x.m}/">${h(m.name[i])}</a></dd></div></dl></div></section>
<section class="idet"><div class="wrap two"><div><h2>${h(I.does)}</h2><ul class="ticks">${x.does.map(d => `<li>${h(d[i])}</li>`).join('')}</ul></div><div><h2>${h(x.ready ? I.how : I.how0)}</h2><ol class="how2">${x.steps.map(d => `<li>${h(d[i])}</li>`).join('')}</ol>${x.note ? `<p class="fine">${h(x.note[i])}</p>` : ''}</div></div></section>
${x.triage ? triage(t) : ''}${x.k === 'api' ? devBlock(t) : ''}${x.hook ? `<section class="section tint"><div class="wrap"><h2>${h(t.hook.t)}</h2>${hookDemo({ t, h, src: x.name[i] })}<p class="fine">${h(t.demoNote)}</p></div></section>` : ''}
${more.length ? `<section class="section"><div class="wrap"><h2>${h(I.more)}</h2><ul class="ints">${more.map(q => card(q, root, i, t, '../')).join('')}</ul></div></section>` : ''}</div>${band(t, '../../', x.name[i])}`;
};

const priceBody = (c, root) => {
  const i = L(c), t = tr(ui, i), P = t.price, M = tr(modules, i), n = x => x.toLocaleString('en-US').replace(/,/g, '\u00a0');
  const J = { ...Object.fromEntries(['ppl', 'car', 'plus', 'none', 'carx', 'mon', 'per', 'flat'].map(k => [k, P[k]])), plans: plans.map(({ name, price, flat, inc }) => ({ name, price, flat, inc })), addons, billing };
  const fixed = m => !(m.k in addons), shown = M.filter(m => !m.sub);
  return `<section class="section lead-s"><div class="wrap"><h1>${h(P.h)}</h1><p class="lead">${h(P.p)}</p>
<fieldset class="seg term"><legend class="vh">${h(P.yr)}</legend>${['yr', 'mo'].map((k, j) => `<label><input type="radio" name="term" value="${k}"${j ? '' : ' checked'}><span>${h(P[k])}</span></label>`).join('')}</fieldset>
<div class="plans">${plans.map(p => `<article class="plan"><h2>${p.name}</h2><p>${h(p.p[i])}</p><p class="pr"><b data-price="${p.price}">${n(p.price)}</b> <span>${h(p.flat ? P.flat : P.per)}</span></p><ul class="ticks">${shown.filter(m => p.flat ? m.k in addons : p.k === 'start' ? ['tickets', 'chat', 'calendar', 'reports', 'files', 'docs', 'mcp'].includes(m.k) : p.inc.includes(m.k) && !plans[plans.indexOf(p) - 1].inc.includes(m.k)).map(m => `<li>${h(m.name)}</li>`).join('')}</ul><a class="btn" href="../#contact" data-plan="${p.name}">${h(P.cta)}</a></article>`).join('')}</div><p class="fine">${h(P.fine)}</p>
<h2 class="cmpT">${h(P.calc)}</h2><div id="pricer"><script type="application/json">${JSON.stringify(J).replace(/</g, '\\u003c')}</script><div class="pin">
<label class="usr"><span>${h(P.users)}</span><b class="n"></b><input type="range" name="users" min="1" max="60" value="10"></label>
<fieldset class="opts"><legend>${h(P.need)}</legend>${M.filter(m => m.k in addons).map(m => `<label style="--c:${m.c}"><input type="checkbox" value="${m.k}" data-name="${h(m.name)}"${['visits', 'crm'].includes(m.k) ? ' checked' : ''}><span>${h(m.name)}</span></label>`).join('')}</fieldset>
<label class="usr cars" hidden><span>${h(P.cars)}</span><b class="cn"></b><input type="range" name="cars" min="1" max="60" value="8"></label></div>
<div class="res" aria-live="polite"><p>${h(P.fit)}</p><b class="rn"></b><p class="rt"></p><p class="rx"></p><p class="rp">${h(P.person)}: <span></span></p><ol class="bars4"></ol></div></div>
<h2 class="cmpT">${h(P.modT)}</h2><p class="sub">${h(P.modP)}</p><ul class="adds">${M.filter(m => m.k in addons).sort((a, b) => addons[b.k] - addons[a.k]).map(m => `<li style="--c:${m.c}"><a href="../modules/${m.k}/">${ico(m)}<span>${h(m.name)}</span></a><p><b data-price="${addons[m.k]}">${addons[m.k]}</b> ${h(m.k === 'fleet' ? P.flat : P.per)}</p>${m.k === 'fleet' ? `<small>${h(P.fleetN)}. ${h(P.gpsN)}.</small>` : m.k === 'sms' ? `<small>${h(P.smsN)}.</small>` : ''}</li>`).join('')}</ul>
<h2 class="cmpT">${h(P.cmp)}</h2><div class="scroll" tabindex="0"><table class="cmp"><thead><tr><th scope="col">${h(P.module)}</th>${plans.map(p => `<th scope="col">${p.name}</th>`).join('')}</tr></thead><tbody>${M.map(m => { const q = m.sub || m.k; return `<tr><th scope="row"><a href="../modules/${m.k}/">${h(m.name)}</a></th>${plans.map(p => fixed({ k: q }) || p.inc.includes(q) ? `<td class="y">${h(P.incl)}</td>` : `<td>+${addons[q]}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div><p class="fine">${h(P.custom)}</p></div></section>${band(t, '../')}`;
};

const platBody = (c, root) => { const t = tr(ui, L(c)); return `<section class="section lead-s plat"><div class="wrap"><h1>${h(t.plat.h)}</h1><p class="lead">${h(t.plat.p)}</p></div></section>${parts(c, root).support}${appBlock(t)}${parts(c, root).portals}${band(t, '../')}`; };

const secBody = (c, root) => { const t = tr(ui, L(c)), S = t.sec; const cats = Object.fromEntries(ui.sec.cats.map(([k, n]) => [k, n[L(c)]]));
  const row = ([k, x, ip, at]) => `<li data-k="${k}"><span class="k">${h(cats[k])}</span><b>${h(x)}</b><code>${ip}</code><time>${at}</time></li>`, one = x => Array.isArray(x) ? x[L(c)] : x;
  return `<section class="section lead-s"><div class="wrap"><h1>${h(S.h)}</h1><p class="lead">${h(S.p)}</p></div></section>
<section class="section tint watch" id="watch" data-now="${h(S.now)}"><div class="wrap"><div><h2>${h(S.feedT)}</h2><p class="sub">${h(S.feedP)}</p>
<h3>${h(S.tryT)}</h3><div class="who">${ui.sec.go.map(([k, n, x, ip, cat]) => `<button type="button" data-cat="${cat}" data-kind="${h(cats[cat])}" data-text="${h(one(x))}" data-ip="${ip}">${h(one(n))}</button>`).join('')}</div><p class="fine">${h(S.rule)}</p></div>
<div class="feed"><div class="fl2" role="group" aria-label="${h(S.filt)}">${ui.sec.cats.map(([k, n], j) => `<button type="button" data-f="${k}" aria-pressed="${!j}">${h(one(n))}</button>`).join('')}</div><ol aria-live="polite">${ui.sec.rows.map(([k, x, ip, at]) => row([k, one(x), ip, at])).join('')}</ol></div></div></section>
<section class="section" style="--m:var(--navy)"><div class="wrap"><h2>${h(S.what)}</h2><dl class="feats">${ui.sec.f.map(([a, b]) => `<div><dt>${h(one(a))}</dt><dd>${h(one(b))}</dd></div>`).join('')}</dl></div></section>${band(t, '../')}`; };

const updatesBody = (c, root) => {
  const i = L(c), t = tr(ui, i), N = tr(newsText, i);
  return `<section class="section lead-s"><div class="wrap"><h1>${h(N.h)}</h1><p class="lead">${h(N.p)}</p>
<ul class="probs">${fresh.map(([k, m, , q]) => `<li style="--c:${by(m).c}"><a href="#new-${k}">${ico(by(m))}<span>${h(q[i])}</span></a></li>`).join('')}</ul></div></section>
${fresh.map(([k, m, v, , a, b]) => { const M = by(m); return `<section class="feat" id="new-${k}" style="--c:${M.c}"><div class="wrap"><div><p class="fmod">${ico(M)}${h(M.name[i])}</p><h2>${h(a[i])}</h2><p class="sub">${h(b[i])}</p><p class="acts"><a class="btn" href="../#contact" data-one="${h(M.name[i])}">${h(N.show)}</a><a href="../modules/${m}/">${h(N.mod)}</a></p></div>${v ? video(c, root, v, t, a[i], 1) : `<div class="shot"><a href="${root}assets/img/portal-${c.lang}.webp" data-zoom="${h(t.clip.close)}"><img loading="lazy" width="1600" height="1000" src="${root}assets/img/portal-${c.lang}.webp" alt="${h(caps.portal[i])}"></a></div>`}</div></section>`; }).join('')}
<section class="section"><div class="wrap"><h2>${h(N.also)}</h2><ul class="fresh3">${also.map(([m, a, b]) => `<li style="--c:${by(m).c}"><a href="../modules/${m}/">${ico(by(m))}<b>${h(a[i])}</b></a><p>${h(b[i])}</p></li>`).join('')}</ul></div></section>${band({ ...t, bandT: N.bandT, bandP: N.bandP }, '../')}`;
};

rmSync('docs', { recursive: true, force: true });
cpSync('src/assets', 'docs/assets', { recursive: true });
writeFileSync('docs/.nojekyll', '');
let count = 0;
for (const c of Object.values(content)) {
  const i = L(c), t = tr(ui, i), base = c.lang === 'ka' ? 'docs/' : 'docs/en/';
  const put = (path, title, desc, body) => {
    const home = '../'.repeat(path.split('/').length - 1) || './', root = (home === './' && c.lang === 'en' ? '' : home) + (c.lang === 'en' ? '../' : '');
    mkdirSync(base + path, { recursive: true }); count++;
    writeFileSync(`${base}${path}index.html`, page(c, { root, home, path, title, desc, body: body(c, root), current: path.split('/')[0] + '/' }));
  };
  put('', c.title, c.desc, homeBody);
  put('modules/', `${t.mods.h}: {name}`, t.mods.p, modulesBody);
  for (const m of modules) put(`modules/${m.k}/`, `${m.name[i]}: {name}`, m.p[i], (c, r) => moduleBody(c, r, m.k));
  put('integrations/', `${t.ints.h}: {name}`, t.ints.p, intsBody);
  for (const x of integrations) put(`integrations/${x.k}/`, `${x.name[i]}: {name}`, x.p[i], (c, r) => intBody(c, r, x.k));
  put('pricing/', `${t.price.h}: {name}`, t.price.p, priceBody);
  put('platform/', `${t.plat.h}: {name}`, t.plat.p, platBody);
  put('security/', `${ui.nav.find(x => x[0] === 'security/')[1][i]}: {name}`, t.sec.p, secBody);
  put('updates/', `${c.updatesPage}: {name}`, c.updatesLead, updatesBody);
  // the old history address leads to the merged page
  mkdirSync(base + 'history', { recursive: true });
  writeFileSync(`${base}history/index.html`, `<!doctype html><html lang="${c.lang}"><meta charset="utf-8"><title>${h(c.updatesPage)}</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=../updates/"><a href="../updates/">${h(c.updatesPage)}</a></html>`);
}
console.log('built', site.name, count, 'pages');
