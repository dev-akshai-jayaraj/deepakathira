import { wedding } from "../data/wedding";
import useScrollVar from "../hooks/useScrollVar";
import Embers from "./Embers";
import { Letters } from "./Type";

const FLAME = "M150 0C172 58 300 112 300 246C300 338 236 400 150 400C64 400 0 338 0 246C0 112 128 58 150 0Z";

// The couple's photo is the flame of a brass lamp. The names slide in around it,
// then drift apart as the guest scrolls.
export default function Hero({ opened }) {
  const ref = useScrollVar("leave", 0);
  const p = wedding.heroPhoto;
  return (
    <header ref={ref} data-track="parent" className={`hero${opened ? " is-in" : ""}`}>
      <Embers />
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
      <div className="hero__lamp">
        <span className="hero__glow" aria-hidden="true" />
        <svg viewBox="-20 -10 340 500" role="img" aria-label={p.alt}>
          <defs>
            <clipPath id="flame">
              <path d={FLAME} />
            </clipPath>
            <linearGradient id="brass" x1="0" x2="1">
              <stop offset="0" stopColor="#8a5520" />
              <stop offset=".35" stopColor="#efbf6c" />
              <stop offset=".6" stopColor="#c98b3c" />
              <stop offset="1" stopColor="#7a4818" />
            </linearGradient>
          </defs>
          {[0, 1, 2].map((i) => (
            <path key={i} className="hero__pulse" d={FLAME} style={{ "--i": i }} />
          ))}
          <g clipPath="url(#flame)">
            <image className="hero__photo" href={p.src} width="300" height="400" preserveAspectRatio="xMidYMid slice" />
          </g>
          <path d={FLAME} fill="none" stroke="#f2a33a" strokeWidth="3" />
          <g fill="url(#brass)">
            <path d="M-14 368H314C304 424 238 446 178 450V466H222V482H78V466H122V450C62 446-4 424-14 368Z" />
            <path d="M-18 360H318V372H-18Z" />
          </g>
        </svg>
      </div>
      <p className="hero__occasion">{wedding.occasion}</p>
      <span className="hero__cue" aria-hidden="true" />
    </header>
  );
}
