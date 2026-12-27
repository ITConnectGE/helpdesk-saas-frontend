// node build.mjs  ->  writes the static site to docs/ (served by GitHub Pages)
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { content } from './src/content.mjs';
import { ui } from './src/ui.mjs';
import { modules, integrations, plans } from './src/modules.mjs';
import { demos, boardDemo } from './src/demos.mjs';
const site = JSON.parse(readFileSync('site.config.json', 'utf8'));
const updates = JSON.parse(readFileSync('src/updates.json', 'utf8'));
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
<link rel="stylesheet" href="${root}assets/site.css">
<script type="module" src="${root}assets/site.js"></script><script type="module" src="${root}assets/demos.js"></script>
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
<footer class="foot"><div class="wrap"><ul class="all">${modules.map(m => `<li><a href="${home}modules/${m.k}/">${h(m.name[L(c)])}</a></li>`).join('')}</ul><p>${h(c.footer)}</p><p><a href="${site.companyUrl}">${site.companyUrl.replace('https://', '')}</a></p></div></footer>
</body></html>`;
};

const news = (c, items) => `<ul class="news">${items.map(i => `<li data-mod="${i.module}"><b>${h(c.mods[i.module])}<small>${h(c.types[i.type])}</small></b><p>${h(i[c.lang])}</p></li>`).join('')}</ul>`;
const monthName = (c, m) => { const [y, n] = m.split('-'); return `${c.months[n - 1]} ${y}`; };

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
    updates: `<section class="section"><div class="wrap"><h2>${h(c.updatesTitle)}</h2><p class="sub">${monthName(c, updates[0].month)}</p>${news(c, updates[0].items.filter((x, i, a) => a.findIndex(y => y.module === x.module) === i).slice(0, 5))}
<p class="more"><a href="updates/">${h(c.updatesAll)}</a></p></div></section>`,
    contact: `<section class="section contact" id="contact"><div class="wrap"><div><h2>${h(c.contactTitle)}</h2><p class="sub">${h(c.contactLead)}</p>
<dl><div><dt>${h(c.phone)}</dt><dd><a href="tel:${tel}">${site.phone}</a></dd></div><div><dt>${h(c.email)}</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div><div><dt>${h(c.address)}</dt><dd>${h(c.addressVal)}</dd></div></dl></div>
<form novalidate data-to="${site.email}" data-subject="${h(c.form.subject)}: ${h(site.name)}" data-err="${h(c.form.err)}">
${[['name', 'name', 1], ['company', 'organization', 0]].map(([k, ac, r]) => `<label>${h(c.form[k])}<input name="${k}" data-label="${h(c.form[k])}" autocomplete="${ac}"${r ? ' required' : ''}><span class="err" role="alert"></span></label>`).join('')}
<label class="full">${h(c.form.contact)}<input name="contact" data-label="${h(c.form.contact)}" required><span class="err" role="alert"></span></label>
<label class="full">${h(c.form.msg)}<textarea name="msg" rows="5" data-want="${h(t.preMods)}" data-plan="${h(t.prePlan)}" data-label="${h(c.form.msg)}" required></textarea><span class="err" role="alert"></span></label>
<div class="full"><button class="btn">${h(c.form.send)}</button><p class="hint">${h(c.form.note)}</p><p id="sent" role="status" hidden>${h(c.form.done)} <a href="mailto:${site.email}">${site.email}</a></p></div>
</form></div></section>`
  };
};
const ico = m => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${m.icon}"/></svg>`;
const by = k => modules.find(m => m.k === k);
const logoOf = (x, root, i) => x.logo ? `<img src="${root}assets/logos/${x.logo}" alt="" class="lg-${x.k}">` : ico(by(x.m));
const band = (t, home, one = '') => `<section class="band"><div class="wrap"><div><h2>${h(t.bandT)}</h2><p>${h(t.bandP)}</p></div><a class="btn light" href="${home}#contact"${one ? ` data-one="${h(one)}"` : ''}>${h(t.pickNone)}</a></div></section>`;

