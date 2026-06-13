const THAATS = [
  { name: "Bilawal", scale: "S R G M P D N", note: "All shuddha" },
  { name: "Kalyan", scale: "S R G M' P D N", note: "Tivra Ma" },
  { name: "Khamaj", scale: "S R G M P D n", note: "Komal Ni" },
  { name: "Bhairav", scale: "S r G M P d N", note: "Komal Re, Dha" },
  { name: "Poorvi", scale: "S r G M' P d N", note: "Re, Ma', Dha komal" },
  { name: "Marwa", scale: "S r G M' P D N", note: "Re komal, Ma tivra" },
  { name: "Kafi", scale: "S R g M P D n", note: "Ga, Ni komal" },
  { name: "Asavari", scale: "S R g M P d n", note: "Ga, Dha, Ni komal" },
  { name: "Bhairavi", scale: "S r g M P d n", note: "Re, Ga, Dha, Ni komal" },
  { name: "Todi", scale: "S r g M' P d N", note: "Re, Ga, Ma', Dha" },
];

export default function ThaatChart() {
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">Bhatkhande&apos;s 10 Thaats</figcaption>
      <div className="thaat-grid">
        {THAATS.map((t) => (
          <div key={t.name} className="thaat-cell">
            <div className="thaat-name">{t.name}</div>
            <div className="thaat-scale">{t.scale}</div>
            <div className="thaat-note">{t.note}</div>
          </div>
        ))}
      </div>
    </figure>
  );
}
