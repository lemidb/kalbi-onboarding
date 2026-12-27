import Reveal from "./Reveal.jsx";
import { CONFIG } from "../config.js";
import { ArrowRight, Download, Check } from "./icons.jsx";

const CHROME_FEATURES = [
  "Checks active Chrome tabs against your session intention",
  "Closes a tab judged off-goal after a short countdown",
  "One-click install from the Chrome Web Store",
  "Pairs with the desktop app for status and overrides",
];
const WINDOWS_FEATURES = [
  "Pomodoro-style focus timer and local companion service",
  "Optional AI checks for active Windows apps and screen",
  "Minimizes or closes a distraction after your override",
  "Streaks, XP and badges that survive reinstalls",
];

export default function Platforms() {
  return (
    <section className="section" id="download">
      <div className="wrap">
        <Reveal className="section-head center">
          <div className="section-eyebrow">Get Kalbi</div>
          <h2>Start free in the browser. Go deep on desktop.</h2>
          <p>Add the Chrome extension in a click, then bring the Windows app in when you want focus checks across every app.</p>
        </Reveal>

        <div className="compare-grid">
          <Reveal as="article" className="compare-card">
            <div className="compare-head">
              <div>
                <h3>Chrome Extension</h3>
                <p>Focus guard for your browser tabs</p>
              </div>
              <span className="tier-tag free">FREE</span>
            </div>
            <div className="compare-preview">
              <img src="/assets/kalbi_chrome_extension.png" alt="Kalbi Chrome extension popup showing focus status" />
            </div>
            <ul className="feature-list">
              {CHROME_FEATURES.map((f) => (
                <li key={f}><span className="check"><Check /></span><span>{f}</span></li>
              ))}
            </ul>
            <a className="button button-ghost" href={CONFIG.CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer">
              Get the free extension <ArrowRight />
            </a>
          </Reveal>

          <Reveal as="article" className="compare-card featured" delay={0.08}>
            <div className="compare-head">
              <div>
                <h3>Windows Desktop App</h3>
                <p>Screen-aware focus companion</p>
              </div>
              <span className="tier-tag beta">BETA · .EXE</span>
            </div>
            <div className="compare-preview desktop">
              <img src="/assets/kalbi-home.png" alt="Kalbi Windows desktop app during a focus session" />
            </div>
            <ul className="feature-list">
              {WINDOWS_FEATURES.map((f) => (
                <li key={f}><span className="check"><Check /></span><span>{f}</span></li>
              ))}
            </ul>
            <a className="button button-primary" href={CONFIG.WINDOWS_EXE_URL}>
              Download for Windows <Download />
            </a>
            <p className="smartscreen">
              Single portable <strong>.exe</strong>, no installer. It's an unsigned beta — if Windows
              warns you, click <strong>More info → Run anyway</strong>.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
