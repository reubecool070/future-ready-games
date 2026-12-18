reg('binary', { title: 'Count like a computer', tag: 'Programming', icon: 'Binary' }, body => {
  const V = [16, 8, 4, 2, 1];
  const up = V.map(() => false);
  let target = 13;
  const cards = V.map((v, i) => {
    const d = { 16: 30, 8: 34, 4: 44, 2: 50, 1: 60 }[v];
    const dots = h('div', { style: { display: 'grid', gridTemplateColumns: `repeat(${v > 4 ? 4 : v > 1 ? 2 : 1}, ${d}px)`, gap: '10px', justifyContent: 'center', alignContent: 'center', width: '190px', height: '180px' } },
      Array.from({ length: v }, () => h('span', { style: { width: d + 'px', height: d + 'px', borderRadius: '50%', background: 'var(--blue)' } })));
    const b = h('button', { class: 'card', style: { width: '230px', height: '330px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '28px 0', transition: 'background .3s, transform .3s' }, on: { click: () => { up[i] = !up[i]; draw(); } } },
      dots, h('div', { style: { font: '600 64px var(--h)' } }, String(v)));
    return [b, dots];
  });
  const bits = h('div', { style: { display: 'flex', gap: '20px' } });
  const total = h('div', { style: { font: '600 96px var(--h)', color: 'var(--blue)', minWidth: '180px' } });
  const goal = h('div', { class: 'mid' });
  const msg = h('div', { class: 'mid', style: { color: 'var(--blue)' } });

  function draw() {
    cards.forEach(([b, d], i) => {
      b.style.background = up[i] ? '#fff' : 'var(--ink)';
      b.style.color = up[i] ? 'var(--ink)' : '#526077';
      d.style.visibility = up[i] ? 'visible' : 'hidden';
    });
    bits.replaceChildren(...up.map(u => h('span', { style: { width: '230px', textAlign: 'center', font: '600 72px var(--h)', color: u ? 'var(--ink)' : '#9AA6B8' } }, u ? '1' : '0')));
    const t = V.reduce((s, v, i) => s + (up[i] ? v : 0), 0);
    total.textContent = '= ' + t;
    goal.replaceChildren('Make the number ', h('span', { style: { background: 'var(--lime)', padding: '4px 20px', borderRadius: '14px' } }, String(target)));
    msg.textContent = t === target ? 'You did it! ' + up.map(u => (u ? 1 : 0)).join('') + ' = ' + target : '';
  }
  const next = () => { let n; do n = 1 + Math.floor(Math.random() * 31); while (n === target); target = n; draw(); };

  body.append(
    h('div', { class: 'row', style: { justifyContent: 'space-between', height: '90px' } }, goal, msg, h('button', { class: 'pill ink', on: { click: next } }, icon('Shuffle'), 'New number')),
    h('div', { style: { display: 'flex', gap: '20px', marginTop: '10px' } }, cards.map(c => c[0])),
    h('div', { class: 'row', style: { gap: '20px', marginTop: '28px' } }, bits, total));
  draw();
});
