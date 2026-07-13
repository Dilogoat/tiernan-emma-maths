export function initGame(root, ctx) {
  let seq = [], player = [], score = 0, lock = false;
  const labels = ['Red', 'Blue', 'Green', 'Yellow'];

  function render(msg = 'Watch the pattern…') {
    root.innerHTML = `<div class="game-panel centered">
      <p class="game-score-line">Level: ${seq.length} • Score: ${score}</p>
      <p id="msg" class="game-msg" style="margin-bottom:12px">${msg}</p>
      <div class="simon" id="pad"></div>
      <button class="game-btn" id="start" style="margin-top:12px">Start / Next</button>
    </div>`;
    const pad = root.querySelector('#pad');
    labels.forEach((l, i) => {
      const b = document.createElement('button');
      b.className = `c${i}`; b.textContent = l;
      b.onclick = () => onPress(i);
      pad.appendChild(b);
    });
    root.querySelector('#start').onclick = () => { seq.push(Math.floor(Math.random() * 4)); player = []; playSeq(); };
  }

  async function flash(i) {
    const btns = root.querySelectorAll('.simon button');
    btns[i].classList.add('lit');
    await new Promise(r => setTimeout(r, 400));
    btns[i].classList.remove('lit');
    await new Promise(r => setTimeout(r, 150));
  }

  async function playSeq() {
    lock = true;
    root.querySelector('#msg').textContent = 'Watch…';
    for (const i of seq) await flash(i);
    lock = false;
    root.querySelector('#msg').textContent = 'Your turn!';
  }

  function onPress(i) {
    if (lock) return;
    flash(i);
    player.push(i);
    if (player[player.length - 1] !== seq[player.length - 1]) {
      root.querySelector('#msg').textContent = 'Wrong! Try again.';
      ctx.reportScore(score);
      seq = []; player = [];
      return;
    }
    if (player.length === seq.length) {
      score += seq.length * 5;
      root.querySelector('#msg').textContent = '✅ Correct! Press Start for next level.';
      ctx.reportScore(score);
      player = [];
    }
  }
  render('Press Start to begin!');
}
