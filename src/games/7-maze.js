reg('maze', { title: 'Code the robot', tag: 'Programming', icon: 'Puzzle' }, body => {
  const LEVELS = [
    ['......', '......', 'S...G.', '......', '......'],
    ['......', '....G.', 'S...#.', '.#....', '......'],
    ['S.#...', '#...#.', '..#.#G', '.##...', '......'],
  ];
  const BLOCK = {
    F: ['Forward', 'ArrowUp', 'var(--blue)', '#fff'],
    L: ['Turn left', 'CornerUpLeft', 'var(--lime)', 'var(--ink)'],
    R: ['Turn right', 'CornerUpRight', 'var(--amber)', 'var(--ink)'],
  };
  const D = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const CELL = 108, MAX = 16;
  let lv = 0, prog = [], running = false, bot;

  const board = h('div', { style: { position: 'relative', flex: 'none' } });
  const robot = h('div', { style: { position: 'absolute', width: CELL - 20 + 'px', height: CELL - 20 + 'px', borderRadius: '50%', background: 'var(--blue)', color: '#fff', display: 'grid', placeItems: 'center', transition: 'left .35s, top .35s, transform .35s', zIndex: 2 } }, icon('ArrowUp', 52));
  const strip = h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '10px', alignContent: 'flex-start', minHeight: '250px', padding: '20px', background: '#fff', borderRadius: '22px' } });
  const msg = h('div', { class: 'txt', style: { fontSize: '28px', minHeight: '80px' } });
  const levelTag = h('div', { class: 'mid' });
  const runBtn = h('button', { class: 'pill ink', on: { click: run } }, icon('Play'), 'Run');

  function load() {
    const L = LEVELS[lv];
    board.replaceChildren();
    board.style.width = L[0].length * CELL + 'px';
    board.style.height = L.length * CELL + 'px';
    L.forEach((row, r) => [...row].forEach((ch, c) => {
      const wall = ch === '#', goal = ch === 'G';
      board.append(h('div', { style: { position: 'absolute', left: c * CELL + 'px', top: r * CELL + 'px', width: CELL - 6 + 'px', height: CELL - 6 + 'px', borderRadius: '14px', background: wall ? 'var(--ink)' : goal ? 'var(--lime)' : '#fff', display: 'grid', placeItems: 'center', color: 'var(--ink)' } }, goal ? icon('Star', 56) : ''));
      if (ch === 'S') bot = { r, c, d: 0, r0: r, c0: c };
    }));
    board.append(robot);
    prog = [];
    levelTag.textContent = `Level ${lv + 1} of ${LEVELS.length}`;
    msg.textContent = 'Tap blocks to build the code. Then press Run.';
    home();
    drawProg();
  }
  function home() { Object.assign(bot, { r: bot.r0, c: bot.c0, d: 0 }); place(); }
  function place() {
    robot.style.left = bot.c * CELL + 7 + 'px';
    robot.style.top = bot.r * CELL + 7 + 'px';
    robot.style.transform = `rotate(${bot.d * 90 + 90}deg)`;
  }
  function chip(k, i) {
    const [label, ic, bg, fg] = BLOCK[k];
    return h('button', { class: 'pop', style: { height: '64px', padding: '0 18px', borderRadius: '14px', background: bg, color: fg, display: 'flex', alignItems: 'center', gap: '8px', font: '600 22px var(--b)' }, on: { click: () => { if (!running) { prog.splice(i, 1); drawProg(); } } } }, icon(ic, 28), label);
  }
  function drawProg() {
    strip.replaceChildren(...(prog.length ? prog.map(chip) : [h('span', { class: 'mute txt' }, 'Your code goes here. Tap a block here to remove it.')]));
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function run() {
    if (running || !prog.length) return;
    running = true; runBtn.disabled = true; home(); await wait(400);
    const L = LEVELS[lv];
    for (let i = 0; i < prog.length; i++) {
      [...strip.children].forEach((c, j) => (c.style.outline = j === i ? '5px solid var(--ink)' : 'none'));
      const k = prog[i];
      if (k === 'L') bot.d = (bot.d + 3) % 4;
      if (k === 'R') bot.d = (bot.d + 1) % 4;
      if (k === 'F') {
        const r = bot.r + D[bot.d][0], c = bot.c + D[bot.d][1];
        if (r < 0 || c < 0 || r >= L.length || c >= L[0].length || L[r][c] === '#') {
          robot.classList.remove('shake'); void robot.offsetWidth; robot.classList.add('shake');
          msg.replaceChildren(h('b', {}, 'Bug! '), `Block ${i + 1} hits a wall. Fix the code and run it again.`);
          return stop();
        }
        Object.assign(bot, { r, c });
      }
      place(); await wait(550);
    }
    if (L[bot.r][bot.c] === 'G') {
      msg.replaceChildren(h('b', {}, 'You did it! '), `${prog.length} blocks.`);
      if (lv + 1 === LEVELS.length) msg.append('All levels done. You are a coder!');
      else msg.append(' ', h('button', { class: 'pill lime', style: { marginLeft: '12px' }, on: { click: () => { lv++; load(); } } }, 'Next level', icon('ChevronRight')));
    } else msg.replaceChildren(h('b', {}, 'Not there yet. '), 'The robot stopped before the star. Add more blocks.');
    stop();
  }
  function stop() { running = false; runBtn.disabled = false; }

  body.append(h('div', { class: 'row', style: { alignItems: 'flex-start', gap: '48px', marginTop: '10px' } },
    board,
    h('div', { class: 'col', style: { flex: 1, gap: '18px' } },
      levelTag,
      h('div', { class: 'row', style: { gap: '14px' } }, Object.entries(BLOCK).map(([k, [label, ic, bg, fg]]) =>
        h('button', { class: 'pill', style: { background: bg, color: fg, height: '84px', borderRadius: '18px', padding: '0 24px' }, on: { click: () => { if (!running && prog.length < MAX) { prog.push(k); drawProg(); } } } }, icon(ic, 34), label))),
      strip,
      h('div', { class: 'row', style: { gap: '14px' } }, runBtn,
        h('button', { class: 'pill sky', on: { click: () => { if (!running) { prog = []; drawProg(); home(); } } } }, icon('Trash2'), 'Clear')),
      msg)));
  load();
});
