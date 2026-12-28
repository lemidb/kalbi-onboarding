# Kalbi landing page

One static page for the Kalbi Windows app and Chrome extension. No build step and no dependencies:
open `index.html` in a browser to see it.

GitHub Pages serves it from the root of `main` at https://lemidb.github.io/kalbi-onboarding/.

## Files

- `index.html`: the page, with its styles and script.
- `assets/`: the app icon and two screenshots.

## Releasing a new version

1. Upload `Kalbi-Windows-x64.exe` to a new GitHub release.
2. In `index.html`, replace the old tag (such as `v0.1.1`) in every download link.
3. Update the version in the footer.

## Good to know

- Colours, type and spacing are variables at the top of the styles. Sections pick a surface with
  `on-ember`, `on-mist` or `on-ink`. Display type is Bahnschrift, which ships with Windows.
- Any link with `data-get="app"` or `data-get="ext"` also opens the thank-you screen (`#thanks`).
- On anything but Windows, the download buttons become "Send link to my PC".
- The check-in in the demo copies the desktop app's `overlay.py`. Update it if that wording changes.
- The page was a React + Vite app before this. That version is in the git history, up to `09e3cbe`.
