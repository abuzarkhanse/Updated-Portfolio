import type { VisualKind } from "@/lib/content";

/** Small drawings of what each project does. `p` runs from 0 to 1 as you move across the card. */
export default function ProjectVisual({ kind, p }: { kind: VisualKind; p: number }) {
  const Drawing = { pipeline: Pipeline, scan: Scan, wave: Wave, honeycomb: Honeycomb, installments: Installments }[kind];
  return (
    <svg viewBox="0 0 400 170" aria-hidden className="block w-full select-none">
      <Drawing p={p} />
    </svg>
  );
}

const ease = { transition: "all 0.25s" } as const;

function Pipeline({ p }: { p: number }) {
  const stages = ["Proposal", "Supervisor", "Review", "Published"];
  const start = 48;
  const gap = 101;
  const end = start + gap * 3;
  const x = start + (end - start) * p;
  return (
    <>
      <path d={`M${start} 80H${end}`} stroke="var(--contour)" strokeWidth="3" />
      <path d={`M${start} 80H${x}`} stroke="var(--signal)" strokeWidth="3" />
      {stages.map((s, i) => {
        const cx = start + gap * i;
        const done = x >= cx - 4;
        return (
          <g key={s}>
            <circle cx={cx} cy="80" r={done ? 15 : 11} fill={done ? "var(--signal)" : "var(--raised)"} stroke={done ? "var(--signal)" : "var(--contour)"} strokeWidth="3" style={ease} />
            {done && <path d={`M${cx - 6} 80l4 5 8-9`} fill="none" stroke="var(--on-signal)" strokeWidth="3" strokeLinecap="round" />}
            <text x={cx} y="124" textAnchor="middle" fontSize="15" fontWeight="600" fill={done ? "var(--ink)" : "var(--muted)"} style={ease}>{s}</text>
          </g>
        );
      })}
    </>
  );
}

function Scan({ p }: { p: number }) {
  const widths = [150, 96, 184, 120, 164, 88, 142, 110];
  const risky = [2, 5];
  const line = 14 + p * 372;
  return (
    <>
      {widths.map((w, i) => {
        const x = i % 2 ? 214 : 22;
        const y = 20 + Math.floor(i / 2) * 36;
        const bad = risky.includes(i);
        const scanned = line > x + w / 2;
        const fill = !bad ? "var(--contour)" : scanned ? "var(--ink)" : "var(--signal)";
        return (
          <g key={i}>
            <rect x={x} y={y} width={Math.min(w, 160)} height="18" rx="9" fill={fill} opacity={bad || scanned ? 1 : 0.55} style={ease} />
            {bad && scanned && <path d={`M${x + 9} ${y + 9}l4 4 7-8`} fill="none" stroke="var(--ground)" strokeWidth="3" strokeLinecap="round" />}
          </g>
        );
      })}
      <path d={`M${line} 6V164`} stroke="var(--signal)" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Honeycomb({ p }: { p: number }) {
  const cells = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 10; col++) {
      const x = 20 + col * 37 + (row % 2) * 18.5;
      const y = 30 + row * 34;
      const heat = Math.max(0, 1 - Math.hypot(x - (20 + p * 360), (y - 82) * 1.1) / 88);
      cells.push(
        <path
          key={`${row}-${col}`}
          d={`M${x} ${y - 19}l16.5 9.5v19L${x} ${y + 19}l-16.5-9.5v-19z`}
          fill="var(--signal)"
          fillOpacity={Math.round(heat * 100) / 100}
          stroke={heat > 0.3 ? "var(--signal)" : "var(--contour)"}
          strokeWidth="2"
          style={ease}
        />,
      );
    }
  }
  return <>{cells}</>;
}

function Installments({ p }: { p: number }) {
  const paid = Math.round(p * 12);
  return (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={23 + (i % 6) * 60}
          y={14 + Math.floor(i / 6) * 56}
          width="50"
          height="46"
          rx="9"
          fill={i < paid ? "var(--signal)" : "transparent"}
          stroke={i < paid ? "var(--signal)" : "var(--contour)"}
          strokeWidth="2.5"
          style={ease}
        />
      ))}
      <text x="23" y="154" fontSize="16" fontWeight="600" fill="var(--ink)">
        {paid} of 12 paid
      </text>
    </>
  );
}

function Wave({ p }: { p: number }) {
  return (
    <>
      {[0, 1, 2, 3, 4].map((n) => {
        let d = "";
        for (let x = 0; x <= 400; x += 8) {
          const near = Math.exp(-((x / 400 - p) ** 2) / 0.035);
          const y = 85 + Math.sin(x * 0.035 + n * 0.8 + p * 5) * (9 + near * (58 - n * 9));
          d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
        }
        return <path key={n} d={d} fill="none" stroke={n === 0 ? "var(--signal)" : "var(--contour)"} strokeWidth={n === 0 ? 3.5 : 1.8} />;
      })}
    </>
  );
}
