export default function Header({ path }) {
  const home = path === "/" ? "" : "/"; // sections live on the home page
  return (
    <header className="on-ember">
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href={home || "#top"} aria-label="Kalbi home">
          <img src="/assets/kalbi_app_icon.png" alt="" width="36" height="36" />
          <span>Kalbi</span>
        </a>
        <div className="nav-links">
          <a href={`${home}#how-it-works`}>How it works</a>
          <a href={`${home}#download`}>What you get</a>
          <a href="/pricing" aria-current={path === "/pricing" ? "page" : undefined}>Pricing</a>
          <a href={`${home}#privacy`}>Privacy</a>
          <a href={`${home}#setup`}>Setup</a>
        </div>
      </nav>
    </header>
  );
}
