function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

export function initGame(root, ctx) {
  let target = randInt(1, 100);
  let low = 1, high = 100, guesses = 0, score = 0, won = false;

  function render(msg = 'I\'m thinking of a number from 1 to 100!') {
    root.innerHTML = `<div class="game-panel">
      <p class="game-score-line">Score: <span id="sc">${score}</span> • Guesses: ${guesses}</p>
      <p class="math-hint">${msg}</p>
      <div class="math-input-row">
        <input type="number" id="guess" min="1" max="100" placeholder="?" ${won ? 'disabled' : ''}>
        <button class="game-btn" id="go" ${won ? 'disabled' : ''}>Guess</button>
      </div>
      <p class="math-hint">Range: ${low} – ${high}</p>
      ${won ? '<div style="text-align:center;margin-top:12px"><button class="game-btn" id="again">Play Again</button></div>' : ''}
    </div>`;
    const input = root.querySelector('#guess');
    const submit = () => {
      const n = parseInt(input.value, 10);
      if (!n || n < 1 || n > 100) return;
      guesses++;
      if (n === target) {
        won = true;
        score += Math.max(100 - guesses * 8, 20);
        ctx.reportScore(score);
        render(`🎉 Yes! It was ${target}!`);
        root.querySelector('#again').onclick = () => {
          target = randInt(1, 100); low = 1; high = 100; guesses = 0; won = false;
          render();
        };
        return;
      }
      if (n < target) { low = Math.max(low, n + 1); render(`Too low! Try higher.`); }
      else { high = Math.min(high, n - 1); render(`Too high! Try lower.`); }
    };
    root.querySelector('#go').onclick = submit;
    input.onkeydown = e => { if (e.key === 'Enter') submit(); };
    if (!won) input.focus();
  }
  render();
}
