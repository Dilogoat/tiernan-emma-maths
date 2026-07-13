export function makeQuizGame({ makeQuestion, hint = '' }) {
  return function initGame(root, ctx) {
    let score = 0, q = makeQuestion(), lock = false;

    function render() {
      root.innerHTML = `<div class="game-panel"><p class="game-score-line">Score: <span id="sc">${score}</span></p>
        ${hint ? `<p class="math-hint">${q.hint || hint}</p>` : ''}
        ${q.emoji ? `<div class="quiz-emoji">${q.emoji}</div>` : ''}
        <div class="math-problem">${q.prompt}</div>
        <div class="math-choices${q.cols3 ? ' cols-3' : ''}" id="ch"></div></div>`;
      q.choices.forEach(opt => {
        const b = document.createElement('button');
        b.textContent = opt;
        b.onclick = () => pick(opt, b);
        root.querySelector('#ch').appendChild(b);
      });
    }

    function pick(opt, btn) {
      if (lock) return;
      lock = true;
      if (opt === q.answer) {
        btn.classList.add('correct');
        score += q.points || 10;
        root.querySelector('#sc').textContent = score;
        ctx.reportScore(score);
        setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 600);
      } else {
        btn.classList.add('wrong');
        root.querySelectorAll('#ch button').forEach(b => { if (b.textContent === q.answer) b.classList.add('correct'); });
        setTimeout(() => { q = makeQuestion(); lock = false; render(); }, 900);
      }
    }
    render();
  };
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

export function wrongChoices(correct, pool, n = 3) {
  const wrong = shuffle(pool.filter(x => x !== correct)).slice(0, n);
  return shuffle([correct, ...wrong]);
}

export { pick, shuffle };
