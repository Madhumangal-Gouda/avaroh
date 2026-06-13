import IllustrationFrame from "@/components/content/IllustrationFrame";

const KEYS = [
  { label: "S", type: "white", komal: false },
  { label: "r", type: "black", komal: true },
  { label: "R", type: "white", komal: false },
  { label: "g", type: "black", komal: true },
  { label: "G", type: "white", komal: false },
  { label: "M", type: "white", komal: false },
  { label: "M'", type: "black", komal: false, tivra: true },
  { label: "P", type: "white", komal: false },
  { label: "d", type: "black", komal: true },
  { label: "D", type: "white", komal: false },
  { label: "n", type: "black", komal: true },
  { label: "N", type: "white", komal: false },
  { label: "S", type: "white", komal: false },
];

export default function SwaraKeyboard() {
  return (
    <IllustrationFrame caption="12 swaras on a keyboard (approximate — Sa = your tonic)">
      <svg viewBox="0 0 360 100" className="illustration-svg" aria-hidden="true">
        {KEYS.filter((k) => k.type === "white").map((_, i) => (
          <rect
            key={`w-${i}`}
            x={10 + i * 26}
            y={10}
            width={24}
            height={70}
            rx={2}
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
        ))}
        {KEYS.map((k, i) => {
          if (k.type !== "white") return null;
          return (
            <text key={`t-${i}`} x={22 + i * 26} y={88} textAnchor="middle" fill="var(--gold)" fontSize="10" fontWeight="600">
              {k.label}
            </text>
          );
        })}
        {[1, 3, 6, 8, 10].map((wi, idx) => (
          <rect
            key={`b-${idx}`}
            x={10 + wi * 26 + 14}
            y={10}
            width={14}
            height={42}
            rx={1}
            fill="var(--bg-soft)"
            stroke="var(--border)"
          />
        ))}
      </svg>
      <p className="illustration-note">Lowercase = komal · M&apos; = tivra Ma · Intervals are shruti-based, not equal temperament.</p>
    </IllustrationFrame>
  );
}
