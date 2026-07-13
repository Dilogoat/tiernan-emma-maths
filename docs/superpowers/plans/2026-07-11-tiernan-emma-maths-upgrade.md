# Tiernan & Emma Maths Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the single-file maths quiz into a multi-file web app with Age Quest mode, 200+ hybrid questions per age group, progression/superpowers, juice effects, and shared cross-device progress via a local Express API.

**Architecture:** Static frontend (HTML/CSS/ES modules) served alongside a minimal Node.js Express server that persists player progress to `server/data/progress.json`. Question engine combines procedural generators with curated question banks. Progress syncs via REST on player select and after each answer.

**Tech Stack:** Vanilla JS (ES modules), CSS3, Express 4, canvas-confetti (CDN), Google Fonts (Fredoka One), Web Audio API

**Spec:** `docs/superpowers/specs/2026-07-11-tiernan-emma-maths-design.md`

---

## File Map

| File | Responsibility |
|------|----------------|
| `index.html` | Shell, script tags, screen containers |
| `css/styles.css` | All styling, responsive, glassmorphism, animations |
| `js/app.js` | Boot, screen routing, player select, tab wiring |
| `js/game-state.js` | Mutable state, defaults, merge with API data |
| `js/api-client.js` | GET/PUT progress, debounced save, offline detection |
| `js/generators.js` | Pure functions: generate question objects by category+age |
| `js/question-engine.js` | Pool assembly, dedupe, pick next, check answer |
| `js/progression.js` | XP calc, level-up, badge checks, superpower unlocks |
| `js/effects.js` | Confetti, sounds, level-up fanfare, reduced-motion |
| `js/ui.js` | Render question, answers, header, toasts, mascot |
| `data/questions-younger.js` | `export const YOUNGER_BANK = [...]` 200+ items |
| `data/questions-older.js` | `export const OLDER_BANK = [...]` 200+ items |
| `server/package.json` | express dependency |
| `server/server.js` | Static file serve + progress API |
| `server/data/progress.json` | Runtime-created player store |

---

### Task 1: Project Scaffold & Express Server

**Files:**
- Create: `server/package.json`
- Create: `server/server.js`
- Create: `index.html` (minimal shell)
- Create: `css/styles.css` (empty placeholder)

- [ ] **Step 1: Create server/package.json**

```json
{
  "name": "tiernan-emma-maths-server",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.21.0"
  }
}
```

- [ ] **Step 2: Create server/server.js**

```javascript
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
      totalXP: 0, level: 1, score: 0, streak: 0, bestStreak: 0,
      badges: [], unlockedSuperpowers: ['sparkle'],
      seenQuestionIds: [], categoryProgress: {}, lastPlayed: null
    });
  }
  res.json(player);
});

app.put('/api/progress/:playerId', (req, res) => {
  const store = readProgress();
  store[req.params.playerId] = { ...req.body, playerId: req.params.playerId, lastPlayed: new Date().toISOString() };
  writeProgress(store);
  res.json(store[req.params.playerId]);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Tiernan & Emma Maths running at http://0.0.0.0:${PORT}`);
});
```

- [ ] **Step 3: Install dependencies**

Run from `C:\Users\jonat\Downloads\Games\server`:
```powershell
npm install
```
Expected: `added 1 packages` (express + deps)

- [ ] **Step 4: Create minimal index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tiernan & Emma's Maths Adventure</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="js/app.js"></script>
</body>
</html>
```

- [ ] **Step 5: Verify server starts**

Run from `C:\Users\jonat\Downloads\Games\server`:
```powershell
npm start
```
Expected: `Tiernan & Emma Maths running at http://0.0.0.0:3000`

Test: `curl http://localhost:3000/api/health` → `{"ok":true}`

---

### Task 2: Generators Module

**Files:**
- Create: `js/generators.js`

- [ ] **Step 1: Implement generators.js with pure functions**

Each generator returns:
```javascript
{ id: string, question: string, answer: number|string, options: array, visual: string, category: string }
```

Implement these exports:
- `generateCounting(age)` — rand 1-10, emoji repeat visual
- `generateAddition(age)` — younger: 1-5, older: 5-50
- `generateSubtraction(age)` — younger: max 10, older: max 100
- `generateMultiplication(age)` — older only, 2-12 tables
- `generateNumberPath(age)` — younger step 1, older step 1/2/5/10
- `generateShapes(age)` — triangle/square/pentagon/hexagon sides
- `generateForCategory(category, age)` — dispatcher

