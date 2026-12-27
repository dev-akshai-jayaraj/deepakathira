import { useEffect, useState } from "react";
import DateReveal from "./components/DateReveal";
import Dusk from "./components/Dusk";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Letter from "./components/Letter";
import Mandapam from "./components/Mandapam";
import Music from "./components/Music";
import Venue from "./components/Venue";
import { wedding } from "./data/wedding";
import { hasMusic, play as playMusic } from "./lib/music";

export default function App() {
  const [opened, setOpened] = useState(() => window.location.hash.length > 1); // section links skip the opening page
  const [lit, setLit] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("is-locked", !opened);
    if (opened && window.location.hash.length > 1) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [opened]);

  const open = () => {
    if (hasMusic) playMusic(); // inside the tap, so browsers allow sound
    setOpened(true);
  };

  return (
    <>
      <Music visible={opened} />
      <main>
        <div className="opening">
          <Hero opened={opened} onOpen={open} />
          <div className="rest" inert={!opened}>
            <Letter />
          </div>
        </div>
        <div inert={!opened}>
          <Dusk />
          <DateReveal lit={lit} onLight={() => setLit(true)} />
          <Venue lit={lit} />
          <Gallery />
        </div>
      </main>
      <footer className="footer" inert={!opened}>
        <p className="footer__names">
          {wedding.groom} <i>&amp;</i> {wedding.bride}
        </p>
        <p>With compliments: {wedding.compliments}</p>
        <Mandapam className="footer__mandapam" />
      </footer>
    </>
  );
}