const homeBody = (c, root) => {
  const i = L(c), t = tr(ui, i), p = parts(c, root), M = tr(modules, i), D = { t, raw: ui, i, h, root, M, ints: tr(integrations, i) };
  const pickable = ['tickets', 'visits', 'fleet', 'finance', 'hr', 'crm', 'sms', 'chat', 'reports', 'mcp'];
  return `
<section class="hero"><div class="wrap"><h1>${h(t.h1)}</h1><p class="lead">${h(t.lead)}</p>
<fieldset class="picks"><legend class="vh">${h(t.price.need)}</legend>${pickable.map(k => { const m = M[modules.indexOf(by(k))]; return `<label style="--c:${m.c}"><input type="checkbox" value="${k}" data-name="${h(m.name)}">${ico(m)}<span>${h(m.name)}</span></label>`; }).join('')}</fieldset>
<p class="acts"><a class="btn" id="pickcta" href="#contact" data-some="${h(t.pickCta)}" data-none="${h(t.pickNone)}">${h(t.pickNone)}</a></p></div></section>
<section class="boardsec"><div class="wrap"><div class="row"><h2>${h(t.boardT)}</h2><p class="sub">${h(t.boardP)}</p></div>${boardDemo(D)}</div></section>
<section class="logos"><div class="wrap"><h2>${h(t.logosT)}</h2><ul>${integrations.filter(x => x.logo).map(x => `<li><a href="modules/${x.m}/">${logoOf(x, root, i)}<span>${h(x.name[i])}</span></a>${x.ready ? '' : `<small>${h(t.ask)}</small>`}</li>`).join('')}</ul><p class="more"><a href="integrations/">${h(t.logosAll)}</a></p></div></section>
<section class="section" id="modules"><div class="wrap"><h2>${h(t.modT)}</h2><p class="sub">${h(t.modP)}</p>
<div class="tiles">${['tickets', 'finance', 'visits', 'fleet', 'hr', 'crm', 'sms', 'reports', 'act', 'mcp'].map(k => { const m = M[modules.indexOf(by(k))]; return `<a class="tile t-${k}" style="--c:${m.c}" href="modules/${k}/">${ico(m)}<h3>${h(m.name)}</h3><p>${h(m.h)}</p></a>`; }).join('')}</div>
<p class="more"><a href="modules/">${h(t.modAll)}</a></p></div></section>
<section class="section tint" style="--m:${by('fleet').c}"><div class="wrap"><h2>${h(t.spot)}</h2><p class="sub">${h(t.fleet.hint)}</p>${demos.fleet(D)}<p class="more"><a href="modules/fleet/">${h(by('fleet').name[i])}: ${h(t.more)}</a></p></div></section>
${customBlock(D)}
${p.screens}
${p.portals}
${p.updates}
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
  return `<div style="--m:${m.c}"><section class="mhead"><div class="wrap"><p class="crumb"><a href="../">${h(t.mods.h)}</a></p><div class="mt">${ico(m)}<p>${h(m.name)}</p></div><h1>${h(m.h)}</h1><p class="lead">${h(m.p)}</p><a class="btn light" href="../../#contact" data-one="${h(m.name)}">${h(t.pickNone)}</a></div></section>
${demo ? `<section class="${m.demo === 'sides' ? 'sidesec' : 'section tint'}">${demo}</section>` : ''}
<section class="section"><div class="wrap"><h2>${h(t.what)}</h2><dl class="feats">${m.f.map(([a, b]) => `<div><dt>${h(a)}</dt><dd>${h(b)}</dd></div>`).join('')}</dl>${related.length ? `<p class="rel">${related.map(r => { const q = M[modules.indexOf(by(r))]; return `<a href="../${r}/" style="--c:${q.c}">${ico(q)}${h(q.name)}</a>`; }).join('')}</p>` : ''}</div></section>
${m.shot ? `<section class="shotsec"><div class="wrap"><h2>${h(t.shotT)}</h2><div class="shot"><a href="${root}assets/img/${m.shot}-${c.lang}.webp"><img loading="lazy" width="1600" height="${m.shot === 'portal' ? 1000 : 996}" src="${root}assets/img/${m.shot}-${c.lang}.webp" alt="${h(m.name)}"></a></div></div></section>` : ''}
${ints.length ? `<section class="section intsec"><div class="wrap"><h2>${h(t.intT)}</h2><ul class="intl">${ints.map(x => `<li><div class="lg">${logoOf(x, root, i)}</div><p><b>${h(x.name[i])}</b>${h(x.p[i])}${x.ready ? '' : ` <mark>${h(t.ask)}</mark>`}</p></li>`).join('')}</ul></div></section>` : ''}
<section class="extra"><div class="wrap"><div><h2>${h(t.xT)}</h2><p class="sub">${h(t.xP)}</p><p class="more"><a href="../../#contact" data-one="${h(m.name)}">${h(t.xCta)}</a></p></div><ul>${m.x.map(x => `<li>${h(x)}</li>`).join('')}</ul></div></section></div>
<a class="nextm" style="--c:${nx.c}" href="../${nx.k}/"><span class="wrap"><small>${h(t.next)}</small><b>${h(nx.name)}</b><span>${h(nx.h)}</span></span></a>`;
};

const intsBody = (c, root) => {
  const i = L(c), t = tr(ui, i);
  return `<section class="section lead-s"><div class="wrap"><h1>${h(t.ints.h)}</h1><p class="lead">${h(t.ints.p)}</p>
<ul class="ints">${integrations.map(x => `<li><div class="lg">${logoOf(x, root, i)}</div><h2>${h(x.name[i])}</h2><p>${h(x.p[i])}</p><p class="st"><span class="${x.ready ? 'ok' : 'ask'}">${h(x.ready ? t.ready : t.ask)}</span><a href="../modules/${x.m}/">${h(by(x.m).name[i])}</a></p></li>`).join('')}</ul><p class="fine">${h(t.ints.note)}</p></div></section>
<section class="extra" style="--m:var(--navy)"><div class="wrap"><div><h2>${h(t.ints.miss)}</h2></div><div><p>${h(t.ints.missP)}</p><p class="more"><a href="../#contact">${h(t.xCta)}</a></p></div></div></section>`;
};

const priceBody = (c, root) => {
  const i = L(c), t = tr(ui, i), P = t.price, M = tr(modules, i).filter(m => !m.sub), free = ['docs', 'games'];
  const always = m => m.core || free.includes(m.k), n = x => x.toLocaleString('en-US').replace(/,/g, '\u00a0');
  const json = { ppl: P.ppl, extra: P.extra, none: P.none, plans: plans.map(p => ({ name: p.name, users: p.users, inc: p.inc })) };
  return `<section class="section lead-s"><div class="wrap"><h1>${h(P.h)}</h1><p class="lead">${h(P.p)}</p>
<div id="pricer"><script type="application/json">${JSON.stringify(json).replace(/</g, '\\u003c')}</script>
<div><label class="usr"><span>${h(P.users)}</span><b class="n"></b><input type="range" min="1" max="60" value="8"></label></div>
<fieldset class="opts"><legend>${h(P.need)}</legend>${M.filter(m => !always(m)).map(m => `<label style="--c:${m.c}"><input type="checkbox" value="${m.k}" data-name="${h(m.name)}"><span>${h(m.name)}</span></label>`).join('')}</fieldset>
<p class="res" aria-live="polite">${h(P.fit)}: <b></b> <span></span></p></div>
<div class="plans">${plans.map(p => `<article class="plan"><h2>${p.name}</h2><p>${h(p.p[i])}</p><p class="pr">${site.showPrices ? `<b>${p.price}</b> ${h(P.mon)}` : h(P.onreq)}</p><ul><li>${p.users ? (i ? `${P.up} ${p.users} ${P.usersL}` : `${p.users}-${P.up} ${P.usersL}`) : `${P.unl} ${P.usersL}`}</li><li>${p.tickets ? `${n(p.tickets)} ${P.tick}` : `${P.unl} ${P.tick}`}</li><li>${p.gb} ${P.stor}</li></ul><a class="btn" href="../#contact" data-plan="${p.name}">${h(P.cta)}</a></article>`).join('')}</div>
<h2 class="cmpT">${h(P.cmp)}</h2><div class="scroll" tabindex="0"><table class="cmp"><thead><tr><th scope="col">${h(P.module)}</th>${plans.map(p => `<th scope="col">${p.name}</th>`).join('')}</tr></thead><tbody>${M.map(m => `<tr><th scope="row"><a href="../modules/${m.k}/">${h(m.name)}</a></th>${plans.map(p => always(m) || p.inc.includes(m.k) ? `<td class="y">${h(P.incl)}</td>` : `<td>${h(m.k === 'fleet' ? t.arr : P.add)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="fine">${h(P.custom)}</p></div></section>${band(t, '../')}`;
};

const platBody = (c, root) => { const t = tr(ui, L(c)); return `<section class="section lead-s plat"><div class="wrap"><h1>${h(t.plat.h)}</h1><p class="lead">${h(t.plat.p)}</p></div></section>${parts(c, root).support}${band(t, '../')}`; };

const updatesBody = c => {
  const mods = [...new Set(updates.flatMap(m => m.items.map(i => i.module)))].sort((a, b) => c.mods[a].localeCompare(c.mods[b], c.lang));
  return `<section class="section"><div class="wrap"><h1>${h(c.updatesPage)}</h1><p class="sub">${h(c.updatesLead)}</p>
<p class="pick"><label for="mod">${h(c.filter)}</label><select id="mod"><option value="">${h(c.all)}</option>${mods.map(m => `<option value="${m}">${h(c.mods[m])}</option>`).join('')}</select></p><p id="none" hidden>${h(c.emptyFilter)}</p>
${updates.filter(m => m.items.length).map(m => `<section class="month"><h2>${monthName(c, m.month)}</h2>${news(c, m.items)}</section>`).join('')}</div></section>`;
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
  put('pricing/', `${t.price.h}: {name}`, t.price.p, priceBody);
  put('platform/', `${t.plat.h}: {name}`, t.plat.p, platBody);
  put('updates/', `${c.updatesPage}: {name}`, c.updatesLead, updatesBody);
}
console.log('built', site.name, count, 'pages');
