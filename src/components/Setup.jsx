import { track } from "@vercel/analytics";
import { EXTENSION_URL } from "../config.js";
import GetButtons from "./GetButtons.jsx";

export default function Setup() {
  return (
    <section className="closing on-ember" id="setup">
      <div className="wrap">
        <h2>Give it five minutes.</h2>
        <p className="lead">You don't have to fix your whole year today. Pick the thing you've been putting off, start a five-minute Micro-Sprint, and let Kalbi guard it.</p>
        <GetButtons />
        <ol className="setup-steps">
          <li><h3>Open Kalbi</h3><p>Run <strong>Kalbi-Windows-x64.exe</strong>. There's no installer. If Windows says it protected your PC, choose <strong>More info</strong>, then <strong>Run anyway</strong>; the beta isn't code-signed yet.</p></li>
          <li><h3>Connect Chrome</h3><p><a href={EXTENSION_URL} target="_blank" rel="noreferrer" onClick={() => track("add_extension")}>Add the extension</a> so Kalbi can see your tabs, and pin it. Click its icon and look for <strong>Connected</strong>.</p></li>
          <li><h3>Start a block</h3><p>In the Kalbi window, say what you're working on, pick a length and press <strong>Start focus</strong>. Tick <strong>Desktop focus checks</strong> if you want Kalbi to check your apps as well as your tabs.</p></li>
          <li><h3>Drift on purpose</h3><p>Open a tab or an app that's off goal and stay there. The check-in appears in the top right of your screen.</p></li>
        </ol>
      </div>
    </section>
  );
}
