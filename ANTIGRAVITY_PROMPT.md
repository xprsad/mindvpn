# Paste this into Antigravity (workspace = this folder)

You are deploying the finished static website in this folder to GitHub Pages. It has no build step (plain HTML/CSS/JS). Do NOT redesign it or change the layout. Work step by step and tell me the result of each step.

1. **Edit only `js/config.js`**: set `operatorName`, `contactEmail`, `grievanceOfficer`, `location`, `courtCity`. Ask me for any value you don't know instead of guessing. Leave `githubUser` and `githubRepo` empty (they auto-detect on github.io).
2. **Also replace the placeholder email** `you@example.com` and `YOUR NAME` / `YOUR CITY` inside the HTML files' default text (privacy.html, terms.html, acceptable-use.html, delete-data.html, contact.html) with the same values, so the pages are correct even without JavaScript.
3. **Repo**: use my connected GitHub account. If a repo for this site doesn't exist, create a PUBLIC repo named `mindvpn` (ask me if I want another name). Commit everything in this folder (including the hidden `.github/` and `.nojekyll`) to the `main` branch and push.
4. **Enable Pages with GitHub Actions** as the source: Settings -> Pages -> Source: "GitHub Actions". With the GitHub CLI: `gh api -X POST repos/OWNER/REPO/pages -f build_type=workflow` (if it already exists use `-X PUT`).
5. Watch the workflow "Deploy Mind VPN site to GitHub Pages" until it succeeds. If it fails, read the log, fix the cause, push again.
6. Open the live URL (`https://OWNER.github.io/REPO/`) and verify: home page loads; hero phone animates; the 6 preview phones render; the nav links scroll; the mobile menu works at 390px width; privacy.html, terms.html, acceptable-use.html, delete-data.html, contact.html and a wrong URL (404 page) all open; no console errors except a harmless 404 from GitHub's API before the first release exists.
7. Reply with the live URL and a short checklist of what passed.

Later (when the APK exists): create a GitHub Release named like `v1.0.0` in the SAME repo, attach the file `MindVPN.apk`, and put the APK's SHA-256 (64 hex characters) in the release notes. The website's Download button and SHA-256 box update automatically.

Rules: do not add trackers, analytics, cookies or external fonts. Do not remove the legal pages. Do not claim "no logs" or "ad-free" anywhere.
