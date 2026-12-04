import type { CSSProperties, ReactNode } from "react";
import type { ProductTheme } from "@/data/products";
import styles from "./ProductArt.module.css";

/**
 * Original, animated cover art for each product. Each motif draws the
 * product's idea (a heartbeat checked every minute, a shield that verifies,
 * pages passing gates, a voice, a call, a learning loop), never an imitation
 * of its interface or invented data.
 *
 * Drawn on a 1600×1000 canvas with `meet` and visible overflow, so nothing
 * important is cropped at any panel ratio while rings and lines bleed off the
 * edges. Animations only run while the art is on screen ([data-live], set by
 * the boot script) and never under reduced motion.
 */

export type ArtMotif = "pulse" | "shield" | "flow" | "voice" | "call" | "loop";

const DISPLAY = "var(--f-display)";
const MONO = "var(--f-mono)";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/**
 * A layer of a motif. data-build: drawn in step by step as the panel scrolls in.
 * data-depth: shifts with the pointer (or phone tilt) for parallax, by `depth` units.
 */
function Layer({ depth = 0, children }: { depth?: number; children: ReactNode }) {
  return (
    <g data-build>
      <g data-depth style={{ "--depth": depth } as CSSProperties}>
        {children}
      </g>
    </g>
  );
}

function Chip({ x, y, text, fill, color, size = 24 }: { x: number; y: number; text: string; fill: string; color: string; size?: number }) {
  const w = text.length * size * 0.62 + size * 2.2;
  const h = size * 2.4;
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect width={w} height={h} rx={h / 2} fill={fill} />
      <text x={w / 2} y={h / 2 + size * 0.36} textAnchor="middle" fill={color} style={{ fontFamily: MONO }} fontSize={size} letterSpacing="1.5">
        {text}
      </text>
    </g>
  );
}

/** WebMonitor: a heartbeat across the panel, and sixty minute-ticks under it. */
function Pulse({ ink, acc }: ProductTheme) {
  const beat = "M-400 520 H560 L610 420 L680 700 L760 250 L840 640 L890 520 H1150 L1190 470 L1230 560 L1260 520 H2000";
  return (
    <>
      <Layer depth={10}>
        <path d={beat} fill="none" stroke={ink} strokeOpacity="0.16" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" pathLength={1} data-build-draw />
        <path d={beat} className={styles.draw} pathLength={1} fill="none" stroke={ink} strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" />
        <g transform="translate(760 250)">
          <circle r="30" fill={acc} className={styles.ping} />
          <circle r="30" fill={acc} />
        </g>
      </Layer>
      {/* Pointer: a second heartbeat spikes wherever you hover along the line */}
      <g className={styles.spike} aria-hidden="true">
        <path d="M-90 520 H-45 L-25 400 L0 650 L22 470 L40 520 H90" fill="none" stroke={acc} strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" />
      </g>
      <Layer depth={-6}>
        {Array.from({ length: 60 }, (_, i) => (
          <rect
            key={i}
            x={320 + i * 16}
            y={i === 41 ? 812 : 830}
            width="8"
            height={i === 41 ? 58 : 40}
            rx="4"
            fill={i === 41 ? "#f24426" : ink}
            fillOpacity={i === 41 ? 1 : 0.55}
            className={`${styles.tick} ${styles.react}`}
            style={{ ...d(i * 0.04), "--bx": 324 + i * 16 } as CSSProperties}
          />
        ))}
        <text x="320" y="935" fill={ink} style={{ fontFamily: MONO }} fontSize="24" letterSpacing="3">
          60 CHECKS · 60 MINUTES
        </text>
        <text x="1280" y="935" textAnchor="end" fill={ink} style={{ fontFamily: MONO }} fontSize="24" letterSpacing="3">
          ONE INCIDENT, CAUGHT
        </text>
      </Layer>
    </>
  );
}

