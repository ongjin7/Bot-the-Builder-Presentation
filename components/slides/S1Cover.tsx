import type { CSSProperties, ReactNode } from "react";
import { MODULE, TEAM } from "@/lib/deck";
import { BotMascot, Tag } from "../ui";

/*
 * Cover elevation (right panel, 1060 × 1080 user units).
 * Choreography, about 3.4 s: ground and crane draw in → L01 Borrow, L02 Blend, L03 Build rise into place
 * → the crane sets L04, "your creation", on the roof. The final frame is the static slide.
 */
const W = "#ffffff";
const SOFT = "rgb(255 255 255 / 0.55)";
const FAINT = "rgb(255 255 255 / 0.28)";
const SIGNAL = "#f1cf54";
const INK = "#1c1d24";

const GROUND = 880;
const BX0 = 240;
const BX1 = 660;
const GRID = [240, 380, 520, 660];
const L1 = 740; // top of L01 (double height)
const L2 = 628;
const L3 = 516;
const L4 = 446; // top of the crown
const TOWER0 = 880;
const TOWER1 = 920;
const JIB = 150;
const HOOK = 450;

const L = { pathLength: 1 } as const;
const t = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });
const draw = (ms: number, dur = 0.6): CSSProperties =>
  ({ ["--dur" as string]: `${dur}s`, ...t(ms) }) as CSSProperties;

/** Draw children stroke-by-stroke, staggered from `at`. */
function Draw({
  at,
  dur = 0.6,
  step = 25,
  stroke = W,
  width = 1.6,
  children,
}: {
  at: number;
  dur?: number;
  step?: number;
  stroke?: string;
  width?: number;
  children: string[];
}) {
  return (
    <g
      className="bp-draw"
      stroke={stroke}
      strokeWidth={width}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ ["--dur" as string]: `${dur}s` } as CSSProperties}
    >
      {children.map((d, i) => (
        <path key={i} {...L} d={d} style={t(at + i * step)} />
      ))}
    </g>
  );
}

function Tag04({
  y,
  n,
  label,
  at,
}: {
  y: number;
  n: string;
  label: string;
  at: number;
}) {
  return (
    <g className="bp-fade" style={t(at)}>
      <line
        x1={BX1 + 18}
        y1={y}
        x2={BX1 + 42}
        y2={y}
        stroke={SIGNAL}
        strokeWidth="3"
      />
      <text x={BX1 + 50} y={y + 6} className="mono" fill={SOFT} fontSize="17">
        L{n}
      </text>
      <text
        x={BX1 + 88}
        y={y + 11}
        className="display"
        fill={W}
        fontSize="32"
        letterSpacing="0.5"
      >
        {label}
      </text>
    </g>
  );
}

function Rise({ at, children }: { at: number; children: ReactNode }) {
  return (
    <g className="rise" style={t(at)}>
      {children}
    </g>
  );
}

