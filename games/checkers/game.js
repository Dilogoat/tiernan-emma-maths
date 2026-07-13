const SIZE = 8;

function initBoard() {
  const b = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < SIZE; c++)
      if ((r + c) % 2 === 1) b[r][c] = { p: 2, k: false };
  for (let r = 5; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if ((r + c) % 2 === 1) b[r][c] = { p: 1, k: false };
  return b;
}

function movesFor(board, r, c, player) {
  const piece = board[r][c];
  if (!piece || piece.p !== player) return [];
  const dirs = piece.k ? [[-1,-1],[-1,1],[1,-1],[1,1]] : player === 1 ? [[-1,-1],[-1,1]] : [[1,-1],[1,1]];
  const result = [];
  for (const [dr, dc] of dirs) {
    const nr = r + dr, nc = c + dc;
    if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) continue;
    if (!board[nr][nc]) {
      result.push({ from: [r,c], to: [nr,nc], jump: false });
    } else if (board[nr][nc].p !== player) {
      const jr = nr + dr, jc = nc + dc;
      if (jr >= 0 && jr < SIZE && jc >= 0 && jc < SIZE && !board[jr][jc])
        result.push({ from: [r,c], to: [jr,jc], jump: true, cap: [nr,nc] });
    }
  }
  return result;
}

function allMoves(board, player) {
  const jumps = [], normal = [];
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++) {
      const m = movesFor(board, r, c, player);
      m.forEach(x => (x.jump ? jumps : normal).push(x));
    }
  return jumps.length ? jumps : normal;
}

function applyMove(board, m) {
  const nb = board.map(row => row.map(cell => cell ? { ...cell } : null));
  const piece = nb[m.from[0]][m.from[1]];
  nb[m.from[0]][m.from[1]] = null;
  nb[m.to[0]][m.to[1]] = piece;
  if (m.jump) nb[m.cap[0]][m.cap[1]] = null;
  if (piece.p === 1 && m.to[0] === 0) piece.k = true;
  if (piece.p === 2 && m.to[0] === SIZE - 1) piece.k = true;
  return nb;
}

function countPieces(board, player) {
  let n = 0;
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if (board[r][c]?.p === player) n++;
  return n;
}

export function initGame(root, ctx) {
  let board = initBoard(), turn = 1, score = 0, vsCpu = true, selected = null, msg = 'Red goes first (you)';

  function render() {
    root.innerHTML = `
      <div class="game-panel ck-panel">
        <p class="game-score-line">Wins: <span id="sc">${score}</span></p>
        <p class="ck-msg" id="st">${msg}</p>
        <div class="ck-mode">
          <button class="game-btn secondary ${vsCpu ? 'active' : ''}" id="cpu">vs Computer</button>
          <button class="game-btn secondary ${!vsCpu ? 'active' : ''}" id="hot">Hot Seat</button>
        </div>
        <div class="ck-board" id="bd"></div>
        <button class="game-btn" id="new" style="margin-top:12px">New Game</button>
      </div>`;

    const bd = root.querySelector('#bd');
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const cell = document.createElement('button');
        cell.className = 'ck-cell' + ((r + c) % 2 === 0 ? ' light' : ' dark');
        const p = board[r][c];
        if (p) {
          cell.textContent = p.p === 1 ? '🔴' : '⚫';
          if (p.k) cell.textContent += '👑';
        }
        if (selected && selected[0] === r && selected[1] === c) cell.classList.add('sel');
        cell.onclick = () => tap(r, c);
        bd.appendChild(cell);
      }
    }

    root.querySelector('#cpu').onclick = () => { vsCpu = true; reset(); };
    root.querySelector('#hot').onclick = () => { vsCpu = false; reset(); };
    root.querySelector('#new').onclick = reset;
  }

  function reset() {
    board = initBoard();
    turn = 1;
    selected = null;
    msg = turn === 1 ? 'Red goes first' : 'Black goes first';
    render();
  }

  function endCheck() {
    const opp = turn === 1 ? 2 : 1;
    if (countPieces(board, opp) === 0 || allMoves(board, opp).length === 0) {
      if (turn === 1) { score++; ctx.reportScore(score); msg = '🎉 Red wins!'; }
      else msg = '⚫ Black wins!';
      return true;
    }
    return false;
  }

  function tap(r, c) {
    if ((r + c) % 2 === 0) return;
    const moves = allMoves(board, turn);
    if (!moves.length) { endCheck(); render(); return; }

    if (selected) {
      const m = moves.find(x => x.from[0] === selected[0] && x.from[1] === selected[1] && x.to[0] === r && x.to[1] === c);
      if (m) {
        board = applyMove(board, m);
        selected = null;
        if (endCheck()) { render(); return; }
        turn = turn === 1 ? 2 : 1;
        msg = turn === 1 ? 'Red to move' : 'Black to move';
        render();
        if (vsCpu && turn === 2) setTimeout(cpuTurn, 400);
        return;
      }
    }

    if (board[r][c]?.p === turn) {
      selected = [r, c];
      msg = 'Tap a highlighted square to move';
    } else {
      selected = null;
    }
    render();
    highlightMoves(moves);
  }

  function highlightMoves(moves) {
    if (!selected) return;
    root.querySelectorAll('.ck-cell').forEach((cell, i) => {
      const r = Math.floor(i / SIZE), c = i % SIZE;
      if (moves.some(m => m.from[0] === selected[0] && m.from[1] === selected[1] && m.to[0] === r && m.to[1] === c))
        cell.classList.add('target');
    });
  }

  function cpuTurn() {
    const moves = allMoves(board, 2);
    if (!moves.length) { endCheck(); render(); return; }
    const jumps = moves.filter(m => m.jump);
    const pick = (jumps.length ? jumps : moves)[Math.floor(Math.random() * (jumps.length || moves.length))];
    board = applyMove(board, pick);
    if (endCheck()) { render(); return; }
    turn = 1;
    msg = 'Your turn (Red)';
    render();
  }

  render();
}
