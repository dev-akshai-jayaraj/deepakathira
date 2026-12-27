import { useEffect, useState } from "react";
import { wedding } from "../data/wedding";
import { GANESHA } from "./ganeshaPath";

// Opening page: one small lamp. On the tap its flame grows to fill the screen,
// then clears to show the invitation.
export default function Cover({ opened, onOpen }) {
  const [gone, setGone] = useState(opened);

  useEffect(() => {
    if (!opened) return;
    const id = setTimeout(() => setGone(true), 2000); // after the CSS animation
    return () => clearTimeout(id);
  }, [opened]);

  if (gone) return null;
  return (
    <div className={`cover${opened ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Opening page">
      <div className="cover__inner">
        <svg className="cover__ganesha" viewBox="120 110 960 1050" aria-hidden="true">
          <path d={GANESHA} fillRule="evenodd" fill="currentColor" />
        </svg>
        <p className="cover__lead">{wedding.cover.lead}</p>
        <p className="cover__names">
          {wedding.groom} <i>&amp;</i> {wedding.bride}
        </p>
        <div className="cover__lamp" aria-hidden="true">
          <span className="cover__glow" />
          <svg className="cover__flame" viewBox="0 0 300 400">
            <path d="M150 0C172 58 300 112 300 246C300 338 236 400 150 400C64 400 0 338 0 246C0 112 128 58 150 0Z" fill="#f2a33a" />
            <path className="cover__core" d="M150 150C164 190 222 220 222 294C222 346 190 380 150 380C110 380 78 346 78 294C78 220 136 190 150 150Z" fill="#ffe3a6" />
          </svg>
          <svg className="cover__bowl" viewBox="-18 360 336 122">
            <defs>
              <linearGradient id="cover-brass" x1="0" x2="1">
                <stop offset="0" stopColor="#8a5520" />
                <stop offset=".35" stopColor="#efbf6c" />
                <stop offset=".6" stopColor="#c98b3c" />
                <stop offset="1" stopColor="#7a4818" />
              </linearGradient>
            </defs>
            <g fill="url(#cover-brass)">
              <path d="M-14 368H314C304 424 238 446 178 450V466H222V482H78V466H122V450C62 446-4 424-14 368Z" />
              <path d="M-18 360H318V372H-18Z" />
            </g>
          </svg>
        </div>
        <button className="btn btn--solid" type="button" onClick={onOpen} disabled={opened} autoFocus>
          Open invitation
        </button>
      </div>
    </div>
  );
}
