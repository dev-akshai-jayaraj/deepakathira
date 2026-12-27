import { useEffect, useRef, useState } from "react";
import { hasMusic, initMusic, subscribe, subscribeAvailable, toggle } from "../lib/music";

// Floating play/pause control. Renders nothing until a track is configured.
export default function Music({ visible }) {
  const host = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (!hasMusic) return;
    initMusic(host.current);
    const offPlay = subscribe(setPlaying);
    const offAvail = subscribeAvailable(setAvailable);
    return () => {
      offPlay();
      offAvail();
    };
  }, []);

  if (!hasMusic) return null;
  return (
    <>
      <div className="yt-host" aria-hidden="true">
        <div ref={host} />
      </div>
      {visible && available && (
        <button type="button" className={`music-btn${playing ? " is-playing" : ""}`} onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>
          <i />
          <i />
          <i />
        </button>
      )}
    </>
  );
}
