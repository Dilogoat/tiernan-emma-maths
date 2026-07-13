# Tiernan & Emma Maths Adventure — Design Spec

**Date:** 2026-07-11  
**Status:** Approved  
**Author:** Brainstorming session with user

## Goal

Upgrade the existing single-file maths quiz into a multi-file static web app served from a local server, with age-appropriate question banks (200+ per age group), full progression/juice, and **shared progress across all devices** on the home network.

## Context

**Current state:** `Tiernan and Emma Games.html` — single HTML file with player select (Tiernan/Emma), category tabs, procedural question generation, score/streak, no persistence, no sound/celebrations.

**Target users:** Tiernan (~4–7, younger) and Emma (~8–11, older), playing on tablets/laptops via home server.

## Architecture

```
tiernan-emma-maths/
├── index.html                 # Entry point, loads modules
├── css/styles.css             # All styles
├── js/
│   ├── app.js                 # Init, routing between screens
│   ├── game-state.js          # Player, session, sync with API
│   ├── question-engine.js     # Pick, dedupe, render, check answers
│   ├── generators.js          # Procedural questions by age/category
│   ├── progression.js         # XP, levels, superpowers, badges
│   ├── effects.js             # Confetti, Web Audio, animations
│   ├── ui.js                  # DOM updates, mascot, toasts
│   └── api-client.js          # Fetch/save progress to local server
├── data/
│   ├── questions-younger.js   # 200+ curated Tiernan questions
│   └── questions-older.js       # 200+ curated Emma questions
├── server/
│   ├── package.json
│   ├── server.js              # Express API for shared progress
│   └── data/progress.json     # Persisted player state (created at runtime)
└── docs/superpowers/          # Specs and plans
```

**Deployment:** Run `node server/server.js` on home server; devices access `http://<server-ip>:3000/`. Static files + API from same origin.

## Features

### 1. Age Quest Mode (new primary section)

New tab **🎯 Age Quest** — mixed age-appropriate questions from full hybrid pool.

| Age group | Player | Topics |
|-----------|--------|--------|
| Younger (~4–7) | Tiernan | Counting 1–10, +/- ≤10, shapes, simple paths, picture prompts |
| Older (~8–11) | Emma | +/- ≤100, times tables, fractions, word problems, harder paths |

Existing category tabs remain for focused practice.

### 2. Hybrid Question System (200+ per age)

**Generators (~60%):** counting, addition, subtraction, multiplication, number path, shapes — age-specific numeric ranges, unique `questionId` per combo.

**Curated banks (~40%):**
- **Younger:** ~80 scenario/word-style, ~40 mixed review; generators fill remainder to 200+ unique
- **Older:** ~100 word problems, ~50 fractions/mixed; generators fill remainder to 200+ unique

**De-duplication:** Track `seenQuestionIds` per player (server + session); prefer unseen; cycle resets after full pool exhausted.

### 3. Progression & Superpowers

| Level | Unlock |
|-------|--------|
| 1 | ⭐ Sparkle feedback on correct |
| 3 | 🎉 Confetti bursts |
| 5 | 💡 Hint button (removes 1 wrong answer) |
| 8 | ⚡ 2× XP on streaks ≥5 |
| 12 | 👑 Math Wizard crown + mega confetti |

- **10 XP** per correct answer; streak bonus +5 per streak level above 3
- **Badges:** First 10 correct, Streak Master (10), Century Club (100 XP), Category Explorer (all tabs once)
- Level formula: `level = floor(sqrt(totalXP / 50)) + 1`

### 4. Juice & Polish

- canvas-confetti (CDN) on correct answers, escalating with streak
- Web Audio API for pop/chime/success (mute toggle in header)
- Fredoka One font (Google Fonts)
- Floating emoji background, glassmorphism cards
- Mascot encouragement bubble (🦖 Tiernan / 🦄 Emma)
- Respects `prefers-reduced-motion` (disables confetti/heavy animation)

### 5. Shared Progress (cross-device)

**Requirement:** Tiernan's XP on tablet = XP on laptop.

**Solution:** Minimal Node.js/Express API on same server:

```
GET  /api/progress/:playerId   → returns player JSON or defaults
PUT  /api/progress/:playerId   → saves player JSON
GET  /api/health               → health check
```

**Player record schema:**
```json
{
  "playerId": "tiernan",
  "name": "Tiernan",
  "totalXP": 120,
  "level": 2,
  "score": 45,
  "streak": 3,
  "bestStreak": 8,
  "badges": ["first-10", "streak-master"],
  "unlockedSuperpowers": ["sparkle", "confetti"],
  "seenQuestionIds": ["count-3-apple", "add-2-5"],
  "categoryProgress": { "counting": 12, "addition": 8 },
  "lastPlayed": "2026-07-11T14:00:00Z"
}
```

**Sync strategy:** Load on player select; debounced save (500ms) after each answer; optimistic UI with retry on failure; offline fallback to session-only with banner "Progress not saved — server offline".

### 6. UI Additions

- Header: XP bar, level badge, mute toggle, progress ring (questions answered / pool size)
- Achievement toast on badge unlock
- Level-up modal with fanfare
- Age Quest tab alongside existing category tabs

## Non-Goals (v1)

- User accounts / authentication (player select only: tiernan | emma)
- Multiplayer / leaderboards
- Build toolchain (webpack/vite) — plain ES modules
- Cloud deployment — local server only for now

## Testing Strategy

Manual verification checklist (no framework required for v1):
1. Player select loads progress from API
2. Age Quest serves 20+ unique questions without repeat in session
3. Pool size ≥200 per age (console helper `window.__debugPoolSize()`)
4. Progress persists after refresh on same device
5. Progress syncs when opening second browser/device (same playerId)
6. Mute works; reduced-motion disables confetti
7. Mobile layout at 375px width

Optional: Node unit tests for `generators.js` and `progression.js` logic (pure functions).

## Migration

Keep original `Tiernan and Emma Games.html` as backup; new app lives in project root as `index.html` + folders.

## Approval

- **Scope:** Full upgrade (D) + 200+ questions per age + shared progress (B)
- **Architecture:** Multi-file static site + Express API
- **Question strategy:** Hybrid (C)
- **Approved by user:** 2026-07-11
