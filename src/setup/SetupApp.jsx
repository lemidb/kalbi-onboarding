import { useEffect, useRef, useState } from "react";
import AttentionLine from "../components/AttentionLine.jsx";
import { Brand } from "../components/Header.jsx";
import { InstallStep, ExtensionStep, StartStep, DriftStep, DoneStep } from "./steps.jsx";

const STEPS = [
  { id: "open", label: "Open", title: "Get Kalbi running", Step: InstallStep },
  { id: "connect", label: "Connect", title: "Let it see your tabs", Step: ExtensionStep },
  { id: "start", label: "Start", title: "Start one block", Step: StartStep },
  { id: "drift", label: "Drift", title: "Now drift on purpose", Step: DriftStep },
];
const DONE = { id: "done", title: "Ready when you are", Step: DoneStep };
const ALL = [...STEPS, DONE];

// The step lives in the URL hash, so Back, refresh and links all work.
const readHash = () => Math.max(0, ALL.findIndex((s) => `#${s.id}` === window.location.hash));

export default function SetupApp() {
  const [index, setIndex] = useState(readHash);
  const [hasExtension, setHasExtension] = useState(true);
  const heading = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    const onHash = () => setIndex(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const { id, title, Step } = ALL[index];

  useEffect(() => {
    document.title = `${title} | Set up Kalbi`;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [title]);

  return (
    <main className="setup">
      <div className="setup-side on-ember">
        <div><Brand /></div>
        <h1 ref={heading} tabIndex={-1}>{title}</h1>
        <nav className="progress" aria-label="Setup steps">
          <p>{index < STEPS.length ? `Step ${index + 1} of ${STEPS.length}` : "Setup complete"}</p>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={i === index ? "step" : undefined}>
                  <AttentionLine wavy={i >= index} />
                  <span>{s.label}</span>
                  {i < index && <span className="sr-only"> (done)</span>}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <div className="setup-main on-mist">
        <Step key={id} hasExtension={hasExtension} setHasExtension={setHasExtension} />
      </div>
    </main>
  );
}
