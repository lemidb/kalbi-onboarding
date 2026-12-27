import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Session from "./components/Session.jsx";
import Pieces from "./components/Pieces.jsx";
import Privacy from "./components/Privacy.jsx";
import Closing from "./components/Closing.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#top">Skip to content</a>
      <Header />
      <main id="top" tabIndex={-1}>
        <Hero />
        <Session />
        <Pieces />
        <Privacy />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
