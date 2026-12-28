import { useLayoutEffect, useRef } from "react";
import { drift } from "../drift.js";

const LINES = ["You’ll drift.", "Kalbi brings you back."];

// Each letter keeps its place in the whole headline, so they all drift differently.
let n = 0;
const LETTERS = LINES.map((line) =>
  line.split(" ").map((word) =>
    [...word].map((char) => {
      const i = n++;
      return { char, style: { ...drift(i, { x: 14, y: 26, r: 13, unit: "px" }), "--delay": `${i * 8}ms` } };
    }),
  ),
);

/* The headline's letters drift apart and snap back. */
export default function DriftHeadline({ adrift }) {
  const ref = useRef(null);

  // On load the letters start adrift, then settle.
  useLayoutEffect(() => {
    const { classList } = ref.current;
    classList.add("adrift", "instant");
    ref.current.getBoundingClientRect();
    classList.remove("adrift", "instant");
  }, []);

  return (
    <h1 ref={ref} className={adrift ? "drift-headline adrift" : "drift-headline"}>
      <span className="sr-only">{LINES.join(" ")}</span>
      {LETTERS.map((words, l) => (
        <span className="drift-line" aria-hidden="true" key={l}>
          {words.map((letters, w) => (
            <span className="drift-word" key={w}>
              {letters.map(({ char, style }, c) => (
                <span style={style} key={c}>{char}</span>
              ))}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
