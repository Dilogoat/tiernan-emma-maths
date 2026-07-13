const WORDS = [
  { w: 'CAT', hint: '🐱 Animal', em: '🐱' }, { w: 'DOG', hint: '🐶 Animal', em: '🐶' },
  { w: 'SUN', hint: '☀️ In the sky', em: '☀️' }, { w: 'TREE', hint: '🌳 Plant', em: '🌳' },
  { w: 'BOOK', hint: '📖 You read this', em: '📖' }, { w: 'FISH', hint: '🐟 Swims', em: '🐟' },
  { w: 'CAKE', hint: '🎂 Birthday treat', em: '🎂' }, { w: 'STAR', hint: '⭐ Night sky', em: '⭐' }
];

function scramble(w) { return w.split('').sort(() => Math.random() - 0.5).join(''); }

export function initGame(root, ctx) {
  let idx = 0, score = 0;
  let current = WORDS[0];

  function next() {
    current = WORDS[idx % WORDS.length];
    idx++;
    const tiles = scramble(current.w).split('').map(c => `<span class="ws-tile">${c}</span>`).join('');
    root.innerHTML = `<div class="game-panel centered">
      <p class="game-score-line">Score: ${score}</p>
      <div class="quiz-emoji">${current.em}</div>
      <p class="ws-hint">${current.hint}</p>
      <div class="ws-scramble">${tiles}</div>
      <div class="math-input-row">
        <input id="ans" class="ws-input" placeholder="Type the word">
        <button class="game-btn" id="go">Check</button>
      </div>
      <p id="msg" class="game-msg"></p>
    </div>`;
    root.querySelector('#go').onclick = check;
    root.querySelector('#ans').onkeydown = e => { if (e.key === 'Enter') check(); };
    root.querySelector('#ans').focus();
  }

  function check() {
    const val = root.querySelector('#ans').value.toUpperCase().trim();
    const msg = root.querySelector('#msg');
    if (val === current.w) {
      score += 10; msg.textContent = '✅ Correct!'; msg.style.color = '#16a34a';
      ctx.reportScore(score);
      setTimeout(next, 800);
    } else {
      msg.textContent = 'Try again!'; msg.style.color = '#dc2626';
    }
  }
  next();
}
