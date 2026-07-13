const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json');

app.use(express.json({ limit: '1mb' }));
app.use(express.static(ROOT));

function readProgress() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(PROGRESS_FILE)) return {};
  return JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf8'));
}

function writeProgress(data) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.get('/api/progress/:playerId', (req, res) => {
  const store = readProgress();
  const player = store[req.params.playerId];
  if (!player) {
    return res.json({
      playerId: req.params.playerId,
      totalXP: 0,
      level: 1,
      score: 0,
      streak: 0,
      bestStreak: 0,
      badges: [],
      unlockedSuperpowers: ['sparkle'],
      seenQuestionIds: [],
      categoryProgress: {},
      lastPlayed: null
    });
  }
  res.json(player);
});

app.put('/api/progress/:playerId', (req, res) => {
  const store = readProgress();
  store[req.params.playerId] = {
    ...req.body,
    playerId: req.params.playerId,
    lastPlayed: new Date().toISOString()
  };
  writeProgress(store);
  res.json(store[req.params.playerId]);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Tiernan & Emma Maths running at http://0.0.0.0:${PORT}`);
});