Include `rand(min,max)` and `shuffle(arr)` helpers internally.

Example `generateAddition`:
```javascript
export function generateAddition(age) {
  const isYounger = age === 'younger';
  const a = rand(1, isYounger ? 5 : 50);
  const b = rand(1, isYounger ? 5 : 50);
  const answer = a + b;
  const emoji = ['🍎','🌟','🎈','🐱'][rand(0,3)];
  const visual = isYounger ? `<div class="visual-aid">${emoji.repeat(a)} + ${emoji.repeat(b)}</div>` : '';
  return {
    id: `add-${a}-${b}`,
    question: `${a} + ${b} = ?`,
    answer,
    options: generateOptions(answer, Math.max(2, answer - 10), answer + 10),
    visual,
    category: 'addition'
  };
}
```

- [ ] **Step 2: Verify in browser console**

Temporarily import in app.js and log 10 generated questions; confirm unique ids and valid options.

---

### Task 3: Curated Question Banks (200+ each)

**Files:**
- Create: `data/questions-younger.js`
- Create: `data/questions-older.js`

- [ ] **Step 1: Define bank item schema**

```javascript
{ id: 'wp-young-001', question: '...', answer: 7, options: [5,6,7,8], visual: '', category: 'wordProblems' }
```

- [ ] **Step 2: Create questions-younger.js**

Export `YOUNGER_BANK` array with **minimum 200 items** across:
- ~50 word/scenario questions (simple language, numbers ≤10)
- ~30 counting-style fixed prompts
- ~40 mixed review (addition/subtraction ≤10)
- ~40 shapes/paths
- ~40 addition/subtraction with visuals described in question text

Use template expansion where sensible (e.g. 20 variants of "There are N apples...") to reach 200+ without repetition of exact text.

- [ ] **Step 3: Create questions-older.js**

Export `OLDER_BANK` array with **minimum 200 items** across:
- ~80 word problems (stickers, birds, cupcakes, pages, pencils themes)
- ~40 fractions (half/quarter/third of N, shaded fraction识别)
- ~40 multiplication
- ~40 mixed addition/subtraction ≤100

- [ ] **Step 4: Verify pool size**

Add temporary debug in question-engine:
```javascript
export function debugPoolSize(age) {
  const pool = buildPool(age);
  console.log(`Pool size (${age}):`, pool.length, 'unique ids:', new Set(pool.map(q => q.id)).size);
}
```
Expected: both ages ≥200 unique ids.

---

### Task 4: Question Engine

**Files:**
- Create: `js/question-engine.js`

- [ ] **Step 1: Implement buildPool(age)**

```javascript
import { generateForCategory } from './generators.js';
import { YOUNGER_BANK } from '../data/questions-younger.js';
import { OLDER_BANK } from '../data/questions-older.js';

const YOUNGER_CATEGORIES = ['counting','addition','subtraction','numberPath','shapes'];
const OLDER_CATEGORIES = ['addition','subtraction','multiplication','fractions','numberPath','wordProblems'];

export function buildPool(age) {
  const bank = age === 'younger' ? YOUNGER_BANK : OLDER_BANK;
  const categories = age === 'younger' ? YOUNGER_CATEGORIES : OLDER_CATEGORIES;
  const generated = [];
  // Generate 150 procedural combos per category subset
  for (let i = 0; i < 150; i++) {
    const cat = categories[i % categories.length];
    generated.push(generateForCategory(cat, age));
  }
  const pool = [...bank, ...generated];
  // Dedupe by id
  const seen = new Set();
  return pool.filter(q => { if (seen.has(q.id)) return false; seen.add(q.id); return true; });
}
```

- [ ] **Step 2: Implement pickQuestion(pool, seenIds, categoryFilter)**

Prefer questions where `!seenIds.includes(q.id)`; if all seen, reset seenIds and pick random.

For Age Quest: `categoryFilter === 'ageQuest'` → pick from full pool.
For tab: filter by `q.category === categoryFilter`.

- [ ] **Step 3: Implement checkAnswer(question, selected)**

Return `{ correct: boolean, correctAnswer: question.answer }`.

- [ ] **Step 4: Export debugPoolSize for verification**

---

### Task 5: Progression Module

**Files:**
- Create: `js/progression.js`

- [ ] **Step 1: Implement XP and level functions**

