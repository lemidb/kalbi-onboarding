import { useEffect, useRef, useState } from "react";
import { AccountError, hasGoogle, sendCode, signInWithGoogle, verifyCode } from "../account.js";

/* Signs in or signs up: the same emailed code does both. `path` is where Google returns to. */
export default function SignIn({ path, onSignedIn }) {
  const [google, setGoogle] = useState(false);
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const codeInput = useRef(null);

  useEffect(() => {
    hasGoogle().then(setGoogle);
  }, []);
  useEffect(() => {
    if (sentTo) codeInput.current.focus();
  }, [sentTo]);

  const run = async (action) => {
    setBusy(true);
    setStatus("");
    try {
      await action();
    } catch (err) {
      setStatus(err instanceof AccountError ? err.message : "That didn't work. Please try again shortly.");
    } finally {
      setBusy(false);
    }
  };

  const send = () =>
    run(async () => {
      const address = email.trim().toLowerCase();
      await sendCode(address);
      setCode("");
      setSentTo(address);
      setStatus(`We sent a code to ${address}. It can take a minute to arrive.`);
    });

  const submit = (e) => {
    e.preventDefault();
    if (sentTo) run(async () => onSignedIn(await verifyCode(sentTo, code.replace(/\s/g, ""))));
    else send();
  };

  return (
    <div className="sign-in">
      {google && !sentTo && (
        <button className="button quiet" type="button" disabled={busy} onClick={() => run(() => signInWithGoogle(path))}>Continue with Google</button>
      )}
      <form onSubmit={submit}>
        {sentTo ? (
          <>
            <label htmlFor="sign-in-code">Code from your email</label>
            <input id="sign-in-code" key="code" ref={codeInput} type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={12} required value={code} onChange={(e) => setCode(e.target.value)} />
          </>
        ) : (
          <>
            <label htmlFor="sign-in-email">Email</label>
            <input id="sign-in-email" key="email" type="email" autoComplete="email" maxLength={254} required value={email} onChange={(e) => setEmail(e.target.value)} />
          </>
        )}
        <button className="button" type="submit" disabled={busy}>{sentTo ? "Sign in" : "Email me a code"}</button>
      </form>
      <p className="sign-in-status" role="status">{status}</p>
      {sentTo ? (
        <p className="sign-in-more">
          <button className="link" type="button" disabled={busy} onClick={send}>Send a new code</button>
          <button className="link" type="button" disabled={busy} onClick={() => { setSentTo(""); setStatus(""); }}>Use another email</button>
        </p>
      ) : (
        <p className="fine">New to Kalbi? The same steps create your account. Your email is used to sign you in and keep your plan.</p>
      )}
    </div>
  );
}
