const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#1e293b', '#ffffff'];

export function initGame(root, ctx) {
  let color = COLORS[0], size = 8, drawing = false, strokes = 0, colorsUsed = new Set();

  function render() {
    root.innerHTML = `
      <div class="game-panel draw-panel">
        <p class="game-score-line">Strokes: <span id="sc">${strokes}</span></p>
        <div class="draw-tools" id="tools"></div>
        <div class="draw-sizes" id="sizes"></div>
        <canvas id="cv" class="draw-canvas"></canvas>
        <div class="draw-actions">
          <button class="game-btn secondary" id="clear">Clear</button>
        </div>
      </div>`;

    const tools = root.querySelector('#tools');
    COLORS.forEach(c => {
      const b = document.createElement('button');
      b.className = 'draw-color' + (c === color ? ' active' : '');
      b.style.background = c;
      b.dataset.color = c;
      b.setAttribute('aria-label', 'Color ' + c);
      b.onclick = () => {
        color = c;
        tools.querySelectorAll('.draw-color').forEach(x => x.classList.toggle('active', x.dataset.color === c));
      };
      tools.appendChild(b);
    });

    const sizes = root.querySelector('#sizes');
    [4, 8, 16, 24].forEach(s => {
      const b = document.createElement('button');
      b.className = 'draw-size' + (s === size ? ' active' : '');
      b.dataset.size = s;
      b.textContent = s === 4 ? '•' : s === 8 ? '●' : s === 16 ? '⬤' : '⬤⬤';
      b.onclick = () => {
        size = s;
        sizes.querySelectorAll('.draw-size').forEach(x => x.classList.toggle('active', +x.dataset.size === s));
      };
      sizes.appendChild(b);
    });

    root.querySelector('#clear').onclick = () => {
      const cv = root.querySelector('#cv');
      const ctx2d = cv.getContext('2d');
      ctx2d.fillStyle = '#ffffff';
      ctx2d.fillRect(0, 0, cv.width, cv.height);
      strokes = 0;
      colorsUsed.clear();
      updateScore();
    };

    setupCanvas();
  }

  function updateScore() {
    const sc = root.querySelector('#sc');
    if (sc) sc.textContent = strokes;
    ctx.reportScore(strokes + colorsUsed.size * 2);
  }

  function setupCanvas() {
    const cv = root.querySelector('#cv');
    if (!cv) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = cv.getBoundingClientRect();
    cv.width = rect.width * dpr;
    cv.height = rect.height * dpr;
    const ctx2d = cv.getContext('2d');
    ctx2d.scale(dpr, dpr);
    ctx2d.fillStyle = '#ffffff';
    ctx2d.fillRect(0, 0, rect.width, rect.height);
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    let last = null;

    const pos = e => {
      const r = cv.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return { x: t.clientX - r.left, y: t.clientY - r.top };
    };

    const start = e => {
      e.preventDefault();
      drawing = true;
      last = pos(e);
      strokes++;
      colorsUsed.add(color);
      updateScore();
    };

    const move = e => {
      if (!drawing) return;
      e.preventDefault();
      const p = pos(e);
      ctx2d.strokeStyle = color;
      ctx2d.lineWidth = size;
      ctx2d.beginPath();
      ctx2d.moveTo(last.x, last.y);
      ctx2d.lineTo(p.x, p.y);
      ctx2d.stroke();
      last = p;
    };

    const end = () => { drawing = false; last = null; };

    cv.onmousedown = start;
    cv.onmousemove = move;
    cv.onmouseup = end;
    cv.onmouseleave = end;
    cv.ontouchstart = start;
    cv.ontouchmove = move;
    cv.ontouchend = end;
  }

  render();
}
