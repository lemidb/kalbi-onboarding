import Reveal from "./Reveal.jsx";
import { CONFIG } from "../config.js";
import { Windows, ArrowRight } from "./icons.jsx";

export default function CTA() {
  return (
    <section className="bottom-cta">
      <Reveal className="cta-panel wrap">
        <div>
          <h2>Give your next session a guardrail.</h2>
          <p>Download the Windows app, or start free in Chrome. Your 14-day trial begins the moment you focus.</p>
        </div>
        <div className="hero-actions" style={{ marginTop: 0 }}>
          <a className="button button-primary" href={CONFIG.WINDOWS_EXE_URL}>
            <Windows /> Download for Windows
          </a>
          <a className="button button-ghost" href={CONFIG.CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer">
            Add to Chrome <ArrowRight />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