/** RuyaShield: a shield scanned line by line, proven by a re-test. */
function Shield({ ink, acc }: ProductTheme) {
  const shield = "M800 230 L1030 310 V520 C1030 680 930 790 800 850 C670 790 570 680 570 520 V310 Z";
  return (
    <>
      <Layer depth={-8}>
        {[300, 420, 560, 720].map((r, i) => (
          <circle key={r} cx="800" cy="540" r={r} fill="none" stroke={ink} strokeOpacity={0.14 - i * 0.025} strokeWidth="2" strokeDasharray="3 14" />
        ))}
      </Layer>
      <Layer depth={6}>
      <defs>
        <clipPath id="rs-clip">
          <path d={shield} />
        </clipPath>
      </defs>
      <path d={shield} fill={ink} fillOpacity="0.05" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
      <g clipPath="url(#rs-clip)">
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1="560" x2="1040" y1={250 + i * 38} y2={250 + i * 38} stroke={ink} strokeOpacity="0.12" strokeWidth="2" />
        ))}
        <g className={styles.scan}>
          <rect x="560" y="220" width="480" height="70" fill={acc} fillOpacity="0.35" />
          <rect x="560" y="286" width="480" height="4" fill={acc} />
        </g>
      </g>
      <path d="M715 545 L775 605 L895 470" fill="none" stroke={acc} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" className={styles.check} pathLength={1} />
      </Layer>
      <Layer depth={18}>
      <g data-repel><Chip x={420} y={360} text="SCOPE VERIFIED" fill={ink} color="#0b0b0d" /></g>
      <g data-repel>
        <Chip x={1190} y={300} text="EVIDENCE [E1]" fill="transparent" color={ink} />
        <rect x="1060" y="271" width="260" height="58" rx="29" fill="none" stroke={ink} strokeOpacity="0.5" strokeWidth="2" />
      </g>
      <g data-repel><Chip x={1180} y={790} text="RE-TEST PASSED" fill={acc} color="#ffffff" /></g>
      <g data-repel><Chip x={430} y={760} text="NO GUESSING" fill="transparent" color={ink} /></g>
      </Layer>
    </>
  );
}

/** RuyaFlow: pages travelling through five gates, one held at QA. */
function Flow({ ink, acc }: ProductTheme) {
  const gates = ["DESIGN", "DEV", "QA", "REVIEW", "DONE"];
  const gx = (i: number) => 380 + i * 230;
  const rows = [
    { key: "PG-001", to: 4 },
    { key: "PG-004", to: 2, held: true },
    { key: "PG-007", to: 1 },
    { key: "PG-009", to: 0 },
  ];
  return (
    <>
      <Layer depth={-6}>
      {gates.map((g, i) => (
        <g key={g}>
          <line x1={gx(i)} x2={gx(i)} y1="380" y2="900" stroke={ink} strokeOpacity="0.18" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
          <text x={gx(i)} y="350" textAnchor="middle" fill={ink} style={{ fontFamily: MONO }} fontSize="24" letterSpacing="2">
            {g}
          </text>
        </g>
      ))}
      </Layer>
      {rows.map((r, ri) => {
        const y = 450 + ri * 120;
        const end = gx(r.to);
        return (
          <Layer key={r.key} depth={6 + ri * 4}>
            <text x="250" y={y + 9} textAnchor="end" fill={ink} style={{ fontFamily: MONO }} fontSize="24" fillOpacity="0.7">
              {r.key}
            </text>
            <line x1={gx(0)} x2={gx(4)} y1={y} y2={y} stroke={ink} strokeOpacity="0.12" strokeWidth="18" strokeLinecap="round" />
            <line x1={gx(0)} x2={end} y1={y} y2={y} stroke={r.held ? acc : ink} strokeWidth="18" strokeLinecap="round" className={styles.grow} style={d(ri * 0.25)} />
            <circle cx={end} cy={y} r="26" fill={r.held ? acc : ink} className={styles.pop} style={d(ri * 0.25 + 0.9)} />
            {r.held && (
              <text x={end} y={y - 40} textAnchor="middle" fill={acc} style={{ fontFamily: MONO }} fontSize="22" letterSpacing="1.5">
                HELD · 1 MAJOR BUG
              </text>
            )}
          </Layer>
        );
      })}
      <Layer depth={22}>
      <g data-repel>
      <g transform="translate(1290 250) rotate(-12)" className={styles.stamp}>
        <circle r="96" fill="none" stroke={ink} strokeWidth="5" strokeDasharray="6 8" />
        <text y="-8" textAnchor="middle" fill={ink} style={{ fontFamily: DISPLAY }} fontSize="40">
          APPROVED
        </text>
        <text y="36" textAnchor="middle" fill={ink} style={{ fontFamily: MONO }} fontSize="26" letterSpacing="2">
          VERSION 4
        </text>
      </g>
      </g>
      </Layer>
    </>
  );
}