function Elevation() {
  /* ---- L01 Borrow: a heritage arcade, borrowed from the shophouse street ---- */
  const arches: string[] = [];
  for (let k = 0; k < 6; k++) {
    const x0 = BX0 + 12 + k * 70;
    arches.push(
      `M${x0} ${GROUND - 10} V${L1 + 62} A23 23 0 0 1 ${x0 + 46} ${L1 + 62} V${GROUND - 10}`,
    );
  }
  /* ---- L02 Blend: glazing behind fins, with a band of planting ---- */
  const fins: string[] = [];
  for (let x = BX0 + 14; x < BX1; x += 21)
    fins.push(`M${x} ${L2 + 30} V${L1 - 16}`);
  const louvres = [`M${BX0} ${L2 + 16} H${BX1}`, `M${BX0} ${L2 + 24} H${BX1}`];
  /* ---- L03 Build: expressed structure, cross-bracing across three bays ---- */
  const bracing: string[] = [];
  for (let b = 0; b < 3; b++) {
    const x0 = GRID[b];
    const x1 = GRID[b + 1];
    bracing.push(
      `M${x0} ${L2} L${x1} ${L3 + 8}`,
      `M${x1} ${L2} L${x0} ${L3 + 8}`,
    );
  }
  const mullions: string[] = [];
  for (let x = BX0 + 35; x < BX1; x += 35)
    mullions.push(`M${x} ${L3 + 8} V${L2}`);

  /* ---- Crane ---- */
  const lattice: string[] = [];
  for (let y = GROUND; y > JIB + 30; y -= 40)
    lattice.push(
      `M${TOWER0} ${y} L${TOWER1} ${y - 40} M${TOWER1} ${y} L${TOWER0} ${y - 40} M${TOWER0} ${y - 40} H${TOWER1}`,
    );
  const jib: string[] = [];
  for (let x = 160; x < TOWER0; x += 36)
    jib.push(`M${x} ${JIB + 22} L${x + 18} ${JIB} L${x + 36} ${JIB + 22}`);

  const hatch: string[] = [];
  for (let x = 130; x < 1040; x += 20)
    hatch.push(`M${x} ${GROUND + 3} l-14 16`);

  return (
    <svg
      viewBox="0 0 1060 1080"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Ground, site hatch */}
      <g
        className="bp-draw"
        stroke={W}
        strokeWidth="3"
        fill="none"
        style={draw(0, 0.7)}
      >
        <path {...L} d={`M110 ${GROUND} H1040`} />
      </g>
      <Draw at={150} step={6} dur={0.3} stroke={FAINT} width={1.4}>
        {hatch}
      </Draw>

      {/* Structural grid: dashed lines with grid bubbles */}
      <g className="bp-fade" style={t(2700)}>
        {GRID.map((x, i) => (
          <g key={x}>
            <line
              x1={x}
              y1={300}
              x2={x}
              y2={L4 - 8}
              stroke={FAINT}
              strokeWidth="1.4"
              strokeDasharray="6 7"
            />
            <circle
              cx={x}
              cy={282}
              r="17"
              fill="none"
              stroke={SOFT}
              strokeWidth="1.6"
            />
            <text
              x={x}
              y={288}
              textAnchor="middle"
              className="mono"
              fill={SOFT}
              fontSize="16"
            >
              {"ABCD"[i]}
            </text>
          </g>
        ))}
      </g>

      {/* Crane: tower, jib, ties, cab, counterweights */}
      <g
        className="bp-draw"
        stroke={W}
        strokeWidth="2.6"
        fill="none"
        style={draw(200, 0.7)}
      >
        <path
          {...L}
          d={`M${TOWER0} ${GROUND} V${JIB + 22} M${TOWER1} ${GROUND} V${JIB + 22}`}
        />
      </g>
      <Draw at={300} step={14} dur={0.35} width={1.3}>
        {lattice}
      </Draw>
      <g
        className="bp-draw"
        stroke={W}
        strokeWidth="2.4"
        fill="none"
        style={draw(550, 0.6)}
      >
        <path
          {...L}
          d={`M150 ${JIB} H1040 M150 ${JIB + 22} H1040 M150 ${JIB} V${JIB + 22}`}
        />
      </g>
      <Draw at={650} step={10} dur={0.3} width={1.3}>
        {jib}
      </Draw>
      <Draw at={850} step={80} dur={0.5} width={1.6}>
        {[
          `M${(TOWER0 + TOWER1) / 2} 74 L${TOWER0} ${JIB} M${(TOWER0 + TOWER1) / 2} 74 L${TOWER1} ${JIB}`,
          `M${(TOWER0 + TOWER1) / 2} 74 L160 ${JIB}`,
          `M${(TOWER0 + TOWER1) / 2} 74 L1040 ${JIB}`,
        ]}
      </Draw>
      <g className="bp-fade" style={t(1000)}>
        <rect
          x={TOWER0 - 34}
          y={JIB + 24}
          width="32"
          height="30"
          fill="rgb(255 255 255 / 0.12)"
          stroke={W}
          strokeWidth="2"
        />
        <rect
          x={TOWER0 - 28}
          y={JIB + 30}
          width="20"
          height="12"
          fill={SIGNAL}
        />
        <rect x="986" y={JIB + 24} width="22" height="46" fill={SIGNAL} />
        <rect x="1012" y={JIB + 24} width="22" height="46" fill={SIGNAL} />
        <rect
          x={TOWER0 - 12}
          y={GROUND}
          width={TOWER1 - TOWER0 + 24}
          height="12"
          fill={W}
        />
        {/* trolley */}
        <rect x={HOOK - 16} y={JIB + 22} width="32" height="12" fill={W} />
      </g>

      {/* L01 · Borrow */}
      <Rise at={700}>
        <path
          d={`M${BX0} ${GROUND} V${L1} H${BX1} V${GROUND}`}
          fill="rgb(255 255 255 / 0.06)"
          stroke={W}
          strokeWidth="3"
        />
        <path
          d={`M${BX0 - 10} ${L1} H${BX1 + 10} M${BX0 - 6} ${L1 + 9} H${BX1 + 6}`}
          stroke={W}
          strokeWidth="2.4"
        />
        <path
          d={`M${BX0} ${GROUND - 10} H${BX1}`}
          stroke={SOFT}
          strokeWidth="1.6"
        />
      </Rise>
      <Draw at={950} step={40} dur={0.45} width={1.8}>
        {arches}
      </Draw>
      <g
        className="bp-fade"
        style={t(1200)}
        stroke={W}
        strokeWidth="1.6"
        fill="none"
      >
        {[318, 588].map((x) => (
          <g key={x}>
            <circle cx={x} cy={GROUND - 34} r="5" />
            <path
              d={`M${x} ${GROUND - 29} V${GROUND - 14} M${x} ${GROUND - 14} l-5 12 M${x} ${GROUND - 14} l5 12 M${x - 7} ${GROUND - 23} H${x + 7}`}
            />
          </g>
        ))}
      </g>
      <Tag04 y={(GROUND + L1) / 2} n="01" label="BORROW" at={1150} />

      {/* L02 · Blend */}
      <Rise at={1300}>
        <path
          d={`M${BX0} ${L1} V${L2} H${BX1} V${L1}`}
          fill="rgb(255 255 255 / 0.06)"
          stroke={W}
          strokeWidth="3"
        />
        <path
          d={`M${BX0 - 12} ${L2} H${BX1 + 12}`}
          stroke={W}
          strokeWidth="6"
        />
      </Rise>
      <Draw at={1450} step={12} dur={0.35} stroke={SOFT} width={1.2}>
        {[...fins, ...louvres]}
      </Draw>
      <g className="bp-fade" style={t(1600)}>
        {Array.from({ length: 10 }, (_, k) => BX0 + 10 + k * 41).map((x, k) => (
          <path
            key={x}
            d={`M${x} ${L1 - 10} q4 -${k % 2 ? 16 : 22} 10 -6 q5 -${k % 2 ? 24 : 18} 11 -2 q5 -${k % 2 ? 14 : 20} 10 4 v4 z`}
            fill="rgb(255 255 255 / 0.16)"
            stroke={W}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        ))}
        <path d={`M${BX0} ${L1 - 10} H${BX1}`} stroke={W} strokeWidth="2" />
      </g>
      <Tag04 y={(L1 + L2) / 2} n="02" label="BLEND" at={1700} />

      {/* L03 · Build */}
      <Rise at={1900}>
        <path
          d={`M${BX0} ${L2} V${L3} H${BX1} V${L2}`}
          fill="rgb(255 255 255 / 0.06)"
          stroke={W}
          strokeWidth="3"
        />
        <path
          d={`M${BX0 - 12} ${L3} H${BX1 + 12}`}
          stroke={W}
          strokeWidth="7"
        />
      </Rise>
      <Draw at={2000} step={14} dur={0.35} stroke={FAINT} width={1.1}>
        {mullions}
      </Draw>
      <Draw at={2080} step={45} dur={0.4} stroke={W} width={2}>
        {bracing}
      </Draw>
      <Tag04 y={(L2 + L3) / 2} n="03" label="BUILD" at={2250} />

      {/* Level datums */}
      <g className="bp-fade" style={t(2600)} fill={SIGNAL}>
        {[GROUND, L1, L2, L3].map((y) => (
          <g key={y}>
            <path d={`M${BX0 - 30} ${y - 11} h16 l-8 11 z`} />
            <line
              x1={BX0 - 40}
              y1={y}
              x2={BX0 - 4}
              y2={y}
              stroke={SIGNAL}
              strokeWidth="1.4"
            />
          </g>
        ))}
      </g>

      {/* L04 · Your creation, set by the crane */}
      <clipPath id="cable-clip">
        <rect x="0" y={JIB + 34} width="1060" height={1080} />
      </clipPath>
      <g className="drop" style={t(2450)}>
        <g clipPath="url(#cable-clip)">
          <line
            x1={HOOK}
            y1={L4 - 66}
            x2={HOOK}
            y2={L4 - 700}
            stroke={W}
            strokeWidth="2"
          />
        </g>
        <rect x={HOOK - 13} y={L4 - 68} width="26" height="20" fill={W} />
        <path d={`M${HOOK - 7} ${L4 - 48} h14 l-7 10 z`} fill={SIGNAL} />
        <path
          d={`M${HOOK} ${L4 - 38} L${BX0 + 22} ${L4 + 2} M${HOOK} ${L4 - 38} L${BX1 - 22} ${L4 + 2}`}
          stroke={SOFT}
          strokeWidth="1.6"
        />
        <path
          d={`M${BX0 + 8} ${L3} V${L4 + 30} L${BX0 + 78} ${L4} L${BX0 + 148} ${L4 + 30} L${BX0 + 218} ${L4} L${BX0 + 288} ${L4 + 30} L${BX0 + 358} ${L4} L${BX1 - 8} ${L4 + 26} V${L3} Z`}
          fill={SIGNAL}
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text
          x={(BX0 + BX1) / 2}
          y={L3 - 14}
          textAnchor="middle"
          className="mono"
          fill={INK}
          fontSize="17"
          fontWeight="700"
          letterSpacing="2.5"
        >
          L04 · YOUR CREATION
        </text>
      </g>

      {/* Scale bar + title block */}
      <g className="bp-fade" style={t(2900)}>
        {[0, 1, 2, 3].map((k) => (
          <rect
            key={k}
            x={250 + k * 40}
            y="966"
            width="40"
            height="9"
            fill={k % 2 ? "none" : W}
            stroke={W}
            strokeWidth="1.4"
          />
        ))}
        <text
          x="250"
          y="998"
          className="mono"
          fill={SOFT}
          fontSize="13"
          letterSpacing="1.5"
        >
          SCALE · NTS
        </text>
        <rect
          x="620"
          y="938"
          width="400"
          height="104"
          fill="none"
          stroke="rgb(255 255 255 / 0.7)"
          strokeWidth="2"
        />
        <line
          x1="620"
          y1="972"
          x2="1020"
          y2="972"
          stroke="rgb(255 255 255 / 0.4)"
          strokeWidth="1.5"
        />
        <line
          x1="620"
          y1="1006"
          x2="1020"
          y2="1006"
          stroke="rgb(255 255 255 / 0.4)"
          strokeWidth="1.5"
        />
        <text
          x="636"
          y="962"
          className="mono"
          fill="rgb(255 255 255 / 0.85)"
          fontSize="15"
          letterSpacing="1.5"
        >
          PROJECT · BOT THE BUILDER
        </text>
        <text
          x="636"
          y="996"
          className="mono"
          fill="rgb(255 255 255 / 0.85)"
          fontSize="15"
          letterSpacing="1.5"
        >
          DRG A-001 · FRONT ELEVATION
        </text>
        <text
          x="636"
          y="1030"
          className="mono"
          fill={SIGNAL}
          fontSize="15"
          letterSpacing="1.5"
        >
          ONE LEVEL AT A TIME
        </text>
      </g>

      {/* BOT's signal to the crane */}
      <g
        className="bp-fade"
        style={t(2300)}
        fill="none"
        stroke={SIGNAL}
        strokeWidth="2.6"
        strokeLinecap="round"
      >
        <g className="signal" style={t(2400)}>
          <path d="M78 640 a18 18 0 0 1 16 -16" />
          <path d="M80 652 a32 32 0 0 1 28 -28" />
          <path d="M82 664 a46 46 0 0 1 40 -40" />
        </g>
      </g>
    </svg>
  );
}

