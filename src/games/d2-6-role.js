reg('role', { title: 'Which IT role fits you?', tag: 'Careers', icon: 'Compass', day: 2 }, body => {
  const R = {
    dev: ['Developer', 'Code', 'Builds apps, websites and games with code.', 'BSc CSIT, BIT, BCA or BE Computer'],
    des: ['Designer', 'Palette', 'Makes apps easy and beautiful to use.', 'BCA or BIT, plus a design portfolio'],
    data: ['Data and AI', 'ChartColumn', 'Finds patterns in data and trains AI models.', 'BSc CSIT or BE Computer, strong maths'],
    sec: ['Cyber security', 'ShieldCheck', 'Protects people and systems from attacks.', 'BSc CSIT, BIT or BE Computer'],
    net: ['Network and cloud', 'Wifi', 'Connects computers and keeps the internet running.', 'BE Computer, BIT or a CTEVT diploma'],
    sup: ['IT support', 'Wrench', 'Fixes computers and helps people use them.', 'A CTEVT diploma, BCA or BIT'],
  };
  const Q = [
    ['On a free afternoon, you would rather...', [['Draw or design something', 'des'], ['Solve a number puzzle', 'data'], ['Open a radio to see how it works', 'net'], ['Find out who cheated in a game', 'sec']]],
    ['In a group project, you like to...', [['Make it look good', 'des'], ['Count and compare the results', 'data'], ['Fix whatever is broken', 'sup'], ['Write the exact steps', 'dev']]],
    ['Your favourite subject is...', [['Art', 'des'], ['Maths', 'data'], ['Science', 'net'], ['Computer', 'dev']]],
    ['A friend\'s phone is very slow. You...', [['Clean it up and fix the settings', 'sup'], ['Check for bad apps', 'sec'], ['Find which app uses the most', 'data'], ['Think: I could make a better app', 'dev']]],
    ['You feel proud when you make...', [['Something beautiful', 'des'], ['Something that works', 'dev'], ['People safe', 'sec'], ['Someone\'s problem go away', 'sup']]],
    ['Pick a big problem to solve', [['Bring fast internet to every village', 'net'], ['Predict the monsoon rain', 'data'], ['Stop scammers', 'sec'], ['Build an app for farmers', 'dev']]],
  ];
  const score = {};
  let i = 0;

  function step() {
    const [q, opts] = Q[i];
    body.replaceChildren(h('div', { class: 'col fade', style: { position: 'absolute', inset: '20px 0 0', gap: '28px' } },
      h('div', { class: 'score' }, `Question ${i + 1} / ${Q.length} - Hands up, then tap the biggest group`),
      h('div', { class: 'big', style: { fontSize: '56px' } }, q),
      h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', flex: 1, paddingBottom: '20px' } },
        ...opts.map(([t, k], n) => h('button', { class: `pill ${['blue', 'lime', 'amber', 'sky'][n]}`, style: { height: 'auto', borderRadius: '28px', fontSize: '36px', fontFamily: 'var(--h)', justifyContent: 'flex-start', padding: '0 44px', textAlign: 'left' }, on: { click: () => { score[k] = (score[k] || 0) + 1; i++; i < Q.length ? step() : result(); } } },
          h('span', { style: { font: '600 30px var(--b)', opacity: .6 } }, 'ABCD'[n]), t)))));
  }

  function result() {
    const top = Object.entries(score).sort((a, b) => b[1] - a[1]);
    const [name, ic, what, study] = R[top[0][0]];
    const second = top[1] && R[top[1][0]][0];
    body.replaceChildren(h('div', { class: 'row pop', style: { position: 'absolute', inset: '20px 0 0', alignItems: 'stretch', gap: '32px' } },
      h('div', { class: 'card cut-tr col', style: { flex: 1.3, padding: '56px', justifyContent: 'center', gap: '24px' } },
        h('div', { class: 'score' }, 'Our class fits...'),
        h('div', { class: 'row' }, h('span', { style: { width: '130px', height: '130px', borderRadius: '50%', background: 'var(--lime)', display: 'grid', placeItems: 'center', color: 'var(--blue)', flex: 'none' } }, icon(ic, 66)), h('div', { class: 'big' }, name)),
        h('div', { class: 'txt', style: { fontSize: '32px' } }, what),
        h('div', { class: 'txt mute' }, 'Study path: ' + study)),
      h('div', { class: 'col', style: { flex: 1, justifyContent: 'center' } },
        second && h('div', { class: 'card', style: { padding: '36px' } }, h('div', { class: 'score' }, 'Close second'), h('div', { class: 'mid' }, second)),
        h('div', { class: 'txt' }, 'This is a game, not a test. Every role needs the same start: maths, English and curiosity.'),
        h('button', { class: 'pill sky', style: { alignSelf: 'flex-start' }, on: { click: () => { Object.keys(score).forEach(k => delete score[k]); i = 0; step(); } } }, icon('RotateCcw'), 'Play again'))));
  }

  step();
});