/** Rugo: one voice in the middle, everyday needs orbiting it. */
function Voice({ ink, acc }: ProductTheme) {
  const bars = Array.from({ length: 31 }, (_, i) => {
    const dist = Math.abs(i - 15) / 15;
    return 30 + Math.abs(Math.sin(i * 1.7) * 210) * (1 - dist * 0.85);
  });
  const needs = ["AC REPAIR", "ELECTRICIAN", "NEARBY CLINIC", "ASK A SHOP", "COMPARE OPTIONS", "BOOK A VISIT"];
  return (
    <>
      <Layer depth={-10}>
        {[220, 330, 450, 590, 740].map((r, i) => (
          <circle key={r} cx="800" cy="540" r={r} fill="none" stroke={ink} strokeOpacity={0.2 - i * 0.03} strokeWidth="3" className={styles.breathe} style={d(i * 0.3)} />
        ))}
      </Layer>
      <Layer depth={4}>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={800 - 15 * 22 + i * 22 - 6}
          y={540 - h / 2}
          width="12"
          height={h}
          rx="6"
          fill={i === 15 ? acc : ink}
          className={`${styles.bob} ${styles.react}`}
          style={{ ...d((i % 7) * 0.12), "--bx": 800 - 15 * 22 + i * 22 } as CSSProperties}
        />
      ))}
      </Layer>
      <Layer depth={16}>
      {needs.map((n, i) => {
        const a = (i / needs.length) * Math.PI * 2 - Math.PI / 2 + 0.3;
        return (
          <g key={n} className={styles.float} style={d(i * 0.6)} data-repel>
            <Chip x={800 + Math.cos(a) * 470} y={540 + Math.sin(a) * 330} text={n} fill={ink} color={acc} />
          </g>
        );
      })}
      </Layer>
    </>
  );
}

/** Talkel: a call in progress, surrounded by the real missions you can rehearse. */
function Call({ ink, acc }: ProductTheme) {
  const missions = ["GET THE JOB", "NEGOTIATE YOUR RAISE", "PASS THE VISA INTERVIEW", "CALM AN ANGRY CUSTOMER", "PITCH YOUR IDEA"];
  const spots: [number, number][] = [
    [360, 300],
    [1250, 330],
    [300, 760],
    [1270, 760],
    [800, 930],
  ];
  return (
    <>
      <Layer depth={-8}>
      {[170, 250, 340].map((r, i) => (
        <circle key={r} cx="800" cy="520" r={r} fill="none" stroke={ink} strokeWidth="3" strokeOpacity={0.35 - i * 0.1} className={styles.ring} style={d(i * 0.6)} />
      ))}
      </Layer>
      <Layer depth={6}>
      <circle cx="800" cy="520" r="120" fill={ink} />
      <text x="800" y="560" textAnchor="middle" fill="#2f45ff" style={{ fontFamily: DISPLAY }} fontSize="120">
        T
      </text>
      {Array.from({ length: 13 }, (_, i) => {
        const h = 20 + Math.abs(Math.sin(i * 1.3) * 80) * (1 - Math.abs(i - 6) / 8);
        return (
          <rect
            key={i}
            x={800 - 6 * 26 + i * 26 - 7}
            y={720 - h / 2}
            width="14"
            height={h}
            rx="7"
            fill={i === 6 ? acc : ink}
            className={`${styles.bob} ${styles.react}`}
            style={{ ...d((i % 5) * 0.14), "--bx": 800 - 6 * 26 + i * 26 } as CSSProperties}
          />
        );
      })}
      </Layer>
      <Layer depth={18}>
      {missions.map((m, i) => (
        <g key={m} className={styles.float} style={d(i * 0.7)} data-repel>
          <Chip x={spots[i][0]} y={spots[i][1]} text={m} fill={i === 0 ? acc : "transparent"} color={i === 0 ? "#0b0b0d" : ink} size={22} />
          {i !== 0 && (
            <rect
              x={spots[i][0] - (m.length * 22 * 0.62 + 48.4) / 2}
              y={spots[i][1] - 26.4}
              width={m.length * 22 * 0.62 + 48.4}
              height="52.8"
              rx="26.4"
              fill="none"
              stroke={ink}
              strokeOpacity="0.55"
              strokeWidth="2"
            />
          )}
        </g>
      ))}
      </Layer>
      <Layer depth={10}>
      <g transform="translate(800 320)">
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={(i - 2) * 30} cy="0" r="9" fill={i < 3 ? acc : ink} fillOpacity={i < 3 ? 1 : 0.3} />
        ))}
        <text y="-28" textAnchor="middle" fill={ink} style={{ fontFamily: MONO }} fontSize="20" letterSpacing="2">
          PRESSURE 3 / 5
        </text>
      </g>
      </Layer>
    </>
  );
}

