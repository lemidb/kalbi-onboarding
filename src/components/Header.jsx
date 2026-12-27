import { CONFIG } from "../config.js";
import { ArrowRight } from "./icons.jsx";

export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Kalbi home">
          <img className="brand-icon" src="/assets/kalbi_app_icon.png" alt="" />
          <span className="brand-copy">
            <span>kalbi</span>
            <span className="brand-tagline">Mindful Focus Companion</span>
          </span>
          <span className="beta">Beta</span>
        </a>
        <div className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
          <a href="#download">Download</a>
          <a href="#setup">Setup</a>
        </div>
        <a className="button button-primary nav-cta" href={CONFIG.WINDOWS_EXE_URL}>
          Download <ArrowRight />
        </a>
      </nav>
    </header>
  );
}
