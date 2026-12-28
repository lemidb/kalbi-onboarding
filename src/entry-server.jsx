import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export { PAGES } from "./pages.js";

export const render = (path) =>
  renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  );
