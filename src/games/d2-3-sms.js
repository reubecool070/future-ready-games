reg('sms', { title: 'Real or fake message?', tag: 'Cyber safety', icon: 'MessageSquareWarning', day: 2 }, body => {
  const sms = (from, msg) => () => h('div', { style: { width: '560px', display: 'flex', flexDirection: 'column', gap: '18px' } },
    h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', font: '600 28px var(--b)' } },
      h('span', { style: { width: '64px', height: '64px', borderRadius: '50%', background: 'var(--sky)', display: 'grid', placeItems: 'center', color: 'var(--blue)' } }, icon('User', 34)), from),
    h('div', { style: { background: 'var(--bg)', borderRadius: '8px 30px 30px 30px', padding: '30px 34px', font: '400 32px/1.4 var(--b)' } }, msg));
  quiz(body, {
    choices: [
      { key: 'r', label: 'Real', cls: 'lime', icon: 'Check' },
      { key: 'f', label: 'Fake', cls: 'red', icon: 'X' },
    ],
    items: [
      { node: sms('+977 98XXXXXX21', 'Congratulations! You won Rs 5,00,000 in the Lucky Draw. Pay Rs 2,000 fee to claim: bit.ly/claim-now'), text: '', answer: 'f', why: 'You did not enter any draw. A real prize never asks you to pay a fee.' },
      { node: sms('WALLET-ALERT', 'Your wallet will be BLOCKED today. Verify now at wallet-verify.co and enter your PIN.'), text: '', answer: 'f', why: 'Fear, hurry and a strange link. No real company asks for your PIN.' },
      { node: sms('Sir (School)', 'Class tomorrow starts at 10 AM instead of 9. Please tell your friends.'), text: '', answer: 'r', why: 'A saved contact, no link, and it asks for nothing. Still, check if it feels odd.' },
      { node: sms('Mum new number', 'My phone broke. This is my new number. Send Rs 3,000 to this wallet urgently.'), text: '', answer: 'f', why: 'A new number plus a money request is a common trick. Call the old number to check.' },
      { node: sms('YourBank', 'Your OTP is 482913. Do not share this code with anyone.'), text: '', answer: 'r', why: 'Real, if you just asked for it. Never share it. Not even with a caller who says they are the bank.' },
      { node: sms('Telecom', 'Rs 100 recharge received. Your balance is Rs 112.'), text: '', answer: 'r', why: 'It gives information and asks for nothing. That is a good sign.' },
      { node: sms('JOBS-NOW', 'Earn Rs 50,000 a month from home! Only pay Rs 1,000 to register. Reply YES.'), text: '', answer: 'f', why: 'Too good to be true, and you pay first. Real jobs do not ask for money.' },
    ],
    end: 'Clues: a prize you did not enter, hurry, a strange link, a request for money, PIN or OTP.',
  });
});
