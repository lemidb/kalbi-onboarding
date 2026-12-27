// A macOS/app-style window frame around a screenshot — gives the product shot depth.
export default function AppWindow({ src, alt, title = "Kalbi", className = "", style }) {
  return (
    <div className={`app-window ${className}`} style={style}>
      <div className="app-bar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="bar-title">{title}</span>
      </div>
      <img src={src} alt={alt} />
    </div>
  );
}
