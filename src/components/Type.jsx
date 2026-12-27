import useScrollVar from "../hooks/useScrollVar";

// Letters that rise into place one after another (when an ancestor has .is-in).
export function Letters({ text, from = 0 }) {
  return (
    <span className="letters">
      <span className="visually-hidden">{text}</span>
      {[...text].map((c, i) => (
        <span key={i} className="letters__box" aria-hidden="true">
          <span style={{ "--i": i + from }}>{c === " " ? "\u00a0" : c}</span>
        </span>
      ))}
    </span>
  );
}

// Words that light up as the guest scrolls. Wrap a word in *stars* to colour it.
export function LitText({ text, className }) {
  const ref = useScrollVar("read", 1);
  const words = text.split(" ");
  return (
    <p ref={ref} className={`lit ${className}`} style={{ "--n": words.length }}>
      {words.map((w, i) => (
        <span key={i} className={w.startsWith("*") ? "lit__name" : undefined} style={{ "--i": i }}>
          {w.replaceAll("*", "")}{" "}
        </span>
      ))}
    </p>
  );
}
