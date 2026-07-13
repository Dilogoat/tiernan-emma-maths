import { pick, shuffle } from '/shared/quiz-game.js';

const CHAINS = {
  CAT: ['TAP', 'TAR', 'TAN'],
  DOG: ['GOT', 'GUM', 'GAS'],
  STAR: ['ART', 'ARK', 'ARM'],
  RAIN: ['NET', 'NUT', 'NAP'],
  TREE: ['EAT', 'EAR', 'EGG'],
  BALL: ['LAP', 'LAD', 'LAW'],
  FISH: ['HAT', 'HOT', 'HUG'],
  MOON: ['NET', 'NUT', 'NOB'],
  BEAR: ['RUN', 'RAT', 'RUG'],
  KING: ['GOAT', 'GAME', 'GOLD'],
};

export function initGame(root, ctx) {
  let score = 0, lock = false;
  let word = pick(Object.keys(CHAINS));
  let answer = pick(CHAINS[word]);

  function render() {
    const last = word[word.length - 1];
    const wrong = shuffle(Object.values(CHAINS).flat().filter(w => w[0] !== last && w !== answer)).slice(0, 3);
    const choices = shuffle([answer, ...wrong]);
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <p class="math-hint">Last letter starts the next word</p>
        <div class="math-problem">${word} → ?</div>
        <p class="wc-clue">Next word must start with <strong>${last}</strong></p>
        <div class="math-choices" id="ch"></div>
      </div>`;
    choices.forEach(opt => {
      const b = document.createElement('button');
      b.textContent = opt;
      b.onclick = () => pickWord(opt, b);
      root.querySelector('#ch').appendChild(b);
    });
  }

  function pickWord(opt, btn) {
    if (lock) return;
    lock = true;
    if (opt === answer) {
      btn.classList.add('correct');
      score += 10;
      root.querySelector('#sc').textContent = score;
      ctx.reportScore(score);
      word = answer;
      if (CHAINS[word]) answer = pick(CHAINS[word]);
      else { word = pick(Object.keys(CHAINS)); answer = pick(CHAINS[word]); }
      setTimeout(() => { lock = false; render(); }, 600);
    } else {
      btn.classList.add('wrong');
      root.querySelectorAll('#ch button').forEach(b => { if (b.textContent === answer) b.classList.add('correct'); });
      setTimeout(() => { lock = false; render(); }, 900);
    }
  }

  render();
}
