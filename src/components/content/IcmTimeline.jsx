import IllustrationFrame from "@/components/content/IllustrationFrame";

export default function IcmTimeline() {
  const events = [
    { era: "1500 BCE", label: "Samaveda hymns" },
    { era: "200 BCE", label: "Natyashastra" },
    { era: "13th c.", label: "Dhrupad era" },
    { era: "18th c.", label: "Khayal rises" },
    { era: "20th c.", label: "All-India radio era" },
    { era: "Today", label: "Gurukul + apps" },
  ];

  return (
    <IllustrationFrame caption="Evolution of Indian Classical Music">
      <svg viewBox="0 0 360 80" className="illustration-svg" aria-hidden="true">
        <line x1="20" y1="40" x2="340" y2="40" stroke="var(--gold-dim)" strokeWidth="2" />
        {events.map((e, i) => {
          const x = 20 + (i / (events.length - 1)) * 320;
          return (
            <g key={e.era}>
              <circle cx={x} cy={40} r="5" fill="var(--gold)" />
              <text x={x} y={22} textAnchor="middle" fill="var(--text-soft)" fontSize="9">{e.era}</text>
              <text x={x} y={62} textAnchor="middle" fill="var(--text-muted)" fontSize="8">{e.label}</text>
            </g>
          );
        })}
      </svg>
    </IllustrationFrame>
  );
}
