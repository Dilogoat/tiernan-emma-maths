# Hosting — games-thing.sytes.net on Hetzner (no TXT records)

GitHub Pages needs a TXT record for custom domains. **NO-IP free tier does not support TXT**, so use your Hetzner server instead (same as paulflood.sytes.net and parts.sytes.net).

## Live URLs

| URL | Host |
|-----|------|
| **https://games-thing.sytes.net** | Hetzner + Let's Encrypt (NO-IP hostname) |
| https://dilogoat.github.io/tiernan-emma-maths/ | GitHub Pages backup (free) |

## NO-IP setup

Create hostname **`games-thing`** → points to **`167.233.219.134`**

No TXT record required.

## Deploy to Hetzner

```powershell
cd deploy\hetzner
.\deploy.ps1
```

## GitHub Pages

Remove any custom domain in repo **Settings → Pages** — Hetzner serves the sytes.net hostname.

## Local dev (with score API)

```powershell
python server/server.py
```
