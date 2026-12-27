// node build.mjs  ->  writes the static site to docs/ (served by GitHub Pages)
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { content } from './src/content.mjs';
const site = JSON.parse(readFileSync('site.config.json', 'utf8'));
const updates = JSON.parse(readFileSync('src/updates.json', 'utf8'));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const h = s => esc(String(s).replaceAll('{name}', site.name).replaceAll('{company}', site.company));
const list = a => `<ul class="ticks">${a.map(x => `<li>${h(x)}</li>`).join('')}</ul>`;
const dl = a => `<dl>${a.map(([t, d]) => `<div><dt>${h(t)}</dt><dd>${h(d)}</dd></div>`).join('')}</dl>`;
const tel = site.phone.replace(/\s/g, '');
const logo = `<svg viewBox="0 0 26 26" aria-hidden="true"><path fill="#2185d0" d="M4 3h9v20H4a3 3 0 0 1-3-3v-4a3 3 0 0 0 0-6V6a3 3 0 0 1 3-3z"/><path fill="#1c3252" d="M14 3h8a3 3 0 0 1 3 3v4a3 3 0 0 0 0 6v4a3 3 0 0 1-3 3h-8z"/></svg>`;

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
<script type="module" src="${root}assets/site.js"></script>
</head>
<body>
<a class="skip" href="#main">${h(c.skip)}</a>
<header class="top"><div class="wrap">
<a class="brand" href="${home}">${logo}${h(site.name)}</a>
<button class="burger" type="button" aria-expanded="false">${h(c.menu)}</button>
<nav class="nav">${c.nav.map(([u, t]) => `<a href="${home}${u}"${u === current ? ' aria-current="page"' : ''}>${h(t)}</a>`).join('')}</nav>
<a class="lang" href="${other || './'}" lang="${c.other}" hreflang="${c.other}" aria-label="${h(c.otherLabel)}">${c.otherShort}</a>
<a class="btn" href="${home}#contact">${h(c.cta)}</a>
</div></header>
<main id="main">${body}</main>
<footer class="foot"><div class="wrap"><p>${h(c.footer)}</p><p><a href="${site.companyUrl}">${site.companyUrl.replace('https://', '')}</a></p></div></footer>
</body></html>`;
};

const news = (c, items) => `<ul class="news">${items.map(i => `<li data-mod="${i.module}"><b>${h(c.mods[i.module])}<small>${h(c.types[i.type])}</small></b><p>${h(i[c.lang])}</p></li>`).join('')}</ul>`;
const monthName = (c, m) => { const [y, n] = m.split('-'); return `${c.months[n - 1]} ${y}`; };

const homeBody = (c, root) => {
  const d = c.demo, img = (n, alt, w = 1600, ht = 996, lazy = true) => `<img src="${root}assets/img/${n}-${c.lang}.webp" width="${w}" height="${ht}" alt="${h(alt)}"${lazy ? ' loading="lazy"' : ''}>`;
  const log = (a, staff) => `<ol class="log">${a.map(([k, t, x], i) => {
    const at = staff ? [0, 1, 2, 3, 4][i] : i;
    const cls = k === 'me' ? 'bubble me' : k === 'them' ? 'bubble' : k;
    return `<li class="${cls}" data-at="${at}"${at > 2 ? ' hidden' : ''}><time>${t}</time><p>${h(x)}</p>${k === 'note' ? `<small>${h(d.noteTag)}</small>` : ''}</li>`;
  }).join('')}</ol>`;
  return `
<section class="hero"><div class="wrap">
<h1>${h(c.h1)}</h1><p class="lead">${h(c.lead)}</p>
<p class="acts"><a class="btn" href="#contact">${h(c.cta)}</a><a href="#screens">${h(c.see)}</a></p>
</div>
<div class="both" data-statuses="${esc(JSON.stringify(d.statuses))}" data-who="${esc(JSON.stringify([d.none, d.who]))}">
<div class="both-head"><div class="wrap"><h2>${h(d.title)}</h2><p>${h(d.hint)}</p>
<ol class="steps">${d.steps.map((s, i) => `<li${i <= 2 ? ' class="past"' : ''}><button type="button"${i === 2 ? ' aria-current="step"' : ''}>${h(s)}</button></li>`).join('')}</ol></div></div>
<div class="wrap sides">
<div class="side c"><h3>${h(d.client)}</h3><p class="subj">${h(d.subject)}</p>
<dl class="meta"><div><dt>${h(d.status)}:</dt><dd data-status>${h(d.statuses[2])}</dd></div></dl>${log(d.clientLog)}</div>
<div class="side s"><h3>${h(d.staff)}</h3><p class="subj">${h(d.clientWho)}</p>
<dl class="meta"><div><dt>${h(d.status)}:</dt><dd data-status>${h(d.statuses[2])}</dd></div><div><dt>${h(d.priority)}:</dt><dd>${h(d.high)}</dd></div><div><dt>${h(d.assignee)}:</dt><dd data-who-cell>${h(d.who)}</dd></div></dl>${log(d.staffLog, true)}</div>
</div></div></section>

