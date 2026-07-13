const EMOJIS = ['🦋', '🌺', '🐶', '🍎', '⭐', '🎈', '🐸', '🦄'];

export function initGame(root, ctx) {
  let cards = [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);
  let flipped = [];
  let matched = 0;
  let score = 0;
  let lock = false;

  function render() {
    root.innerHTML = `<div class="game-panel"><p class="game-score-line">Pairs: ${matched}/${EMOJIS.length} • Score: <span id="sc">${score}</span></p><div class="mem-grid" id="g"></div></div>`;
    const g = root.querySelector('#g');
    cards.forEach((em, i) => {
      const b = document.createElement('button');
      b.className = 'mem-card hidden';
      b.dataset.i = i;
      b.textContent = '?';
      b.onclick = async () => {
        if (lock || b.classList.contains('matched') || flipped.includes(i)) return;
        b.classList.remove('hidden'); b.textContent = em;
        flipped.push(i);
        if (flipped.length === 2) {
          lock = true;
          const [a, b2] = flipped;
          if (cards[a] === cards[b2]) {
            matched++; score += 10;
            g.children[a].classList.add('matched');
            g.children[b2].classList.add('matched');
            root.querySelector('#sc').textContent = score;
            if (matched === EMOJIS.length) { score += 50; ctx.reportScore(score); alert('🎉 All pairs found!'); }
          } else {
            await new Promise(r => setTimeout(r, 700));
            g.children[a].classList.add('hidden'); g.children[a].textContent = '?';
            g.children[b2].classList.add('hidden'); g.children[b2].textContent = '?';
          }
          flipped = []; lock = false;
        }
      };
      g.appendChild(b);
    });
  }
  render();
}
