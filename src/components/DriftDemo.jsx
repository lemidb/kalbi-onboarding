import { useEffect, useState } from "react";
import CheckIn from "./CheckIn.jsx";
import { Play } from "./icons.jsx";

const COUNTDOWN = 5;

// Each goal has one tab that belongs to it. The same tab gets a different answer when the goal changes.
const ITEMS = [
  { id: "report", goal: "Writing my report", tab: "Project report", back: "the report", good: "You're right in your draft. Keep going." },
  { id: "guitar", goal: "Learning a guitar solo", tab: "Guitar lesson", back: "the solo", good: "That lesson is exactly the plan. Enjoy it." },
  { id: "trip", goal: "Booking a trip", tab: "Flight search", back: "the booking", good: "Flights are what you came for. Keep looking." },
];
const DETOUR = {
  report: "The report can wait a little.",
  guitar: "A guitar lesson slipped in.",
  trip: "Looks like a trip is calling.",
};
const find = (id) => ITEMS.find((i) => i.id === id);

export default function DriftDemo({ onDriftChange }) {
  const [goal, setGoal] = useState("report");
  const [tab, setTab] = useState("report");
  const [phase, setPhase] = useState("steady"); // steady | checking | drifting | returned | kept
  const [seconds, setSeconds] = useState(COUNTDOWN);
  const [closed, setClosed] = useState(null);

  const check = (nextGoal, nextTab) => {
    setGoal(nextGoal);
    setTab(nextTab);
    setClosed(null);
    setPhase("checking");
  };

  useEffect(() => {
    if (phase !== "checking") return;
    const t = setTimeout(() => {
      setSeconds(COUNTDOWN);
      setPhase(goal === tab ? "steady" : "drifting");
    }, 600);
    return () => clearTimeout(t);
  }, [phase, goal, tab]);

  useEffect(() => {
    if (phase !== "drifting") return;
    const t = setTimeout(() => {
      if (seconds > 1) return setSeconds(seconds - 1);
      setClosed(tab);
      setTab(goal);
      setPhase("returned");
    }, 1000);
    return () => clearTimeout(t);
  }, [phase, seconds, goal, tab]);

  useEffect(() => onDriftChange(phase === "drifting"), [phase, onDriftChange]);

  const status = {
    checking: ["", "Kalbi is checking this tab"],
    steady: ["on", `On track. ${find(goal).good}`],
    drifting: ["off", "Off track. Wait five seconds, or keep the tab."],
    returned: ["on", `Tab closed. You're back on ${find(goal).back}.`],
    kept: ["on", "Kept open. Kalbi leaves this site alone for five minutes."],
  }[phase];

  return (
    <section className="demo" aria-label="Try Kalbi">
      <fieldset className="demo-goals">
        <legend>I'm working on</legend>
        {ITEMS.map((i) => (
          <label key={i.id}>
            <input type="radio" name="goal" checked={goal === i.id} onChange={() => check(i.id, tab)} />
            <span>{i.goal}</span>
          </label>
        ))}
      </fieldset>

      <div className="demo-browser">
        <div className="demo-tabs" role="group" aria-label="Open a tab">
          {ITEMS.map((i) => (
            <button
              type="button"
              key={i.id}
              aria-pressed={tab === i.id}
              className={closed === i.id ? "is-closed" : ""}
              onClick={() => check(goal, i.id)}
            >
              {i.tab}
            </button>
          ))}
        </div>
        <div className="demo-page" aria-hidden="true"><Page id={tab} /></div>
        {phase === "drifting" && (
          <div className="demo-checkin">
            <CheckIn
              message={`${DETOUR[tab]} Ready to head back to ${find(goal).back}?`}
              target={find(tab).tab}
              seconds={seconds}
              onKeep={() => setPhase("kept")}
            />
          </div>
        )}
      </div>

      <p className={`demo-status ${status[0]}`} role="status">{status[1]}</p>
    </section>
  );
}

function Page({ id }) {
  if (id === "guitar") {
    return (
      <div className="page-video">
        <div className="video-frame"><Play /></div>
        <b>Slow blues solo, bar by bar</b>
        <span>Lesson 4 of 12</span>
      </div>
    );
  }
  if (id === "trip") {
    return (
      <ul className="page-flights">
        <li><b>07:20</b><i /><b>10:05</b><span>Direct</span></li>
        <li><b>11:45</b><i /><b>16:30</b><span>1 stop</span></li>
        <li><b>18:10</b><i /><b>20:55</b><span>Direct</span></li>
      </ul>
    );
  }
  return (
    <div className="page-doc">
      <b>What we learned this quarter</b>
      <p>Most of the delays came from work that was started and then set aside. The teams that finished early did one thing at a time.</p>
      <p>Next quarter we should<span className="caret" /></p>
    </div>
  );
}
