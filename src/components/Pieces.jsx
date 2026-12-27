import { CONFIG } from "../config.js";
import DownloadButton from "./DownloadButton.jsx";

export default function Pieces() {
  return (
    <section className="section on-ink" id="download">
      <div className="wrap pieces">
        <figure className="shot">
          <img
            src="/assets/kalbi-home.png"
            alt="Kalbi on Windows during a focus block: a 25-minute timer, a 12-day streak and two check-ins"
            width="1108"
            height="2186"
            loading="lazy"
          />
        </figure>
        <div className="pieces-copy">
          <h2>An app, and an extension that reports to it</h2>

          <h3>Kalbi for Windows</h3>
          <p>
            Runs your timer, keeps your streak and does the checking. With desktop focus checks on, it
            also notices when you drift into another app, and minimizes it.
          </p>

          <div className="extension">
            <img
              src="/assets/kalbi_chrome_extension.png"
              alt="The Kalbi extension popup showing that the desktop app is connected"
              width="328"
              height="390"
              loading="lazy"
            />
            <div>
              <h3>Kalbi for Chrome</h3>
              <p>Tells the app which tab you're on, and closes the ones you don't keep. It needs the Windows app running.</p>
              <a href={CONFIG.CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer">See it in the Chrome Web Store</a>
            </div>
          </div>

          <table>
            <caption>What it costs</caption>
            <tbody>
              <tr><th scope="row">Timer, streaks and XP</th><td>Free</td></tr>
              <tr><th scope="row">Tab checks in Chrome</th><td>Free</td></tr>
              <tr><th scope="row">Desktop focus checks</th><td>Free for 14 days, then part of Kalbi Pro</td></tr>
            </tbody>
          </table>
          <p className="fine">
            The 14 days start when you first open Kalbi. When they end, desktop checks switch off and
            everything else keeps working.
          </p>
          <DownloadButton />
        </div>
      </div>
    </section>
  );
}
