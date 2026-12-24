reg('password', { title: 'How strong is this password?', tag: 'Cyber safety', icon: 'KeyRound', day: 2 }, body => {
  const pw = t => () => h('div', { style: { font: '600 64px/1.2 ui-monospace,Menlo,monospace', background: 'var(--bg)', borderRadius: '20px', padding: '36px 48px', maxWidth: '720px', wordBreak: 'break-all', textAlign: 'center' } }, t);
  quiz(body, {
    choices: [
      { key: 'w', label: 'Weak', cls: 'red', icon: 'LockOpen' },
      { key: 'o', label: 'Okay', cls: 'amber', icon: 'Lock' },
      { key: 's', label: 'Strong', cls: 'lime', icon: 'ShieldCheck' },
    ],
    items: [
      { node: pw('123456'), text: '', answer: 'w', why: 'One of the most used passwords in the world. Attackers try it first.' },
      { node: pw('sita2010'), text: '', answer: 'w', why: 'A name and a year. Anyone who knows you, or sees your profile, can guess it.' },
      { node: pw('Kathmandu'), text: '', answer: 'w', why: 'One normal word. Computers try every word in the dictionary very fast.' },
      { node: pw('P@ssw0rd'), text: '', answer: 'w', why: 'Swapping a for @ and o for 0 is a trick attackers know well.' },
      { node: pw('Ram!2010x'), text: '', answer: 'o', why: 'It mixes types, but it is short and has a name and a year in it.' },
      { node: pw('mango river cloud 47'), text: '', answer: 's', why: 'Four random words plus a number. Long, easy to remember, hard to guess.' },
      { node: pw('blue-tiger-rice-lamp'), text: '', answer: 's', why: 'Length beats tricks. Random words that do not belong together are strong.' },
    ],
    end: 'Make it long: three or four random words. Use a different one for each account.',
  });
});
