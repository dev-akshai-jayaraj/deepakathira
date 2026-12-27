import { wedding } from "../data/wedding";
import Mandapam from "./Mandapam";
import Reveal from "./Reveal";

// The day's three functions as equal panels, each under its own hour's sky.
export default function Venue({ lit }) {
  return (
    <section className="venue" id="venue">
      <Reveal as="p" className="venue__date">
        {lit ? wedding.date.long : <a href="#date">Light the lamps to see the date</a>}
      </Reveal>
      <div className="venue__events">
        {wedding.functions.map((f, i) => (
          <Reveal as="article" className={`event event--${f.sky}`} key={f.kind} delay={i * 120}>
            <span className="event__sun" aria-hidden="true" />
            <h2>{f.kind}</h2>
            {f.time && <p className="event__time">{f.time}</p>}
            <p className="event__venue">{f.venue}</p>
            <p>{f.address}</p>
            <a className="btn" href={f.map} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${f.venue}`}>
              Get directions
              <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </a>
            <Mandapam className="event__mandapam" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
