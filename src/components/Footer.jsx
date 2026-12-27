import { CONFIG } from "../config.js";

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner wrap">
        <div className="footer-left">
          <a className="footer-brand" href="#top">
            <img className="footer-icon" src="/assets/kalbi_app_icon.png" alt="" />
            kalbi
          </a>
          <span>© {new Date().getFullYear()} Lemi Melkamu</span>
          <span className="version">v{CONFIG.VERSION}</span>
        </div>
        <div className="footer-right">
          <span>Have feedback?</span>
          <a className="text-link" href={CONFIG.FEEDBACK_URL} target="_blank" rel="noreferrer">
            Share feedback / join the waitlist ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
