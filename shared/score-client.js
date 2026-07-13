const PROFILE_KEY = 'activeProfile';
export const PROFILES = {
  guest: { id: 'guest', label: 'Guest', emoji: '👤' },
  tiernan: { id: 'tiernan', label: 'Tiernan', emoji: '🦖' },
  emma: { id: 'emma', label: 'Emma', emoji: '🦄' }
};

export function getActiveProfile() {
  return localStorage.getItem(PROFILE_KEY) || 'guest';
}

export function setActiveProfile(id) {
  localStorage.setItem(PROFILE_KEY, id);
  window.dispatchEvent(new CustomEvent('profilechange', { detail: id }));
}

export async function loadScore(profileId, gameId) {
  const localKey = profileId === 'guest' ? `score:${gameId}` : `score:${profileId}:${gameId}`;
  const localRaw = localStorage.getItem(localKey);
  const localFallback = localRaw ? JSON.parse(localRaw) : { score: 0, bestScore: 0 };
  if (profileId === 'guest') {
    return localFallback;
  }
  try {
    const res = await fetch(`/api/scores/${profileId}/${gameId}`);
    if (!res.ok) throw new Error('fail');
    return await res.json();
  } catch {
    return localFallback;
  }
}

export async function saveScore(profileId, gameId, data) {
  const payload = {
    score: data.score || 0,
    bestScore: Math.max(data.bestScore || 0, data.score || 0),
    lastPlayed: new Date().toISOString(),
    meta: data.meta || {}
  };
  const localKey = profileId === 'guest' ? `score:${gameId}` : `score:${profileId}:${gameId}`;
  localStorage.setItem(localKey, JSON.stringify(payload));
  if (profileId === 'guest') {
    return payload;
  }
  try {
    const res = await fetch(`/api/scores/${profileId}/${gameId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) return await res.json();
  } catch (e) {
    console.warn('Score save failed', e);
  }
  return payload;
}
