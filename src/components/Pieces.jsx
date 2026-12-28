import GetButtons from "./GetButtons.jsx";

export default function Pieces() {
  return (
    <section className="section on-ink" id="download">
      <div className="wrap pieces">
        <figure className="shot">
          <img src="/assets/kalbi-home.png" alt="Kalbi on Windows during a focus block: a 25-minute timer, a 12-day streak and two check-ins" width="1108" height="2186" />
        </figure>
        <div className="pieces-copy">
          <h2>A focus timer that guards your screen</h2>
          <h3>Kalbi for Windows</h3>
          <p>This is the main app. Say what you're working on, start the timer, and Kalbi keeps an eye on what you open. Switch on desktop focus checks, and an app that isn't part of the work, like a game or a chat, is minimized after a five-second warning. You can have Kalbi close it instead, but save your work first.</p>
          <div className="extension">
            <img src="/assets/kalbi_chrome_extension.png" alt="The Kalbi extension popup showing that the desktop app is connected" width="328" height="390" />
            <div>
              <h3>The Chrome extension</h3>
              <p>A small add-on for your browser. It tells Kalbi which tab you're on, and closes the tab if it's a distraction. It only works while Kalbi for Windows is open.</p>
            </div>
          </div>
          <GetButtons />
        </div>
      </div>
    </section>
  );
}
