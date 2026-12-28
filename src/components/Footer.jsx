import { COMPANY, FEEDBACK_URL, VERSION } from "../config.js";

export default function Footer() {
  return (
    <footer className="on-ink">
      <div className="footer-inner wrap">
        <p>Kalbi comes from <i lang="om">Qalbii</i>: mind, consciousness and presence.</p>
        <ul>
          <li><a href={FEEDBACK_URL} target="_blank" rel="noreferrer">Share feedback</a></li>
          <li>{`Version ${VERSION} beta`}</li>
          <li>© 2026 <a href={COMPANY.url}>{COMPANY.name}</a></li>
        </ul>
      </div>
    </footer>
  );
}
