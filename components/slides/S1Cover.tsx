import { IMG } from "@/lib/assets";
import { MODULE, TEAM } from "@/lib/deck";
import { BotMascot, Tag } from "../ui";

/* Blueprint geometry (right panel, 1060 × 1080). */
const GROUND = 880;
const BX0 = 170; // building left
const BX1 = 610; // building right
const FLOOR_H = 118;
const LEVELS = [
  { n: "01", label: "Borrow" },
  { n: "02", label: "Blend" },
  { n: "03", label: "Build" },
];
const BAYS = 8;
const BAY = (BX1 - BX0) / BAYS;
const HOOK_X = 390;
const TOWER_X0 = 900;
const TOWER_X1 = 940;
const JIB_Y = 150;

const L = { pathLength: 1 } as const;

/** Elevation drawing: three levels built, a fourth being lowered in by the crane. */
function Blueprint() {
  const lattice: string[] = [];
  for (let y = GROUND; y > JIB_Y + 20; y -= 40) {
    lattice.push(`M${TOWER_X0} ${y} L${TOWER_X1} ${y - 40}`);
    lattice.push(`M${TOWER_X0} ${y - 40} L${TOWER_X1} ${y - 40}`);
  }
  const jib: string[] = [];
  for (let x = 130; x < TOWER_X0; x += 40) jib.push(`M${x} ${JIB_Y + 22} L${x + 20} ${JIB_Y} L${x + 40} ${JIB_Y + 22}`);
  const hatch: string[] = [];
  for (let x = 40; x < 1020; x += 22) hatch.push(`M${x} ${GROUND + 2} L${x - 16} ${GROUND + 22}`);

  return (
    <svg viewBox="0 0 1060 1080" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {/* Ground */}
      <g className="bp-draw" stroke="#fff" strokeWidth="3" fill="none">
        <path {...L} d={`M40 ${GROUND} L1020 ${GROUND}`} />
      </g>
      <g className="bp-draw" stroke="rgb(255 255 255 / 0.45)" strokeWidth="1.5" fill="none">
        {hatch.map((d, i) => (
          <path key={i} {...L} d={d} style={{ animationDelay: `${200 + i * 12}ms` }} />
        ))}
      </g>

      {/* Building: three levels */}
      <g stroke="#fff" fill="none" strokeLinejoin="round">
        {LEVELS.map((lv, i) => {
          const y1 = GROUND - FLOOR_H * i; // floor
          const y0 = y1 - FLOOR_H; // ceiling
          const delay = 300 + i * 260;
          return (
            <g key={lv.n}>
              <g className="bp-draw" strokeWidth="3">
                <path {...L} d={`M${BX0} ${y1} L${BX0} ${y0} L${BX1} ${y0} L${BX1} ${y1}`} style={{ animationDelay: `${delay}ms` }} />
                <path {...L} d={`M${BX0 - 14} ${y0} L${BX1 + 14} ${y0}`} strokeWidth="7" style={{ animationDelay: `${delay + 200}ms` }} />
              </g>
              <g className="bp-draw" strokeWidth="1.6" stroke="rgb(255 255 255 / 0.7)">
                {Array.from({ length: BAYS - 1 }, (_, k) => (
                  <path key={k} {...L} d={`M${BX0 + BAY * (k + 1)} ${y0 + 6} L${BX0 + BAY * (k + 1)} ${y1}`} style={{ animationDelay: `${delay + 300 + k * 40}ms` }} />
                ))}
                <path {...L} d={`M${BX0} ${y0 + 30} L${BX1} ${y0 + 30}`} style={{ animationDelay: `${delay + 500}ms` }} />
                {i > 0 && <path {...L} d={`M${BX0} ${y1 - 22} L${BX1} ${y1 - 22}`} style={{ animationDelay: `${delay + 560}ms` }} />}
              </g>
              {/* Level tag */}
              <g className="bp-fade" stroke="none" style={{ animationDelay: `${delay + 700}ms` }}>
                <line x1={BX1 + 22} y1={y0 + FLOOR_H / 2} x2={BX1 + 44} y2={y0 + FLOOR_H / 2} stroke="#f1cf54" strokeWidth="3" />
                <text x={BX1 + 54} y={y0 + FLOOR_H / 2 + 7} className="mono" fill="rgb(255 255 255 / 0.65)" fontSize="19">
                  L{lv.n}
                </text>
                <text x={BX1 + 102} y={y0 + FLOOR_H / 2 + 8} className="display" fill="#fff" fontSize="34">
                  {lv.label.toUpperCase()}
                </text>
              </g>
            </g>
          );
        })}
        {/* Ground-floor entrance */}
        <g className="bp-draw" strokeWidth="3">
          <path {...L} d={`M${BX0 + BAY * 3} ${GROUND} L${BX0 + BAY * 3} ${GROUND - 70} L${BX0 + BAY * 5} ${GROUND - 70} L${BX0 + BAY * 5} ${GROUND}`} style={{ animationDelay: "900ms" }} />
        </g>
      </g>

      {/* Trees for scale */}
      <g className="bp-draw" stroke="rgb(255 255 255 / 0.8)" strokeWidth="2" fill="none">
                <circle {...L} cx="1000" cy={GROUND - 58} r="26" style={{ animationDelay: "1200ms" }} />
        <path {...L} d={`M1000 ${GROUND} L1000 ${GROUND - 32}`} style={{ animationDelay: "1200ms" }} />
      </g>

      {/* Crane */}
      <g className="bp-draw" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinejoin="round">
        <path {...L} d={`M${TOWER_X0} ${GROUND} L${TOWER_X0} ${JIB_Y} M${TOWER_X1} ${GROUND} L${TOWER_X1} ${JIB_Y}`} style={{ animationDelay: "500ms" }} />
        {lattice.map((d, i) => (
          <path key={i} {...L} d={d} strokeWidth="1.5" style={{ animationDelay: `${600 + i * 18}ms` }} />
        ))}
        <path {...L} d={`M120 ${JIB_Y} L1040 ${JIB_Y} M120 ${JIB_Y + 22} L1040 ${JIB_Y + 22} M120 ${JIB_Y} L120 ${JIB_Y + 22}`} style={{ animationDelay: "900ms" }} />
        {jib.map((d, i) => (
          <path key={i} {...L} d={d} strokeWidth="1.5" style={{ animationDelay: `${1000 + i * 25}ms` }} />
        ))}
        <path {...L} d={`M${(TOWER_X0 + TOWER_X1) / 2} 84 L${TOWER_X0} ${JIB_Y} M${(TOWER_X0 + TOWER_X1) / 2} 84 L${TOWER_X1} ${JIB_Y}`} style={{ animationDelay: "1000ms" }} />
        <path {...L} d={`M${(TOWER_X0 + TOWER_X1) / 2} 84 L130 ${JIB_Y} M${(TOWER_X0 + TOWER_X1) / 2} 84 L1040 ${JIB_Y}`} strokeWidth="1.5" style={{ animationDelay: "1200ms" }} />
        <path {...L} d={`M${TOWER_X1} ${JIB_Y + 22} L${TOWER_X1 + 46} ${JIB_Y + 22} L${TOWER_X1 + 46} ${JIB_Y + 66} L${TOWER_X1} ${JIB_Y + 66}`} style={{ animationDelay: "1300ms" }} />
      </g>
      <rect x="980" y={JIB_Y + 22} width="54" height="54" fill="#f1cf54" className="bp-fade" style={{ animationDelay: "1500ms" }} />

      {/* The fourth level, on its way down */}
      <g className="bp-fade" style={{ animationDelay: "1400ms" }}>
        <rect x={HOOK_X - 26} y={JIB_Y + 22} width="52" height="14" fill="#fff" />
        <g className="sway" style={{ transformOrigin: `${HOOK_X}px ${JIB_Y + 36}px` }}>
          <g className="lower">
            <line x1={HOOK_X} y1={JIB_Y + 36} x2={HOOK_X} y2={330} stroke="#fff" strokeWidth="2" />
            <path d={`M${HOOK_X - 9} 330 L${HOOK_X + 9} 330 L${HOOK_X} 344 Z`} fill="#f1cf54" />
            <line x1={HOOK_X} y1={344} x2={BX0 + 10} y2={392} stroke="rgb(255 255 255 / 0.85)" strokeWidth="1.6" />
            <line x1={HOOK_X} y1={344} x2={BX1 - 10} y2={392} stroke="rgb(255 255 255 / 0.85)" strokeWidth="1.6" />
            <rect x={BX0 - 14} y={392} width={BX1 - BX0 + 28} height="36" fill="#f1cf54" />
            <text x={HOOK_X} y={417} textAnchor="middle" className="mono" fill="#1c1d24" fontSize="17" fontWeight="600" letterSpacing="2">
              L04 · YOUR IDEA
            </text>
          </g>
        </g>
      </g>

      {/* Title block */}
      <g className="bp-fade" style={{ animationDelay: "1800ms" }}>
        <rect x="620" y="938" width="400" height="104" fill="none" stroke="rgb(255 255 255 / 0.7)" strokeWidth="2" />
        <line x1="620" y1="972" x2="1020" y2="972" stroke="rgb(255 255 255 / 0.4)" strokeWidth="1.5" />
        <line x1="620" y1="1006" x2="1020" y2="1006" stroke="rgb(255 255 255 / 0.4)" strokeWidth="1.5" />
        <text x="636" y="962" className="mono" fill="rgb(255 255 255 / 0.85)" fontSize="15" letterSpacing="1.5">
          PROJECT · BOT THE BUILDER
        </text>
        <text x="636" y="996" className="mono" fill="rgb(255 255 255 / 0.85)" fontSize="15" letterSpacing="1.5">
          DRG A-001 · ELEVATION · NTS
        </text>
        <text x="636" y="1030" className="mono" fill="#f1cf54" fontSize="15" letterSpacing="1.5">
          ONE LEVEL AT A TIME
        </text>
      </g>
    </svg>
  );
}

