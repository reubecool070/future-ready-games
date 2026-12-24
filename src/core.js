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
  const body = h('div', { class: 'body', style: { display: 'flex', flexDirection: 'column', gap: '14px' } });
  [1, 2].forEach(day => {
    const ids = ORDER.filter(id => (GAMES[id].day || 1) === day);
    const grid = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '18px' } });
    ids.forEach((id, i) => {
      const g = GAMES[id];
      grid.append(h('a', { href: '#' + id, class: 'card fade ' + (i % 2 ? 'cut-tr' : 'cut-bl'), style: { padding: '0 26px', height: '128px', display: 'flex', alignItems: 'center', gap: '20px', textDecoration: 'none', color: 'inherit', animationDelay: i * 40 + 'ms' } },
        h('span', { style: { width: '72px', height: '72px', borderRadius: '50%', background: day === 1 ? 'var(--sky)' : 'var(--lime)', display: 'grid', placeItems: 'center', color: 'var(--blue)', flex: 'none' } }, icon(g.icon, 36)),
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
          h('span', { class: 'mute', style: { font: '600 14px var(--b)', letterSpacing: '.12em', textTransform: 'uppercase' } }, g.tag),
          h('span', { style: { font: '600 24px/1.15 var(--h)' } }, g.title))));
    });
    body.append(h('div', { style: { font: '600 18px var(--b)', letterSpacing: '.2em', color: 'var(--blue)', marginTop: day === 2 ? '10px' : 0 } }, 'DAY ' + day), grid);
  });
  stage.append(header('Future Ready games', null, null), body, footer());
}

addEventListener('resize', fit);
addEventListener('hashchange', show);
document.addEventListener('contextmenu', e => e.preventDefault());
