import { useEffect, useRef } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// How far each kind of element has travelled, 0 → 1.
const MODES = {
  leave: (r) => -r.top / r.height, // 0 at the top of the page, 1 once scrolled past
  read: (r, vh) => (vh * 0.88 - r.top) / (r.height + vh * 0.33), // lights up while being read
  pass: (r, vh) => (vh - r.top) / (vh + r.height), // whole trip across the screen
};

/** Keeps the CSS variable --p on an element in step with the scroll position. */
export default function useScrollVar(mode, still) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (reduced()) {
      el.style.setProperty("--p", still);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      // measure the parent when the element itself is moved or stuck in place
      const r = (el.dataset.track === "parent" ? el.parentElement : el).getBoundingClientRect();
      const box = mode === "leave" ? { top: r.top, height: el.offsetHeight } : r;
      const p = MODES[mode](box, window.innerHeight);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const ask = () => (frame ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [mode, still]);
  return ref;
}
