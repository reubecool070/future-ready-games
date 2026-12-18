function quiz(body, { items, choices, end, extra }) {
  let i = 0, right = 0;
  const left = h('div', { style: { position: 'absolute', left: 0, top: '20px', width: '820px', height: '640px' } });
  const side = h('div', { class: 'col', style: { position: 'absolute', left: '880px', right: 0, top: '20px', height: '640px' } });
  body.append(left, side);

  function card(it) {
    return h('div', { class: 'card cut-tr fade', style: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '36px', padding: '48px' } },
      h('span', { class: 'mute', style: { position: 'absolute', left: '44px', top: '36px', font: '600 24px var(--b)' } }, `${i + 1} / ${items.length}`),
      it.node ? it.node() : it.icon && h('span', { style: { width: '220px', height: '220px', borderRadius: '50%', background: 'var(--sky)', display: 'grid', placeItems: 'center', color: 'var(--blue)' } }, icon(it.icon, 110)),
      h('div', { style: { font: `600 ${it.icon ? 52 : 50}px/1.2 var(--h)`, textAlign: 'center', maxWidth: '700px' } }, it.text));
  }

  function step() {
    const it = items[i];
    left.replaceChildren(card(it));
    side.replaceChildren(
      h('div', { class: 'score' }, 'Class score ', h('b', {}, `${right}`), ` / ${i}`),
      ...choices.map(c => h('button', { class: `pill ${c.cls}`, style: { height: '120px', borderRadius: '24px', fontSize: '36px', fontFamily: 'var(--h)', justifyContent: 'flex-start', paddingLeft: '40px' }, on: { click: () => reveal(it, c) } }, c.icon && icon(c.icon, 44), c.label)));
  }

  function reveal(it, pick) {
    const ok = pick.key === it.answer;
    if (ok) right++;
    const correct = choices.find(c => c.key === it.answer);
    side.replaceChildren(
      h('div', { class: 'score' }, 'Class score ', h('b', {}, `${right}`), ` / ${i + 1}`),
      h('div', { class: 'mid pop', style: { color: ok ? 'var(--blue)' : 'var(--red)' } }, ok ? 'Correct!' : 'Not this time'),
      h('div', { class: `pill ${correct.cls} pop`, style: { height: '120px', borderRadius: '24px', fontSize: '40px', fontFamily: 'var(--h)', justifyContent: 'flex-start', paddingLeft: '40px' } }, icon('Check', 48), 'Answer: ' + correct.label),
      h('div', { class: 'txt fade', style: { flex: 1, fontSize: '28px' } }, it.why),
      h('button', { class: 'pill ink', style: { alignSelf: 'flex-start' }, on: { click: next } }, i + 1 < items.length ? 'Next' : 'See the result', icon('ChevronRight')));
  }

  function next() {
    i++;
    if (i < items.length) return step();
    left.replaceChildren(h('div', { class: 'card cut-tr pop', style: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '72px', gap: '24px' } },
      h('div', { style: { font: '600 140px/1 var(--h)', color: 'var(--blue)' } }, `${right}/${items.length}`),
      h('div', { class: 'mid' }, end)));
    side.replaceChildren(
      extra && h('button', { class: 'pill lime', on: { click: extra.go } }, extra.label, icon('ChevronRight')),
      h('button', { class: 'pill sky', on: { click: show } }, icon('RotateCcw'), 'Play again'));
  }

  step();
}
