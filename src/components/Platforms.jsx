import Reveal from "./Reveal.jsx";
import { CONFIG } from "../config.js";
import { ArrowRight, Download } from "./icons.jsx";

export default function Platforms() {
  return (
    <section className="content-section product-section" id="download">
      <div className="wrap">
        <Reveal className="section-heading">
          <div className="eyebrow">Pick your setup</div>
          <h2>Browser focus, with a desktop partner.</h2>
          <p>
            Start with the free Chrome extension. Add the Windows app to bring focus checks to desktop
            windows and run your whole session from one place.
          </p>
        </Reveal>

        <div className="compare-grid">
          <Reveal as="article" className="compare-card">
            <div className="compare-head">
              <div className="compare-title-group">
                <h3>Chrome Extension</h3>
                <p>Focus guard for browser tabs</p>
              </div>
              <span className="tier-tag">FREE</span>
            </div>
            <figure className="compare-preview">
              <img src="/assets/kalbi_chrome_extension.png" alt="Kalbi Chrome extension popup showing focus status and current intention" />
            </figure>
            <ul className="feature-list">
              <li><span className="check">✓</span><span>Checks active Chrome tabs against your session intention</span></li>
              <li><span className="check">✓</span><span>Can close a tab judged off-goal after a short countdown</span></li>
              <li><span className="check">✓</span><span>Quick install from the Chrome Web Store</span></li>
              <li><span className="check">✓</span><span>Pairs with Kalbi for session status and the override flow</span></li>
            </ul>
            <a className="button button-secondary" href={CONFIG.CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer">
              Get the free extension <ArrowRight />
            </a>
          </Reveal>

          <Reveal as="article" className="compare-card featured" delay={0.08}>
            <div className="compare-head">
              <div className="compare-title-group">
                <h3>Windows Desktop App</h3>
                <p>Screen-aware focus companion</p>
              </div>
              <span className="tier-tag">BETA · .EXE</span>
            </div>
            <figure className="compare-preview desktop-preview">
              <img src="/assets/kalbi-home.png" alt="Kalbi Windows desktop app during a focus session, showing the timer, streaks and check-ins" />
            </figure>
            <ul className="feature-list">
              <li><span className="check">✓</span><span>Pomodoro-style focus timer and local companion service</span></li>
              <li><span className="check">✓</span><span>Optional AI checks for active Windows apps and screen content</span></li>
              <li><span className="check">✓</span><span>Can minimize or close a desktop app after the override countdown</span></li>
              <li><span className="check">✓</span><span>Streaks, XP and badges that stay with you across reinstalls</span></li>
            </ul>
            <a className="button button-primary" href={CONFIG.WINDOWS_EXE_URL}>
              Download for Windows <Download />
            </a>
            <p className="smartscreen">
              Single portable <strong>.exe</strong>, no installer needed. It's an unsigned beta, so if
              Windows warns you, click <strong>More info → Run anyway</strong>.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
