export function Brand({ href = "/" }) {
  return (
    <a className="brand" href={href} aria-label="Kalbi home">
      <img src="/assets/kalbi_app_icon.png" alt="" width="36" height="36" />
      <span>Kalbi</span>
    </a>
  );
}

export default function Header() {
  return (
    <header className="site-header on-ember">
      <nav className="nav wrap" aria-label="Main navigation">
        <Brand href="#top" />
        <div className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#download">What you get</a>
          <a href="#privacy">Privacy</a>
          <a href="/setup/">Setup guide</a>
        </div>
      </nav>
    </header>
  );
}
