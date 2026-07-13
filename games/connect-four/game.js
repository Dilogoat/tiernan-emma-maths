const ROWS = 6, COLS = 7;

function emptyBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
}

function drop(board, col, player) {
  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === 0) {
      board[r][col] = player;
      return r;
    }
  }
  return -1;
}

function win(board, player) {
  const check = (r, c, dr, dc) => {
    for (let i = 0; i < 4; i++) {
      const nr = r + dr * i, nc = c + dc * i;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || board[nr][nc] !== player) return false;
    }
    return true;
  };
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c] !== player) continue;
      if (check(r, c, 0, 1) || check(r, c, 1, 0) || check(r, c, 1, 1) || check(r, c, 1, -1)) return true;
    }
  }
  return false;
}

function aiMove(board) {
  for (let c = 0; c < COLS; c++) {
    const copy = board.map(r => [...r]);
    if (drop(copy, c, 2) >= 0 && win(copy, 2)) return c;
  }
  for (let c = 0; c < COLS; c++) {
    const copy = board.map(r => [...r]);
    if (drop(copy, c, 1) >= 0 && win(copy, 1)) return c;
  }
  const valid = [...Array(COLS)].map((_, c) => c).filter(c => board[0][c] === 0);
  return valid[Math.floor(Math.random() * valid.length)];
}

export function initGame(root, ctx) {
  let board = emptyBoard();
  let turn = 1;
  let score = 0;
  let over = false;
  let msg = 'Your turn — tap a column (🔴)';

  function render() {
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <p class="c4-status" id="st">${msg}</p>
        <div class="c4-board" id="bd"></div>
        <div class="c4-actions">${over ? '<button class="game-btn" id="reset">Play Again</button>' : ''}</div>
      </div>`;
    const bd = root.querySelector('#bd');
    for (let c = 0; c < COLS; c++) {
      const col = document.createElement('div');
      col.className = 'c4-col';
      col.onclick = () => play(c);
      for (let r = 0; r < ROWS; r++) {
        const cell = document.createElement('div');
        cell.className = 'c4-cell' + (board[r][c] === 1 ? ' p1' : board[r][c] === 2 ? ' p2' : '');
        col.appendChild(cell);
      }
      bd.appendChild(col);
    }
    root.querySelector('#reset')?.addEventListener('click', reset);
  }

  function play(c) {
    if (over || turn !== 1) return;
    const row = drop(board, c, 1);
    if (row < 0) return;
    if (win(board, 1)) {
      over = true; score += 50; msg = '🎉 You win!';
      ctx.reportScore(score);
      render(); return;
    }
    if (board.every(r => r.every(x => x))) { over = true; msg = 'Draw!'; render(); return; }
    turn = 2;
    msg = 'Computer thinking…';
    render();
    setTimeout(() => {
      const ac = aiMove(board);
      drop(board, ac, 2);
      if (win(board, 2)) { over = true; msg = 'Computer wins — try again!'; }
      else if (board.every(r => r.every(x => x))) { over = true; msg = 'Draw!'; }
      else { turn = 1; msg = 'Your turn — tap a column (🔴)'; }
      render();
    }, 400);
  }

  function reset() {
    board = emptyBoard();
    turn = 1;
    over = false;
    msg = 'Your turn — tap a column (🔴)';
    render();
  }

  render();
}
