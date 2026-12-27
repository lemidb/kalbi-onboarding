import Reveal from "./Reveal.jsx";
import { Target, Eye, Clock } from "./icons.jsx";

const STEPS = [
  {
    index: "01",
    Icon: Target,
    title: "Set your intention",
    body: "Write what you're working on and pick a focus length. That one line is all the context Kalbi needs.",
  },
  {
    index: "02",
    Icon: Eye,
    title: "Kalbi watches for drift",
    body: "AI quietly compares your active Chrome tabs — and optionally your Windows screen — against that goal.",
  },
  {
    index: "03",
    Icon: Clock,
    title: "Recover in a tap",
    body: "Off-goal tabs can close and desktop apps can minimize. A 5-second countdown always lets you override.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="section-eyebrow">How it works</div>
          <h2>One intention. Fewer detours.</h2>
          <p>Kalbi keeps the loop small — name the work, let it watch for drift, and decide whether to come back or carry on.</p>
        </Reveal>
        <div className="steps">
          {STEPS.map(({ index, Icon, title, body }, i) => (
            <Reveal key={index} as="article" className="step-card" delay={i * 0.1}>
              <div className="step-top">
                <span className="step-index">{index} / 03</span>
                <span className="step-icon"><Icon /></span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
