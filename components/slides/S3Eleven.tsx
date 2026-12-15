import type { ReactNode } from "react";
import { IMG } from "@/lib/assets";

// Read from the whiteboard (report Appendix A1).
const ELEVEN = [
  "Gaming",
  "Clothing",
  "Toys",
  "Robot",
  "Marketing",
  "Story writing",
  "Architecture",
  "Drones",
  "Weapons",
  "Travel planning",
  "Recipes",
];
// Shown as an unordered cluster: the shortlist was not a ranking.
const SHORTLIST = ["Weapons", "Gaming", "Architecture", "Recipes", "Clothing"];

// Report Table 1 / Appendix B1.
type R = "H" | "M" | "L";
const LENSES = [
  "Desirability",
  "Feasibility",
  "Viability",
  "Creative opportunity",
];
const MATRIX: { d: string; r: [R, R, R, R] }[] = [
  { d: "Architecture", r: ["H", "H", "H", "H"] },
  { d: "Gaming", r: ["H", "H", "M", "M"] },
  { d: "Clothing", r: ["H", "M", "M", "M"] },
  { d: "Recipes", r: ["M", "H", "L", "M"] },
  { d: "Weapons", r: ["L", "L", "L", "L"] },
];
const CELL: Record<R, { bg: string; fg: string; t: string }> = {
  H: { bg: "#293fd5", fg: "#fff", t: "High" },
  M: { bg: "#cbd1f7", fg: "#17258f", t: "Med" },
  L: { bg: "#ece8de", fg: "#6b6c76", t: "Low" },
};

/* Grid: four stages with equal gutters. The headers are interlocking chevrons, so the progression itself is the arrow. */
const COLS = [372, 262, 528, 402];
const GUTTER = 60;
const HEAD_H = 124;
const NOTCH = 34;
const GAP = 10;
const SHADES = [
  { bg: "#e4e0d2", num: "#293fd5", label: "#1c1d24" },
  { bg: "#cbd1f7", num: "#293fd5", label: "#17258f" },
  { bg: "#a7b1f0", num: "#17258f", label: "#1c1d24" },
  { bg: "#293fd5", num: "#f1cf54", label: "#ffffff" },
];

function chevron(i: number) {
  const tip =
    i < 3
      ? `calc(100% - ${NOTCH}px) 0, 100% 50%, calc(100% - ${NOTCH}px) 100%`
      : "100% 0, 100% 100%";
  const tail = i > 0 ? `, ${NOTCH}px 50%` : "";
  return `polygon(0 0, ${tip}, 0 100%${tail})`;
}

