const API = '/api/progress';
let saveTimer = null;

export async function loadProgress(playerId) {
  try {
    const res = await fetch(`${API}/${playerId}`);
    if (!res.ok) throw new Error('load failed');
    return { data: await res.json(), online: true };
  } catch {
    return { data: null, online: false };
  }
}

export function saveProgress(playerId, state) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      const payload = { ...state };
      delete payload.currentCategory;
      delete payload.questionNum;
      delete payload.answered;
      await fetch(`${API}/${playerId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn('Save failed', e);
    }
  }, 500);
}
