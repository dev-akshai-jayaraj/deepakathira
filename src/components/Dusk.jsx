import useScrollVar from "../hooks/useScrollVar";
import Mandapam from "./Mandapam";

// Evening falls: the card's day sky turns to the plum night of the lamp wall below.
export default function Dusk() {
  const ref = useScrollVar("pass", 0.5);
  return (
    <div ref={ref} className="dusk" aria-hidden="true">
      <span className="dusk__sun" />
      <Mandapam className="dusk__mandapam" />
      <span className="dusk__ground" />
    </div>
  );
}
