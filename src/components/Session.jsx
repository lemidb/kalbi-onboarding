import AttentionLine from "./AttentionLine.jsx";

const MOMENTS = [
  { time: "00:00", title: "You name the work", body: "One plain line, like “Coding Python, docs are fine”. Kalbi judges everything against it." },
  { time: "12:40", title: "You drift", wavy: true, body: "A few seconds after you switch tabs, Kalbi compares the new one with your goal and spots the detour." },
  { time: "12:45", title: "You choose", body: "Do nothing and the tab closes. Or press “I need this” and it stays open." },
  { time: "25:00", title: "The block is done", body: "Your streak and XP go up, and Kalbi starts a five-minute break." },
];

export default function Session() {
  return (
    <section className="section on-mist" id="how-it-works">
      <div className="wrap">
        <h2>One 25-minute block</h2>
        <ol className="moments">
          {MOMENTS.map((m) => (
            <li key={m.time}>
              <time>{m.time}</time>
              <AttentionLine wavy={m.wavy} />
              <h3>{m.title}</h3>
              <p>{m.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
