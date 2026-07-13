const WORDS = [
  'APPLE', 'TIGER', 'HOUSE', 'PLANT', 'OCEAN', 'MUSIC', 'HAPPY', 'LIGHT',
  'BREAD', 'CHAIR', 'DANCE', 'EARTH', 'FLAME', 'GRAPE', 'HORSE', 'JUICE',
  'LEMON', 'MOUSE', 'NIGHT', 'PANDA', 'QUEEN', 'RIVER', 'SMILE', 'TRAIN',
  'WATER', 'ZEBRA', 'CLOUD', 'DRAGON', 'FRIEND', 'GARDEN', 'ISLAND', 'JUNGLE'
];

const STAGES = ['😊', '🤔', '😐', '😟', '😰', '😵', '💀'];

export function initGame(root, ctx) {
  let word = WORDS[Math.floor(Math.random() * WORDS.length)];
  let guessed = new Set();
  let wrong = 0;
  let score = 0;
  let won = false;
  let lost = false;

  function render() {
    const display = [...word].map(c => (guessed.has(c) ? c : ''));
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <div class="hm-emoji">${STAGES[wrong]}</div>
        <p class="hm-status">Wrong guesses: ${wrong} / 6</p>
        <div class="hm-word">${display.map(l => `<span class="hm-letter">${l || '&nbsp;'}</span>`).join('')}</div>
        <div class="hm-keyboard" id="kb"></div>
        <div class="hm-actions">${won || lost ? '<button class="game-btn" id="next">Next Word</button>' : ''}</div>
      </div>`;
    const kb = root.querySelector('#kb');
    'abcdefghijklmnopqrstuvwxyz'.split('').forEach(ch => {
      const b = document.createElement('button');
      b.className = 'hm-key';
      b.textContent = ch;
      b.disabled = guessed.has(ch.toUpperCase()) || won || lost;
      if (guessed.has(ch.toUpperCase())) {
        b.classList.add(word.includes(ch.toUpperCase()) ? 'good' : 'bad');
      }
      b.onclick = () => guess(ch.toUpperCase());
      kb.appendChild(b);
    });
    root.querySelector('#next')?.addEventListener('click', newRound);
  }

  function guess(ch) {
    if (won || lost || guessed.has(ch)) return;
    guessed.add(ch);
    if (!word.includes(ch)) {
      wrong++;
      if (wrong >= 6) {
        lost = true;
        score = Math.max(0, score - 5);
        ctx.reportScore(score);
      }
    } else if ([...word].every(c => guessed.has(c))) {
      won = true;
      score += 20;
      ctx.reportScore(score);
    }
    render();
  }

  function newRound() {
    word = WORDS[Math.floor(Math.random() * WORDS.length)];
    guessed = new Set();
    wrong = 0;
    won = false;
    lost = false;
    render();
  }

  render();
}
