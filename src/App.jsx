import { useCallback, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { GetContext } from "./components/GetButtons.jsx";
import Header from "./components/Header.jsx";
import Thanks from "./components/Thanks.jsx";
import Footer from "./components/Footer.jsx";
import { PAGES } from "./pages.js";

const EVENTS = { app: "download_app", ext: "add_extension" };

export default function App({ path }) {
  const { Page } = PAGES[path];
  const thanks = useRef(null);
  const [got, setGot] = useState({ app: false, ext: false });

  // The links keep working as normal links: the file downloads, the store opens in a new tab.
  const onGet = useCallback((kind) => {
    track(EVENTS[kind]);
    setGot((before) => ({ ...before, [kind]: true }));
    thanks.current.open();
  }, []);

  return (
    <GetContext value={onGet}>
      <a className="skip-link" href="#top">Skip to content</a>
      <Header path={path} />
      <main id="top" tabIndex={-1}>
        <Page path={path} />
      </main>
      <Thanks ref={thanks} got={got} />
      <Footer />
    </GetContext>
  );
}