/** 01 — Cover. A blueprint, not a render: BOT builds ideas one level at a time, and the next level is yours. */
export default function S1Cover() {
  return (
    <div className="absolute inset-0 flex">
      {/* Left: wordmark */}
      <div className="grid-paper relative z-10 flex h-full w-[860px] shrink-0 flex-col px-[88px] pb-[64px] pt-[72px]">
        <div className="flex items-center justify-between">
          <div className="mono flex items-center gap-3 text-[17px] font-medium text-ink-2">
            <span className="block h-[14px] w-[14px] bg-cobalt" />
            {MODULE.code} · {MODULE.name}
          </div>
          <img src={IMG.smu} alt="Singapore Management University" className="h-[54px] w-auto" />
        </div>

        <h1 className="display mt-[64px] text-cobalt" style={{ fontSize: 340, lineHeight: 0.8 }}>
          BOT
        </h1>
        <div className="display mt-[10px] whitespace-nowrap text-ink" style={{ fontSize: 122, lineHeight: 0.92 }}>
          The Builder
        </div>

        <div className="display mt-[42px] flex gap-[22px] text-[58px] tracking-tight">
          <span>Borrow.</span>
          <span>Blend.</span>
          <span className="bg-signal px-3 text-ink">Build.</span>
        </div>
        <p className="serif mt-[26px] max-w-[600px] text-[38px] leading-[1.2] text-ink-2">
          Reimagining architectural creativity through human–AI collaboration.
        </p>

        <div className="mt-auto space-y-3">
          <div className="flex items-center gap-4">
            <Tag>{MODULE.group}</Tag>
            <span className="text-[22px] font-medium text-ink">{TEAM.join(" · ")}</span>
          </div>
          <div className="flex items-center gap-4">
            <Tag tone="ink">Course</Tag>
            <span className="text-[20px] text-ink-2">
              {MODULE.code} · {MODULE.prof} · {MODULE.date}
            </span>
          </div>
        </div>
      </div>

      {/* Right: blueprint */}
      <div className="grid-cobalt relative h-full flex-1 overflow-hidden">
        <Blueprint />
      </div>

      {/* BOT on site, tools in hand */}
      <BotMascot tools className="bob absolute bottom-[196px] left-[760px] z-20 h-[190px] w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.25)]" />
    </div>
  );
}
