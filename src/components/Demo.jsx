import { useEffect, useRef, useState } from "react";

/* The same tab gets a different answer when the goal changes. Tabs close, apps minimize. */
const COUNTDOWN = 5;
const GOALS = [
  ["report", "Writing my report"],
  ["guitar", "Learning a guitar solo"],
  ["trip", "Booking a trip"],
];
const ITEMS = {
  report: { tab: "Project report", back: "the report", good: "You're right in your draft. Keep going.", detour: "The report can wait a little." },
  guitar: { tab: "Guitar lesson", back: "the solo", good: "That lesson is exactly the plan. Enjoy it.", detour: "A guitar lesson slipped in." },
  trip: { tab: "Flight search", back: "the booking", good: "Flights are what you came for. Keep looking.", detour: "Looks like a trip is calling." },
  chat: { tab: "Group chat", app: true, detour: "The group chat found you." },
  game: { tab: "Space game", app: true, detour: "One quick round, was it?" },
};
const TABS = Object.keys(ITEMS).filter((id) => !ITEMS[id].app);
const APPS = Object.keys(ITEMS).filter((id) => ITEMS[id].app);

export default function Demo({ onDrift }) {
  const [goal, setGoal] = useState("report");
  const [tab, setTab] = useState("report");
  const [closed, setClosed] = useState(null);
  const [seconds, setSeconds] = useState(null); // null while there is no check-in
  const [status, setStatus] = useState({ tone: "on", text: `On track. ${ITEMS.report.good}` });
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const say = (tone, text) => setStatus({ tone, text });

  const settle = () => {
    clearTimeout(timer.current);
    setSeconds(null);
    onDrift(false);
  };

  const tick = (goal, tab, left) => {
    if (left === 0) {
      const { app } = ITEMS[tab];
      settle();
      setTab(goal);
      setClosed(app ? null : tab);
      say("on", `${app ? "App minimized" : "Tab closed"}. You're back on ${ITEMS[goal].back}.`);
      return;
    }
    setSeconds(left);
    timer.current = setTimeout(() => tick(goal, tab, left - 1), 1000);
  };

  const check = (goal, tab) => {
    settle();
    setGoal(goal);
    setTab(tab);
    setClosed(null);
    say("", `Kalbi is checking this ${ITEMS[tab].app ? "app" : "tab"}`);
    timer.current = setTimeout(() => {
      if (goal === tab) return say("on", `On track. ${ITEMS[goal].good}`);
      onDrift(true);
      say("off", "Off track. Wait five seconds, or keep it open.");
      tick(goal, tab, COUNTDOWN);
    }, 600);
  };

  const keep = () => {
    settle();
    say("on", `Kept open. Kalbi leaves this ${ITEMS[tab].app ? "app" : "site"} alone for five minutes.`);
  };

  const opener = (id) => (
    <button
      type="button"
      key={id}
      className={closed === id ? "is-closed" : undefined}
      aria-pressed={tab === id}
      onClick={() => check(goal, id)}
    >
      {ITEMS[id].tab}
    </button>
  );

  return (
    <section className="demo" aria-label="Try Kalbi">
      <fieldset className="demo-goals">
        <legend>I'm working on</legend>
        {GOALS.map(([id, label]) => (
          <label key={id}>
            <input type="radio" name="goal" value={id} autoComplete="off" checked={goal === id} onChange={() => check(id, tab)} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>

      <div className="demo-browser">
        <div className="demo-tabs" role="group" aria-label="Open a tab">{TABS.map(opener)}</div>
        <div className="demo-page" aria-hidden="true">
          <div className="page-doc" hidden={tab !== "report"}>
            <b>What we learned this quarter</b>
            <p>Most of the delays came from work that was started and then set aside. The teams that finished early did one thing at a time.</p>
            <p>Next quarter we should<span className="caret" /></p>
          </div>
          <div className="page-video" hidden={tab !== "guitar"}>
            <div className="video-frame"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M6 3.5v13L17 10 6 3.500Z" /></svg></div>
            <b>Slow blues solo, bar by bar</b>
            <span>Lesson 4 of 12</span>
          </div>
          <ul className="page-flights" hidden={tab !== "trip"}>
            <li><b>07:20</b><i /><b>10:05</b><span>Direct</span></li>
            <li><b>11:45</b><i /><b>16:30</b><span>1 stop</span></li>
            <li><b>18:10</b><i /><b>20:55</b><span>Direct</span></li>
          </ul>
        </div>
        <div className="demo-app" aria-hidden="true" hidden={tab !== "chat"}>
          <b>Group chat</b>
          <ul className="app-chat"><li>who's around tonight?</li><li>you have to see this</li><li>ok last one, I promise</li></ul>
        </div>
        <div className="demo-app" aria-hidden="true" hidden={tab !== "game"}>
          <b>Space game</b>
          <div className="app-game"><svg viewBox="0 0 320 120" fill="currentColor"><path d="M160 74 174 106 160 98 146 106Z" /><path d="M158 48h4v16h-4zM158 22h4v16h-4z" /><circle cx="66" cy="34" r="13" /><circle cx="238" cy="26" r="9" /><circle cx="276" cy="72" r="16" /><circle cx="104" cy="82" r="7" /></svg></div>
        </div>
        <div className="demo-taskbar" role="group" aria-label="Open a desktop app">
          <span aria-hidden="true">Desktop apps</span>
          {APPS.map(opener)}
        </div>
        {seconds !== null && (
          <div className="demo-checkin">
            <div className="checkin">
              <div className="checkin-top"><span>Gentle check-in</span><span>{`${ITEMS[tab].app ? "Minimizing" : "Closing"} in ${seconds}s`}</span></div>
              <p className="checkin-message">{`${ITEMS[tab].detour} Ready to head back to ${ITEMS[goal].back}?`}</p>
              <p className="checkin-target">{`${ITEMS[tab].app ? "App" : "Tab"}: ${ITEMS[tab].tab}`}</p>
              <div className="checkin-bar"><span style={{ transform: `scaleX(${seconds / COUNTDOWN})` }} /></div>
              <button type="button" onClick={keep}>I need this, keep it open</button>
            </div>
          </div>
        )}
      </div>
      <p className={`demo-status ${status.tone}`} role="status">{status.text}</p>
    </section>
  );
}
