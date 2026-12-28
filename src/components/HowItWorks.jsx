import AttentionLine from "./AttentionLine.jsx";

const MOMENTS = [
  { time: "00:00", title: "You name the work", text: "One plain line, like “Coding Python, docs are fine”. Kalbi judges everything against it." },
  { time: "12:40", title: "You drift", sway: 14, text: "Soon after you switch, Kalbi compares the new tab or app with your goal. The nudge comes at the first detour, not the tenth." },
  { time: "12:45", title: "You choose", text: "Do nothing and the distraction goes: tabs close, apps minimize. If you really need it, one press keeps it open. No scolding." },
  { time: "25:00", title: "The block is done", text: "You did what you said you would. Your streak grows, and your five-minute break is one you earned." },
];

export default function HowItWorks() {
  return (
    <section className="section on-mist" id="how-it-works">
      <div className="wrap">
        <h2>You don't have a willpower problem</h2>
        <p className="lead relief">Autoplay and endless feeds are designed to keep you there, so trying harder is an unfair fight. What you're missing is a tap on the shoulder while you can still turn back. Here's how that looks in one 25-minute block.</p>
        <ol className="moments">
          {MOMENTS.map(({ time, title, text, sway }) => (
            <li key={time}>
              <time>{time}</time>
              <AttentionLine sway={sway} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
