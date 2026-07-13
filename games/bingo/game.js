const COLS = ['B', 'I', 'N', 'G', 'O'];
const RANGES = [[1,15],[16,30],[31,45],[46,60],[61,75]];

function makeCard() {
  const card = COLS.map((_, ci) => {
    const pool = [];
    for (let n = RANGES[ci][0]; n <= RANGES[ci][1]; n++) pool.push(n);
    pool.sort(() => Math.random() - 0.5);
    return pool.slice(0, 5);
  });
  card[2][2] = 'FREE';
  return card;
}

function checkBingo(card, marked) {
  const lines = [];
  for (let r = 0; r < 5; r++) lines.push([[r,0],[r,1],[r,2],[r,3],[r,4]]);
  for (let c = 0; c < 5; c++) lines.push([[0,c],[1,c],[2,c],[3,c],[4,c]]);
  lines.push([[0,0],[1,1],[2,2],[3,3],[4,4]], [[0,4],[1,3],[2,2],[3,1],[4,0]]);
  return lines.some(line => line.every(([r,c]) => {
    const v = card[c][r];
    return v === 'FREE' || marked.has(v);
  }));
}

export function initGame(root, ctx) {
  let card = makeCard(), marked = new Set(['FREE']), pool = [], called = [], score = 0, playing = false;

  function buildPool() {
    pool = [];
    for (let n = 1; n <= 75; n++) pool.push(n);
    pool.sort(() => Math.random() - 0.5);
  }

  function render() {
    root.innerHTML = `
      <div class="game-panel bingo-panel">
        <p class="game-score-line">Bingos: <span id="sc">${score}</span></p>
        <p class="bingo-called" id="call">${called.length ? `Called: ${called[called.length - 1]}` : 'Press Start to play!'}</p>
        <div class="bingo-header">${COLS.map(c => `<span>${c}</span>`).join('')}</div>
        <div class="bingo-card" id="card"></div>
        <div class="bingo-actions">
          <button class="game-btn" id="start">${playing ? 'Draw Number' : 'Start Game'}</button>
          <button class="game-btn secondary" id="new">New Card</button>
        </div>
      </div>`;

    const cardEl = root.querySelector('#card');
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const v = card[c][r];
        const cell = document.createElement('div');
        cell.className = 'bingo-cell' + (marked.has(v) ? ' marked' : '') + (v === 'FREE' ? ' free' : '');
        cell.textContent = v;
        if (v !== 'FREE' && playing) {
          cell.onclick = () => {
            if (called.includes(v)) {
              marked.add(v);
              if (checkBingo(card, marked)) {
                score++;
                ctx.reportScore(score);
                root.querySelector('#call').textContent = '🎉 BINGO!';
              }
              render();
            }
          };
        }
        cardEl.appendChild(cell);
      }
    }

    root.querySelector('#start').onclick = () => {
      if (!playing) { playing = true; buildPool(); called = []; marked = new Set(['FREE']); }
      if (pool.length) {
        const n = pool.pop();
        called.push(n);
        marked.add(n);
        if (checkBingo(card, marked)) {
          score++;
          ctx.reportScore(score);
        }
      }
      render();
    };

    root.querySelector('#new').onclick = () => {
      card = makeCard();
      marked = new Set(['FREE']);
      called = [];
      playing = false;
      buildPool();
      render();
    };
  }

  buildPool();
  render();
}