```javascript
export const SUPERpowers = [
  { level: 1, id: 'sparkle', name: '⭐ Sparkle', desc: 'Sparkle feedback on correct answers' },
  { level: 3, id: 'confetti', name: '🎉 Confetti', desc: 'Confetti bursts!' },
  { level: 5, id: 'hint', name: '💡 Hint', desc: 'Remove one wrong answer' },
  { level: 8, id: 'doublexp', name: '⚡ Double XP', desc: '2× XP on streaks ≥5' },
  { level: 12, id: 'wizard', name: '👑 Math Wizard', desc: 'Crown + mega confetti' },
];

export function xpForCorrect(streak, unlockedSuperpowers) {
  let xp = 10;
  if (streak > 3) xp += (streak - 3) * 5;
  if (streak >= 5 && unlockedSuperpowers.includes('doublexp')) xp *= 2;
  return xp;
}

export function levelFromXP(totalXP) {
  return Math.floor(Math.sqrt(totalXP / 50)) + 1;
}

export function checkNewSuperpowers(level, current) {
  return SUPERpowers.filter(s => level >= s.level && !current.includes(s.id)).map(s => s.id);
}
```

- [ ] **Step 2: Implement badge checks**

```javascript
export const BADGES = [
  { id: 'first-10', name: 'First 10', test: s => s.score >= 10 },
  { id: 'streak-master', name: 'Streak Master', test: s => s.bestStreak >= 10 },
  { id: 'century', name: 'Century Club', test: s => s.totalXP >= 100 },
  { id: 'explorer', name: 'Category Explorer', test: s => Object.keys(s.categoryProgress).length >= 5 },
];

export function checkNewBadges(state) {
  return BADGES.filter(b => !state.badges.includes(b.id) && b.test(state)).map(b => b.id);
}
```

---

### Task 6: Game State & API Client

**Files:**
- Create: `js/game-state.js`
- Create: `js/api-client.js`

- [ ] **Step 1: game-state.js**

```javascript
export function createDefaultState(playerId) {
  return {
    playerId,
    totalXP: 0, level: 1, score: 0, streak: 0, bestStreak: 0,
    badges: [], unlockedSuperpowers: ['sparkle'],
    seenQuestionIds: [], categoryProgress: {},
    currentCategory: 'ageQuest', questionNum: 0, answered: false
  };
}

export function applyCorrect(state, xpGain, questionId, category) {
  state.score++;
  state.streak++;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.totalXP += xpGain;
  state.level = levelFromXP(state.totalXP);
  if (!state.seenQuestionIds.includes(questionId)) state.seenQuestionIds.push(questionId);
  state.categoryProgress[category] = (state.categoryProgress[category] || 0) + 1;
  return state;
}
```

- [ ] **Step 2: api-client.js**

```javascript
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
      await fetch(`${API}/${playerId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state)
      });
    } catch (e) { console.warn('Save failed', e); }
  }, 500);
}
```

---

### Task 7: Effects Module

**Files:**
- Create: `js/effects.js`

- [ ] **Step 1: Confetti with reduced-motion check**

```javascript
export function celebrate(streak = 1) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const count = Math.min(50 + streak * 10, 200);
  confetti({ particleCount: count, spread: 70, origin: { y: 0.6 } });
  if (streak >= 5) confetti({ particleCount: 100, spread: 100, origin: { y: 0.5 } });
}

export function megaCelebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  confetti({ particleCount: 300, spread: 160, origin: { y: 0.4 } });
}
```

- [ ] **Step 2: Web Audio sounds**

```javascript
let muted = false;
let audioCtx = null;

export function toggleMute() { muted = !muted; return muted; }
export function isMuted() { return muted; }

export function playCorrect() {
  if (muted) return;
  if (!audioCtx) audioCtx = new AudioContext();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.frequency.value = 523; gain.gain.value = 0.1;
  osc.start(); osc.stop(audioCtx.currentTime + 0.15);
}

