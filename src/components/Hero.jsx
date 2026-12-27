import { wedding } from "../data/wedding";
import useScrollVar from "../hooks/useScrollVar";
import { GANESHA } from "./ganeshaPath";
import Mandapam from "./Mandapam";
import Petals from "./Petals";
import { Letters } from "./Type";

// The printed card's cover, brought to life. It opens as the card (sky, names, mandapam);
// on the tap the couple's photo rises like a sun behind the roof, and sets again on scroll.
export default function Hero({ opened, onOpen }) {
  const ref = useScrollVar("leave", 0);
  const p = wedding.heroPhoto;
  return (
    <header ref={ref} data-track="parent" className={`hero is-in${opened ? " is-open" : ""}`}>
      <div className="hero__sunset" />
      <span className="cloud cloud--1" />
      <span className="cloud cloud--2" />
      <span className="cloud cloud--3" />

      <div className="hero__top">
        <svg className="hero__ganesha" viewBox="120 110 960 1050" aria-hidden="true">
          <path d={GANESHA} fillRule="evenodd" fill="currentColor" />
        </svg>
        <p>{wedding.cover.lead}</p>
      </div>
      <h1 className="hero__names">
        <span className="hero__name hero__name--a">
          <Letters text={wedding.groom} />
        </span>{" "}
        <span className="hero__name hero__name--b">
          <i>
            <Letters text="&" from={5} />
          </i>{" "}
          <Letters text={wedding.bride} from={6} />
        </span>
      </h1>

      <div className="sun">
        <div className="sun__rise">
          <span className="sun__glow" />
          <img src={p.src} alt={p.alt} width="900" height="1200" />
        </div>
      </div>
      <Mandapam className="hero__mandapam" />
      <Petals />

      <button className="btn btn--ink hero__open" type="button" onClick={onOpen} disabled={opened}>
        Open invitation
      </button>
      <button
        className="hero__scroll"
        type="button"
        inert={!opened}
        onClick={() => document.getElementById("letter").scrollIntoView()}
      >
        Scroll to explore
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4v15M6 13l6 6 6-6" />
        </svg>
      </button>
    </header>
  );
}
