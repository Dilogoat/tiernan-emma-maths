const FRACTIONS = [
  { num: 1, den: 2, label: '½' },
  { num: 1, den: 4, label: '¼' },
  { num: 3, den: 4, label: '¾' },
  { num: 1, den: 3, label: '⅓' },
  { num: 2, den: 3, label: '⅔' },
];

function pickQuestion() {
  const f = FRACTIONS[Math.floor(Math.random() * FRACTIONS.length)];
  const wrong = FRACTIONS.filter(x => x.label !== f.label)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const choices = [f, ...wrong].sort(() => Math.random() - 0.5);
  return { answer: f, choices };
}

export function initGame(root, ctx) {
  let score = 0;
  let q = pickQuestion();
  let lock = false;

  function renderPizza(den, eaten) {
    const slices = [];
    for (let i = 0; i < den; i++) {
      const eatenClass = i < eaten ? 'eaten' : '';
      slices.push(`<div class="pizza-slice ${eatenClass}" style="transform:rotate(${(360 / den) * i}deg)"></div>`);
    }
    return `<div class="pizza">${slices.join('')}<span class="pizza-center">🍕</span></div>`;
  }

  function render() {
    const eaten = q.answer.num;
    const den = q.answer.den;
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <p class="frac-prompt">What fraction of the pizza is left?</p>
        <div class="pizza-wrap">${renderPizza(den, den - eaten)}</div>
        <div class="frac-choices" id="ch"></div>
      </div>`;
    const box = root.querySelector('#ch');
    q.choices.forEach(f => {
      const b = document.createElement('button');
      b.textContent = f.label;
      b.onclick = () => answer(f, b);
      box.appendChild(b);
    });
  }

  function answer(f, btn) {
    if (lock) return;
    lock = true;
    if (f.label === q.answer.label) {
      btn.classList.add('correct');
      score += 15;
      root.querySelector('#sc').textContent = score;
      ctx.reportScore(score);
      setTimeout(() => { q = pickQuestion(); lock = false; render(); }, 700);
    } else {
      btn.classList.add('wrong');
      [...root.querySelectorAll('#ch button')].forEach(b => {
        if (b.textContent === q.answer.label) b.classList.add('correct');
      });
      setTimeout(() => { q = pickQuestion(); lock = false; render(); }, 900);
    }
  }

  render();
}
