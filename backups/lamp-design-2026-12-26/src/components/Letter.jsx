import { wedding } from "../data/wedding";
import { GANESHA } from "./ganeshaPath";
import Reveal from "./Reveal";
import { LitText } from "./Type";

export default function Letter() {
  const l = wedding.letter;
  return (
    <section className="letter" id="letter">
      <div className="letter__inner">
        <Reveal className="letter__top">
          <svg className="letter__ganesha" viewBox="120 110 960 1050" aria-hidden="true">
            <path d={GANESHA} fillRule="evenodd" fill="currentColor" />
          </svg>
          <p>{l.greeting}</p>
        </Reveal>
        <LitText className="letter__announce" text={`${l.ourSon} *${wedding.groom}* ${l.marrying} *${wedding.bride}*`} />
        <Reveal className="letter__family">
          <p>{l.brideParents}</p>
          <p className="letter__home">{l.brideHome}</p>
        </Reveal>
        <LitText className="letter__request" text={l.request} />
        <Reveal className="letter__family letter__family--hosts">
          <p>{l.withLove}</p>
          <p className="letter__hosts">{l.hosts}</p>
          <p className="letter__home">{l.hostsHome}</p>
        </Reveal>
      </div>
    </section>
  );
}
