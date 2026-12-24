reg('share', { title: 'Share it or not?', tag: 'Cyber safety', icon: 'Share2', day: 2 }, body => quiz(body, {
  choices: [
    { key: 's', label: 'Safe to share', cls: 'lime', icon: 'Check' },
    { key: 'a', label: 'Ask an adult first', cls: 'amber', icon: 'MessageCircleQuestion' },
    { key: 'n', label: 'Never share', cls: 'red', icon: 'X' },
  ],
  items: [
    { icon: 'Palette', text: 'A photo of your mountain drawing', answer: 's', why: 'Your own work, with no private details. Go ahead.' },
    { icon: 'House', text: 'Your home address', answer: 'n', why: 'Strangers can use it to find you. Keep it private.' },
    { icon: 'KeyRound', text: 'Your password or OTP code', answer: 'n', why: 'Never, to anyone. Not to friends, and not to a caller from the "bank".' },
    { icon: 'School', text: 'A photo in your school uniform with the school name', answer: 'a', why: 'It shows where you are every day. Ask an adult before you post it.' },
    { icon: 'Users', text: 'A group photo with your friends', answer: 'a', why: 'It is their face too. Ask them, and ask an adult.' },
    { icon: 'MapPin', text: 'Your live location', answer: 'n', why: 'It shows strangers where you are right now.' },
    { icon: 'Lightbulb', text: 'Something you learned in class today', answer: 's', why: 'Sharing what you learn is great. Keep private details out.' },
    { icon: 'MessageSquare', text: 'A screenshot of a friend\'s private chat', answer: 'n', why: 'It was private. Sharing it can hurt your friend.' },
  ],
  end: 'Before you post, ask: would I be OK if everyone saw this, forever?',
}));
