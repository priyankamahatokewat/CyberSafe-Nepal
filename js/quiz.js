// Each question: [text, options, index of correct option, explanation]
const TF = ['True', 'False'];
const Q = [
  ['What is phishing?', ['A phone repair', 'Tricking people into giving data or money', 'A type of Wi-Fi', 'An antivirus'], 1, 'Phishing imitates someone trusted to steal information.'],
  ['An SMS says your account closes today unless you click. What do you do?', ['Click quickly', 'Reply with your password', 'Check in the official app', 'Forward it to friends'], 2, 'Urgency is a warning sign. Check through a route you trust.'],
  ['A padlock in the address bar proves a website is honest.', TF, 1, 'It shows encryption only. Scam sites can have it too.'],
  ['Which password is strongest?', ['password123', 'Your birth date', 'Your phone number', 'A long, unique random passphrase'], 3, 'Length and uniqueness matter most.'],
  ['Using one password everywhere is safe if it is long.', TF, 1, 'One leak would open every account.'],
  ['What helps you manage many passwords?', ['A password manager', 'A public note', 'A group chat', 'A sticker on your phone'], 0, 'It stores unique passwords securely.'],
  ['What does 2FA add?', ['Faster internet', 'A second proof of identity', 'More storage', 'A new username'], 1, 'A stolen password alone is then not enough.'],
  ['A caller from “your bank” asks for your OTP. You should:', ['Share it', 'Share half', 'Hang up and call the official number', 'Send it by SMS'], 2, 'Never share an OTP with anyone.'],
  ['Family members may safely be sent your wallet MPIN by chat.', TF, 1, 'Never send an MPIN. Chats can be hacked or faked.'],
  ['Which 2FA method is usually safer than SMS?', ['An authenticator app', 'Your pet’s name', 'Email signature', 'A second username'], 0, 'App codes are not exposed to SIM swapping.'],
  ['A buyer shows a payment screenshot. What proves payment?', ['The screenshot', 'Their promise', 'Money shown in your own account history', 'A voice note'], 2, 'Screenshots can be edited.'],
  ['A job offer asks for a registration fee first. This is:', ['Normal everywhere', 'A scam warning sign', 'Proof it is real', 'A tax refund'], 1, 'Verify the employer and do not pay upfront on trust.'],
  ['You should pay a fee to claim a surprise lottery prize.', TF, 1, 'This is a classic advance-fee scam.'],
  ['A friend’s account urgently asks for money. First you:', ['Send it', 'Call your friend on a known number', 'Share your MPIN', 'Post their ID'], 1, 'Their account may be hacked or copied.'],
  ['After a scam you should save evidence and report it.', TF, 0, 'Evidence and quick reporting help your case.']
];
const box = document.getElementById('quiz'), bestBox = document.getElementById('best');
let n = 0, score = 0;
function load(key) {
  try { const v = parseInt(localStorage.getItem(key), 10); return v >= 0 && v <= Q.length ? v : null; } catch (e) { return null; }
}
function save(key, v) { try { localStorage.setItem(key, v); } catch (e) { } }
function showBest() {
  const b = load('cs-best'), l = load('cs-last');
  bestBox.textContent = b === null ? 'No best score yet.' : `Best score: ${b}/${Q.length}. Previous score: ${l === null ? 'none' : l + '/' + Q.length}.`;
}
function el(tag, text, cls) { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; }
function ask() {
  const [text, options, answer, why] = Q[n];
  let pick = -1;
  const bar = el('progress', ''); bar.max = Q.length; bar.value = n;
  const buttons = options.map((o, i) => {
    const b = el('button', o, 'opt'); b.setAttribute('aria-pressed', 'false');
    b.onclick = () => { pick = i; buttons.forEach((x, j) => x.setAttribute('aria-pressed', j === i)); go.disabled = false; };
    return b;
  });
  const feedback = el('p', ''), go = el('button', 'Submit Answer', 'btn');
  go.disabled = true;
  let done = false;
  go.onclick = () => {
    if (done) { n++; return n < Q.length ? ask() : finish(); }
    done = true;
    if (pick === answer) score++;
    buttons.forEach(b => b.disabled = true);
    buttons[answer].classList.add('right');
    if (pick !== answer) buttons[pick].classList.add('wrong');
    feedback.textContent = (pick === answer ? '✔ Correct. ' : `✖ Incorrect. Answer: ${options[answer]}. `) + why;
    go.textContent = n === Q.length - 1 ? 'See Score' : 'Next Question';
  };
  box.replaceChildren(el('p', `Question ${n + 1} of ${Q.length}`), bar, el('h2', text), ...(options.length > 2 ? [...buttons].sort(() => Math.random() - .5) : buttons), feedback, go);
}
function finish() {
  const best = load('cs-best'), pct = Math.round(score / Q.length * 100);
  save('cs-last', score);
  if (best === null || score > best) save('cs-best', score);
  const again = el('button', 'Restart Quiz', 'btn');
  again.onclick = () => { n = 0; score = 0; ask(); };
  box.replaceChildren(el('h2', `Final score: ${score}/${Q.length} (${pct}%)`), el('p', pct >= 80 ? 'Great work. Share what you know.' : 'Review the Learn page and try again.'), again);
  showBest();
}
showBest(); ask();
