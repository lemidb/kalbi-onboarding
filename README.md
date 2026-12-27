# Kalbi onboarding and launch site

The Kalbi landing page, built with **React + Vite** and deployed on **Vercel**. Dark,
restrained, Nike-style product showcase with the app screenshot as the hero object.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # serve the production build locally
```

## Deploy (Vercel)

Vercel auto-detects Vite. Framework preset **Vite**, build command `npm run build`,
output directory `dist`. Connect the GitHub repo and every push to `main` deploys.

> The old GitHub Pages deployment is superseded. Disable **Settings → Pages** so the
> stale build at `lemidb.github.io/kalbi-onboarding` doesn't serve a broken page.

## Update the external links

Edit `src/config.js`:

- `CHROME_WEB_STORE_URL` — the published Chrome Web Store listing.
- `WINDOWS_EXE_URL` — the portable `Kalbi.exe`, a GitHub Release asset. Bump
  `RELEASE_TAG` when you cut a new build.
- `FEEDBACK_URL` — feedback / waitlist link.
- `VERSION` — shown in the footer.

## Assets

Screenshots and icons live in `public/assets/` and are referenced as `/assets/...`:

- `kalbi-hero.png` — hero product shot (focus session with the 25-minute timer).
- `kalbi-home.png` — full desktop app view, used in the Windows card.
- `kalbi_chrome_extension.png` — Chrome extension popup.
- `kalbi_app_icon.png` — brand icon and favicon.

The in-app screenshots are generated offscreen from the Kalbi desktop app; regenerate
them from the app repo's screenshot harness when the UI changes.
