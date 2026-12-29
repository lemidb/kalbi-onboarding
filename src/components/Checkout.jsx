import { useState, useSyncExternalStore } from "react";
import { AccountError, callFunction, canSignIn } from "../account.js";
import { DEMO } from "../config.js";
import { CURRENCIES, isCheckoutOpen, PROVIDERS, TRIAL_DAYS } from "../plans.js";
import { useAccount } from "../useAccount.js";
import { useCurrency } from "../useCurrency.js";
import DemoCheckout from "./DemoCheckout.jsx";
import GetButtons from "./GetButtons.jsx";
import SignIn from "./SignIn.jsx";

const subscribe = () => () => {};
const useQuery = (name) =>
  useSyncExternalStore(subscribe, () => new URLSearchParams(location.search).get(name), () => null);

const OpenKalbi = () => <a className="button" href="kalbi://billing/return">Open Kalbi</a>;

/* Where people land after paying. It grants nothing: the app asks the server what was paid. */
const RETURNS = {
  success: ["Thanks. Back to Kalbi.", "Kalbi is confirming your payment, which can take a minute. Pro switches on in the app once it's done."],
  managed: ["All set.", "Any changes to your plan show up in Kalbi shortly."],
  cancelled: ["Checkout cancelled.", "Nothing was charged."],
};

function Pay({ currency }) {
  const { email, setEmail, leave } = useAccount();
  const [mode, setMode] = useState("in");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  const pay = async () => {
    setBusy(true);
    setStatus("Opening secure checkout");
    try {
      const reply = await callFunction("billing-checkout", { provider: PROVIDERS[currency] });
      if (reply.already_active) return setStatus("This account already has Pro. Open Kalbi and sign in with the same email.");
      if (!reply.checkout_url?.startsWith("https://")) throw new AccountError("Checkout couldn't be opened. Please try again.");
      location.assign(reply.checkout_url);
    } catch (err) {
      setStatus(err instanceof AccountError ? err.message : "Checkout couldn't be opened. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (email === null) return <p role="status">Checking your account</p>;
  if (!email) return <SignIn path={`/checkout?plan=pro&currency=${currency}`} mode={mode} onMode={setMode} onSignedIn={setEmail} />;
  return (
    <>
      <p className="lead">Pro will be added to <strong>{email}</strong>. Use the same email in the app.</p>
      <button className="button" type="button" disabled={busy} onClick={pay}>Continue to payment</button>
      <p className="sign-in-status" role="status">{status}</p>
      <p className="sign-in-more"><button className="link" type="button" disabled={busy} onClick={leave}>Use another account</button></p>
    </>
  );
}

export default function Checkout() {
  const asked = useQuery("currency");
  const result = useQuery("status");
  const [usual] = useCurrency();
  const currency = Object.hasOwn(CURRENCIES, asked) ? asked : usual;
  const { pro, tag, note } = CURRENCIES[currency];

  if (Object.hasOwn(RETURNS, result)) {
    const [title, text] = RETURNS[result];
    return (
      <section className="pricing on-ember">
        <div className="wrap checkout">
          <h1>{title}</h1>
          <p className="lead">{text}</p>
          <OpenKalbi />
          <p className="sign-in-more"><a href="/pricing">Back to pricing</a></p>
        </div>
      </section>
    );
  }

  if (DEMO) return <DemoCheckout key={currency} currency={currency} />;

  const open = canSignIn && isCheckoutOpen(currency);
  return (
    <section className="pricing on-ember">
      <div className="wrap checkout">
        {open ? (
          <h1>Get Kalbi Pro.</h1>
        ) : (
          <>
            <h1>Pro isn't on sale yet.</h1>
            <p className="lead">You haven't been charged. Download Kalbi and the first {TRIAL_DAYS} days include everything in Pro, with no card.</p>
            <GetButtons extension={false} />
          </>
        )}
        <div className="checkout-plan">
          <h2>{open ? "Your plan" : "Your plan when it opens"}</h2>
          <p className="price">
            <strong>{pro}</strong><span>/month</span>
            {tag && <span className="price-tag">{tag}</span>}
          </p>
          <p>Kalbi Pro. {note}</p>
          <p><a href="/pricing">Back to pricing</a></p>
        </div>
        {open && <Pay currency={currency} />}
      </div>
    </section>
  );
}
