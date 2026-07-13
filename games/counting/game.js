export function initGame(root, ctx) {
  let score = 0;
  const emojis = ['🍎', '⭐', '🐶', '🌸', '🎈', '🐸'];

  function round() {
    const em = emojis[Math.floor(Math.random() * emojis.length)];
    const n = Math.floor(Math.random() * 8) + 1;
    const opts = new Set([n]);
    while (opts.size < 4) opts.add(Math.max(1, n + Math.floor(Math.random() * 7) - 3));
    const options = [...opts].sort(() => Math.random() - 0.5);

    const items = Array.from({ length: n }, () => `<span class="cnt-item">${em}</span>`).join('');
    root.innerHTML = `<div class="game-panel centered">
      <p class="game-score-line">Score: ${score}</p>
      <p class="cnt-prompt">How many do you see?</p>
      <div class="cnt-objects">${items}</div>
      <div class="math-choices" id="opts"></div>
    </div>`;
    const o = root.querySelector('#opts');
    options.forEach(opt => {
      const b = document.createElement('button');
      b.textContent = opt;
      b.onclick = () => {
        if (opt === n) { score += 10; ctx.reportScore(score); round(); }
        else { b.classList.add('wrong'); }
      };
      o.appendChild(b);
    });
  }
  round();
}
