import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config.js";
import CheckIn from "../components/CheckIn.jsx";
import { SendToPc } from "../components/DownloadButton.jsx";
import { formatTime, readCompanion } from "../lib/companion.js";
import { isChrome, isWindows } from "../lib/platform.js";
import { checkRelease } from "../lib/release.js";

/* ---------- 1. Download and open ---------- */

// Read once per page load: "?get=1" means the visitor just pressed Download.
let autoDownload = new URLSearchParams(window.location.search).has("get");

export function InstallStep() {
  const [download, setDownload] = useState("idle"); // idle | starting | started | missing
  const [app, setApp] = useState("idle"); // idle | checking | found | absent
  const windows = isWindows();

  const startDownload = async () => {
    setDownload("starting");
    if ((await checkRelease()) === "missing") return setDownload("missing");
    window.location.assign(CONFIG.WINDOWS_EXE_URL);
    setDownload("started");
  };

  useEffect(() => {
    if (!autoDownload || !windows) return;
    autoDownload = false;
    // Drop the flag, so a refresh doesn't download again.
    window.history.replaceState(null, "", window.location.pathname + window.location.hash);
    startDownload();
  }, []);

  const checkApp = async () => {
    setApp("checking");
    setApp((await readCompanion()) ? "found" : "absent");
  };

  if (!windows) {
    return (
      <div className="step">
        <p className="lead">Kalbi is a Windows app, and this doesn't look like a Windows PC. Send yourself this page and pick up there.</p>
        <div className="actions"><SendToPc /></div>
        <p className="fine">
          Think that's wrong? <a href={CONFIG.WINDOWS_EXE_URL}>Download the .exe anyway</a>
        </p>
      </div>
    );
  }

  const downloaded = download === "started";
  const checkButton = (quiet) => (
    <button type="button" className={`button ${quiet ? "quiet" : ""}`} onClick={checkApp} disabled={app === "checking"}>
      {app === "checking" ? "Looking for Kalbi" : app === "absent" ? "Check again" : quiet ? "I already have Kalbi" : "I've opened Kalbi"}
    </button>
  );

  return (
    <div className="step">
      <div role="status">
        {download === "starting" && <p className="lead">Getting your download ready.</p>}
        {downloaded && <p className="lead">Your download has started. Here's how to open it.</p>}
        {download === "idle" && <p className="lead">Kalbi is one file. There's no installer and nothing to unpack.</p>}
        {download === "missing" && (
          <div className="notice bad">
            <b>Version {CONFIG.VERSION} isn't available to download right now</b>
            <p>The file is missing from our releases page. You can use an earlier build until it's back.</p>
          </div>
        )}
      </div>

      {download !== "missing" && (
        <ol className="instructions">
          <li><span>Open <strong>{CONFIG.WINDOWS_EXE_NAME}</strong> from your downloads.</span></li>
          <li>
            <span>
              If Windows says it protected your PC, choose <strong>More info</strong>, then{" "}
              <strong>Run anyway</strong>. You see this because the beta isn't code-signed yet.
            </span>
          </li>
          <li><span>Leave the Kalbi window open.</span></li>
        </ol>
      )}

      {app === "absent" && <NotFound />}
      {app === "found" && (
        <div className="notice good" role="status">
          <b>Kalbi is running on this PC</b>
        </div>
      )}

      <div className="actions">
        {app === "found" ? (
          <a className="button" href="#connect">Continue</a>
        ) : downloaded ? (
          checkButton(false)
        ) : (
          <>
            {download === "missing" ? (
              <a className="button" href={CONFIG.RELEASES_URL} target="_blank" rel="noreferrer">See earlier builds</a>
            ) : (
              <button type="button" className="button" onClick={startDownload} disabled={download === "starting"}>
                Download for Windows
              </button>
            )}
            {checkButton(true)}
          </>
        )}
        {downloaded && app !== "found" && (
          <a className="button quiet" href={CONFIG.WINDOWS_EXE_URL}>Download again</a>
        )}
        {app === "absent" && <a href="#connect">Continue without checking</a>}
      </div>
      <p className="fine">
        The check only talks to Kalbi on this PC. If Chrome asks to connect to apps on this device,
        choose Allow.
      </p>
    </div>
  );
}

function NotFound() {
  return (
    <div className="notice bad" role="alert">
      <b>This page can't reach Kalbi</b>
      <ul>
        <li>Check that the Kalbi window is open. The first launch can take a few seconds.</li>
        <li>If you blocked this site from connecting to apps on your device, allow it in the site settings next to the address bar.</li>
      </ul>
    </div>
  );
}

/* ---------- 2. Chrome extension ---------- */

export function ExtensionStep({ setHasExtension }) {
  const [opened, setOpened] = useState(false);
  const store = (quiet) => (
    <a
      className={`button ${quiet ? "quiet" : ""}`}
      href={CONFIG.CHROME_WEB_STORE_URL}
      target="_blank"
      rel="noreferrer"
      onClick={() => setOpened(true)}
    >
      {quiet ? "Open the store again" : "Add to Chrome"}
    </a>
  );
  return (
    <div className="step">
      <p className="lead">The free extension tells Kalbi which tab you're on, so it can tell when you've wandered.</p>
      {!isChrome() && (
        <div className="notice">
          <b>This isn't Google Chrome</b>
          <p>Kalbi checks tabs in Chrome only, so add the extension from there.</p>
        </div>
      )}
      <ol className="instructions">
        <li><span>Add the extension from the Chrome Web Store.</span></li>
        <li><span>Pin Kalbi from Chrome's extensions menu, then click its icon.</span></li>
        <li><span>Look for <strong>Connected</strong>, like this:</span></li>
      </ol>
      <img
        className="popup-shot"
        src="/assets/kalbi_chrome_extension.png"
        alt="The extension popup, with Desktop App marked Connected"
        width="328"
        height="390"
      />
      <div className="actions">
        {opened ? (
          <>
            <a className="button" href="#start" onClick={() => setHasExtension(true)}>It says Connected</a>
            {store(true)}
          </>
        ) : (
          store(false)
        )}
        <a href="#start" onClick={() => setHasExtension(false)}>Skip tab checks for now</a>
      </div>
    </div>
  );
}

/* ---------- 3. First focus block ---------- */

export function StartStep() {
  const [state, setState] = useState("idle"); // idle | checking | waiting | running | absent
  const [remaining, setRemaining] = useState(0);
  const active = state === "waiting" || state === "running";
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  const read = async () => {
    const status = await readCompanion();
    if (!alive.current) return;
    if (!status) return setState("absent");
    setRemaining(status.remaining);
    setState(status.focusActive ? "running" : "waiting");
  };

  // Once Kalbi has answered, keep following it: the page notices the block starting by itself.
  useEffect(() => {
    if (!active) return;
    const t = setInterval(read, 1000);
    return () => clearInterval(t);
  }, [active]);

  if (state === "running") {
    return (
      <div className="step">
        <div className="notice good">
          <b role="status">Your first block is running</b>
          <b className="live-time" role="timer">{formatTime(remaining)}</b>
        </div>
        <p className="lead">That's the timer in Kalbi, live. Starting is the hard part, and you've done it.</p>
        <div className="actions"><a className="button" href="#drift">See what happens when you drift</a></div>
      </div>
    );
  }

  return (
    <div className="step">
      <p className="lead">Do this part in the Kalbi window.</p>
      <ol className="instructions">
        <li><span>Say what you're working on, in plain words. “Writing my project report” beats “work”.</span></li>
        <li><span>Pick 25 / 5 or 50 / 10. If starting feels hard, choose the 5-minute Micro-Sprint.</span></li>
        <li><span>Press <strong>Start focus</strong>.</span></li>
      </ol>
      {state === "waiting" && (
        <div className="notice" role="status">
          <b>Kalbi is open, but no block is running yet</b>
          <p>Press Start focus in Kalbi. This page will notice.</p>
        </div>
      )}
      {state === "absent" && <NotFound />}
      <div className="actions">
        <button
          type="button"
          className="button"
          disabled={state === "checking" || state === "waiting"}
          onClick={() => { setState("checking"); read(); }}
        >
          {state === "waiting" ? "Waiting for your block" : state === "checking" ? "Looking for Kalbi" : "I've started a block"}
        </button>
        {(state === "absent" || state === "waiting") && <a href="#drift">Continue without checking</a>}
      </div>
    </div>
  );
}

/* ---------- 4. Drift on purpose ---------- */

export function DriftStep({ hasExtension }) {
  const [tried, setTried] = useState(false);

  if (!hasExtension) {
    return (
      <div className="step">
        <p className="lead">You skipped the extension, so Kalbi can't see your tabs yet. Add it to try this step, or finish here and use Kalbi as a timer.</p>
        <div className="actions">
          <a className="button" href="#connect">Add the extension</a>
          <a href="#done">Finish without it</a>
        </div>
      </div>
    );
  }

  return (
    <div className="step">
      <p className="lead">
        With your block running, open YouTube and stay there. After about five seconds Kalbi looks at
        the tab, and this appears in the top right of your screen:
      </p>
      <div className="setup-checkin">
        <CheckIn message="Looks like a small detour. Ready to head back?" target="YouTube (www.youtube.com)" seconds={3} />
      </div>
      <p>Do nothing, and the tab closes and you're back here. That's all Kalbi does.</p>
      {tried && (
        <div className="notice">
          <b>No check-in?</b>
          <ul>
            <li>Kalbi needs a running block. It doesn't check tabs while paused or on a break.</li>
            <li>If your goal mentions videos, Kalbi may decide YouTube belongs. Try a shopping site.</li>
          </ul>
        </div>
      )}
      <div className="actions">
        {tried && <a className="button" href="#done">Kalbi brought me back</a>}
        <a
          className={`button ${tried ? "quiet" : ""}`}
          href="https://www.youtube.com/"
          target="_blank"
          rel="noreferrer"
          onClick={() => setTried(true)}
        >
          {tried ? "Try again" : "Open YouTube"}
        </a>
        {!tried && <a href="#done">Skip this</a>}
      </div>
    </div>
  );
}

/* ---------- Done ---------- */

export function DoneStep({ hasExtension }) {
  return (
    <div className="step">
      <p className="lead">Kalbi is set up. Close this page and go back to your work.</p>
      <ul className="instructions plain">
        <li><span>Keep the Kalbi window open while you work. {hasExtension && "The extension needs it."}</span></li>
        <li><span>To catch drifting outside Chrome, turn on <strong>Desktop focus checks</strong> in Kalbi. It asks before it looks at your screen.</span></li>
        <li><span>Press <strong>Guide</strong> in Kalbi to see the basics again.</span></li>
      </ul>
      <div className="actions">
        <a className="button" href={CONFIG.FEEDBACK_URL} target="_blank" rel="noreferrer">Tell us how it went</a>
        <a href="/">Back to the home page</a>
      </div>
    </div>
  );
}
