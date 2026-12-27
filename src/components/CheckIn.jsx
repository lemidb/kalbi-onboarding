// A web copy of the desktop app's check-in window (kalbi_app/overlay.py), same words and colours.
export default function CheckIn({ message, target, seconds, total = 5, onKeep }) {
  return (
    <div className="checkin">
      <div className="checkin-top">
        <span>Gentle check-in</span>
        <span>Closing in {seconds}s</span>
      </div>
      <p className="checkin-message">{message}</p>
      <p className="checkin-target">Tab: {target}</p>
      <div className="checkin-bar"><span style={{ transform: `scaleX(${seconds / total})` }} /></div>
      {onKeep ? (
        <button type="button" onClick={onKeep}>I need this, keep it open</button>
      ) : (
        <span className="checkin-button">I need this, keep it open</span>
      )}
    </div>
  );
}
