# Tiernan & Emma Games

A kid-safe game hub with a **tile-driven launcher** (inspired by [kidsafe.games](https://kidsafe.games/)), plus shared progress across devices on your home network.

## Quick Start

```powershell
python server/server.py
# or double-click start.bat
```

Open **http://localhost:3000** — you'll see the game tile grid. Click a tile to play.

## Hub (home page)

- Tile thumbnails with emoji previews
- Age filters: All Ages, 3–5, 6–8, 9–12, 13+
- Tags: duration, difficulty, topic chips

## Games

| Tile | Path |
|------|------|
| **Maths Adventure** | `/games/maths-adventure/` |
| **Emma's Words Quiz** | `/games/maths-adventure/?player=emma&category=wordsQuiz` |
| **Counting & Shapes** (Tiernan) | `?player=tiernan&category=ageQuest` |
| **Times & Fractions** (Emma) | `?player=emma&category=ageQuest` |

## Adding a new game

1. Create `games/your-game/index.html` (+ css/js as needed)
2. Add an entry to `js/games-registry.js`:

```javascript
{
  id: 'your-game',
  title: 'Your Game',
  subtitle: 'Short tagline',
  description: 'What kids will do.',
  path: '/games/your-game/',
  preview: { type: 'emoji-grid', items: ['🎮', '⭐', '🎯', '🌈', '✨', '🏆'] },
  ages: [5, 10],
  ageLabel: '5–10',
  duration: '5–15 min',
  tags: ['puzzle', 'fun'],
  difficulty: 'easy',
  players: [],
  featured: true
}
```

The hub picks it up automatically — no other wiring needed.

## Project structure

```
tiernan-emma-games/
├── index.html              ← Tile hub (home)
├── css/hub.css
├── js/hub.js
├── js/games-registry.js    ← Add games here
├── games/
│   └── maths-adventure/    ← Maths + Words quiz
└── server/                 ← Static files + progress API
```

## GitHub

Push to [@dilogoat](https://github.com/dilogoat):

```powershell
git add .
git commit -m "Add tile-driven game hub"
gh repo create tiernan-emma-games --public --source=. --push
```
