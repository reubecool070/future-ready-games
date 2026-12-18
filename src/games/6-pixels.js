reg('pixels', { title: 'A picture is numbers', tag: 'Programming', icon: 'Grid3X3' }, body => {
  const N = 10;
  const ART = {
    Heart: ['0000000000', '0110001100', '1111011110', '1111111111', '1111111111', '0111111110', '0011111100', '0001111000', '0000110000', '0000000000'],
    Smile: ['0011111100', '0100000010', '1001001001', '1000000001', '1000000001', '1010000101', '1001111001', '1000000001', '0100000010', '0011111100'],
  };
  let px = Array.from({ length: N }, () => Array(N).fill(0));
  let paint = null, last = null;
  const cells = [];
  const grid = h('div', { style: { display: 'grid', gridTemplateColumns: `repeat(${N},62px)`, gap: '4px', touchAction: 'none' } });
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const d = h('div', { 'data-rc': r + ',' + c, style: { width: '62px', height: '62px', borderRadius: '8px', transition: 'background .15s' } });
    cells.push(d); grid.append(d);
  }
  const nums = h('div', { style: { font: '600 34px/1.6 "Courier New", monospace', letterSpacing: '.2em' } });
  const hit = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.dataset.rc && t.dataset.rc.split(',').map(Number); };
  grid.addEventListener('pointerdown', e => { const p = hit(e); if (!p) return; paint = px[p[0]][p[1]] ? 0 : 1; last = p; set(p); });
  grid.addEventListener('pointermove', e => { if (paint == null) return; const p = hit(e); if (!p) return; line(last, p); last = p; });
  addEventListener('pointerup', () => (paint = null));
  function line(a, b) {
    const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]));
    for (let k = 1; k <= n; k++) px[Math.round(a[0] + (b[0] - a[0]) * k / n)][Math.round(a[1] + (b[1] - a[1]) * k / n)] = paint;
    draw();
  }
  function set([r, c]) { px[r][c] = paint; draw(); }
  function draw() {
    cells.forEach((d, i) => (d.style.background = px[Math.floor(i / N)][i % N] ? 'var(--ink)' : '#fff'));
    nums.replaceChildren(...px.map(row => h('div', {}, row.join(''))));
  }
  const load = k => () => { px = ART[k].map(r => [...r].map(Number)); draw(); };
  body.append(h('div', { class: 'row', style: { alignItems: 'flex-start', gap: '56px', marginTop: '10px' } },
    grid,
    h('div', { class: 'col', style: { gap: '24px' } },
      h('div', { class: 'txt', style: { fontSize: '28px', maxWidth: '760px' } }, 'Tap or drag to paint. The computer stores 1 for dark and 0 for light.'),
      h('div', { class: 'row', style: { alignItems: 'flex-start', gap: '40px' } },
        h('div', { class: 'card', style: { padding: '20px 32px' } }, nums),
        h('div', { class: 'col', style: { gap: '16px' } },
          h('button', { class: 'pill lime', on: { click: load('Heart') } }, icon('Heart'), 'Heart'),
          h('button', { class: 'pill sky', on: { click: load('Smile') } }, icon('Sparkles'), 'Smile'),
          h('button', { class: 'pill white', on: { click: () => { px = px.map(r => r.map(() => 0)); draw(); } } }, icon('Eraser'), 'Clear'))))));
  draw();
});
