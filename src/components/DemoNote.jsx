import { useEffect, useRef, useState } from "react";
import { DEMO } from "../config.js";
import { ACCOUNTS, CARDS, CODE, PHONES } from "../demo/data.js";

const spaced = (number) => (number.startsWith("37") ? number.replace(/(.{4})(.{6})/, "$1 $2 ") : number.replace(/(.{4})(?=.)/g, "$1 "));

function Values({ title, items }) {
  const [copied, setCopied] = useState("");
  const copy = (value) => navigator.clipboard?.writeText(value).then(() => setCopied(value), () => {});
  return (
    <>
      <h2>{title}</h2>
      <ul>
        {items.map(([value, does, shown = value]) => (
          <li key={value}>
            <button type="button" onClick={() => copy(value)} aria-label={`Copy ${shown}`}>{shown}</button>
            <span>{copied === value ? "Copied" : does}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

/* One quiet line that says the page is a demo. It opens to show what to type. */
export default function DemoNote({ text, accounts, cards, phones }) {
  const box = useRef(null);
  useEffect(() => {
    const close = (e) => {
      if (box.current && (e.key === "Escape" || (e.type === "pointerdown" && !box.current.contains(e.target)))) box.current.open = false;
    };
    addEventListener("pointerdown", close);
    addEventListener("keydown", close);
    return () => {
      removeEventListener("pointerdown", close);
      removeEventListener("keydown", close);
    };
  }, []);

  if (!DEMO) return null;
  return (
    <details className="demo-note" ref={box}>
      <summary>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8" /><path d="M10 9.200v4.600M10 6.200v.1" /></svg>
        {text}
      </summary>
      <div className="demo-values">
        {accounts && <Values title="Accounts" items={[...ACCOUNTS.map((a) => [a.email, a.does]), [CODE, "Code for every account"]]} />}
        {phones && <Values title="Phone numbers" items={PHONES.map((p) => [p.number, p.does])} />}
        {phones && <p>M-Pesa numbers start with 07.</p>}
        {cards && <Values title="Cards" items={CARDS.map((c) => [c.number, c.does, spaced(c.number)])} />}
        {cards && <p>Use any future date and any security code: 4 digits for Amex, 3 for the rest.</p>}
      </div>
    </details>
  );
}
