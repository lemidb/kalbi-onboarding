import Reveal from "./Reveal.jsx";
import { Eye, Clock, Flame, Lock, Chrome, Bolt } from "./icons.jsx";

export default function Bento() {
  return (
    <section className="section product-section" id="features">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="section-eyebrow">Why Kalbi</div>
          <h2>Focus tools stop at the browser. Kalbi doesn't.</h2>
          <p>A Pomodoro timer, an AI drift-guard for Chrome and Windows, and streaks that keep you coming back — in one calm companion.</p>
        </Reveal>

        <div className="bento">
          <Reveal as="article" className="cell cell-tall">
            <span className="cell-ic"><Eye /></span>
            <h3>Sees your whole desktop</h3>
            <p>Opt into desktop focus checks and Kalbi watches your active Windows app, not just browser tabs — then minimizes the distraction after your override window.</p>
            <div className="cell-shot">
              <img src="/assets/kalbi-home.png" alt="Kalbi desktop app with the focus timer, rhythm stats and check-ins" />
            </div>
          </Reveal>

          <Reveal as="article" className="cell cell-wide" delay={0.06}>
            <span className="cell-glow" />
            <span className="cell-ic"><Clock /></span>
            <h3>A rhythm that sticks</h3>
            <p>Classic 25 / 5 focus blocks, or your own timing. Finish a block, earn XP, and keep your streak alive.</p>
            <div className="ring-wrap">
              <div className="ring" style={{ "--pct": "66%" }}>
                <div style={{ textAlign: "center" }}>
                  <div className="ring-time grad-text">25:00</div>
                  <div className="ring-sub">Focus · 25 min</div>
                </div>
              </div>
            </div>
            <div className="chips-row">
              <span className="chip"><Clock /> 25 / 5 blocks</span>
              <span className="chip"><Flame /> Daily streaks</span>
              <span className="chip"><Bolt /> XP &amp; badges</span>
            </div>
          </Reveal>

          <Reveal as="article" className="cell cell-sm" delay={0.1}>
            <span className="cell-ic"><Chrome /></span>
            <h3>Browser guard</h3>
            <p>The free extension checks active tabs and can close an off-goal one after a short countdown.</p>
          </Reveal>

          <Reveal as="article" className="cell cell-sm" delay={0.14}>
            <span className="cell-ic"><Lock /></span>
            <h3>Private by default</h3>
            <p>Streaks and history live on your PC. Only what a focus check needs is sent — and desktop checks are off until you turn them on.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
