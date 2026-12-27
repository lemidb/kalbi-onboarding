import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import StatsBand from "./components/StatsBand.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Bento from "./components/Bento.jsx";
import Platforms from "./components/Platforms.jsx";
import Setup from "./components/Setup.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <StatsBand />
        <HowItWorks />
        <Bento />
        <Platforms />
        <Setup />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
