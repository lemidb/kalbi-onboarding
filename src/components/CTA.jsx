import Reveal from "./Reveal.jsx";
import { CONFIG } from "../config.js";
import { ArrowRight } from "./icons.jsx";

export default function CTA() {
  return (
    <section className="bottom-cta">
      <Reveal className="cta-panel wrap">
        <div>
          <h2>Give your next session a guardrail.</h2>
          <p>Start with the free Chrome extension and add desktop focus when you're ready.</p>
        </div>
        <a className="button button-primary" href={CONFIG.CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer">
          Add to Chrome — Free <ArrowRight />
        </a>
      </Reveal>
    </section>
  );
}
