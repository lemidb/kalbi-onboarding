# Kalbi onboarding and launch site

A single-file, responsive onboarding and launch page for Kalbi. It uses inline HTML, CSS, and JavaScript; there is no package manager or build step.

## Update the external URLs

Open `index.html` and edit the `CONFIG` object at the top of its `<script>` tag:

- `CHROME_WEB_STORE_URL` — the published Chrome Web Store listing.
- `GITHUB_RELEASE_EXE_URL` — the latest Windows desktop release.
- `YOUTUBE_DEMO_EMBED_URL` — the YouTube embed URL for the product walkthrough.
- `FEEDBACK_WAITLIST_URL` — the feedback or waitlist form.

The page assigns those URLs to all matching links and the demo iframe. Replace each placeholder before sharing the site publicly.

## Enable GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then save.

GitHub Pages serves `index.html` directly. No build command is needed. The demo embed and outbound calls are served by YouTube and the configured providers; this repository contains no executable, archive, or video assets.

## Images to drop in `assets/`

Add these real Kalbi PNG images at the listed paths; keep the filenames exact:

- [ ] `assets/kalbi_app_icon.png` — navbar brand icon, footer icon, and favicon.
- [ ] `assets/kalbi_chrome_extension.png` — Chrome extension preview.
- [ ] `assets/kalbi_desktop_app.png` — Windows desktop app showcase.

The page uses `object-fit: contain` so screenshots stay uncropped. These image files are intentionally not included in this repository yet.
