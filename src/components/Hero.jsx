import { useState } from "react";
import { useIsWindows } from "../usePlatform.js";
import Demo from "./Demo.jsx";
import DriftHeadline from "./DriftHeadline.jsx";
import GetButtons from "./GetButtons.jsx";

export default function Hero() {
  const [adrift, setAdrift] = useState(false);
  const windows = useIsWindows();

  return (
    <section className="hero on-ember">
      <div className="wrap">
        <DriftHeadline adrift={adrift} />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="lead">Kalbi is a focus app for Windows. You tell it what you're working on. When a website, a game or a chat pulls you away, it gives you five seconds to decide, then takes the distraction off your screen.</p>
            <GetButtons />
            <p className="fine">
              {windows
                ? "Start with the Windows app. If you browse in Chrome, add the extension so Kalbi can see your tabs. No account, no card."
                : "Kalbi runs on Windows, so set it up on your PC. No account, no card."}
            </p>
            <p className="demo-hint">Try it here: you're writing a report. Open the group chat and see what Kalbi does.</p>
          </div>
          <Demo onDrift={setAdrift} />
        </div>
      </div>
    </section>
  );
}
