reg('vote', { title: 'Will it happen by 2035?', tag: 'Future tech', icon: 'Vote', day: 2 }, body => {
  const Q = [
    ['Bot', 'Robots help farmers in our village with heavy work'],
    ['Glasses', 'Students in Nepal learn science with VR headsets'],
    ['Wifi', 'Sensors tell farmers when to water their fields'],
    ['Satellite', 'Nepal builds and launches a bigger satellite'],
    ['Sun', 'Our school runs fully on solar power'],
  ];
  const votes = Q.map(() => [0, 0]);
  let i = 0;

  const counter = (side, cls, label) => {
    const n = h('div', { style: { font: '600 120px/1 var(--h)' } }, votes[i][side]);
    const bump = d => { votes[i][side] = Math.max(0, votes[i][side] + d); n.textContent = votes[i][side]; };
    return h('div', { class: 'card col', style: { flex: 1, padding: '32px', alignItems: 'center', gap: '18px' } },
      h('div', { class: `pill ${cls}`, style: { pointerEvents: 'none', fontSize: '30px' } }, label), n,
      h('div', { class: 'row' },
        h('button', { class: 'pill white', style: { border: '3px solid var(--sky)', width: '96px' }, on: { click: () => bump(-1) } }, '-1'),
        h('button', { class: 'pill sky', style: { width: '110px' }, on: { click: () => bump(1) } }, '+1'),
        h('button', { class: 'pill sky', style: { width: '110px' }, on: { click: () => bump(5) } }, '+5')));
  };

  function step() {
    const [ic, text] = Q[i];
    body.replaceChildren(h('div', { class: 'col fade', style: { position: 'absolute', inset: '20px 0 0' } },
      h('div', { class: 'row' },
        h('span', { style: { width: '120px', height: '120px', borderRadius: '50%', background: 'var(--lime)', display: 'grid', placeItems: 'center', color: 'var(--blue)', flex: 'none' } }, icon(ic, 60)),
        h('div', {}, h('div', { class: 'score' }, `${i + 1} / ${Q.length} - Count the hands, then tap`), h('div', { class: 'mid', style: { fontSize: '44px' } }, text))),
      h('div', { class: 'row', style: { flex: 1, alignItems: 'stretch' } }, counter(0, 'lime', 'Yes, by 2035'), counter(1, 'ink', 'Not yet')),
      h('div', { class: 'row', style: { justifyContent: 'flex-end' } },
        h('button', { class: 'pill ink', on: { click: () => { i++; i < Q.length ? step() : result(); } } }, i + 1 < Q.length ? 'Next' : 'See all votes', icon('ChevronRight')))));
  }

  function result() {
    const max = Math.max(1, ...votes.map(v => v[0] + v[1]));
    body.replaceChildren(h('div', { class: 'col fade', style: { position: 'absolute', inset: '10px 0 0', gap: '30px' } },
      h('div', { class: 'mid' }, 'Our class thinks...'),
      ...Q.map(([ic, text], k) => {
        const [y, n] = votes[k];
        return h('div', { class: 'row', style: { gap: '20px' } },
          h('span', { style: { color: 'var(--blue)', display: 'flex' } }, icon(ic, 48)),
          h('div', { class: 'txt', style: { width: '700px', fontSize: '28px' } }, text),
          h('div', { style: { flex: 1, display: 'flex', height: '60px', borderRadius: '14px', overflow: 'hidden', background: '#fff' } },
            h('div', { style: { width: (y / max * 100) + '%', background: 'var(--lime)' } }),
            h('div', { style: { width: (n / max * 100) + '%', background: 'var(--ink)' } })),
          h('div', { style: { width: '190px', font: '600 28px var(--b)' } }, `${y} yes, ${n} no`));
      }),
      h('div', { class: 'row', style: { justifyContent: 'flex-end' } }, h('button', { class: 'pill sky', on: { click: () => { votes.forEach(v => v.fill(0)); i = 0; step(); } } }, icon('RotateCcw'), 'Vote again'))));
  }

  step();
});
