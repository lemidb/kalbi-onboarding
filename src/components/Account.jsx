import { useEffect, useState } from "react";
import { canSignIn } from "../account.js";
import { useAccount } from "../useAccount.js";
import DemoNote from "./DemoNote.jsx";
import SignIn from "./SignIn.jsx";

const PATHS = { in: "/sign-in", up: "/sign-up" };

/* /sign-in and /sign-up on the website. The desktop app uses /auth/desktop. */
export default function Account({ path }) {
  const { email, setEmail, leave } = useAccount();
  const [mode, setMode] = useState(path === PATHS.up ? "up" : "in");

  useEffect(() => {
    if (email !== null) history.replaceState(null, "", PATHS[mode]);
  }, [email, mode]);

  let title = mode === "up" ? "Create your account." : "Sign in to Kalbi.";
  let body;
  if (!canSignIn) {
    title = "Sign-in isn't open yet.";
    body = <p className="lead">You don't need an account to use Kalbi. Timers, streaks and Chrome tab checks work without one.</p>;
  } else if (email === null) {
    body = <p className="lead" role="status">Checking your account</p>;
  } else if (!email) {
    body = <SignIn path={PATHS.in} mode={mode} onMode={setMode} onSignedIn={setEmail} />;
  } else {
    title = "You're signed in.";
    body = (
      <>
        <p className="lead">Your account is <strong>{email}</strong>. Use the same email in the Kalbi app.</p>
        <a className="button" href="/checkout">Get Kalbi Pro</a>
        <p className="sign-in-more"><button className="link" type="button" onClick={leave}>Sign out</button></p>
      </>
    );
  }

  return (
    <section className="pricing on-ember">
      <div className="wrap checkout">
        <DemoNote text="Demo. These aren't real accounts." accounts />
        <h1>{title}</h1>
        {body}
      </div>
    </section>
  );
}
