import { CONFIG } from "../config.js";

export default function Footer() {
  return (
    <footer className="on-ink">
      <div className="footer-inner wrap">
        <p>
          Kalbi comes from <i lang="om">Qalbii</i>: mind, consciousness and presence.
        </p>
        <ul>
          <li><a href="/setup/">Setup guide</a></li>
          <li><a href={CONFIG.FEEDBACK_URL} target="_blank" rel="noreferrer">Share feedback</a></li>
          <li>Version {CONFIG.VERSION} beta</li>
          <li>© {new Date().getFullYear()} Lemi Melkamu</li>
        </ul>
      </div>
    </footer>
  );
}
