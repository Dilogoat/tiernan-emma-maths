function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function solvable(tiles) {
  let inv = 0;
  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i] === 0) continue;
    for (let j = i + 1; j < tiles.length; j++) {
      if (tiles[j] && tiles[i] > tiles[j]) inv++;
    }
  }
  return inv % 2 === 0;
}

function newBoard() {
  let tiles;
  do {
    tiles = shuffle([...Array(16).keys()]);
  } while (!solvable(tiles));
  return tiles;
}

export function initGame(root, ctx) {
  let tiles = newBoard(), moves = 0, score = 0, won = false;

  function render() {
    root.innerHTML = `<div class="game-panel">
      <p class="game-score-line">Moves: <span id="mv">${moves}</span> • Score: <span id="sc">${score}</span></p>
      <p class="math-hint">${won ? '🎉 You solved it!' : 'Slide tiles into place (1–15)'}</p>
      <div class="fp-grid" id="grid"></div>
      <div style="text-align:center;margin-top:12px"><button class="game-btn" id="new">New Puzzle</button></div>
    </div>`;
    const grid = root.querySelector('#grid');
    tiles.forEach((n, i) => {
      const b = document.createElement('button');
      b.className = 'fp-tile' + (n === 0 ? ' empty' : '');
      b.textContent = n || '';
      b.onclick = () => move(i);
      grid.appendChild(b);
    });
    root.querySelector('#new').onclick = reset;
  }

  function move(i) {
    if (won) return;
    const empty = tiles.indexOf(0);
    const r1 = Math.floor(i / 4), c1 = i % 4;
    const r2 = Math.floor(empty / 4), c2 = empty % 4;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;
    [tiles[i], tiles[empty]] = [tiles[empty], tiles[i]];
    moves++;
    if (tiles.every((n, idx) => n === idx)) {
      won = true;
      score += Math.max(50, 500 - moves * 5);
      ctx.reportScore(score);
    }
    render();
  }

  function reset() {
    tiles = newBoard();
    moves = 0;
    won = false;
    render();
  }

  render();
}
