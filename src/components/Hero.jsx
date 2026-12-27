import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { CONFIG } from "../config.js";
import { ArrowRight, Windows } from "./icons.jsx";

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Subtle parallax: the product drifts up a touch as you scroll past it.
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);

  return (
    <section className="hero" ref={ref}>
      <div className="hero-grid wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow">A focus guard for your desktop</div>
          <h1>
            Stop relying on willpower.
            <br />
            <span className="headline-accent">Close the drift.</span>
          </h1>
          <p className="hero-copy">
            Set a goal and start a <strong>Pomodoro-style focus session</strong>. Kalbi checks your
            active Chrome tabs and Windows apps against it, then gives you a moment to override before
            it closes or minimizes a distraction.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={CONFIG.CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer">
              Add to Chrome <span>(Free)</span>
              <ArrowRight />
            </a>
            <a className="button button-secondary" href={CONFIG.WINDOWS_EXE_URL}>
              <Windows />
              Download for Windows
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <i className="green-dot" /> Windows + Chrome
            </span>
            <span>25-minute focus blocks</span>
            <span>14-day free trial</span>
          </div>
        </motion.div>

        <div className="hero-stage">
          <motion.div
            className="hero-glow"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: reduce ? 0.6 : [0.5, 0.75, 0.5], scale: 1 }}
            transition={
              reduce
                ? { duration: 0.8 }
                : { opacity: { duration: 6, repeat: Infinity, ease: "easeInOut" }, scale: { duration: 0.8 } }
            }
          />
          <motion.figure
            className="hero-shot"
            style={{ y: parallaxY }}
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              animate={reduce ? {} : { y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <img src="/assets/kalbi-hero.png" alt="The Kalbi desktop app running a 25-minute focus session with desktop focus checks on" />
            </motion.div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
