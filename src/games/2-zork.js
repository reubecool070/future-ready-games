const ZC = { blue: '#2E6BF0', lime: '#AEEB8B', amber: '#FFC845', red: '#EF4F5B' };

function zork({ c, sq, sp, e }, size = 260) {
  const body = sq ? `<rect x="40" y="60" width="120" height="110" rx="26" fill="${ZC[c]}"/>` : `<circle cx="100" cy="115" r="62" fill="${ZC[c]}"/>`;
  const spikes = sp ? [52, 76, 100, 124, 148].map(x => `<path d="M${x - 11} ${sq ? 64 : 70 + Math.abs(x - 100) * .35}L${x} ${sq ? 30 : 36 + Math.abs(x - 100) * .45}L${x + 11} ${sq ? 64 : 70 + Math.abs(x - 100) * .35}Z" fill="${ZC[c]}"/>`).join('') : '';
  const xs = { 1: [100], 2: [80, 120], 3: [70, 100, 130] }[e];
  const eyes = xs.map(x => `<circle cx="${x}" cy="105" r="13" fill="#fff"/><circle cx="${x}" cy="108" r="6" fill="#0C1220"/>`).join('');
  const mouth = '<path d="M84 140 Q100 154 116 140" stroke="#0C1220" stroke-width="5" fill="none" stroke-linecap="round"/>';
  return h('span', { style: { width: size + 'px', height: size + 'px', display: 'block' }, html: `<svg viewBox="0 0 200 200" style="width:100%;height:100%">${spikes}${body}${eyes}${mouth}</svg>` });
}

const Z_TRAIN = {
  yes: [{ c: 'blue', sp: 1, e: 2 }, { c: 'blue', sq: 1, sp: 1, e: 1 }, { c: 'blue', sp: 1, e: 3 }, { c: 'blue', sq: 1, sp: 1, e: 2 }],
  no: [{ c: 'lime', e: 2 }, { c: 'amber', sq: 1, e: 1 }, { c: 'red', e: 3 }, { c: 'lime', sq: 1, e: 2 }],
};
const Z_MORE = {
  yes: [{ c: 'amber', sp: 1, e: 2 }, { c: 'red', sq: 1, sp: 1, e: 3 }],
  no: [{ c: 'blue', e: 1 }, { c: 'blue', sq: 1, e: 2 }],
};

function zorkBoard(body, train, lead, btn) {
  const panel = (label, list, bg) => h('div', { class: 'card fade', style: { flex: 1, background: bg, padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '8px' } },
    h('div', { class: 'mid' }, label),
    h('div', { style: { display: 'grid', gridTemplateColumns: `repeat(${list.length > 4 ? 3 : 2}, auto)`, justifyContent: 'center', alignContent: 'center', flex: 1 } }, list.map(z => zork(z, list.length > 4 ? 180 : 200))));
  body.append(
    h('div', { class: 'txt', style: { height: '60px', fontSize: '30px' } }, lead),
    h('div', { class: 'row', style: { alignItems: 'stretch', height: '480px' } }, panel('Zorks', train.yes, 'var(--lime)'), panel('Not zorks', train.no, '#fff')),
    h('div', { style: { marginTop: '24px', display: 'flex', justifyContent: 'flex-end' } }, btn));
}

reg('zork', { title: 'What is a zork?', tag: 'AI', icon: 'Bot' }, function learn(body) {
  zorkBoard(body, Z_TRAIN, 'You are the AI. Study the examples. What makes a zork?',
    h('button', { class: 'pill ink', on: { click: () => { body.replaceChildren(); test(body); } } }, 'Start the test', icon('ChevronRight')));
});

function test(body) {
  const T = [
    [{ c: 'blue', sp: 1, e: 1 }, 1, 'Spikes. A zork.'],
    [{ c: 'red', sq: 1, e: 2 }, 0, 'No spikes. Not a zork.'],
    [{ c: 'amber', sp: 1, e: 2 }, 1, 'It has spikes, so it is a zork. Colour does not matter.'],
    [{ c: 'blue', sq: 1, e: 3 }, 0, 'Blue, but no spikes. Not a zork.'],
    [{ c: 'lime', sq: 1, sp: 1, e: 2 }, 1, 'Spikes again. A zork.'],
    [{ c: 'blue', e: 2 }, 0, 'Blue, but no spikes. Not a zork.'],
  ];
  quiz(body, {
    choices: [{ key: 1, label: 'Zork', cls: 'lime' }, { key: 0, label: 'Not a zork', cls: 'sky' }],
    items: T.map(([z, a, why]) => ({ node: () => zork(z, 330), text: 'Zork or not?', answer: a, why })),
    end: 'Did the colour trick you?',
    extra: { label: 'What happened?', go: () => { body.replaceChildren(); explain(body); } },
  });
}

function explain(body) {
  const more = h('button', { class: 'pill ink', on: { click: () => { body.replaceChildren(); zorkBoard(body, { yes: [...Z_TRAIN.yes, ...Z_MORE.yes], no: [...Z_TRAIN.no, ...Z_MORE.no] }, 'Better examples: now the rule is easy to see.', h('button', { class: 'pill sky', on: { click: show } }, icon('RotateCcw'), 'Play again')); } } }, 'Add better examples', icon('Plus'));
  body.append(h('div', { class: 'row', style: { height: '660px', alignItems: 'stretch', marginTop: '10px' } },
    h('div', { class: 'card cut-tr fade', style: { flex: 1, padding: '56px', display: 'flex', flexDirection: 'column', gap: '28px', justifyContent: 'center' } },
      h('div', { class: 'tag mute', style: { font: '600 22px var(--b)', letterSpacing: '.12em' } }, 'THE RULE'),
      h('div', { class: 'big' }, 'A zork has spikes.'),
      h('div', { class: 'txt' }, 'Every zork you saw was blue. So blue looked like the rule.')),
    h('div', { class: 'card fade', style: { flex: 1, background: 'var(--blue)', color: '#fff', padding: '56px', display: 'flex', flexDirection: 'column', gap: '28px', justifyContent: 'center' } },
      h('div', { class: 'mid', style: { color: 'var(--lime)' } }, 'AI makes the same mistake'),
      h('div', { class: 'txt' }, 'When examples are missing, AI learns the wrong pattern. This is called bias.'),
      h('div', {}, more))));
}
