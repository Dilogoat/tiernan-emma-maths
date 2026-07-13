const PICTURES = [
  ['🌞', '🌈', '☁️', '🦋', '🌸', '🐝', '🍀', '🌻', '🌙'],
  ['🐶', '🐱', '🐰', '🐻', '🦊', '🐼', '🦁', '🐸', '🐧'],
  ['🍎', '🍌', '🍇', '🍊', '🍓', '🍉', '🥝', '🍑', '🍒'],
  ['⚽', '🏀', '🎾', '🏈', '⚾', '🎱', '🏐', '🥎', '🎳'],
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function initGame(root, ctx) {
  const SIZE = 3;
  let target = PICTURES[Math.floor(Math.random() * PICTURES.length)];
  let tiles = shuffle([...target]);
  let selected = null, moves = 0, score = 0, won = false;

  function solved() {
    return tiles.every((t, i) => t === target[i]);
  }

  function render() {
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Moves: <span id="mv">${moves}</span> • Score: <span id="sc">${score}</span></p>
        <p class="jg-hint">${won ? '🎉 Picture complete!' : 'Tap two tiles to swap them'}</p>
        <div class="jg-grid" id="grid"></div>
        <button class="game-btn" id="new" style="margin-top:12px">New Picture</button>
      </div>`;
    const grid = root.querySelector('#grid');
    tiles.forEach((emoji, i) => {
      const btn = document.createElement('button');
      btn.className = 'jg-tile' + (selected === i ? ' sel' : '');
      btn.textContent = emoji;
      btn.onclick = () => tap(i);
      grid.appendChild(btn);
    });
    root.querySelector('#new').onclick = reset;
  }

  function tap(i) {
    if (won) return;
    if (selected === null) {
      selected = i;
      render();
      return;
    }
    if (selected === i) { selected = null; render(); return; }
    [tiles[selected], tiles[i]] = [tiles[i], tiles[selected]];
    selected = null;
    moves++;
    if (solved()) {
      won = true;
      score += Math.max(30, 150 - moves * 5);
      ctx.reportScore(score);
    }
    render();
  }

  function reset() {
    target = PICTURES[Math.floor(Math.random() * PICTURES.length)];
    do { tiles = shuffle([...target]); } while (solved());
    selected = null;
    moves = 0;
    won = false;
    render();
  }

  render();
}
