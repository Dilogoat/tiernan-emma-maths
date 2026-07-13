const ROWS = 6, COLS = 6;

function initialCars() {
  return [
    { id: 'red', row: 2, col: 1, len: 2, dir: 'H', red: true },
    { id: 'v1', row: 0, col: 4, len: 2, dir: 'V' },
    { id: 'v2', row: 1, col: 1, len: 3, dir: 'V' },
    { id: 'v3', row: 1, col: 3, len: 2, dir: 'V' },
    { id: 'h1', row: 4, col: 1, len: 2, dir: 'H' },
    { id: 'h2', row: 5, col: 3, len: 3, dir: 'H' }
  ];
}

function occupies(cars, skipId) {
  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  for (const car of cars) {
    if (car.id === skipId) continue;
    for (let i = 0; i < car.len; i++) {
      const r = car.dir === 'H' ? car.row : car.row + i;
      const c = car.dir === 'H' ? car.col + i : car.col;
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS) grid[r][c] = car.id;
    }
  }
  return grid;
}

function canMove(cars, carId, delta) {
  const car = cars.find(c => c.id === carId);
  if (!car) return false;
  const grid = occupies(cars, carId);
  if (car.dir === 'H') {
    if (delta > 0) {
      const nc = car.col + car.len;
      if (car.red && nc >= COLS) return true;
      return nc < COLS && !grid[car.row][nc];
    }
    return car.col + delta >= 0 && !grid[car.row][car.col + delta];
  }
  if (delta > 0) {
    const nr = car.row + car.len;
    return nr < ROWS && !grid[nr][car.col];
  }
  return car.row + delta >= 0 && !grid[car.row + delta][car.col];
}

function moveCar(cars, carId, delta) {
  return cars.map(c => c.id === carId ? { ...c, col: c.dir === 'H' ? c.col + delta : c.col, row: c.dir === 'V' ? c.row + delta : c.row } : c);
}

function won(cars) {
  const red = cars.find(c => c.red);
  return red && red.col + red.len >= COLS;
}

export function initGame(root, ctx) {
  let cars = initialCars(), moves = 0, bestMoves = Infinity, selected = null, score = 0;

  function render(msg = 'Free the red car 🚗 — tap a car, then use arrows!') {
    const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    cars.forEach(car => {
      for (let i = 0; i < car.len; i++) {
        const r = car.dir === 'H' ? car.row : car.row + i;
        const c = car.dir === 'H' ? car.col + i : car.col;
        if (r >= 0 && r < ROWS && c >= 0 && c < COLS) grid[r][c] = car;
      }
    });

    root.innerHTML = `
      <div class="game-panel tj-panel">
        <p class="game-score-line">Moves: <span id="mv">${moves}</span> • Wins: <span id="sc">${score}</span></p>
        <p class="tj-msg" id="msg">${msg}</p>
        <div class="tj-board" id="bd"></div>
        <div class="tj-arrows" id="ar" style="display:none">
          <button class="game-btn secondary" id="back">◀ / ▲</button>
          <button class="game-btn secondary" id="fwd">▶ / ▼</button>
        </div>
        <button class="game-btn" id="reset" style="margin-top:12px">Reset Puzzle</button>
      </div>`;

    const bd = root.querySelector('#bd');
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = document.createElement('div');
        cell.className = 'tj-cell';
        const car = grid[r][c];
        if (car) {
          const isHead = car.dir === 'H' ? c === car.col : r === car.row;
          if (isHead) {
            cell.className += ' tj-car' + (car.red ? ' red' : '') + (selected === car.id ? ' sel' : '');
            cell.textContent = car.red ? '🚗' : car.dir === 'H' ? '🚙' : '🚕';
            cell.onclick = () => select(car.id);
          } else {
            cell.className += ' tj-body' + (car.red ? ' red' : '');
          }
        }
        if (r === 2 && c === COLS - 1) cell.classList.add('exit');
        bd.appendChild(cell);
      }
    }

    root.querySelector('#reset').onclick = () => { cars = initialCars(); moves = 0; selected = null; render(); };
    root.querySelector('#back').onclick = () => tryMove(-1);
    root.querySelector('#fwd').onclick = () => tryMove(1);
  }

  function select(id) {
    selected = id;
    root.querySelector('#ar').style.display = 'flex';
    render('Use arrows to slide the car');
    root.querySelector('#ar').style.display = 'flex';
  }

  function tryMove(delta) {
    if (!selected || !canMove(cars, selected, delta)) return;
    cars = moveCar(cars, selected, delta);
    moves++;
    if (won(cars)) {
      score++;
      const pts = Math.max(100 - moves * 5, 10);
      ctx.reportScore(score * 100 + pts);
      render('🎉 Red car escaped! Tap Reset for another go.');
      selected = null;
      return;
    }
    render();
    if (selected) {
      root.querySelector('#ar').style.display = 'flex';
      root.querySelector('#mv').textContent = moves;
    }
  }

  render();
}
