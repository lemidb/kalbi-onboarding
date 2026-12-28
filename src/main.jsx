import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { inject } from "@vercel/analytics";
import App from "./App.jsx";
import { PAGES, pathOf } from "./pages.js";
import "./styles.css";

const path = pathOf(location.pathname);
const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
);

// The build ships each page already rendered; the dev server starts empty.
if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  document.title = PAGES[path].title;
  createRoot(root).render(app);
}

// Counts visits without cookies. Vercel serves the script, so it only works there.
// Sign-in and payment addresses can carry one-time values, so only their path is counted.
const withoutQuery = (event) => ({ ...event, url: event.url.split(/[?#]/)[0] });
const isPrivate = path === "/checkout" || path.startsWith("/auth/");
if (import.meta.env.PROD) inject(isPrivate ? { beforeSend: withoutQuery } : {});
