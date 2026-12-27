import Reveal from "./Reveal.jsx";
import { Target, Eye, Clock } from "./icons.jsx";

const STEPS = [
  {
    index: "01 / INTENTION",
    Icon: Target,
    title: "Set a session goal",
    body: "Write what you mean to do and choose a focus duration. A clear intention gives Kalbi useful context.",
  },
  {
    index: "02 / CONTEXT",
    Icon: Eye,
    title: "Kalbi checks your activity",
    body: "AI compares your active Chrome tabs — and optionally your Windows screen — to the goal you set for this session.",
  },
  {
    index: "03 / RECOVER",
    Icon: Clock,
    title: "Interrupt the drift",
    body: "Off-goal tabs can close; desktop apps can minimize or close. A brief countdown always gives you a chance to override.",
  },
];

export default function HowItWorks() {
  return (
    <section className="content-section" id="how-it-works">
      <div className="wrap">
        <Reveal className="section-heading">
          <div className="eyebrow">Simple by design</div>
          <h2>One intention. Fewer detours.</h2>
          <p>
            Kalbi keeps the loop small: name the work, let it check for drift, and decide whether to
            return to your goal or override the nudge.
          </p>
        </Reveal>
        <div className="steps">
          {STEPS.map(({ index, Icon, title, body }, i) => (
            <Reveal key={index} as="article" className="step-card" delay={i * 0.08}>
              <div className="step-top">
                <span className="step-index">{index}</span>
                <span className="step-icon" aria-hidden="true">
                  <Icon />
                </span>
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
