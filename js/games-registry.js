export const AGE_FILTERS = [
  { id: 'all', label: 'All Ages' },
  { id: '3-5', min: 3, max: 5 },
  { id: '6-8', min: 6, max: 8 },
  { id: '9-12', min: 9, max: 12 },
  { id: '13+', min: 13, max: 99 }
];

export function filterGames(games, ageFilterId) {
  if (ageFilterId === 'all') return games;
  const filter = AGE_FILTERS.find(f => f.id === ageFilterId);
  if (!filter || filter.min == null) return games;
  return games.filter(g => g.ages[1] >= filter.min && g.ages[0] <= filter.max);
}

export function renderPreview(preview) {
  const items = Array.isArray(preview) ? preview : preview?.items || ['🎮'];
  return `<div class="tile-preview-grid">${items.map(e =>
    `<span class="tile-preview-cell">${e}</span>`
  ).join('')}</div>`;
}

export async function loadCatalog() {
  const res = await fetch('/data/games-catalog.json');
  const data = await res.json();
  return data.games.map(g => ({
    ...g,
    description: g.description || '',
    path: g.path || (g.status === 'live' ? `/games/${g.id}/` : '#'),
    preview: g.preview || ['🎮', '⭐', '🎯', '✨', '🎲', '🏆']
  }));
}
