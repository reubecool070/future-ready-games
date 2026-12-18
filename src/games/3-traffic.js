reg('traffic', { title: 'Should I use AI for this?', tag: 'AI', icon: 'TrafficCone' }, body => quiz(body, {
  choices: [
    { key: 'g', label: 'Go', cls: 'lime' },
    { key: 'a', label: 'Ask first', cls: 'amber' },
    { key: 'r', label: 'Stop', cls: 'red' },
  ],
  items: [
    { text: 'Quiz me on my science chapter', answer: 'g', why: 'AI helps you practise. You still do the thinking.' },
    { text: 'Write my whole essay for me', answer: 'r', why: 'That is not your work. You learn nothing, and it is cheating.' },
    { text: 'Fix the grammar in my essay', answer: 'a', why: 'Ask your teacher first. Some teachers allow it, some do not.' },
    { text: 'Give me 5 ideas for a science project', answer: 'g', why: 'Ideas are a good start. You choose and build the project.' },
    { text: 'Upload my friend\'s photo to change their face', answer: 'r', why: 'It is their face. Never do it without permission.' },
    { text: 'Translate my homework into English', answer: 'a', why: 'Ask first. If the task is to practise English, this skips the learning.' },
    { text: 'Explain a maths step I don\'t understand', answer: 'g', why: 'Good use. Then check it in your book or with your teacher.' },
    { text: 'Tell it my password and home address', answer: 'r', why: 'Never share private details with any app or chatbot.' },
  ],
  end: 'Your teacher\'s rules always come first.',
}));