function Stage({
  i,
  w,
  n,
  label,
  tag,
  children,
}: {
  i: number;
  w: number;
  n: string;
  label: string;
  tag: string;
  children: ReactNode;
}) {
  const c = SHADES[i];
  const headW = i < 3 ? w + GUTTER + NOTCH - GAP : w;
  return (
    <div className="shrink-0" style={{ width: w }}>
      <div
        className="relative z-10 flex items-center gap-4"
        style={{
          width: headW,
          height: HEAD_H,
          background: c.bg,
          clipPath: chevron(i),
          paddingLeft: i === 0 ? 24 : NOTCH + 18,
        }}
      >
        <span
          className="display text-[108px] leading-none"
          style={{ color: c.num }}
        >
          {n}
        </span>
        <span
          className="display text-[34px] leading-[0.95]"
          style={{ color: c.label }}
        >
          {label}
        </span>
      </div>
      <div className="mono mt-5 inline-block bg-cobalt-50 px-2 py-[3px] text-[14px] font-semibold uppercase tracking-[0.08em] text-navy">
        {tag}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Gutter() {
  return <div className="shrink-0" style={{ width: GUTTER }} />;
}

function Chip({
  children,
  on = false,
  big = false,
}: {
  children: ReactNode;
  on?: boolean;
  big?: boolean;
}) {
  return (
    <span
      className={`inline-block border-2 px-3 font-medium ${big ? "py-[6px] text-[28px]" : "py-[2px] text-[20px]"} ${on ? "border-cobalt bg-cobalt text-white" : "border-ink bg-sheet text-ink"}`}
    >
      {children}
    </span>
  );
}

/** 03 — Divergence to convergence: 11 → 5 → 4 lenses → 1. */
export default function S3Eleven() {
  return (
    <div className="grid-paper absolute inset-0 px-[88px] pt-[76px]">
      <h2 className="display text-[100px] leading-none text-ink">
        It started with <span className="text-cobalt">eleven ideas.</span>
      </h2>

      <div className="mt-[68px] flex items-start">
        {/* 11 */}
        <Stage
          i={0}
          w={COLS[0]}
          n="11"
          label="Domains"
          tag="Divergent thinking · defer judgement"
        >
          <div className="flex flex-wrap gap-[8px]">
            {ELEVEN.map((d) => (
              <Chip key={d} on={d === "Architecture"}>
                {d}
              </Chip>
            ))}
          </div>
          <img
            src={IMG.whiteboard}
            alt="Our brainstorming whiteboard"
            className="mt-5 block h-[150px] w-full border-[5px] border-white object-cover shadow-[0_8px_18px_-8px_rgb(0_0_0/0.45)]"
            style={{ objectPosition: "50% 40%" }}
          />
          <div className="mt-4 flex items-baseline gap-3">
            <span className="serif text-[26px] leading-none text-ink">
              “Goals as hypotheses”
            </span>
            <span className="mono text-[12px] text-ink-3">March (1971)</span>
          </div>
          <div className="mt-[6px] text-[17px] leading-snug text-ink-2">
            We let our direction emerge rather than deciding it upfront.
          </div>
        </Stage>

        <Gutter />

        {/* 5 */}
        <Stage
          i={1}
          w={COLS[1]}
          n="5"
          label="Shortlisted"
          tag="Convergent thinking"
        >
          <div className="flex flex-wrap gap-[12px]">
            {SHORTLIST.map((d) => (
              <Chip key={d} big on={d === "Architecture"}>
                {d}
              </Chip>
            ))}
          </div>
        </Stage>

        <Gutter />

        {/* 4 */}
        <Stage
          i={2}
          w={COLS[2]}
          n="4"
          label="Assessment lenses"
          tag="IDEO’s three + our own"
        >
          <table
            className="w-full border-separate"
            style={{ borderSpacing: "4px 5px", margin: "-5px -4px" }}
          >
            <thead>
              <tr>
                <th />
                {LENSES.map((l, i) => (
                  <th
                    key={l}
                    className={`h-[52px] w-[94px] px-1 align-middle text-[15px] font-semibold leading-[1.1] ${i === 3 ? "bg-signal text-ink" : "bg-[#e7e3d6] text-ink-2"}`}
                  >
                    {l}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MATRIX.map((row) => (
                <tr key={row.d}>
                  <td
                    className={`pr-2 text-right text-[20px] font-semibold ${row.d === "Architecture" ? "text-cobalt" : "text-ink"}`}
                  >
                    {row.d}
                  </td>
                  {row.r.map((r, i) => (
                    <td
                      key={i}
                      className="mono h-[42px] text-center text-[16px] font-semibold uppercase"
                      style={{
                        background: CELL[r].bg,
                        color: CELL[r].fg,
                        boxShadow:
                          i === 3 ? "inset 0 0 0 3px #f1cf54" : undefined,
                      }}
                    >
                      {CELL[r].t}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 border-l-[6px] border-signal pl-3 text-[17px] leading-snug text-ink-2">
            <b className="text-ink">Creative Opportunity</b>: our own lens,
            assessing the scope for unconventional ideation and human–AI
            creative exploration.
          </div>
          <div className="mono mt-2 text-[12px] text-ink-3">
            Preliminary qualitative assessment by the team.
          </div>
        </Stage>

        <Gutter />

        {/* 1 */}
        <Stage
          i={3}
          w={COLS[3]}
          n="1"
          label="Domain selected"
          tag="Exploration vs exploitation"
        >
          <div className="bg-cobalt px-5 pb-4 pt-3 text-white shadow-[0_18px_36px_-18px_rgb(23_37_143/0.7)]">
            <div className="display text-[60px] leading-none">Architecture</div>
            <div className="mono mt-1 text-[14px] font-semibold text-signal">
              High on all four lenses
            </div>
          </div>
          <div className="mt-5 grid grid-cols-[150px_1fr] gap-x-4 gap-y-5">
            <div>
              <div className="mono text-[12px] font-semibold uppercase tracking-wider text-ink-3">
                Familiar
              </div>
              <div className="display text-[27px] leading-none text-ink-3">
                Gaming
              </div>
            </div>
            <div className="text-[16px] leading-snug text-ink-2">
              Existing team expertise, but generative AI was already established
              in game ideation and prototyping.
            </div>
            <div>
              <div className="mono text-[12px] font-semibold uppercase tracking-wider text-cobalt">
                Exploratory
              </div>
              <div className="display text-[27px] leading-none text-cobalt">
                Architecture
              </div>
            </div>
            <div className="text-[16px] font-medium leading-snug text-ink">
              Beyond our existing expertise, with greater perceived opportunity
              for AI-assisted creativity.
            </div>
          </div>
          <div className="mono mt-4 text-[12px] text-ink-3">March (1991)</div>
        </Stage>
      </div>

      {/* Takeaway, leading into the practitioner interview */}
      <div className="absolute inset-x-[88px] bottom-[48px] flex items-stretch">
        <div className="flex flex-1 items-center gap-5 bg-signal px-7 py-4">
          <span className="mono shrink-0 bg-ink px-3 py-1 text-[15px] text-white">
            Takeaway
          </span>
          <span className="text-[28px] font-semibold leading-tight text-ink">
            We chose architecture for its creative potential, not simply our
            existing expertise.
          </span>
        </div>
        <div className="flex w-[560px] shrink-0 items-center gap-4 bg-ink px-7 py-4 text-white">
          <span className="text-[23px] leading-snug">
            <span className="serif italic text-signal">But</span> we went one
            step further: we engaged a practising architect to validate it.
          </span>
          <svg
            viewBox="0 0 40 20"
            className="h-[22px] w-[40px] shrink-0"
            aria-hidden="true"
          >
            <path
              d="M2 10 H34 M26 3 L35 10 L26 17"
              fill="none"
              stroke="#f1cf54"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
