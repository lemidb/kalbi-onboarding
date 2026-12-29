import { useLayoutEffect, useRef, useState } from "react";

const BRANDS = [
  ["visa", "Visa", /^4/],
  ["mastercard", "Mastercard", /^(5[1-5]|2[2-7])/],
  ["amex", "American Express", /^3[47]/],
];
const digits = (text) => text.replace(/\D/g, "");
const groupCard = (n) => (/^3[47]/.test(n) ? [n.slice(0, 4), n.slice(4, 10), n.slice(10, 15)] : n.slice(0, 16).match(/.{1,4}/g) ?? []).filter(Boolean).join(" ");
const groupExpiry = (n) => (n.length > 2 ? `${n.slice(0, 2)} / ${n.slice(2, 4)}` : n);

/* A number that is spaced out as it's typed, without moving the cursor. */
function Digits({ value, onDigits, format, ...props }) {
  const input = useRef(null);
  const before = useRef(null); // digits left of the cursor
  useLayoutEffect(() => {
    if (before.current === null) return;
    const text = input.current.value;
    let at = 0;
    for (let seen = 0; at < text.length && seen < before.current; at++) if (/\d/.test(text[at])) seen++;
    input.current.setSelectionRange(at, at);
    before.current = null;
  });
  return (
    <input
      ref={input}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      required
      value={format(value)}
      onChange={(e) => {
        before.current = digits(e.target.value.slice(0, e.target.selectionStart)).length;
        onDigits(digits(format(digits(e.target.value))));
      }}
      {...props}
    />
  );
}

export const readCard = ({ number, expiry, cvc }) => ({ number, expiry: `${expiry.slice(0, 2)}/${expiry.slice(2)}`, cvc });

/* Card details for the demo. When payments are real, Stripe and Chapa collect these themselves. */
export default function CardFields({ onPay, busy, bad, children }) {
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "" });
  const set = (name) => (value) => setCard((now) => ({ ...now, [name]: value }));
  const brand = BRANDS.find(([, , starts]) => starts.test(card.number))?.[0];
  const field = (name) => ({ id: `pay-${name}`, disabled: busy, "aria-invalid": bad === name || undefined, "aria-describedby": bad === name ? "pay-problem" : undefined });

  return (
    <form className="pay-form" onSubmit={(e) => { e.preventDefault(); onPay(readCard(card)); }}>
      <label htmlFor="pay-number">Card number</label>
      <div className="card-number">
        <Digits {...field("number")} value={card.number} onDigits={set("number")} format={groupCard} placeholder="1234 1234 1234 1234" />
        <span className="card-brands">
          {BRANDS.map(([id, name]) => <img key={id} className={brand && brand !== id ? "off" : undefined} src={`/assets/pay/${id}.svg`} alt={name} width="34" height="22" />)}
        </span>
      </div>
      <div className="pay-pair">
        <div>
          <label htmlFor="pay-expiry">Expiry date</label>
          <Digits {...field("expiry")} value={card.expiry} onDigits={set("expiry")} format={groupExpiry} placeholder="MM / YY" />
        </div>
        <div>
          <label htmlFor="pay-cvc">Security code</label>
          <Digits {...field("cvc")} value={card.cvc} onDigits={set("cvc")} format={(n) => n.slice(0, 4)} placeholder={brand === "amex" ? "4 digits" : "3 digits"} />
        </div>
      </div>
      {children}
    </form>
  );
}
