// The mandapam from the client's printed card, cut out so the sky behind it can change.
export default function Mandapam({ className = "" }) {
  return <img className={`mandapam ${className}`} src={`${import.meta.env.BASE_URL}img/mandapam.webp`} alt="" width="1200" height="515" />;
}
