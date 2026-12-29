import type { ProjectKey } from "../data/portfolio";

interface ProjectVisualProps {
  id: ProjectKey;
  className?: string;
}

/**
 * Cohesive architectural emerald-noir schematic visuals crafted specifically
 * for each of Aadil's projects so zero mismatched imagery breaks art direction.
 */
export function ProjectVisual({ id, className = "" }: ProjectVisualProps) {
  return (
    <div
      className={`relative overflow-hidden border border-[var(--hairline)] bg-[#060c09] ${className}`}
    >
      <div className="emerald-glow pointer-events-none absolute inset-0 opacity-75" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(241,244,238,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(241,244,238,0.12) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <svg
        viewBox="0 0 480 300"
        className="relative z-10 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {id === "zintro" && (
          <g stroke="currentColor" className="text-[var(--accent)]">
            <circle cx="240" cy="150" r="112" strokeOpacity="0.18" strokeDasharray="4 6" />
            <circle cx="240" cy="150" r="82" strokeOpacity="0.35" />
            <circle cx="240" cy="150" r="52" strokeOpacity="0.65" />
            <path d="M180 232 C180 185, 300 185, 300 232" strokeOpacity="0.5" strokeWidth="1.2" />
            <rect x="206" y="106" width="68" height="44" rx="22" stroke="#F1F4EE" strokeOpacity="0.85" strokeWidth="1.4" />
            <circle cx="228" cy="128" r="5" fill="#42F595" stroke="none" />
            <circle cx="252" cy="128" r="5" fill="#42F595" stroke="none" />
            <line x1="240" y1="74" x2="240" y2="106" strokeOpacity="0.45" />
            <circle cx="240" cy="68" r="5" strokeOpacity="0.9" />
            <path d="M98 150 H148 M332 150 H382" strokeOpacity="0.3" strokeDasharray="2 4" />
            <text x="24" y="34" fill="#8F9E95" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="2">
              HRI / GREET_MODE
            </text>
            <text x="366" y="274" fill="#42F595" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="2">
              01 · ZINTRO
            </text>
          </g>
        )}

        {id === "manro" && (
          <g stroke="currentColor" className="text-[var(--accent)]">
            <line x1="240" y1="54" x2="240" y2="178" strokeOpacity="0.4" strokeWidth="1.2" />
            <line x1="168" y1="102" x2="312" y2="102" strokeOpacity="0.55" strokeWidth="1.4" />
            <line x1="168" y1="102" x2="140" y2="170" strokeOpacity="0.45" />
            <line x1="312" y1="102" x2="340" y2="170" strokeOpacity="0.45" />
            <line x1="208" y1="178" x2="188" y2="250" strokeOpacity="0.45" />
            <line x1="272" y1="178" x2="292" y2="250" strokeOpacity="0.45" />
            <line x1="208" y1="178" x2="272" y2="178" strokeOpacity="0.65" />
            {[
              [240, 54, 12],
              [168, 102, 7],
              [312, 102, 7],
              [140, 170, 5],
              [340, 170, 5],
              [208, 178, 6],
              [272, 178, 6],
              [188, 250, 5],
              [292, 250, 5],
            ].map(([cx, cy, r], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={r}
                fill={i === 0 ? "#09100C" : "#42F595"}
                fillOpacity={i === 0 ? 1 : 0.25}
                stroke={i === 0 ? "#F1F4EE" : "#42F595"}
                strokeWidth="1.4"
              />
            ))}
            <circle cx="240" cy="126" r="24" strokeOpacity="0.22" strokeDasharray="3 5" />
            <text x="24" y="34" fill="#8F9E95" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="2">
              BT_CMD / KINEMATIC_RIG
            </text>
            <text x="372" y="274" fill="#42F595" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="2">
              02 · MANRO
            </text>
          </g>
        )}

        {id === "nexus" && (
          <g stroke="currentColor" className="text-[var(--accent)]">
            <rect x="196" y="106" width="88" height="88" stroke="#F1F4EE" strokeOpacity="0.8" strokeWidth="1.3" />
            <rect x="214" y="124" width="52" height="52" strokeOpacity="0.9" fill="#42F595" fillOpacity="0.08" />
            {[
              [96, 78],
              [384, 78],
              [96, 222],
              [384, 222],
              [240, 48],
              [240, 252],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1={x} y1={y} x2="240" y2="150" strokeOpacity="0.28" strokeDasharray="4 4" />
                <circle cx={x} cy={y} r="10" fill="#09100C" stroke="#42F595" strokeOpacity="0.7" />
                <circle cx={x} cy={y} r="3" fill="#42F595" stroke="none" />
              </g>
            ))}
            <text x="24" y="34" fill="#8F9E95" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="2">
              ESP32 / WIFI + BLE_LAYER
            </text>
            <text x="374" y="274" fill="#42F595" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="2">
              03 · NEXUS
            </text>
          </g>
        )}

        {id === "kinetic-pure" && (
          <g stroke="currentColor" className="text-[var(--accent)]">
            <path d="M40 150 Q 120 82, 200 150 T 360 150 T 460 150" strokeOpacity="0.32" strokeWidth="1.2" />
            <path d="M40 170 Q 120 238, 200 170 T 360 170 T 460 170" strokeOpacity="0.22" strokeWidth="1.2" />
            <circle cx="240" cy="150" r="88" strokeOpacity="0.25" strokeDasharray="5 5" />
            <circle cx="240" cy="150" r="56" stroke="#F1F4EE" strokeOpacity="0.65" strokeWidth="1.2" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M240 150 Q 258 112, 240 94"
                stroke="#42F595"
                strokeOpacity="0.7"
                strokeWidth="1.4"
                transform={`rotate(${deg} 240 150)`}
              />
            ))}
            <circle cx="240" cy="150" r="14" fill="#09100C" stroke="#42F595" strokeWidth="1.6" />
            <text x="24" y="34" fill="#8F9E95" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="2">
              KINETIC / ZERO-GRID_FLOW
            </text>
            <text x="328" y="274" fill="#42F595" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="2">
              04 · KINETIC PURE
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
