# Multi-Game Platform Design Spec

**Date:** 2026-07-11  
**Status:** Approved  
**Decision:** Hybrid C — full 64-tile catalog, 8 live in Phase 1, rest Coming Soon

## Goal

Transform the site into a kidsafe.games-style multi-game hub. Anyone plays directly; Guest/Tiernan/Emma profiles only affect score tracking.

## Architecture

- Hub at `/` reads `data/games-catalog.json` (64 entries)
- Each game at `/games/{slug}/` with shared shell (player bar, back link, score hooks)
- Tiernan & Emma quiz zone at `/play/tiernan-emma/`
- Scores API: `PUT/GET /api/scores/:profileId/:gameId`

## Phase 1 Live Games

Sudoku, Memory Cards, Snake, Tic Tac Toe, Word Scramble, Counting Objects, Simon Says, Maze Runner

## Player Model

Guest (local only) | Tiernan | Emma (server sync)
