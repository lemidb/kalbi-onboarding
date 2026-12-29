import { track } from "@vercel/analytics";
import { canSignIn } from "../account.js";
import { checkoutUrl, CURRENCIES, FREE_FEATURES, isCheckoutOpen, PRO_FEATURES, TRIAL_DAYS } from "../plans.js";
import { useCurrency } from "../useCurrency.js";
import GetButtons from "./GetButtons.jsx";

const Features = ({ items }) => (
  <ul className="plan-features">
    {items.map((item) => (
      <li key={item}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M4 10.500 8.200 14.700 16 6" /></svg>
        {item}
      </li>
    ))}
  </ul>
);

export default function Pricing() {
  const [currency, pick] = useCurrency();
  const price = CURRENCIES[currency];

  const onPick = (next) => {
    track("currency_switch", { currency: next });
    pick(next);
  };

  return (
    <>
      <section className="pricing on-ember">
        <div className="wrap">
          <h1>Free guards your tabs. Pro guards your whole screen.</h1>
          <fieldset className="currency">
            <legend className="sr-only">Show prices in</legend>
            {Object.entries(CURRENCIES).map(([code, { label }]) => (
              <label key={code}>
                <input type="radio" name="currency" value={code} autoComplete="off" checked={currency === code} onChange={() => onPick(code)} />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>

          <div className="plans">
            <section className="plan on-mist" aria-labelledby="plan-free">
              <h2 id="plan-free">Free</h2>
              <p className="price"><strong>{price.free}</strong></p>
              <p className="fine">Yours to keep. No account, no card.</p>
              <Features items={FREE_FEATURES} />
              <GetButtons extension={false} />
            </section>

            <section className="plan on-ink" aria-labelledby="plan-pro">
              <h2 id="plan-pro">Pro</h2>
              <p className="price" aria-live="polite">
                <strong>{price.pro}</strong><span>/month</span>
                {price.tag && <span className="price-tag">{price.tag}</span>}
              </p>
              <p className="fine">{price.note}</p>
              <Features items={PRO_FEATURES} />
              <a className="button" href={checkoutUrl(currency)} onClick={() => track("upgrade_click", { currency })}>Upgrade to Pro</a>
              <p className="fine">
                {isCheckoutOpen(currency)
                  ? `New here? Every new install starts with ${TRIAL_DAYS} days of Pro free.`
                  : `Paid plans aren't open yet. Until they are, every new install gets ${TRIAL_DAYS} days of Pro free.`}
                {canSignIn && <> Already have an account? <a href="/sign-in">Sign in</a></>}
              </p>
            </section>
          </div>
        </div>
      </section>

      <section className="section on-mist">
        <div className="wrap">
          <h2>When the {TRIAL_DAYS} days are up</h2>
          <p className="lead relief">Nothing is charged, because we never asked for a card. Desktop focus checks switch off. Your timers, streaks and Chrome extension carry on as before.</p>
        </div>
      </section>
    </>
  );
}