<section class="section" id="screens"><div class="wrap"><h2>${h(c.screensTitle)}</h2><p class="sub">${h(c.screensLead)}</p>
<div class="tour"><div class="tabs" role="tablist" aria-label="${h(c.screensTitle)}">${c.screens.map(([k, t], i) => `<button type="button" role="tab" id="t-${k}" aria-controls="p-${k}" aria-selected="${!i}">${h(t)}</button>`).join('')}</div>
<div>${c.screens.map(([k, t, p, l]) => `<div class="panel" role="tabpanel" id="p-${k}" aria-labelledby="t-${k}"><div class="shot"><a href="${root}assets/img/${k}-${c.lang}.webp">${img(k, t)}</a></div><div class="txt"><p>${h(p)}</p>${list(l)}</div></div>`).join('')}</div></div></div></section>

<section class="section portals" id="portals"><div class="wrap"><h2>${h(c.portalsTitle)}</h2><div class="duo">${c.portals.map(([k, t, p, l], i) => {
    const pic = i ? `<div class="phone">${img(k, t, 780, 1682)}</div>` : `<div class="shot"><a href="${root}assets/img/${k}-${c.lang}.webp">${img(k, t, 1600, 1000)}</a></div>`;
    return `<article>${pic}<div><h3>${h(t)}</h3><p>${h(p)}</p>${list(l)}</div></article>`;
  }).join('')}</div></div></section>

<section class="section" id="modules"><div class="wrap"><h2>${h(c.modulesTitle)}</h2><p class="sub">${h(c.modulesLead)}</p>
<div class="groups">${c.modules.map(([g, m]) => `<div><h3>${h(g)}</h3>${dl(m)}</div>`).join('')}</div></div></section>

<section class="section support"><div class="wrap"><h2>${h(c.supportTitle)}</h2>${dl(c.support)}</div></section>

<section class="section control" id="control"><div class="wrap"><h2>${h(c.controlTitle)}</h2>${dl(c.control)}</div></section>

<section class="section langs"><div class="wrap"><div><h2>${h(c.langTitle)}</h2><p class="sub">${h(c.langText)}</p></div>
<table class="pairs"><tbody>${c.langRows.map(([a, b]) => `<tr><td lang="ka">${h(a)}</td><td lang="en">${h(b)}</td></tr>`).join('')}</tbody></table></div></section>

<section class="section"><div class="wrap"><h2>${h(c.updatesTitle)}</h2><p class="sub">${monthName(c, updates[0].month)}</p>${news(c, updates[0].items.filter((x, i, a) => a.findIndex(y => y.module === x.module) === i).slice(0, 5))}
<p class="more"><a href="updates/">${h(c.updatesAll)}</a></p></div></section>

<section class="section contact" id="contact"><div class="wrap"><div><h2>${h(c.contactTitle)}</h2><p class="sub">${h(c.contactLead)}</p>
<dl><div><dt>${h(c.phone)}</dt><dd><a href="tel:${tel}">${site.phone}</a></dd></div><div><dt>${h(c.email)}</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div><div><dt>${h(c.address)}</dt><dd>${h(c.addressVal)}</dd></div></dl></div>
<form novalidate data-to="${site.email}" data-subject="${h(c.form.subject)}: ${h(site.name)}" data-err="${h(c.form.err)}">
${[['name', 'name', 1], ['company', 'organization', 0]].map(([k, ac, r]) => `<label>${h(c.form[k])}<input name="${k}" data-label="${h(c.form[k])}" autocomplete="${ac}"${r ? ' required' : ''}><span class="err" role="alert"></span></label>`).join('')}
<label class="full">${h(c.form.contact)}<input name="contact" data-label="${h(c.form.contact)}" required><span class="err" role="alert"></span></label>
<label class="full">${h(c.form.msg)}<textarea name="msg" rows="5" data-label="${h(c.form.msg)}" required></textarea><span class="err" role="alert"></span></label>
<div class="full"><button class="btn">${h(c.form.send)}</button><p class="hint">${h(c.form.note)}</p><p id="sent" role="status" hidden>${h(c.form.done)} <a href="mailto:${site.email}">${site.email}</a></p></div>
</form></div></section>`;
};

const updatesBody = c => {
  const mods = [...new Set(updates.flatMap(m => m.items.map(i => i.module)))].sort((a, b) => c.mods[a].localeCompare(c.mods[b], c.lang));
  return `<section class="section"><div class="wrap"><h1>${h(c.updatesPage)}</h1><p class="sub">${h(c.updatesLead)}</p>
<p class="pick"><label for="mod">${h(c.filter)}</label><select id="mod"><option value="">${h(c.all)}</option>${mods.map(m => `<option value="${m}">${h(c.mods[m])}</option>`).join('')}</select></p><p id="none" hidden>${h(c.emptyFilter)}</p>
${updates.filter(m => m.items.length).map(m => `<section class="month"><h2>${monthName(c, m.month)}</h2>${news(c, m.items)}</section>`).join('')}</div></section>`;
};

rmSync('docs', { recursive: true, force: true });
cpSync('src/assets', 'docs/assets', { recursive: true });
writeFileSync('docs/.nojekyll', '');
for (const c of Object.values(content)) {
  const base = c.lang === 'ka' ? 'docs' : 'docs/en', up = c.lang === 'ka' ? '' : '../';
  mkdirSync(`${base}/updates`, { recursive: true });
  writeFileSync(`${base}/index.html`, page(c, { root: up || './', home: './', path: '', title: c.title, desc: c.desc, body: homeBody(c, up || './') }));
  writeFileSync(`${base}/updates/index.html`, page(c, { root: '../' + up, home: '../', path: 'updates/', title: `${c.updatesPage}: {name}`, desc: c.updatesLead, body: updatesBody(c), current: 'updates/' }));
}
console.log('built', site.name);
