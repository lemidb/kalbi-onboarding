# Kalbi onboarding and launch site

The Kalbi landing page and setup guide, built with **React + Vite** and deployed on **Vercel**.

- `/` (`index.html`, `src/App.jsx`): the landing page, with a working simulation of a check-in.
- `/setup/` (`setup/index.html`, `src/setup/`): the four-step guide that Download leads to.
  The current step is in the URL hash. `?get=1` starts the download.

## Design

The idea is "drift and return". Attention is a line: wavy while drifting or still to do, straight
when steady or done (`AttentionLine.jsx`). The hero headline drifts apart while the demo is off goal.

- Colours, type and spacing are tokens at the top of `src/styles.css`. Sections pick a surface with
  `on-ember`, `on-mist` or `on-ink`, which also sets the focus ring and quiet text colour.
- Display type is Bahnschrift, which ships with Windows 10 and 11, so no font is downloaded.
- `CheckIn.jsx` copies the desktop app's `overlay.py`. Update it if the wording there changes.

## How setup talks to the app

The guide reads `http://127.0.0.1:8765/status` from the running desktop app, only after the visitor
presses a check button. It uses `app`, `focus_active` and `remaining_seconds`. Chrome may ask the
visitor for permission first. Every check can be skipped.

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

## GitHub Pages

A single-file version of the landing page lives in `docs/index.html` and is served at `https://lemidb.github.io/kalbi-onboarding/`.
In **Settings → Pages**, the source must be **Deploy from a branch**, `main`, folder **/docs**. The root
folder won't work, because the root `index.html` belongs to the React app.

It has no build step and Vite ignores it. Its styles are copied from
`src/styles.css`, and its script mirrors `DriftHeadline.jsx` and `DriftDemo.jsx`, so copy over changes
to those by hand. For a new release, replace the old tag in the
three download links and update the version in the footer.

## Update the external links

Edit `src/config.js`:

- `CHROME_WEB_STORE_URL` — the published Chrome Web Store listing.
- `WINDOWS_EXE_URL` — the portable `Kalbi.exe`, a GitHub Release asset. Bump
  `RELEASE_TAG` when you cut a new build, and upload the `.exe` under `WINDOWS_EXE_NAME`. If the
  file is missing from the release, setup says so and links to earlier builds.
- `FEEDBACK_URL` — feedback / waitlist link.
- `VERSION` — shown in the footer.

## Assets

Screenshots and icons live in `public/assets/` and are referenced as `/assets/...`:

- `kalbi-home.png` — full desktop app view, used on the landing page.
- `kalbi_chrome_extension.png` — Chrome extension popup, used on the landing page and in setup.
- `kalbi_app_icon.png` — brand icon and favicon.
- `kalbi-hero.png`, `kalbi-onboarding.png`, `kalbi-upgrade.png` — currently unused.

The in-app screenshots are generated offscreen from the Kalbi desktop app; regenerate
them from the app repo's screenshot harness when the UI changes.
