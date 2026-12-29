import { useEffect, useRef, useState } from "react";
import { AccountError, hasGoogle, sendCode, signInWithGoogle, verifyCode } from "../account.js";

const GoogleLogo = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z" />
    <path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z" />
    <path fill="#FBBC05" d="M10.530 28.590A14.500 14.500 0 0 1 9.770 24c0-1.600.27-3.140.76-4.590l-7.980-6.190A23.900 23.900 0 0 0 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z" />
    <path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z" />
  </svg>
);

/* Signs in (mode "in") or signs up ("up"). An emailed code does both, so picking the wrong one
   still works. `path` is where Google returns to. */
export default function SignIn({ path, mode, onMode, onSignedIn }) {
  const [google, setGoogle] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const codeInput = useRef(null);
  const joining = mode === "up";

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
      const sent = await sendCode(address, joining ? name.trim() : "");
      setCode("");
      setSentTo(address);
      setStatus(sent);
    });

  const submit = (e) => {
    e.preventDefault();
    if (sentTo) run(async () => onSignedIn(await verifyCode(sentTo, code.replace(/\s/g, ""))));
    else send();
  };

  return (
    <div className="sign-in">
      {google && !sentTo && (
        <>
          <button className="button google" type="button" disabled={busy} onClick={() => run(() => signInWithGoogle(path))}><GoogleLogo />Continue with Google</button>
          <p className="or">or</p>
        </>
      )}
      <form onSubmit={submit}>
        {sentTo ? (
          <>
            <label htmlFor="sign-in-code">Code from your email</label>
            <input id="sign-in-code" key="code" ref={codeInput} type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={12} required value={code} onChange={(e) => setCode(e.target.value)} />
          </>
        ) : (
          <>
            {joining && (
              <>
                <label htmlFor="sign-in-name">Name</label>
                <input id="sign-in-name" type="text" autoComplete="name" maxLength={100} required value={name} onChange={(e) => setName(e.target.value)} />
              </>
            )}
            <label htmlFor="sign-in-email">Email</label>
            <input id="sign-in-email" key="email" type="email" autoComplete="email" maxLength={254} required value={email} onChange={(e) => setEmail(e.target.value)} />
          </>
        )}
        <button className="button" type="submit" disabled={busy}>{!sentTo ? "Email me a code" : joining ? "Create account" : "Sign in"}</button>
      </form>
      <p className="sign-in-status" role="status">{status}</p>
      {sentTo ? (
        <p className="sign-in-more">
          <button className="link" type="button" disabled={busy} onClick={send}>Send a new code</button>
          <button className="link" type="button" disabled={busy} onClick={() => { setSentTo(""); setStatus(""); }}>Use another email</button>
        </p>
      ) : (
        <p>
          {joining ? "Already have an account? " : "New to Kalbi? "}
          <button className="link" type="button" disabled={busy} onClick={() => { setStatus(""); onMode(joining ? "in" : "up"); }}>{joining ? "Sign in" : "Create an account"}</button>
        </p>
      )}
    </div>
  );
}
