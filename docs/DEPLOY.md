# Free hosting on GitHub Pages (HTTPS included)

## Live site

After the first successful deploy:

**https://dilogoat.github.io/tiernan-emma-maths/**

## Custom domain (optional)

To use e.g. `games.sytes.net`:

1. In NO-IP, create hostname `games` → same target as your other sytes.net hosts (or CNAME to `dilogoat.github.io` if NO-IP supports it).
2. In GitHub: repo **Settings → Pages → Custom domain** → enter `games.sytes.net`.
3. Add a `CNAME` file in the repo root containing `games.sytes.net` (GitHub may add this automatically).

## How it works

- Static HTML/JS games deploy automatically on every push to `master`.
- **No server cost** — GitHub Pages is free for public repos.
- Scores for Tiernan/Emma profiles save to **localStorage** on the web (no cross-device sync without a backend). Run `server/server.py` locally for full API sync at home.

## Local dev

```powershell
python server/server.py
# open http://localhost:3000
```
