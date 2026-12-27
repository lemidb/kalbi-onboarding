const STATS = [
  { num: "25 / 5", label: "Pomodoro-style focus rhythm" },
  { num: "2", label: "Surfaces guarded: Chrome + Windows" },
  { num: "5s", label: "Override window before Kalbi acts" },
  { num: "14 days", label: "Free Pro trial, no card" },
];

export default function StatsBand() {
  return (
    <div className="stats-band">
      <div className="stats-inner wrap">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
