import { motion, useReducedMotion } from "framer-motion";

// Fixed pseudo-random offsets, so letters drift the same way every time.
const drift = (i) => ({
  x: Math.sin(i * 2.4) * 14,
  y: Math.cos(i * 1.7) * 26,
  rotate: Math.sin(i * 3.1) * 13,
});
const REST = { x: 0, y: 0, rotate: 0 };

export default function DriftHeadline({ lines, drifting }) {
  const reduce = useReducedMotion();
  let i = 0;
  return (
    <h1 className="drift-headline">
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line) => (
        <span className="drift-line" aria-hidden="true" key={line}>
          {line.split(" ").map((word, w) => (
            <span className="drift-word" key={w}>
              {[...word].map((char, c) => {
                const n = i++;
                return (
                  <motion.span
                    key={c}
                    initial={reduce ? false : drift(n)}
                    animate={drifting && !reduce ? drift(n) : REST}
                    transition={
                      drifting
                        ? { duration: 5, ease: "easeOut" } // as slow as the countdown
                        : { type: "spring", stiffness: 260, damping: 22, delay: n * 0.008 }
                    }
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
