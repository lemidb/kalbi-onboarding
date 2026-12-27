import Reveal from "./Reveal.jsx";
import { Shield } from "./icons.jsx";

const STEPS = [
  { num: "1", title: "Run the Windows app", body: "Download the latest release and open Kalbi.exe — a single portable file, no installer, nothing to extract." },
  { num: "2", title: "Add the Chrome extension", body: "Open the Chrome Web Store listing, choose Add to Chrome, and pin Kalbi to your toolbar." },
  { num: "3", title: "Set a goal and start", body: "Keep the desktop app open, type your intention, pick a duration, and start Focus Mode." },
  { num: "4", title: "Your trial just works", body: "A 14-day Pro trial starts automatically — no account, email or card required." },
];

export default function Setup() {
  return (
    <section className="section" id="setup">
      <div className="setup-grid wrap">
        <Reveal className="section-head">
          <div className="section-eyebrow">Setup</div>
          <h2>Set it up in a few minutes.</h2>
          <p>The desktop app and Chrome extension work together — install both for the full experience.</p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="timeline">
            {STEPS.map(({ num, title, body }) => (
              <div className="tl-step" key={num}>
                <span className="tl-num">{num}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="privacy-note">
            <Shield />
            <span>
              <strong>What the beta sends:</strong> during a focus session your active Chrome tab titles
              and URLs go to an outside AI service for evaluation. With desktop checks on, a compressed
              screenshot and the active window title are sent too. Keep desktop checks off for sensitive work.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
