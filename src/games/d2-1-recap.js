reg('recap', { title: 'Yesterday in five questions', tag: 'Day 2', icon: 'RotateCcw', day: 2 }, body => quiz(body, {
  choices: [
    { key: 1, label: 'True', cls: 'blue', icon: 'Check' },
    { key: 0, label: 'False', cls: 'ink', icon: 'X' },
  ],
  items: [
    { text: 'AI learns from examples', answer: 1, why: 'Yes. More and better examples make a better AI.' },
    { text: 'A chatbot always tells the truth', answer: 0, why: 'It predicts likely words. It can make things up and sound sure.' },
    { text: 'Two fonts are enough for a poster', answer: 1, why: 'One for titles, one for the rest. Size and colour do the rest.' },
    { text: 'Rule of thirds means: put the main thing in the exact middle', answer: 0, why: 'Put it on a third line, not in the middle.' },
    { text: 'All five binary cards face up make 31', answer: 1, why: '16 + 8 + 4 + 2 + 1 = 31.' },
  ],
  end: 'Great memory. Now, let us stay safe online.',
}));
