const QUESTIONS = [
  { flag: '🇫🇷', q: 'What is the capital of France?', a: 'Paris', wrong: ['London', 'Berlin', 'Madrid'] },
  { flag: '🇮🇪', q: 'What is the capital of Ireland?', a: 'Dublin', wrong: ['Cork', 'Belfast', 'Galway'] },
  { flag: '🇪🇸', q: 'What is the capital of Spain?', a: 'Madrid', wrong: ['Barcelona', 'Lisbon', 'Rome'] },
  { flag: '🇮🇹', q: 'What is the capital of Italy?', a: 'Rome', wrong: ['Milan', 'Venice', 'Naples'] },
  { flag: '🇩🇪', q: 'What is the capital of Germany?', a: 'Berlin', wrong: ['Munich', 'Hamburg', 'Frankfurt'] },
  { flag: '🇬🇧', q: 'What is the capital of the United Kingdom?', a: 'London', wrong: ['Edinburgh', 'Cardiff', 'Dublin'] },
  { flag: '🇺🇸', q: 'What is the capital of the USA?', a: 'Washington D.C.', wrong: ['New York', 'Los Angeles', 'Chicago'] },
  { flag: '🇨🇦', q: 'What is the capital of Canada?', a: 'Ottawa', wrong: ['Toronto', 'Vancouver', 'Montreal'] },
  { flag: '🇦🇺', q: 'What is the capital of Australia?', a: 'Canberra', wrong: ['Sydney', 'Melbourne', 'Perth'] },
  { flag: '🇯🇵', q: 'What is the capital of Japan?', a: 'Tokyo', wrong: ['Osaka', 'Kyoto', 'Seoul'] },
  { flag: '🇧🇷', q: 'What is the capital of Brazil?', a: 'Brasília', wrong: ['Rio de Janeiro', 'São Paulo', 'Buenos Aires'] },
  { flag: '🇪🇬', q: 'What is the capital of Egypt?', a: 'Cairo', wrong: ['Alexandria', 'Luxor', 'Casablanca'] },
  { flag: '🇿🇦', q: 'What is the capital of South Africa?', a: 'Pretoria', wrong: ['Cape Town', 'Johannesburg', 'Durban'] },
  { flag: '🇳🇴', q: 'What is the capital of Norway?', a: 'Oslo', wrong: ['Bergen', 'Stockholm', 'Copenhagen'] },
  { flag: '🇵🇱', q: 'What is the capital of Poland?', a: 'Warsaw', wrong: ['Kraków', 'Prague', 'Budapest'] },
  { flag: '🇬🇷', q: 'What is the capital of Greece?', a: 'Athens', wrong: ['Thessaloniki', 'Istanbul', 'Rome'] },
  { flag: '🇮🇳', q: 'What is the capital of India?', a: 'New Delhi', wrong: ['Mumbai', 'Bangalore', 'Kolkata'] },
  { flag: '🇨🇳', q: 'What is the capital of China?', a: 'Beijing', wrong: ['Shanghai', 'Hong Kong', 'Tokyo'] },
  { flag: '🇲🇽', q: 'What is the capital of Mexico?', a: 'Mexico City', wrong: ['Cancún', 'Guadalajara', 'Havana'] },
  { flag: '🇳🇿', q: 'What is the capital of New Zealand?', a: 'Wellington', wrong: ['Auckland', 'Christchurch', 'Sydney'] },
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function pickQuestion(used) {
  const pool = QUESTIONS.filter((_, i) => !used.has(i));
  if (!pool.length) return null;
  const item = pool[Math.floor(Math.random() * pool.length)];
  const idx = QUESTIONS.indexOf(item);
  const choices = shuffle([item.a, ...item.wrong]);
  return { ...item, choices, idx };
}

export function initGame(root, ctx) {
  let score = 0;
  let correct = 0;
  let total = 0;
  let used = new Set();
  let q = pickQuestion(used);
  let lock = false;

  function render() {
    if (!q) {
      root.innerHTML = `
        <div class="game-panel">
          <p class="game-score-line">Final score: ${score}</p>
          <p class="geo-q">You got ${correct} out of ${total} correct! 🌍</p>
          <div style="text-align:center"><button class="game-btn" id="again">Play Again</button></div>
        </div>`;
      root.querySelector('#again').onclick = restart;
      return;
    }
    used.add(q.idx);
    root.innerHTML = `
      <div class="game-panel">
        <p class="game-score-line">Score: <span id="sc">${score}</span></p>
        <div class="geo-flag">${q.flag}</div>
        <p class="geo-q">${q.q}</p>
        <div class="geo-choices" id="ch"></div>
        <p class="geo-progress">Question ${total + 1} of ${QUESTIONS.length}</p>
      </div>`;
    const box = root.querySelector('#ch');
    q.choices.forEach(opt => {
      const b = document.createElement('button');
      b.textContent = opt;
      b.onclick = () => answer(opt, b);
      box.appendChild(b);
    });
  }

  function answer(opt, btn) {
    if (lock) return;
    lock = true;
    total++;
    if (opt === q.a) {
      btn.classList.add('correct');
      correct++;
      score += 10;
      root.querySelector('#sc').textContent = score;
      ctx.reportScore(score);
    } else {
      btn.classList.add('wrong');
      [...root.querySelectorAll('#ch button')].forEach(b => {
        if (b.textContent === q.a) b.classList.add('correct');
      });
    }
    setTimeout(() => {
      q = pickQuestion(used);
      lock = false;
      render();
    }, 800);
  }

  function restart() {
    score = 0; correct = 0; total = 0; used = new Set();
    q = pickQuestion(used);
    render();
  }

  render();
}
