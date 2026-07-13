const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

export function initGame(root, ctx) {
  let board = Array(9).fill(''), turn = 'X', score = 0;

  function checkWin(p) {
    return WINS.some(w => w.every(i => board[i] === p));
  }

  function aiMove() {
    const empty = board.map((v,i) => v ? -1 : i).filter(i => i >= 0);
    if (!empty.length) return;
    for (const i of empty) { board[i] = 'O'; if (checkWin('O')) return; board[i] = ''; }
    for (const i of empty) { board[i] = 'X'; if (checkWin('X')) { board[i] = ''; board[empty.find(e => e === i) ?? empty[0]] = 'O'; return; } board[i] = ''; }
    board[empty[Math.floor(Math.random() * empty.length)]] = 'O';
  }

  function render(msg = '') {
    root.innerHTML = `<div class="game-panel centered"><p class="game-score-line">You are X • Wins: <span id="sc">${score}</span></p><div class="ttt" id="g"></div><p id="msg" class="game-msg">${msg}</p><button class="game-btn" id="new">New Game</button></div>`;
    const g = root.querySelector('#g');
    board.forEach((v, i) => {
      const b = document.createElement('button');
      b.textContent = v; b.disabled = !!v || turn !== 'X';
      b.onclick = () => {
        if (board[i] || turn !== 'X') return;
        board[i] = 'X';
        if (checkWin('X')) { score++; ctx.reportScore(score); render('🎉 You win!'); return; }
        if (board.every(Boolean)) { render('Draw!'); return; }
        turn = 'O'; aiMove();
        if (checkWin('O')) { render('Computer wins! Try again.'); return; }
        if (board.every(Boolean)) { render('Draw!'); return; }
        turn = 'X'; render();
      };
      g.appendChild(b);
    });
    root.querySelector('#new').onclick = () => { board = Array(9).fill(''); turn = 'X'; render(); };
  }
  render();
}