/** Talkel Schools: the Learning Loop, Teach → Learn → Practise → Understand → Improve. */
function Loop({ ink, acc }: ProductTheme) {
  const steps = ["TEACH", "LEARN", "PRACTISE", "UNDERSTAND", "IMPROVE"];
  const r = 300;
  return (
    <>
      <Layer depth={-8}>
      <circle cx="800" cy="540" r={r + 140} fill="none" stroke={ink} strokeOpacity="0.12" strokeWidth="3" />
      <g className={styles.spin}>
        <circle cx="800" cy="540" r={r} fill="none" stroke={ink} strokeWidth="4" strokeDasharray="4 18" strokeLinecap="round" />
        <circle cx={800} cy={540 - r} r="14" fill={acc} />
      </g>
      </Layer>
      <Layer depth={14}>
      {steps.map((s, i) => {
        const a = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
        const x = 800 + Math.cos(a) * r;
        const y = 540 + Math.sin(a) * r;
        const c = Math.cos(a);
        const top = Math.abs(c) < 0.2;
        return (
          <g key={s} data-repel>
            <circle cx={x} cy={y} r="70" fill={i === 0 ? acc : ink} />
            <text x={x} y={y + 16} textAnchor="middle" fill={i === 0 ? "#fff" : "#cfc8ff"} style={{ fontFamily: DISPLAY }} fontSize="46">
              {String(i + 1).padStart(2, "0")}
            </text>
            <text
              x={top ? x : x + (c > 0 ? 96 : -96)}
              y={top ? y - 100 : y + 10}
              textAnchor={top ? "middle" : c > 0 ? "start" : "end"}
              fill={ink}
              style={{ fontFamily: MONO }}
              fontSize="28"
              letterSpacing="2"
            >
              {s}
            </text>
          </g>
        );
      })}
      </Layer>
      <Layer depth={4}>
      <text x="800" y="572" textAnchor="middle" fill={ink} style={{ fontFamily: DISPLAY }} fontSize="96">
        LOOP
      </text>
      </Layer>
    </>
  );
}

const MOTIFS = { pulse: Pulse, shield: Shield, flow: Flow, voice: Voice, call: Call, loop: Loop } as const;

export function ProductArt({ motif, theme, className }: { motif: ArtMotif; theme: ProductTheme; className?: string }) {
  const Motif = MOTIFS[motif];
  return (
    <svg
      viewBox="0 120 1600 880"
      preserveAspectRatio="xMidYMid meet"
      className={[styles.art, className].filter(Boolean).join(" ")}
      aria-hidden="true"
      focusable="false"
      data-art
    >
      <Motif {...theme} />
    </svg>
  );
}
