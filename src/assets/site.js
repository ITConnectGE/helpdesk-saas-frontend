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
const pick = $('#mod');
pick?.addEventListener('change', () => {
  let any = false;
  $$('.month').forEach(m => {
    let n = 0;
    $$('li', m).forEach(li => { li.hidden = !!pick.value && li.dataset.mod !== pick.value; li.style.display = li.hidden ? 'none' : ''; if (!li.hidden) n++; });
    m.hidden = !n; any ||= n > 0;
  });
  $('#none').hidden = any;
});

// Contact: no backend yet, so the form opens a filled-in e-mail
const form = $('form');
form?.addEventListener('submit', e => {
  e.preventDefault();
  let bad = null;
  $$('[required]', form).forEach(f => {
    const miss = !f.value.trim(), er = f.parentElement.querySelector('.err');
    f.setAttribute('aria-invalid', miss); er.textContent = miss ? form.dataset.err : '';
    if (miss) bad ??= f;
  });
  if (bad) return bad.focus();
  const body = $$('input,textarea', form).filter(f => f.value.trim()).map(f => `${f.dataset.label}: ${f.value.trim()}`).join('\r\n');
  location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
  $('#sent').hidden = false;
});
