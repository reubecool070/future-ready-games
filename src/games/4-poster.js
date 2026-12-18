reg('poster', { title: 'Fix the poster', tag: 'Creativity', icon: 'PenTool' }, body => {
  const FIX = [
    ['big', 'Make the title big'],
    ['contrast', 'Use strong contrast'],
    ['align', 'Line things up'],
    ['fonts', 'Use only two fonts'],
    ['clutter', 'Remove the clutter'],
  ];
  const on = {};
  const el = (txt, base) => h('div', { style: { position: 'absolute', transition: 'all .6s cubic-bezier(.3,1.2,.4,1)', whiteSpace: 'pre-line', ...base } }, txt);
  const poster = h('div', { class: 'card', style: { position: 'absolute', left: '40px', top: '10px', width: '470px', height: '660px', overflow: 'hidden', transition: 'background .6s', boxShadow: '0 10px 40px rgba(12,18,32,.12)' } });
  const clutter = [[40, 260, '★', 64, '#FF9AD5'], [380, 40, '✿', 70, '#9AE6FF'], [330, 400, '☺', 80, '#FFB347'], [60, 520, '✦', 56, '#C79AFF'], [380, 560, '♥', 60, '#FF7A7A'], [200, 600, '✱', 48, '#8EE08E']]
    .map(([x, y, t, s, c]) => el(t, { left: x + 'px', top: y + 'px', fontSize: s + 'px', color: c }));
  const bulb = h('div', { style: { position: 'absolute', width: '170px', height: '170px', borderRadius: '50%', display: 'grid', placeItems: 'center', transition: 'all .6s cubic-bezier(.3,1.2,.4,1)' } }, icon('Lightbulb', 96));
  const title = el('Science\nFair', {});
  const sub = el('Projects by Grades 8 to 10', {});
  const date = el('Friday, 10 AM', {});
  const place = el('School hall', {});
  poster.append(...clutter, bulb, title, sub, date, place);

  function apply() {
    const A = on.align, F = on.fonts, C = on.contrast;
    poster.style.background = C ? '#2E6BF0' : '#FFFDF2';
    const ink = C ? '#fff' : '#F2E3A0';
    Object.assign(title.style, { left: A ? '40px' : '150px', top: A ? '56px' : '210px', transform: A ? 'none' : 'rotate(-8deg)', fontSize: on.big ? '76px' : '30px', lineHeight: '1', color: C ? '#AEEB8B' : '#FFD9E8', fontFamily: F ? 'var(--h)' : '"Comic Sans MS", cursive', fontWeight: 600 });
    Object.assign(sub.style, { left: A ? '40px' : '120px', top: A ? '230px' : '120px', width: '300px', fontSize: '22px', color: ink, fontFamily: F ? 'var(--b)' : 'Impact, sans-serif', transform: A ? 'none' : 'rotate(4deg)' });
    Object.assign(bulb.style, { left: A ? '40px' : '250px', top: A ? '320px' : '330px', background: C ? '#AEEB8B' : '#FFF6D0', color: C ? '#0C1220' : '#F2E3A0' });
    Object.assign(date.style, { left: A ? '40px' : '30px', top: A ? '530px' : '470px', fontSize: '32px', color: ink, fontFamily: F ? 'var(--h)' : '"Courier New", monospace', fontWeight: 600, transform: A ? 'none' : 'rotate(-3deg)' });
    Object.assign(place.style, { left: A ? '40px' : '260px', top: A ? '580px' : '540px', fontSize: '22px', color: ink, fontFamily: F ? 'var(--b)' : '"Times New Roman", serif' });
    clutter.forEach(c => { c.style.opacity = on.clutter ? 0 : 1; c.style.transform = on.clutter ? 'scale(0)' : 'none'; });
    btns.forEach(([k, b]) => { b.className = 'pill ' + (on[k] ? 'lime' : 'white'); b.firstChild.replaceWith(icon(on[k] ? 'Check' : 'Plus', 30)); });
    done.style.opacity = FIX.every(([k]) => on[k]) ? 1 : 0;
  }

  const btns = FIX.map(([k, label]) => [k, h('button', { class: 'pill white', style: { height: '86px', justifyContent: 'flex-start', fontSize: '28px', width: '100%' }, on: { click: () => { on[k] = !on[k]; apply(); } } }, icon('Plus'), label)]);
  const all = v => () => { FIX.forEach(([k]) => (on[k] = v)); apply(); };
  const done = h('div', { class: 'mid', style: { color: 'var(--blue)', opacity: 0, transition: 'opacity .4s' } }, 'Much easier to read!');
  body.append(poster, h('div', { class: 'col', style: { position: 'absolute', left: '600px', right: 0, top: '10px', gap: '16px' } },
    h('div', { class: 'txt', style: { fontSize: '30px' } }, 'Tap one fix at a time. What changed?'),
    ...btns.map(([, b]) => b),
    h('div', { class: 'row', style: { marginTop: '8px' } },
      h('button', { class: 'pill sky', on: { click: all(false) } }, 'Show before'),
      h('button', { class: 'pill blue', on: { click: all(true) } }, 'Show after'),
      done)));
  apply();
});
