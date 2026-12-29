# Kalbi website

The site for the Kalbi Windows app and Chrome extension, by [Neomoti](https://www.neomoti.com/).
React + Vite, hosted on Vercel at https://kalbi.neomoti.com/.

## Working on the site

Needs Node 22.12 or newer.

```
npm install
npm run dev
```

`npm run build` writes the finished site to `dist`, and `npm run preview` serves it. Vercel builds and
publishes every push to its production branch.

## Where things are

| To change | Edit |
| --- | --- |
| Prices, plan features | `src/plans.js` |
| App version shown in the footer, store link | `src/config.js` |
| Where `/download` goes | `vercel.json` |
| Signing in | `src/supabase.js`, `src/desktopRequest.js` |
| Page addresses, titles, descriptions | `src/pages.js` |
| Colours, type, spacing | the top of `src/styles.css` |

## Releasing a new app version

1. Upload the app to a new GitHub release, tagged like `v0.1.1` and marked as the latest. The file must be
   named exactly `Kalbi-Windows-x64.exe`. From then on, `/download` serves it.
2. Change `VERSION` in `src/config.js`, which the footer shows.

Keep this repo public, because the downloads come from its releases. `/download` only works on Vercel,
not in local development.

## Pricing

- Visitors see ETB if they picked it before, or if their timezone, language or IP country is Ethiopia.
  Everyone else sees USD. `api/country.js` supplies the IP country and only works on Vercel.
- **Upgrade to Pro** opens `/checkout`. Outside the demo, it says Pro isn't on sale yet until `VITE_CHECKOUT_OPEN` lists a
  currency, such as `ETB` (paid with Chapa) or `ETB,USD` (USD is paid with Stripe).

## The demo

Until Supabase is connected, sign-in and payment run as a demo. Nothing is sent or charged, only the demo
cards and phone numbers are accepted, and one line at the top of each page says so. Open that line to see
what to type.

- `src/demo/data.js` lists the accounts, cards and phone numbers, and what each one does.
- `src/demo/backend.js` stands in for Supabase, Stripe and Chapa.
- Setting the two `VITE_SUPABASE_` values turns the demo off. `VITE_DEMO=off` hides it without them.
- The real checkout sends people to Stripe's and Chapa's own payment pages, so the demo's payment forms
  only stand in for those.

Logos in `public/assets/pay` belong to their owners. They come from Stripe's brand kit, Chapa's website and
docs, and the `payment-icons` package (Visa, Mastercard, Amex).

## Sign-in and payments

The real ones stay off until these are set in Vercel. Redeploy after changing one, because they're read when the
site is built. `.env.example` lists them.

| Variable | What it does |
| --- | --- |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | Turn on sign-in |
| `VITE_CHECKOUT_OPEN` | Opens payment for the listed currencies |

They end up in the public page, so never put a secret key in them.

How the desktop app signs in:

1. The app opens `/auth/desktop?state=...&code_challenge=...` in the browser.
2. The person signs in, and the page asks the `desktop-auth-start` function for a one-time code.
3. The page opens `kalbi://auth/callback?code=...&state=...`, and the app swaps the code for its own
   session with `desktop-auth-exchange`. No session token is ever in a link.

`/checkout` sends people to the payment page through the `billing-checkout` function. Set that function's
`BILLING_RETURN_URL` to `https://kalbi.neomoti.com/checkout`. The functions live in the app's repo, and
must allow requests from this site.

In Supabase, under Authentication > URL Configuration, allow `https://kalbi.neomoti.com/auth/desktop` and
`https://kalbi.neomoti.com/checkout**`. **Continue with Google** appears once Google is turned on there.

## Analytics

Vercel Web Analytics counts visits without cookies. The events are `download_app`, `add_extension`,
`send_link`, `currency_switch` and `upgrade_click`. Events need a paid Vercel plan; visits don't.

## Good to know

- Sections pick a surface with `on-ember`, `on-mist` or `on-ink`. Display type is Bahnschrift, which
  ships with Windows.
- `AppButton` and `ExtensionButton` also open the thank-you screen. On anything but Windows, the
  download buttons become "Send link to my PC".
- The check-in in the demo copies the desktop app's `overlay.py`. Update it if that wording changes.
- The build also renders each page to HTML, so it can be read before the script loads. Avoid `window`
  and `document` outside effects and event handlers, or the build will fail.
- The page used to be one static `index.html` on GitHub Pages. It's in the git history at `623ec91`.
