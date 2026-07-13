# Hosting — games.sytes.net on Hetzner (no TXT records)

GitHub Pages needs a TXT record for custom domains. **NO-IP free tier does not support TXT**, so use your Hetzner server instead (same as paulflood.sytes.net and parts.sytes.net).

## Live URLs

| URL | Host |
|-----|------|
| **https://games.sytes.net** | Hetzner + Let's Encrypt (NO-IP A record) |
| https://dilogoat.github.io/tiernan-emma-maths/ | GitHub Pages backup (free) |

## NO-IP setup

Create hostname **`games`** → points to **`167.233.219.134`**

No TXT record required.

## Deploy to Hetzner

```powershell
cd deploy\hetzner
.\deploy.ps1
```

Updates static files under `/opt/games` and reloads Caddy on the shared server.

## GitHub Pages

Remove custom domain in repo **Settings → Pages** if you added `games.sytes.net` there — Hetzner serves it instead.

Pushes to `master` still update the github.io backup URL automatically.

## Local dev (with score API)

```powershell
python server/server.py
```
