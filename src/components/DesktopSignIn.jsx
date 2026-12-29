import { useEffect, useState } from "react";
import { AccountError, callFunction, canSignIn } from "../account.js";
import { appLink, readRequest } from "../desktopRequest.js";
import { useAccount } from "../useAccount.js";
import DemoNote from "./DemoNote.jsx";
import GetButtons from "./GetButtons.jsx";
import SignIn from "./SignIn.jsx";

const PATH = "/auth/desktop";

/* Signs someone in for the desktop app, then hands the app a one-time code. */
export default function DesktopSignIn() {
  const { email, setEmail, leave } = useAccount();
  const [request, setRequest] = useState(undefined); // undefined until the address is read
  const [busy, setBusy] = useState(false);
  const [opened, setOpened] = useState(false);
  const [mode, setMode] = useState("in");
  const [problem, setProblem] = useState("");

  useEffect(() => setRequest(readRequest()), []);
  useEffect(() => {
    // Once the session is known, nothing in the address is needed, so keep it out of the history.
    if (email !== null && request) history.replaceState(null, "", PATH);
  }, [email, request]);

  const openKalbi = async () => {
    setBusy(true);
    setProblem("");
    try {
      const { code } = await callFunction("desktop-auth-start", { code_challenge: request.challenge });
      if (!code) throw new AccountError("That didn't work. Please try again shortly.");
      location.assign(appLink(code, request.state));
      setOpened(true);
    } catch (err) {
      setProblem(err instanceof AccountError ? err.message : "That didn't work. Please try again shortly.");
    } finally {
      setBusy(false);
    }
  };

  let title = "Sign in to Kalbi.";
  let body;
  if (!canSignIn) {
    title = "Sign-in isn't open yet.";
    body = <p className="lead">You don't need an account to use Kalbi. Timers, streaks and Chrome tab checks work without one.</p>;
  } else if (request === undefined || email === null) {
    body = <p className="lead" role="status">Checking your account</p>;
  } else if (!request) {
    title = "Start from the app.";
    body = (
      <>
        <p className="lead">This page signs you in to Kalbi on your PC. Open Kalbi and choose Sign in there, and it will bring you back here.</p>
        <GetButtons extension={false} />
      </>
    );
  } else if (!email) {
    if (mode === "up") title = "Create your account.";
    body = <SignIn path={PATH} mode={mode} onMode={setMode} onSignedIn={setEmail} />;
  } else {
    title = opened ? "Back to Kalbi." : "One last step.";
    body = (
      <>
        <p className="lead">
          {opened
            ? "If your browser asks, allow it to open Kalbi. Once Kalbi says you're signed in, you can close this tab."
            : <>Sign in to Kalbi on this PC as <strong>{email}</strong>? Only continue if you just chose Sign in inside the app.</>}
        </p>
        <button className="button" type="button" disabled={busy} onClick={openKalbi}>{opened ? "Open Kalbi again" : "Open Kalbi"}</button>
        <p className="sign-in-status" role="status">{problem}</p>
        <p className="sign-in-more"><button className="link" type="button" disabled={busy} onClick={() => { setOpened(false); leave(); }}>Use another account</button></p>
      </>
    );
  }

  return (
    <section className="pricing on-ember">
      <div className="wrap checkout">
        <DemoNote text="Demo. The app can't finish signing in yet." accounts />
        <h1>{title}</h1>
        {body}
      </div>
    </section>
  );
}
