import type { ProductTheme } from "@/data/products";

/**
 * Procedural artwork for products that have no public interface yet. These
 * are illustrations of the idea, deliberately not imitations of an app
 * screen. Drawn on a 1600×1000 canvas, cropped with `slice`.
 */

const DISPLAY = "Impact, 'Arial Narrow', sans-serif";
const MONO = "ui-monospace, monospace";

/** Rugo: a voice in the middle, rings of everyday needs around it. */
function Voice({ ink, acc }: ProductTheme) {
  const bars = Array.from({ length: 31 }, (_, i) => {
    const d = Math.abs(i - 15) / 15;
    return 30 + Math.abs(Math.sin(i * 1.7) * 210) * (1 - d * 0.85);
  });
  const needs = ["AC repair", "Electrician", "Nearby clinic", "Ask a shop", "Compare options", "Book a visit"];
  return (
    <>
      {[220, 330, 450, 590, 740].map((r, i) => (
        <circle key={r} cx="800" cy="500" r={r} fill="none" stroke={ink} strokeOpacity={0.2 - i * 0.03} strokeWidth="3" />
      ))}
      <g>
        {bars.map((h, i) => (
          <rect key={i} x={800 - 15 * 22 + i * 22 - 6} y={500 - h / 2} width="12" height={h} rx="6" fill={i === 15 ? acc : ink} />
        ))}
      </g>
      {needs.map((n, i) => {
        const a = (i / needs.length) * Math.PI * 2 - Math.PI / 2 + 0.3;
        const x = 800 + Math.cos(a) * 470;
        const y = 500 + Math.sin(a) * 380;
        const w = n.length * 17 + 56;
        return (
          <g key={n} transform={`translate(${x - w / 2} ${y - 30})`}>
            <rect width={w} height="60" rx="30" fill={ink} />
            <text x={w / 2} y="39" textAnchor="middle" fill={acc} fontFamily={MONO} fontSize="24" letterSpacing="1">
              {n.toUpperCase()}
            </text>
          </g>
        );
      })}
    </>
  );
}

/** Talkel Schools: the Learning Loop, Teach → Learn → Practise → Understand → Improve. */
function Loop({ ink, acc }: ProductTheme) {
  const steps = ["Teach", "Learn", "Practise", "Understand", "Improve"];
  const r = 330;
  return (
    <>
      <circle cx="800" cy="500" r={r} fill="none" stroke={ink} strokeWidth="4" strokeDasharray="4 18" strokeLinecap="round" />
      <circle cx="800" cy="500" r={r + 120} fill="none" stroke={ink} strokeOpacity="0.12" strokeWidth="3" />
      {steps.map((s, i) => {
        const a = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
        const x = 800 + Math.cos(a) * r;
        const y = 500 + Math.sin(a) * r;
        const first = i === 0;
        return (
          <g key={s}>
            <circle cx={x} cy={y} r="74" fill={first ? acc : ink} />
            <text x={x} y={y + 16} textAnchor="middle" fill={first ? "#fff" : "#cfc8ff"} fontFamily={DISPLAY} fontSize="46">
              {String(i + 1).padStart(2, "0")}
            </text>
            <text
              x={x + (Math.cos(a) >= 0 ? 100 : -100)}
              y={y + 12}
              textAnchor={Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end"}
              dy={Math.abs(Math.cos(a)) < 0.2 ? -110 : 0}
              fill={ink}
              fontFamily={MONO}
              fontSize="30"
              letterSpacing="2"
            >
              {s.toUpperCase()}
            </text>
          </g>
        );
      })}
      <text x="800" y="530" textAnchor="middle" fill={ink} fontFamily={DISPLAY} fontSize="96">
        LOOP
      </text>
    </>
  );
}

/** WebMonitor fallback: a heartbeat line. */
function Pulse({ ink, acc }: ProductTheme) {
  return (
    <>
      <path
        d="M0 560 H520 L580 420 L650 700 L720 300 L790 620 L850 560 H1600"
        fill="none"
        stroke={ink}
        strokeWidth="14"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="720" cy="300" r="26" fill={acc} />
    </>
  );
}

export function ProductArt({
  motif,
  theme,
  className,
}: {
  motif: "pulse" | "voice" | "loop";
  theme: ProductTheme;
  className?: string;
}) {
  return (
    <svg
      viewBox={motif === "loop" ? "180 0 1240 1000" : "0 0 1600 1000"}
      preserveAspectRatio={motif === "loop" ? "xMidYMid meet" : "xMidYMid slice"} className={className} aria-hidden="true" focusable="false">
      {motif === "voice" ? <Voice {...theme} /> : motif === "loop" ? <Loop {...theme} /> : <Pulse {...theme} />}
    </svg>
  );
}
