import { useEffect, useRef, useState } from "react";
import { AccountError, callFunction } from "../account.js";
import { confirm, pay } from "../demo/backend.js";
import { checkoutUrl, CURRENCIES, PROVIDERS } from "../plans.js";
import { useAccount } from "../useAccount.js";
import CardFields from "./CardFields.jsx";
import ChapaMethods from "./ChapaMethods.jsx";
import DemoNote from "./DemoNote.jsx";
import SignIn from "./SignIn.jsx";

const NOTE = "Demo. Nothing is charged or switched on.";
const GATEWAYS = { stripe: "Stripe", chapa: "Chapa" };
const longDate = (date) => date.toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric" });

function paidUntil(currency) {
  const now = new Date();
  if (currency === "ETB") return new Date(now.getTime() + 30 * 86_400_000);
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 2, 0).getDate();
  return new Date(now.getFullYear(), now.getMonth() + 1, Math.min(now.getDate(), lastDay));
}

function Receipt({ currency, email, paidWith, reference }) {
  const title = useRef(null);
  useEffect(() => {
    scrollTo(0, 0);
    title.current.focus();
  }, []);
  const rows = {
    Paid: CURRENCIES[currency].pro,
    "Paid with": `${paidWith}, through ${GATEWAYS[PROVIDERS[currency]]}`,
    Account: email,
    [currency === "ETB" ? "Pro until" : "Renews on"]: longDate(paidUntil(currency)),
    Reference: reference,
  };
  return (
    <>
      <h1 ref={title} tabIndex={-1}>You're on Pro.</h1>
      <p className="lead">Open Kalbi and sign in with the same email. Desktop focus checks are ready when you are.</p>
      <a className="button" href="kalbi://billing/return">Open Kalbi</a>
      <dl className="receipt">
        {Object.entries(rows).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
    </>
  );
}

/* The payment itself: details, then approval if it's needed, then the result. */
function Payment({ currency, onPaid }) {
  const provider = PROVIDERS[currency];
  const { pro } = CURRENCIES[currency];
  const [step, setStep] = useState("form"); // "form", "phone", "bank" or "pending"
  const [paidWith, setPaidWith] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState({ text: "", field: "" });
  const panel = useRef(null);
  const live = useRef(true);
  useEffect(() => {
    live.current = true;
    return () => { live.current = false; };
  }, []);
  useEffect(() => {
    if (problem.text) panel.current.querySelector(`[aria-invalid], .pay-problem`)?.focus();
  }, [problem]);
  useEffect(() => {
    if (step !== "form") panel.current.querySelector("h2")?.focus();
  }, [step]);

  const run = async (action) => {
    if (busy) return;
    setBusy(true);
    setProblem({ text: "", field: "" });
    try {
      await action();
    } catch (err) {
      if (!live.current) return;
      const known = err instanceof AccountError;
      setStep("form");
      setProblem({ text: known ? err.message : "That didn't work. Please try again shortly.", field: known ? err.field : "" });
    } finally {
      if (live.current) setBusy(false);
    }
  };
  const settle = (reply, name) => {
    if (!live.current) return;
    if (reply.status === "paid") onPaid({ paidWith: name, reference: reply.reference });
    else setStep("pending");
  };

  const start = (details, name) =>
    run(async () => {
      setPaidWith(name);
      const reply = await pay(details);
      if (!live.current) return;
      if (reply.status !== "approve") return settle(reply, name);
      if (details.phone === undefined) return setStep("bank");
      setStep("phone");
      settle(await confirm(), name);
    });
  const answer = (approved) => run(async () => settle(await confirm(approved), paidWith));

  // The form stays in place while a payment is approved, so nothing has to be typed again.
  const submit = (
    <>
      <p id="pay-problem" className="pay-problem" role="alert" tabIndex={-1} hidden={!problem.text}>{problem.text}</p>
      <button className="button pay-button" type="submit" aria-disabled={busy}>{busy ? "Processing" : `Pay ${pro}`}</button>
    </>
  );
  const form = { onPay: start, busy, bad: problem.field, children: submit };

  return (
    <section className={`pay-panel ${provider}`} aria-label={`Pay with ${GATEWAYS[provider]}`} aria-busy={busy} ref={panel}>
      <div className="pay-body" hidden={step !== "form"}>
        {provider === "chapa" ? (
          <>
            <img className="chapa-logo" src="/assets/pay/chapa.svg" alt="Chapa" width="130" height="37" />
            <ChapaMethods {...form} onSwitch={() => setProblem({ text: "", field: "" })} />
          </>
        ) : (
          <>
            <h2>Pay by card</h2>
            <CardFields {...form} onPay={(card) => start(card, "Card")} />
            <img className="stripe-badge" src="/assets/pay/stripe.svg" alt="Powered by Stripe" width="150" height="34" />
          </>
        )}
      </div>
      {step !== "form" && (
        <div className="pay-step">
          <h2 tabIndex={-1}>{{ phone: "Check your phone", bank: "Your bank needs to check it's you", pending: "We haven't confirmed your payment yet" }[step]}</h2>
          <p>{{
            phone: `Approve ${pro} in ${paidWith}. This page moves on by itself.`,
            bank: `Approve ${pro} to Kalbi to finish paying.`,
            pending: "This can take a few minutes. Please don't pay again.",
          }[step]}</p>
          {step === "phone" && <span className="spinner" />}
          {step === "bank" && (
            <div className="get">
              <button className="button" type="button" aria-disabled={busy} onClick={() => answer(true)}>{busy ? "Checking" : "Approve"}</button>
              <button className="button quiet" type="button" aria-disabled={busy} onClick={() => answer(false)}>Don't approve</button>
            </div>
          )}
          {step === "pending" && <button className="button" type="button" aria-disabled={busy} onClick={() => answer(true)}>{busy ? "Checking" : "Check again"}</button>}
        </div>
      )}
    </section>
  );
}

/* Asks the account service whether a payment can start, as the real checkout does. */
function useCheckout(email, provider) {
  const [state, setState] = useState("loading"); // "ready", "already", or a problem to show
  useEffect(() => {
    if (!email) return;
    let live = true;
    setState("loading");
    callFunction("billing-checkout", { provider }).then(
      (reply) => live && setState(reply.already_active ? "already" : "ready"),
      (err) => live && setState(err instanceof AccountError ? err.message : "Checkout couldn't be opened. Please try again."),
    );
    return () => { live = false; };
  }, [email, provider]);
  return state;
}

export default function DemoCheckout({ currency }) {
  const { email, setEmail, leave } = useAccount();
  const [mode, setMode] = useState("up");
  const [receipt, setReceipt] = useState(null);
  const state = useCheckout(email, PROVIDERS[currency]);
  const { pro, tag, note } = CURRENCIES[currency];
  const other = currency === "ETB" ? "USD" : "ETB";
  const chapa = PROVIDERS[currency] === "chapa";

  if (receipt || (email && state === "already")) {
    return (
      <section className="pricing on-ember">
        <div className="wrap checkout">
          <DemoNote text={NOTE} accounts />
          {receipt ? (
            <Receipt currency={currency} email={email} {...receipt} />
          ) : (
            <>
              <h1>You already have Pro.</h1>
              <p className="lead">It's on <strong>{email}</strong>. Open Kalbi and sign in with the same email.</p>
              <a className="button" href="kalbi://billing/return">Open Kalbi</a>
              <p className="sign-in-more"><button className="link" type="button" onClick={leave}>Use another account</button></p>
            </>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="pricing on-ember">
      <div className="wrap checkout">
        <DemoNote text={NOTE} accounts={!email} cards={Boolean(email)} phones={Boolean(email) && chapa} />
        <div className="pay-layout">
          <div>
            <h1>Get Kalbi Pro.</h1>
            <p className="price">
              <strong>{pro}</strong><span>/month</span>
              {tag && <span className="price-tag">{tag}</span>}
            </p>
            <p>{note}</p>
            {email && <p>Pro will be added to <strong>{email}</strong>. <button className="link" type="button" onClick={leave}>Use another account</button></p>}
            <p className="sign-in-more">
              <a href={checkoutUrl(other)}>Pay {CURRENCIES[other].pro} instead</a>
              <a href="/pricing">Back to pricing</a>
            </p>
          </div>
          <div>
            {email === null || (email && state === "loading") ? (
              <p role="status">Checking your account</p>
            ) : !email ? (
              <>
                <h2 className="pay-heading">{mode === "up" ? "Create your account" : "Sign in"}</h2>
                <SignIn path={checkoutUrl(currency)} mode={mode} onMode={setMode} onSignedIn={setEmail} />
              </>
            ) : state === "ready" ? (
              <Payment currency={currency} onPaid={setReceipt} />
            ) : (
              <p className="lead" role="alert">{state}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
