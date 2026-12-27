const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add('js');

const burger = $('.burger'), nav = $('.nav');
burger?.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
nav?.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });

// One ticket, two sides
const demo = $('.both');
if (demo) {
  const statuses = JSON.parse(demo.dataset.statuses), who = JSON.parse(demo.dataset.who), btns = $$('.steps button', demo);
  let cur = 2;
  const go = n => {
    btns.forEach((b, i) => { b.parentElement.classList.toggle('past', i <= n); i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    $$('.log li', demo).forEach(li => { const at = +li.dataset.at; li.classList.toggle('new', at <= n && at > cur); li.hidden = at > n; });
    $$('[data-status]', demo).forEach(e => e.textContent = statuses[n]);
    $('[data-who-cell]', demo).textContent = who[n > 0 ? 1 : 0];
    cur = n;
  };
  btns.forEach((b, i) => b.addEventListener('click', () => go(i)));
}

// Screens
const tabs = $$('[role=tab]');
if (tabs.length) {
  const show = t => tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; show(n); n.focus();
    });
  });
  show(tabs[0]);
}

// Updates filter

// Contact: goes to the CRM; if that fails (or is not set up), a filled-in e-mail opens instead
const form = $('form');
form?.addEventListener('submit', async e => {
  e.preventDefault();
  let bad = null;
  $$('[required]', form).forEach(f => {
    const miss = !f.value.trim(), er = f.parentElement.querySelector('.err');
    f.setAttribute('aria-invalid', miss); er.textContent = miss ? form.dataset.err : '';
    if (miss) bad ??= f;
  });
  if (bad) return bad.focus();
  const btn = $('button', form), ok = $('#ok'), label = btn.textContent;
  if (form.dataset.post) {
    if (btn.disabled) return;
    const v = k => form.elements[k].value.trim(), to = v('contact');
    btn.disabled = true; btn.textContent = form.dataset.busy; ok.hidden = $('#sent').hidden = true;
    try {
      const r = await fetch(form.dataset.post, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ name: v('name'), company: v('company'), [to.includes('@') ? 'email' : 'phone']: to, message: v('msg'), _honey: v('_honey'), page: location.pathname + location.search }),
      });
      if (!r.ok) throw r.status;
      form.reset(); ok.textContent = form.dataset.ok; ok.hidden = false; ok.focus();
      return;
    } catch { /* fall through to e-mail, so the request is not lost */ } finally { btn.disabled = false; btn.textContent = label; }
  }
  const body = $$('input:not([name=_honey]),textarea', form).filter(f => f.value.trim()).map(f => `${f.dataset.label}: ${f.value.trim()}`).join('\r\n');
  $('#sent').hidden = false;
  location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
});

// Clips of the real system: play while on screen, pause on request
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, cl = $('.cl');
$$('.vid').forEach(box => {
  const v = $('video', box), b = $('.vp', box), li = cl?.contains(box) ? $$('[data-clip]', cl) : [];
  let hold = calm, seen = false;
  const sync = () => { b.textContent = v.paused ? b.dataset.play : b.dataset.pause; };
  const play = () => v.play().catch(() => {});
  v.controls = false; b.hidden = false;
  b.addEventListener('click', () => { hold = !v.paused; hold ? v.pause() : play(); });
  v.addEventListener('play', sync); v.addEventListener('pause', sync);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (hold) return; seen ? play() : v.pause(); }, { threshold: .35 }).observe(box);
  const pickClip = (x, go) => {
    li.forEach(y => { y.setAttribute('aria-pressed', y === x); $('i', y).style.transform = ''; });
    const u = cl.dataset.base + x.dataset.clip + '-' + cl.dataset.lang;
    v.poster = u + '.webp'; v.src = u + '.mp4'; v.setAttribute('aria-label', $('b', x).textContent); go ? play() : sync();
  };
  li.forEach(x => x.addEventListener('click', () => { hold = false; pickClip(x, true); }));
  if (li.length) {
    v.addEventListener('ended', () => pickClip(li[(li.findIndex(x => x.getAttribute('aria-pressed') === 'true') + 1) % li.length], seen && !hold));
    v.addEventListener('timeupdate', () => { const x = li.find(y => y.getAttribute('aria-pressed') === 'true'); if (v.duration) $('i', x).style.transform = `scaleX(${v.currentTime / v.duration})`; });
  }
  sync();
});

// Enlarge a screen without leaving the page
$$('[data-zoom]').forEach(a => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || !window.HTMLDialogElement) return;
  e.preventDefault();
  const d = document.createElement('dialog'), im = $('img', a).cloneNode(), x = document.createElement('button');
  d.className = 'zoom'; x.textContent = a.dataset.zoom; x.className = 'btn'; d.append(im, x); document.body.append(d);
  d.addEventListener('click', () => d.close()); d.addEventListener('close', () => { d.remove(); a.focus(); }); d.showModal();
}));

// Illustrations rest while off screen
const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('run', e.isIntersecting)));
$$('.street,.art').forEach(s => io.observe(s));

// The phone bar steps aside once the form is on screen
const mbar = $('.mbar');
if (mbar && form) new IntersectionObserver(es => mbar.classList.toggle('off', es.at(-1).isIntersecting)).observe(form);
