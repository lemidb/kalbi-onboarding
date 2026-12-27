import Reveal from "./Reveal.jsx";
import { ShieldAlert } from "./icons.jsx";

const STEPS = [
  {
    num: "01",
    title: "Run the Windows app",
    body: "Download the latest release and open Kalbi.exe. It's a single portable file — no installer, no ZIP to extract.",
  },
  {
    num: "02",
    title: "Install the Chrome extension",
    body: "Open its Chrome Web Store listing and choose Add to Chrome, then pin Kalbi to your toolbar.",
  },
  {
    num: "03",
    title: "Choose a goal and start",
    body: "Keep the desktop app open, type your intention, pick a focus duration, and start Focus Mode.",
  },
  {
    num: "04",
    title: "Your free trial just works",
    body: "A 14-day Pro trial starts automatically — no account, email or card required.",
  },
];

export default function Setup() {
  return (
    <section className="content-section" id="setup">
      <div className="setup-grid wrap">
        <Reveal className="section-heading">
          <div className="eyebrow">A few minutes to focus</div>
          <h2>Set it up. Start a session.</h2>
          <p>
            Kalbi is an early beta. The desktop companion and Chrome extension work together; install
            both for the complete experience.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="setup-card">
            {STEPS.map(({ num, title, body }) => (
              <div className="setup-step" key={num}>
                <span className="setup-num">{num}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="privacy-note">
            <ShieldAlert />
            <span>
              <strong>Know what the beta sends:</strong> during a focus session, your active Chrome tab
              titles and URLs are sent to an outside AI service for evaluation. If you turn on Desktop
              focus checks, a compressed screenshot and the active window title are sent too. Keep
              desktop checks off for sensitive work.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
