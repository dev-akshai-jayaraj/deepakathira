import { wedding } from "../data/wedding";
import Garland from "./Garland";
import Reveal from "./Reveal";
import { LitText } from "./Type";

export default function Letter() {
  const l = wedding.letter;
  return (
    <section className="letter" id="letter">
      <Garland />
      <div className="letter__inner">
        <Reveal as="p" className="letter__greeting">
          {l.greeting}
        </Reveal>
        <LitText className="letter__announce" text={`${l.ourSon} *${wedding.groom}* ${l.marrying} *${wedding.bride}*`} />
        <Reveal>
          <p>{l.brideParents}</p>
          <p className="letter__home">{l.brideHome}</p>
        </Reveal>
        <LitText className="letter__request" text={l.request} />
        <Reveal>
          <p>{l.withLove}</p>
          <p className="letter__hosts">{l.hosts}</p>
          <p className="letter__home">{l.hostsHome}</p>
        </Reveal>
      </div>
    </section>
  );
}
