import { useEffect, useRef } from "react";

// Jasmine petals drifting down. Draws only while on screen.
export default function Petals({ count = 20 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0, h = 0, frame = 0, last = 0;

    const spawn = (anywhere) => ({
      x: Math.random(),
      y: anywhere ? Math.random() : -0.05,
      r: 3.5 + Math.random() * 3.5,
      v: 0.035 + Math.random() * 0.07, // screen heights per second
      sway: 8 + Math.random() * 22,
      t: Math.random() * 6.28,
    });
    const petals = Array.from({ length: count }, () => spawn(true));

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
      petals.forEach((s, i) => {
        s.y += s.v * dt;
        s.t += dt * 1.4;
        if (s.y > 1.05) petals[i] = s = spawn(false);
        const x = s.x * w + Math.sin(s.t) * s.sway;
        const y = s.y * h;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(s.t * 0.7);
        ctx.scale(1, 0.45 + 0.4 * Math.abs(Math.sin(s.t))); // tumbling
        ctx.fillStyle = "#fffaf0";
        ctx.strokeStyle = "rgba(150,130,70,.45)";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(0, -s.r);
        ctx.quadraticCurveTo(s.r * 1.1, 0, 0, s.r);
        ctx.quadraticCurveTo(-s.r * 1.1, 0, 0, -s.r);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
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

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}
