import { wedding } from "../data/wedding";
import useCountdown from "../hooks/useCountdown";
import { downloadIcs, googleCalendarUrl } from "../lib/calendar";

// 5×7 dot digits; the lamps on these dots catch light.
const DIGITS = {
  0: "01110 10001 10001 10001 10001 10001 01110",
  1: "00100 01100 00100 00100 00100 00100 01110",
  2: "01110 10001 00001 00110 01000 10000 11111",
  3: "11110 00001 00001 01110 00001 00001 11110",
  4: "00010 00110 01010 10010 11111 00010 00010",
  5: "11111 10000 11110 00001 00001 10001 01110",
  6: "01110 10000 10000 11110 10001 10001 01110",
  7: "11111 00001 00010 00100 01000 01000 01000",
  8: "01110 10001 10001 01110 10001 10001 01110",
  9: "01110 10001 10001 01111 00001 00001 01110",
};
const COLS = 13;
const ROWS = 9;
const CELL = 30;
const glyphs = [...wedding.date.day.padStart(2, "0")].map((d) => DIGITS[d].split(" "));
const isOn = (x, y) => glyphs.some((g, i) => g[y - 1]?.[x - 1 - i * 6] === "1");

const LAMPS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS;
  const y = Math.floor(i / COLS);
  // the light spreads out from the bottom centre, where the button is
  return { x, y, on: isOn(x, y), delay: Math.hypot(x - 6, y - 8) * 0.17 };
});

function Countdown() {
  const c = useCountdown(wedding.event.startISO);
  if (c.done) return <p className="count__done">The day is here. Welcome, everyone!</p>;
  return (
    <dl className="count">
      {[["days", c.days], ["hours", c.hours], ["minutes", c.mins], ["seconds", c.secs]].map(([label, n]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{String(n).padStart(2, "0")}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function DateReveal({ lit, onLight }) {
  return (
    <section className={`date${lit ? " is-lit" : ""}`} id="date">
      <h2>{lit ? "Save the date" : "Light the lamps to see the date"}</h2>

      <svg className="date__lamps" viewBox={`0 0 ${COLS * CELL} ${ROWS * CELL}`} onClick={lit ? undefined : onLight} aria-hidden="true">
        <defs>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#ffbe55" stopOpacity=".75" />
            <stop offset="1" stopColor="#f2a33a" stopOpacity="0" />
          </radialGradient>
          <path id="bowl" d="M5 19H25C24 25 19 27 15 27S6 25 5 19Z" />
          <path id="fl" d="M15 3C19 9 20.5 11.5 20.5 14.5A5.5 5.5 0 0 1 9.5 14.5C9.5 11.5 11 9 15 3Z" />
        </defs>
        {LAMPS.map((l) => (
          <g key={`${l.x}-${l.y}`} transform={`translate(${l.x * CELL} ${l.y * CELL})`} className={l.on ? "lamp lamp--on" : "lamp"}>
            <use href="#bowl" className="lamp__bowl" />
            {l.on && (
              <g className="lamp__fire" style={{ transitionDelay: `${l.delay}s` }}>
                <circle cx="15" cy="14" r="24" fill="url(#glow)" />
                <use href="#fl" fill="#ffd98a" />
              </g>
            )}
          </g>
        ))}
      </svg>

      <div aria-live="polite">
        {lit ? (
          <div className="date__after">
            <p className="date__long">{wedding.date.long}</p>
            <Countdown />
            <div className="date__cal">
              <a className="btn" href={googleCalendarUrl(wedding.event)} target="_blank" rel="noopener noreferrer">
                Add to Google Calendar
              </a>
              <button className="btn" type="button" onClick={() => downloadIcs(wedding.event)}>
                Other calendars
              </button>
            </div>
          </div>
        ) : (
          <button className="btn btn--solid" type="button" onClick={onLight}>
            Light the lamps
          </button>
        )}
      </div>
    </section>
  );
}
