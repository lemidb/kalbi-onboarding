import { useState } from "react";
import DownloadButton from "./DownloadButton.jsx";
import DriftDemo from "./DriftDemo.jsx";
import DriftHeadline from "./DriftHeadline.jsx";
import { isWindows } from "../lib/platform.js";

const LINES = ["You’ll drift.", "Kalbi brings you back."];

export default function Hero() {
  const [drifting, setDrifting] = useState(false);
  return (
    <section className="hero on-ember">
      <div className="wrap">
        <DriftHeadline lines={LINES} drifting={drifting} />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="lead">
              Say what you're working on. When you wander into something else, Kalbi gives you five
              seconds to say you need it, then closes the tab.
            </p>
            <DownloadButton />
            <p className="fine">
              {isWindows()
                ? "Free beta. No account, no card."
                : "Kalbi runs on Windows. It's a free beta with no account and no card."}
            </p>
            <p className="demo-hint">Try it here: open the guitar lesson, then change the goal to match.</p>
          </div>
          <DriftDemo onDriftChange={setDrifting} />
        </div>
      </div>
    </section>
  );
}
