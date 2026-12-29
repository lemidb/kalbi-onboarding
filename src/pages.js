import Account from "./components/Account.jsx";
import Checkout from "./components/Checkout.jsx";
import DesktopSignIn from "./components/DesktopSignIn.jsx";
import Home from "./components/Home.jsx";
import Pricing from "./components/Pricing.jsx";

// The home title and description must match index.html: the build swaps them on the other pages.
export const PAGES = {
  "/": {
    Page: Home,
    title: "You’ll drift. Kalbi brings you back.",
    description:
      "Kalbi is a focus app for Windows. Tell it what you're working on, and when a website or an app pulls you away, it gives you five seconds to decide, then takes it off your screen.",
  },
  "/pricing": {
    Page: Pricing,
    title: "Kalbi pricing: free, or Pro for your whole screen",
    description:
      "Kalbi's timers, streaks and Chrome tab checks are free. Pro adds focus checks for your desktop apps, and every download starts with 14 days of it, no card needed.",
  },
  "/checkout": {
    Page: Checkout,
    title: "Kalbi Pro checkout",
    description: "Get Kalbi Pro, or try it free for 14 days with no card.",
    noindex: true,
  },
  "/sign-in": {
    Page: Account,
    title: "Sign in to Kalbi",
    description: "Sign in to your Kalbi account.",
    noindex: true,
  },
  "/sign-up": {
    Page: Account,
    title: "Create your Kalbi account",
    description: "Create a Kalbi account to get Kalbi Pro.",
    noindex: true,
  },
  // The desktop app opens this page to sign people in, then takes over through a kalbi:// link.
  "/auth/desktop": {
    Page: DesktopSignIn,
    title: "Sign in to Kalbi",
    description: "Sign in to use your Kalbi account in the desktop app.",
    noindex: true,
  },
};

export const pathOf = (pathname) => {
  const path = pathname.replace(/(\.html|\/)$/, "") || "/";
  return Object.hasOwn(PAGES, path) ? path : "/";
};
