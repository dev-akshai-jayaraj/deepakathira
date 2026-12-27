import { wedding } from "../data/wedding";
import Reveal from "./Reveal";
import { Letters } from "./Type";

export default function Venue({ lit }) {
  return (
    <section className="venue" id="venue">
      <div className="venue__inner">
        <Reveal className="venue__day">
          <p>{lit ? wedding.date.long : <a href="#date">Light the lamps to see the date</a>}</p>
          <p>{wedding.thalikettu}</p>
        </Reveal>
        {wedding.functions.map((f) => (
          <Reveal as="article" className="venue__event" key={f.kind}>
            <div>
              <p className="venue__kind">{f.kind}</p>
              <p className="venue__time">{f.time}</p>
            </div>
            <div>
              <h2>
                {f.venue.split(" ").map((w, i) => (
                  <span key={w}>
                    <Letters text={w} from={i * 4} />{" "}
                  </span>
                ))}
              </h2>
              <p>{f.address}</p>
              <a className="btn btn--plum" href={f.map} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${f.venue}`}>
                Get directions
                <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
