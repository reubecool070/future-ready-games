reg('exit', { title: 'Exit quiz: true or false?', tag: 'Day 1', icon: 'MessageCircleQuestion' }, body => quiz(body, {
  choices: [
    { key: 1, label: 'True', cls: 'blue', icon: 'Check' },
    { key: 0, label: 'False', cls: 'ink', icon: 'X' },
  ],
  items: [
    { text: 'AI understands the world like a person does', answer: 0, why: 'AI finds patterns in examples. It does not think or feel.' },
    { text: 'Better examples make a better AI', answer: 1, why: 'Remember the zorks. Missing examples led to wrong guesses.' },
    { text: 'If AI sounds sure, it must be correct', answer: 0, why: 'AI can make things up and still sound sure. Always check.' },
    { text: 'Any picture on the internet is free to use', answer: 0, why: 'Someone made it. Ask, or use free pictures, and give credit.' },
    { text: 'A computer stores photos as numbers', answer: 1, why: 'Every pixel is a number. Every number is 0s and 1s.' },
    { text: 'A bug is a mistake in a program', answer: 1, why: 'Finding and fixing bugs is called debugging. Every coder does it.' },
  ],
  end: 'Great work today. See you tomorrow.',
}));
