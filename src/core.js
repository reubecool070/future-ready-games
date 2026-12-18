const GAMES = {};
const ORDER = [];
const stage = document.getElementById('stage');

function reg(id, meta, render) {
  GAMES[id] = { id, ...meta, render };
  ORDER.push(id);
}

function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'on') Object.entries(v).forEach(([e, f]) => el.addEventListener(e, f));
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  kids.flat().forEach(c => c != null && el.append(c.nodeType ? c : document.createTextNode(c)));
  return el;
}

const icon = (name, size) => h('span', { html: ICONS[name], style: { display: 'inline-flex', fontSize: size ? size + 'px' : null } });

function fit() {
  const s = Math.min(innerWidth / 1600, innerHeight / 900);
  stage.style.transform = `scale(${s}) translate(-50%,-50%)`;
}

function toast(msg, ms = 3500) {
  const t = h('div', { class: 'toast fade' }, msg);
  stage.append(t);
  setTimeout(() => t.remove(), ms);
}

function backToSlides() {
  window.close();
  setTimeout(() => toast('Press Cmd + W to go back to the slides'), 250);
}

function header(title, tag, onReset) {
  return h('div', { class: 'top' },
    h('div', { class: 'dia' }),
    h('h1', {}, title),
    tag && h('span', { class: 'tag' }, tag),
    onReset && h('button', { class: 'pill sky', on: { click: onReset } }, icon('RotateCcw'), 'Start again'),
    h('button', { class: 'pill lime', on: { click: backToSlides } }, icon('ArrowLeft'), 'Back to slides'));
}

function footer() {
  return h('div', { class: 'foot' }, h('span', {}, 'FUTURE READY'), h('a', { href: '#', style: { color: 'inherit', textDecoration: 'none' } }, 'ALL GAMES'));
}

function show() {
  const id = location.hash.slice(1);
  const g = GAMES[id];
  stage.replaceChildren();
  if (!g) return hub();
  const body = h('div', { class: 'body' });
  const reset = () => show();
  stage.append(header(g.title, g.tag, g.noReset ? null : reset), body, footer());
  g.render(body);
}

function hub() {
  const grid = h('div', { class: 'body', style: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '24px', alignContent: 'start' } });
  ORDER.forEach((id, i) => {
    const g = GAMES[id];
    grid.append(h('a', { href: '#' + id, class: 'card fade ' + (i % 2 ? 'cut-tr' : 'cut-bl'), style: { padding: '28px', height: '300px', display: 'flex', flexDirection: 'column', gap: '14px', textDecoration: 'none', color: 'inherit', animationDelay: i * 40 + 'ms' } },
      h('span', { style: { width: '88px', height: '88px', borderRadius: '50%', background: i % 3 ? 'var(--sky)' : 'var(--lime)', display: 'grid', placeItems: 'center', color: 'var(--blue)' } }, icon(g.icon, 44)),
      h('span', { class: 'tag mute', style: { font: '600 16px var(--b)', letterSpacing: '.12em', textTransform: 'uppercase' } }, g.tag),
      h('span', { style: { font: '600 30px/1.15 var(--h)' } }, g.title)));
  });
  stage.append(header('Day 1 games', null, null), grid, footer());
}

addEventListener('resize', fit);
addEventListener('hashchange', show);
document.addEventListener('contextmenu', e => e.preventDefault());
