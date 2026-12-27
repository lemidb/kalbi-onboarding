import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { CONFIG } from "../config.js";
import AppWindow from "./AppWindow.jsx";
import { ArrowRight, Windows, Check, Flame, Bolt } from "./icons.jsx";

const easeOut = [0.22, 1, 0.36, 1];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);

  // Pointer tilt for the app window.
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 16);
    rx.set(-py * 12);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
      };

  return (
    <section className="hero" ref={ref}>
      <div className="hero-grid wrap">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="kicker">
              <span className="dot" /> Now in beta · Windows + Chrome
            </span>
          </motion.div>
          <motion.h1 variants={item}>
            Stop fighting your focus.
            <br />
            <span className="grad-text">Kalbi guards it.</span>
          </motion.h1>
          <motion.p className="hero-copy" variants={item}>
            Set a goal and start a <strong>25-minute focus block</strong>. Kalbi reads your active
            Chrome tabs and Windows apps, and when you drift it gives you a moment to override before
            it steps in.
          </motion.p>
          <motion.div className="hero-actions" variants={item}>
            <a className="button button-primary" href={CONFIG.WINDOWS_EXE_URL}>
              <Windows /> Download for Windows
            </a>
            <a className="button button-ghost" href={CONFIG.CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer">
              Add to Chrome — Free <ArrowRight />
            </a>
          </motion.div>
          <motion.div className="hero-trust" variants={item}>
            <span className="trust-chip"><span className="green-dot" /> Free Chrome extension</span>
            <span className="trust-chip"><Check /> 14-day trial, no card</span>
            <span className="trust-chip"><Bolt /> Zero setup — AI built in</span>
          </motion.div>
        </motion.div>

        <div className="hero-stage" onMouseMove={onMove} onMouseLeave={onLeave}>
          <motion.div
            className="stage-glow"
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: reduce ? 0.7 : [0.55, 0.85, 0.55], scale: 1 }}
            transition={
              reduce
                ? { duration: 0 }
                : { opacity: { duration: 7, repeat: Infinity, ease: "easeInOut" }, scale: { duration: 1 } }
            }
          />

          <motion.div
            style={{ y: parallaxY, rotateX: rx, rotateY: ry }}
            initial={reduce ? false : { opacity: 0, y: 60, rotateX: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 1, delay: 0.15, ease: easeOut }}
          >
            <motion.div animate={reduce ? {} : { y: [0, -12, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
              <AppWindow
                src="/assets/kalbi-hero.png"
                alt="The Kalbi desktop app running a 25-minute focus session"
                title="Kalbi — Focus"
              />
            </motion.div>
          </motion.div>

          <motion.div
            className="float-card float-ontrack"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: reduce ? 0 : [0, -9, 0], scale: 1 }}
            transition={{
              opacity: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.7 },
              scale: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.7 },
              y: reduce ? {} : { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
            }}
          >
            <span className="fc-ic green"><Check /></span>
            <span>
              <span className="fc-title" style={{ display: "block" }}>On track</span>
              <span className="fc-sub">Figma · design work ✓</span>
            </span>
          </motion.div>

          <motion.div
            className="float-card float-streak"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: reduce ? 0 : [0, 10, 0], scale: 1 }}
            transition={{
              opacity: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.95 },
              scale: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.95 },
              y: reduce ? {} : { duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.95 },
            }}
          >
            <span className="fc-ic amber"><Flame /></span>
            <span>
              <span className="fc-title" style={{ display: "block" }}>12-day streak</span>
              <span className="fc-sub">+185 XP today</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