export function playIncorrect() { /* lower tone, 0.2s */ }
export function playLevelUp() { /* ascending arpeggio */ }
```

---

### Task 8: UI Module

**Files:**
- Create: `js/ui.js`

- [ ] **Step 1: Render functions**

Implement:
- `renderPlayerSelect(container, onSelect)`
- `renderGameScreen(container, state, playerConfig)`
- `renderHeader(state, playerConfig, onMute, onSwitch)`
- `renderTabs(categories, active, onSelect)` — include Age Quest tab first
- `renderQuestion(q, state, onAnswer, onHint, onNext)`
- `showToast(message, type)` — badge/superpower unlock
- `showLevelUpModal(level, onClose)`
- `updateOfflineBanner(online)`

Player configs:
```javascript
export const PLAYERS = {
  tiernan: { id: 'tiernan', name: 'Tiernan', avatar: '🦖', age: 'younger', avatarClass: 'tiernan-avatar',
    categories: ['ageQuest','counting','addition','subtraction','numberPath','shapes'] },
  emma: { id: 'emma', name: 'Emma', avatar: '🦄', age: 'older', avatarClass: 'emma-avatar',
    categories: ['ageQuest','addition','subtraction','multiplication','fractions','numberPath','wordProblems'] }
};
```

- [ ] **Step 2: Hint button logic**

When superpower `hint` unlocked and question active: disable one random wrong answer button.

---

### Task 9: Styles

**Files:**
- Create: `css/styles.css` (full styles migrated + enhanced from original HTML)

- [ ] **Step 1: Port existing styles from `Tiernan and Emma Games.html`**

- [ ] **Step 2: Add new styles**

- `.xp-bar`, `.level-badge`, `.progress-ring`
- `.offline-banner`, `.achievement-toast`, `.level-up-modal`
- `.mascot-bubble`, `.floating-bg` (animated emoji particles)
- `.glass-card` (backdrop-filter blur on quiz container)
- `@media (prefers-reduced-motion: reduce)` — disable floating-bg animation

- [ ] **Step 3: Fredoka font on body**

```css
body { font-family: 'Fredoka', 'Segoe UI', sans-serif; }
```

---

### Task 10: App Wiring

**Files:**
- Create: `js/app.js`

- [ ] **Step 1: Main app loop**

```javascript
import { loadProgress, saveProgress } from './api-client.js';
import { createDefaultState, applyCorrect, applyIncorrect } from './game-state.js';
import { buildPool, pickQuestion, checkAnswer } from './question-engine.js';
import { xpForCorrect, levelFromXP, checkNewSuperpowers, checkNewBadges } from './progression.js';
import { celebrate, megaCelebrate, playCorrect, playIncorrect, playLevelUp, toggleMute } from './effects.js';
import { renderPlayerSelect, renderGameScreen, PLAYERS, /* ... */ } from './ui.js';

let state = null;
let pool = null;
let currentQuestion = null;

async function selectPlayer(playerId) {
  const { data, online } = await loadProgress(playerId);
  state = data || createDefaultState(playerId);
  state.playerId = playerId;
  pool = buildPool(PLAYERS[playerId].age);
  window.__debugPoolSize = () => console.log('Pool:', pool.length);
  renderGame(/* ... */);
  updateOfflineBanner(online);
}

// Wire answer → progression → effects → save → next
```

- [ ] **Step 2: Category `ageQuest` maps to full pool in pickQuestion**

- [ ] **Step 3: Boot app on DOMContentLoaded**

---

### Task 11: Verification

- [ ] **Step 1: Start server**

```powershell
cd C:\Users\jonat\Downloads\Games\server
npm start
```

- [ ] **Step 2: Open http://localhost:3000 in browser**

- [ ] **Step 3: Run verification checklist**

1. Select Tiernan → Age Quest → answer 5 questions → confetti on correct (if level ≥3)
2. Console: `__debugPoolSize()` → pool ≥200
3. Refresh page → score/XP persists
4. Open second browser/incognito → select Tiernan → same score/XP
5. Select Emma → verify older question difficulty
6. Toggle mute → no sound on correct
7. Resize to 375px → layout usable
8. Stop server → offline banner appears; game still playable

- [ ] **Step 4: Keep backup**

Original file remains at `Tiernan and Emma Games.html` untouched.

---

## Spec Coverage Checklist

| Spec requirement | Task |
|------------------|------|
| Multi-file static site | Task 1, 8, 9, 10 |
| Express shared progress API | Task 1, 6 |
| Age Quest mode | Task 8, 10 |
| 200+ questions per age (hybrid) | Task 2, 3, 4 |
| Progression/superpowers/badges | Task 5, 10 |
| Confetti/sound/juice | Task 7, 9 |
| Cross-device sync | Task 1, 6, 11 |
| Offline fallback | Task 6, 10 |
| Reduced motion | Task 7, 9 |

## Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-07-11-tiernan-emma-maths-upgrade.md`.

**Two execution options:**

1. **Subagent-Driven (recommended)** — fresh subagent per task, review between tasks
2. **Inline Execution** — implement tasks in this session with checkpoints

Which approach?
