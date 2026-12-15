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

/* Grid: four stages separated by three equal gutters, each holding one arrow. */
const COLS = [372, 262, 528, 402];
const GUTTER = 60;
const HEAD_H = 132;

function Stage({
  w,
  n,
  label,
  tag,
  children,
}: {
  w: number;
  n: string;
  label: string;
  tag: string;
  children: ReactNode;
}) {
  return (
    <div className="shrink-0" style={{ width: w }}>
      <div
        className="flex items-end gap-4 border-b-[5px] border-ink pb-3"
        style={{ height: HEAD_H }}
      >
        <span className="display text-[150px] leading-[0.74] text-cobalt">
          {n}
        </span>
        <span className="display pb-[2px] text-[36px] leading-none text-ink">
          {label}
        </span>
      </div>
      <div className="mono mt-4 inline-block bg-cobalt-50 px-2 py-[3px] text-[14px] font-semibold uppercase tracking-[0.08em] text-navy">
        {tag}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Gutter() {
  return (
    <div
      className="relative shrink-0"
      style={{ width: GUTTER, height: HEAD_H }}
    >
      <svg
        viewBox="0 0 40 20"
        className="absolute left-1/2 top-[58px] h-[22px] w-[40px] -translate-x-1/2"
        aria-hidden="true"
      >
        <path
          d="M2 10 H34 M26 3 L35 10 L26 17"
          fill="none"
          stroke="#e2402a"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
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

      <div className="mt-[52px] flex items-start">
        {/* 11 */}
        <Stage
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
        <Stage w={COLS[1]} n="5" label="Shortlisted" tag="Convergent thinking">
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
