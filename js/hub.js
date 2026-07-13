import { loadCatalog, filterGames, renderPreview } from './games-registry.js';

const app = document.getElementById('app');
let activeFilter = 'all';
let catalog = [];

async function boot() {
  catalog = await loadCatalog();
  renderHub();
}

function renderHub() {
  const filtered = filterGames(catalog, activeFilter);
  const liveCount = catalog.filter(g => g.status === 'live').length;

  app.innerHTML = `
    <div class="hub">
      <header class="hub-header">
        <div class="hub-brand">
          <h1>🎮 Tiernan & Emma Games</h1>
          <p class="hub-tagline">Free • No ads • Safe for home • ${liveCount} games to play now</p>
        </div>
        <p class="hub-subtitle">Pick a game and play instantly. Choose Tiernan or Emma to save scores across devices.</p>
      </header>

      <div class="hub-filters" role="tablist">
        ${['all', '3-5', '6-8', '9-12', '13+'].map(id => {
          const f = { all: 'All Ages', '3-5': '3–5', '6-8': '6–8', '9-12': '9–12', '13+': '13+' }[id];
          return `<button type="button" class="hub-filter${activeFilter === id ? ' active' : ''}" data-filter="${id}">${f}</button>`;
        }).join('')}
      </div>

      <p class="hub-count">${filtered.length} games • ${filtered.filter(g => g.status === 'live').length} playable</p>

      <div class="hub-grid">
        ${filtered.map(game => {
          const isLive = game.status === 'live';
          const Tag = isLive ? 'a' : 'div';
          const href = isLive ? ` href="${game.path}"` : '';
          return `
          <${Tag} class="game-tile${isLive ? '' : ' coming-soon'}"${href} data-id="${game.id}">
            ${!isLive ? '<span class="soon-badge">Coming Soon</span>' : ''}
            <div class="tile-thumb">${renderPreview(game.preview)}</div>
            <div class="tile-body">
              <h2 class="tile-title">${game.title}</h2>
              ${game.subtitle ? `<p class="tile-subtitle">${game.subtitle}</p>` : ''}
              ${game.description ? `<p class="tile-desc">${game.description}</p>` : ''}
              <div class="tile-meta">
                <span class="tile-chip age">${game.ageLabel} years</span>
                ${game.duration ? `<span class="tile-chip time">${game.duration}</span>` : ''}
                ${(game.tags || []).slice(0, 2).map(t => `<span class="tile-chip tag">${t}</span>`).join('')}
                ${game.difficulty ? `<span class="tile-chip diff ${game.difficulty}">${game.difficulty}</span>` : ''}
              </div>
            </div>
          </${Tag}>`;
        }).join('')}
      </div>

      <footer class="hub-footer">
        <p>Inspired by the tile layout on <a href="https://kidsafe.games/" target="_blank" rel="noopener">kidsafe.games</a>. More games added every week.</p>
      </footer>
    </div>
  `;

  app.querySelectorAll('[data-filter]').forEach(btn => {
    btn.onclick = () => { activeFilter = btn.dataset.filter; renderHub(); };
  });
}

document.addEventListener('DOMContentLoaded', boot);
