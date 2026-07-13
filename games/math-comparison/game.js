function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

function makeQuestion() {
  const a = randInt(1, 50);
  const b = randInt(1, 50);
  const correct = a > b ? '>' : a < b ? '<' : '=';
  const choices = ['>', '<', '='].sort(() => Math.random() - 0.5);
  return { a, b, correct, choices, prompt: 'Pick the right symbol:' };
}

export function initGame(root, ctx) {
  let score = 0, q = makeQuestion(), lock = false;

  function render() {
    root.innerHTML = `<div class="game-panel"><p class="game-score-line">Score: <span id="sc">${score}</span></p>
      <p class="math-hint">${q.prompt}</p>
      <div class="math-problem">${q.a} ___ ${q.b}</div>
      <div class="math-choices cols-3" id="ch"></div></div>`;
    q.choices.forEach(sym => {
      const b = document.createElement('button');
      b.textContent = sym;
      b.onclick = () => pick(sym, b);
      root.querySelector('#ch').appendChild(b);
    });
  }

  function pick(sym, btn) {
    if (lock) return;
    lock = true;
    if (sym === q.correct) {
      btn.classList.add('correct');
      score += 10;
      root.querySelector('#sc').textContent = score;
      ctx.reportScore(score);
      setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 600);
    } else {
      btn.classList.add('wrong');
      root.querySelectorAll('#ch button').forEach(b => { if (b.textContent === q.correct) b.classList.add('correct'); });
      setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 900);
    }
  }
  render();
}