/** 01 — Cover. A blueprint, not a render: BOT builds ideas one level at a time, and the crowning level is yours. */
export default function S1Cover() {
  return (
    <div className="absolute inset-0 flex">
      {/* Left: wordmark */}
      <div className="grid-paper relative z-10 flex h-full w-[860px] shrink-0 flex-col px-[88px] pb-[64px] pt-[72px]">
        <h1
          className="display mt-[56px] text-cobalt"
          style={{ fontSize: 340, lineHeight: 0.8 }}
        >
          BOT
        </h1>
        <div
          className="display mt-[10px] whitespace-nowrap text-ink"
          style={{ fontSize: 122, lineHeight: 0.92 }}
        >
          The Builder
        </div>

        <div className="display mt-[42px] flex gap-[22px] text-[58px] tracking-tight">
          <span>Borrow.</span>
          <span>Blend.</span>
          <span className="bg-signal px-3 text-ink">Build.</span>
        </div>
        <p className="serif mt-[28px] max-w-[640px] border-l-[5px] border-cobalt pl-5 text-[42px] leading-[1.16] text-ink">
          Reimagining architectural creativity through human–AI collaboration.
        </p>

        <div className="mt-auto space-y-3">
          <div className="flex items-center gap-4">
            <Tag>{MODULE.group}</Tag>
            <span className="text-[22px] font-medium text-ink">
              {TEAM.join(" · ")}
            </span>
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
        <Elevation />
      </div>

      {/* BOT on site, directing the crane */}
      <div
        className="bp-fade absolute bottom-[198px] left-[756px] z-20"
        style={{ animationDelay: "300ms" }}
      >
        <BotMascot
          tools
          className="h-[236px] w-auto drop-shadow-[0_12px_22px_rgba(0,0,0,0.3)]"
        />
      </div>
    </div>
  );
}
