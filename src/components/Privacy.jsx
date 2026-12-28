export default function Privacy() {
  return (
    <section className="section on-mist" id="privacy">
      <div className="wrap">
        <h2>What leaves your PC, and what doesn't</h2>
        <div className="privacy">
          <div>
            <h3>Sent to an outside AI service during a focus block</h3>
            <ul>
              <li>Your goal, as you typed it</li>
              <li>The title and address of the tab you're on</li>
              <li>Only if you turn on desktop focus checks: pictures of your main screen and the name of the active window</li>
            </ul>
          </div>
          <div>
            <h3>Not sent to it</h3>
            <ul>
              <li>Anything during breaks, or while you're paused</li>
              <li>Your screen, unless you've said yes to desktop checks</li>
            </ul>
          </div>
        </div>
        <p className="privacy-advice">Your streak, XP and session counts are also backed up online under an anonymous ID, so they survive a reinstall. Your goals and the sites you visit are not part of that backup.</p>
        <p className="privacy-advice">This website counts visits and download clicks without cookies.</p>
      </div>
    </section>
  );
}
