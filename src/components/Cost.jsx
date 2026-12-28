import { useState } from "react";
import { drift } from "../drift.js";

const DAYS = 240;
const HOURS = 8;
const SQUARES = Array.from({ length: DAYS }, (_, i) => drift(i, { x: 45, y: 55, lift: 20, r: 50, unit: "%" }));

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

function spokenTime(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h && plural(h, "hour"), m && plural(m, "minute")].filter(Boolean).join(" ") || "No time";
}

function costOf(minutes, lost) {
  if (!minutes) return "Then you may not need us. Come back on a bad day.";
  // Same share of the calendar year, as a date. 2027 is just a non-leap year to count in.
  const end = new Date(2027, 0, Math.max(1, Math.round(365 * (1 - lost / DAYS))));
  const date = end.toLocaleDateString("en-US", { month: "long", day: "numeric" });
  const shown = Number.isInteger(lost) ? lost : lost.toFixed(1);
  return `That's ${shown} working days a year. It's as if you stopped on ${date}.`;
}

/* Lost working days fall out of line. */
export default function Cost() {
  const [minutes, setMinutes] = useState(60);
  const lost = (minutes * DAYS) / 60 / HOURS;
  const perDay = `${spokenTime(minutes)} a day`;

  return (
    <section className="section on-ink" id="cost">
      <div className="wrap">
        <h2>Where did your year go?</h2>
        <div className="cost-ask">
          <label htmlFor="drift">On a normal day, how long do you spend on things you never meant to open?</label>
          <input
            id="drift"
            type="range"
            min="0"
            max="240"
            step="15"
            value={minutes}
            autoComplete="off"
            aria-valuetext={perDay}
            onChange={(e) => setMinutes(Number(e.target.value))}
          />
          <output htmlFor="drift">{perDay}</output>
        </div>
        <div className="year" aria-hidden="true">
          {SQUARES.map((style, i) => (
            <i key={i} style={style} className={i >= DAYS - Math.round(lost) ? "lost" : undefined} />
          ))}
        </div>
        <p className="cost-result" role="status">{costOf(minutes, lost)}</p>
        <p className="lead">Nobody decides to lose that. It goes fifteen minutes at a time, and then it's evening and the thing you cared about is still waiting where you left it.</p>
        <p className="fine">Each square is one working day: 240 in a year, eight hours each. The number is yours, not a statistic.</p>
      </div>
    </section>
  );
}
