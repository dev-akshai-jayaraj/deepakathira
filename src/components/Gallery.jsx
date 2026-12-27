import { wedding } from "../data/wedding";
import useScrollVar from "../hooks/useScrollVar";
import Petals from "./Petals";
import Reveal from "./Reveal";

// Each photo wipes open, then slides inside its frame as the page moves.
function Photo({ cls, ...img }) {
  const ref = useScrollVar("pass", 0.5);
  return (
    <div ref={ref} className={`photo photo--${cls}`}>
      <Reveal className="photo__frame">
        {/* the wipe sits on an inner layer: a fully clipped element never counts as "in view" */}
        <div className="photo__wipe">
          <img {...img} loading="lazy" />
        </div>
      </Reveal>
    </div>
  );
}

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <Petals count={14} />
      <h2>The two of us</h2>
      <div className="gallery__grid">
        {wedding.gallery.map((g) => (
          <Photo key={g.src} {...g} />
        ))}
      </div>
    </section>
  );
}
