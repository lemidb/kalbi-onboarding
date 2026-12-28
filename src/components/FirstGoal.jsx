import { useRef, useState } from "react";
import AttentionLine from "./AttentionLine.jsx";

// The line is steady after about 24 characters: enough for a real goal.
const STEADY_AT = 24;

export default function FirstGoal() {
  const input = useRef(null);
  const [goal, setGoal] = useState("");
  const [status, setStatus] = useState("It stays on this page until you paste it into Kalbi.");
  const text = goal.trim();

  const copy = async (e) => {
    e.preventDefault();
    if (!text) {
      setStatus("Write one small thing first. A single sentence is enough.");
      input.current.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied. Paste it into Kalbi, and it's a promise.");
    } catch {
      input.current.select();
      setStatus("Copying was blocked. It's selected, so press Ctrl+C.");
    }
  };

  return (
    <form className="promise" onSubmit={copy}>
      <label htmlFor="goal-text">In my first five minutes, I will</label>
      <input
        id="goal-text"
        ref={input}
        type="text"
        maxLength={120}
        autoComplete="off"
        placeholder="write the first paragraph"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />
      <AttentionLine sway={14 * (1 - Math.min(text.length / STEADY_AT, 1))} />
      <button className="button" type="submit">Copy my goal</button>
      <p className="promise-status" role="status">{status}</p>
    </form>
  );
}
