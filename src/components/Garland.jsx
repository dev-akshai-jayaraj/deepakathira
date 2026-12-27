// The mandapam's jasmine curtain on a terracotta beam: long at the sides, parting in the middle.
const COUNT = 45; // phones show every third strand (see styles.css)
const strands = Array.from({ length: COUNT }, (_, i) => {
  const side = Math.abs(i / (COUNT - 1) - 0.5) * 2; // 0 centre, 1 edge
  return { len: 0.2 + 0.7 * side ** 1.8 + ((i * 7) % 5) * 0.022, delay: -((i * 13) % 17) / 3 };
});

export default function Garland() {
  return (
    <div className="garland" aria-hidden="true">
      <div className="garland__beam" />
      <div className="garland__strands">
        {strands.map((s, i) => (
          <i key={i} style={{ "--len": s.len, "--d": `${s.delay}s` }} />
        ))}
      </div>
    </div>
  );
}
