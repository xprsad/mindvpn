# Mind VPN website (static, GitHub Pages)

Pure HTML/CSS/JS. No build step, no dependencies, no external fonts, no cookies, no analytics.

## Pages
`index.html` (home, app preview, features, how it works, transparency, install guide, download, FAQ) - `privacy.html` - `terms.html` - `acceptable-use.html` - `delete-data.html` - `contact.html` - `404.html`.

## Make it live
Give `ANTIGRAVITY_PROMPT.md` to Antigravity (it does config, push, Pages, verification), or do it yourself:
1. Edit `js/config.js` (and the default text in the legal pages).
2. Push this folder to a GitHub repo, branch `main`.
3. Repo Settings -> Pages -> Source: **GitHub Actions**. The workflow in `.github/workflows/pages.yml` deploys automatically and fills in the real site URL (`__SITE_URL__`) in canonical tags, sitemap and robots.

## APK downloads
Create a GitHub Release in the same repo and attach `MindVPN.apk` (put the SHA-256 in the notes). The site reads the latest release through GitHub's API and updates the Download buttons, version, size and hash. Until a release exists the buttons show "coming soon".

## Legal pages
They are templates matched to how the Mind VPN app and server work (anonymous device ID, WireGuard public key, AdMob, 30-day retention, delete-my-data). Have a lawyer review them before you rely on them, and keep them true: if the app or server changes what it stores, update the text.
