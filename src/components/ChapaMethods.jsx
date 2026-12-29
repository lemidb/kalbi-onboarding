import { useState } from "react";
import CardFields from "./CardFields.jsx";

const Icon = ({ children }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;

const METHODS = {
  wallet: ["Wallets", <Icon key="i"><path d="M4 7a2 2 0 0 1 2-2h12v4M4 7v10a2 2 0 0 0 2 2h14V9H6a2 2 0 0 1-2-2z" /><path d="M16 14h.1" /></Icon>],
  local: ["Local cards", <Icon key="i"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h3" /></Icon>],
  bank: ["Bank transfers", <Icon key="i"><path d="M4 9.500 12 4l8 5.500zM6 10v7M10 10v7M14 10v7M18 10v7M4 20h16" /></Icon>],
  world: ["International cards", <Icon key="i"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></Icon>],
};

// Each option: name, logo, and how its phone numbers start.
const WALLETS = [
  ["telebirr", "telebirr.svg", "09"],
  ["CBE Birr", "cbebirr.svg", "09"],
  ["M-Pesa", "mpesa.svg", "07"],
  ["eBirr", "ebirr.svg", "09"],
];
const BANKS = [
  ["CBE", "cbe.png", "09"],
  ["Awash Bank", "awash.svg", "09"],
  ["Bank of Abyssinia", "abyssinia.svg", "09"],
];

function Phone({ legend, options, onPay, busy, bad, children }) {
  const [picked, setPicked] = useState(options[0]);
  const [phone, setPhone] = useState("");
  const [name, , start] = picked;
  return (
    <form className="pay-form" onSubmit={(e) => { e.preventDefault(); onPay({ phone, start }, name); }}>
      <fieldset className="pay-logos">
        <legend className="sr-only">{legend}</legend>
        {options.map((option) => (
          <label key={option[0]}>
            <input type="radio" name="pay-with" checked={option === picked} disabled={busy} onChange={() => setPicked(option)} />
            <span><img src={`/assets/pay/${option[1]}`} alt={option[0]} /></span>
          </label>
        ))}
      </fieldset>
      <label htmlFor="pay-phone">{name} phone number</label>
      <input id="pay-phone" type="tel" inputMode="numeric" autoComplete="off" maxLength={14} placeholder={`${start}********`} required disabled={busy} value={phone} aria-invalid={bad === "phone" || undefined} aria-describedby={bad === "phone" ? "pay-problem" : undefined} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} />
      {children}
    </form>
  );
}

/* Laid out like Chapa's own checkout page. */
export default function ChapaMethods({ onPay, onSwitch, busy, bad, children }) {
  const [method, setMethod] = useState("wallet");
  const shared = { busy, bad, children };
  return (
    <>
      <fieldset className="chapa-methods">
        <legend>Select your payment method</legend>
        {Object.entries(METHODS).map(([id, [name, icon]]) => (
          <label key={id}>
            <input type="radio" name="pay-method" checked={method === id} disabled={busy} onChange={() => { setMethod(id); onSwitch(); }} />
            <span><i>{icon}</i>{name}</span>
          </label>
        ))}
      </fieldset>
      <div className="chapa-form">
        {method === "wallet" && <Phone key="wallet" legend="Wallet" options={WALLETS} onPay={onPay} {...shared} />}
        {method === "bank" && <Phone key="bank" legend="Bank" options={BANKS} onPay={onPay} {...shared} />}
        {method === "local" && <CardFields key="local" onPay={(card) => onPay(card, "Local card")} {...shared} />}
        {method === "world" && <CardFields key="world" onPay={(card) => onPay(card, "Card")} {...shared} />}
      </div>
    </>
  );
}
