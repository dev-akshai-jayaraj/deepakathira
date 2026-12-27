import { useEffect, useRef } from "react";

// Sparks drifting up from the flame. Draws only while on screen.
export default function Embers({ count = 34 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0, h = 0, frame = 0, last = 0;

    const spawn = (anywhere) => ({
      x: Math.random(),
      y: anywhere ? Math.random() : 1.05,
      r: 0.8 + Math.random() * 2,
      v: 0.035 + Math.random() * 0.07, // screen heights per second
      sway: 8 + Math.random() * 22,
      t: Math.random() * 6.28,
    });
    const sparks = Array.from({ length: count }, () => spawn(true));

    const size = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      sparks.forEach((s, i) => {
        s.y -= s.v * dt;
        s.t += dt * 1.4;
        if (s.y < -0.05) sparks[i] = s = spawn(false);
        const x = s.x * w + Math.sin(s.t) * s.sway;
        const y = s.y * h;
        const a = Math.max(0, Math.min(1, s.y * 1.3)) * (0.55 + 0.35 * Math.sin(s.t * 3));
        ctx.fillStyle = `rgba(242,163,58,${a * 0.18})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r * 3.6, 0, 7);
        ctx.fill();
        ctx.fillStyle = `rgba(255,213,134,${a})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, 7);
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, [count]);

  return <canvas ref={ref} className="embers" aria-hidden="true" />;
}
