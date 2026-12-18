reg('ai-or-not', { title: 'AI or not AI?', tag: 'Welcome', icon: 'BrainCircuit' }, body => quiz(body, {
  choices: [
    { key: 1, label: 'AI', cls: 'lime', icon: 'BrainCircuit' },
    { key: 0, label: 'Not AI', cls: 'sky', icon: 'Calculator' },
  ],
  items: [
    { icon: 'ScanFace', text: 'Face unlock on a phone', answer: 1, why: 'It learned your face from many photos, and it works even with new light or a new haircut.' },
    { icon: 'Calculator', text: 'A calculator', answer: 0, why: 'A person wrote exact rules for every sum. It never learns.' },
    { icon: 'MonitorPlay', text: 'Video suggestions on YouTube', answer: 1, why: 'It learns from what millions of people watch, and it guesses what you want next.' },
    { icon: 'AlarmClock', text: 'An alarm clock', answer: 0, why: 'It follows one rule: ring at 6:00.' },
    { icon: 'Languages', text: 'Google Translate', answer: 1, why: 'It learned from millions of translated sentences.' },
    { icon: 'Microwave', text: 'A microwave timer', answer: 0, why: 'It counts down. There is nothing to learn.' },
    { icon: 'Mic', text: 'Voice typing on a phone', answer: 1, why: 'It learned sounds from many voices, so it can understand yours.' },
    { icon: 'Lightbulb', text: 'A light switch', answer: 0, why: 'On or off. No examples, no guesses.' },
  ],
  end: 'AI learns from examples. A normal machine follows fixed rules.',
}));
