import type { CSSProperties } from "react";
import { IMG } from "@/lib/assets";
import { BotMascot } from "../ui";

/*
 * 03 — 11 → 5 → 4 → 1, told as a sketchbook spread.
 * One CSS grid holds everything: the four numbers share a row, a single blueprint dimension line runs
 * beneath the first three stages and ends at the reveal panel, and each stage's content sits in the
 * same column below. No free-floating connectors.
 */
const at = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

// Read from the whiteboard (report Appendix A1).
const ELEVEN: { d: string; c: string; r: number }[] = [
  { d: "Gaming", c: "#fbf1c9", r: -3 },
  { d: "Clothing", c: "#ffffff", r: 2 },
  { d: "Toys", c: "#cbd1f7", r: -1 },
  { d: "Robot", c: "#fbf1c9", r: 3 },
  { d: "Marketing", c: "#ffffff", r: -2 },
  { d: "Story writing", c: "#cbd1f7", r: 1.5 },
  { d: "Architecture", c: "#293fd5", r: -2.5 },
  { d: "Drones", c: "#ffffff", r: 2 },
  { d: "Weapons", c: "#fbf1c9", r: -1.5 },
  { d: "Travel planning", c: "#ffffff", r: 1 },
  { d: "Recipes", c: "#cbd1f7", r: -2 },
];

// Shortlist, scattered so it reads as a set, not a ranking.
const FIVE = [
  { d: "Weapons", size: 46, x: 14, r: -3 },
  { d: "Gaming", size: 52, x: 70, r: 2 },
  { d: "Architecture", size: 42, x: 0, r: -1.5, hero: true },
  { d: "Recipes", size: 46, x: 48, r: 2.5 },
  { d: "Clothing", size: 48, x: 16, r: -2 },
];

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

/* Grid columns: playground · shortlist · lenses · reveal */
const COLS = "372px 250px 528px 1fr";

function Head({
  n,
  name,
  tag,
  delay,
}: {
  n: string;
  name: string;
  tag: string;
  delay: number;
}) {
  return (
    <div className="rise flex items-end gap-4" style={at(delay)}>
      <span className="display text-[176px] leading-[0.74] text-cobalt">
        {n}
      </span>
      <span className="pb-[6px]">
        <span className="hand block text-[34px] leading-none text-ink">
          {name}
        </span>
        <span className="mono mt-2 block min-h-[36px] text-[13px] font-semibold uppercase leading-snug tracking-[0.1em] text-ink-3">
          {tag}
        </span>
      </span>
    </div>
  );
}

/** Small elevation of the BOT building: arcade, fins, bracing, yellow crown. */
function MiniElevation() {
  const arches = [0, 1, 2, 3, 4].map(
    (k) => `M${66 + k * 52} 196 V168 a17 17 0 0 1 34 0 V196`,
  );
  const fins = Array.from({ length: 15 }, (_, k) => `M${66 + k * 18} 122 V146`);
  return (
    <svg
      viewBox="0 0 400 210"
      className="block h-[170px] w-full"
      aria-hidden="true"
    >
      <g fill="none" stroke="#fff" strokeLinejoin="round" strokeLinecap="round">
        <path d="M10 200 H390" strokeWidth="2.5" />
        <path d="M56 200 V152 H334 V200" strokeWidth="2.5" />
        {arches.map((d) => (
          <path key={d} d={d} strokeWidth="1.6" />
        ))}
        <path d="M50 152 H340" strokeWidth="4" />
        <path d="M56 152 V112 H334 V152" strokeWidth="2.5" />
        {fins.map((d) => (
          <path
            key={d}
            d={d}
            stroke="rgb(255 255 255 / 0.55)"
            strokeWidth="1.2"
          />
        ))}
        <path d="M50 112 H340" strokeWidth="4" />
        <path d="M56 112 V72 H334 V112" strokeWidth="2.5" />
        <path
          d="M56 112 L149 72 M149 112 L56 72 M149 112 L242 72 M242 112 L149 72 M242 112 L334 72 M334 112 L242 72"
          strokeWidth="1.5"
        />
        <path d="M50 72 H340" strokeWidth="5" />
      </g>
      <path
        d="M62 72 V46 L108 26 L154 46 L200 26 L246 46 L292 26 L328 44 V72 Z"
        fill="#f1cf54"
        stroke="#1c1d24"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function S3Eleven() {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden px-[88px] pt-[60px]">
      <h2 className="display text-[96px] leading-none text-ink">
        It started with <span className="text-cobalt">eleven ideas.</span>
      </h2>

      <div
        className="mt-[40px] grid gap-x-[40px]"
        style={{
          gridTemplateColumns: COLS,
          gridTemplateRows: "auto 44px auto",
        }}
      >
        {/* Row 1: the four numbers */}
        <Head
          n="11"
          name="The playground"
          tag="Divergent thinking · defer judgement"
          delay={0}
        />
        <Head
          n="5"
          name="The shortlist"
          tag="Convergent thinking"
          delay={250}
        />
        {/* The four lenses: the method between five and one, set as an evaluation sheet rather than a stage number */}
        <div className="rise flex items-end" style={at(500)}>
          <div className="w-full border-2 border-ink bg-sheet px-5 pb-3 pt-2 shadow-[6px_6px_0_#1c1d24]">
            <div className="flex items-center justify-between">
              <span className="mono text-[12px] font-semibold uppercase tracking-[0.2em] text-ink-3">
                Evaluation sheet
              </span>
            </div>
            <div className="display mt-1 text-[54px] leading-[0.95] text-ink">
              The four <span className="text-cobalt">lenses</span>
            </div>
            <div className="hand text-[26px] leading-none text-ink-2">
              Assessing our five shortlisted domains
            </div>
          </div>
        </div>

        {/* Column 4: the reveal, spanning every row */}
        <div
          className="rise relative row-span-3 flex flex-col bg-cobalt px-8 pb-7 pt-6 text-white shadow-[12px_12px_0_#1c1d24]"
          style={{ ...at(800), gridColumn: 4, gridRow: "1 / span 3" }}
        >
          <div className="grid-cobalt pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative flex items-end gap-4">
            <span className="display text-[176px] leading-[0.74] text-signal">
              1
            </span>
            <span className="pb-[6px]">
              <span className="hand block text-[34px] leading-none text-white">
                The reveal
              </span>
              <span className="mono mt-2 block min-h-[36px] text-[13px] font-semibold uppercase leading-snug tracking-[0.1em] text-white/70">
                Exploration vs exploitation
              </span>
            </span>
          </div>
          <div className="relative mt-5">
            <MiniElevation />
          </div>
          <div className="display relative mt-2 text-[76px] leading-[0.9]">
            Architecture
          </div>
          <div className="mono relative mt-1 text-[14px] font-semibold uppercase tracking-[0.12em] text-signal">
            High on all four lenses
          </div>

          <div className="relative mt-auto space-y-4 pt-5">
            <div className="border-l-[4px] border-white/35 pl-4">
              <div className="display text-[24px] leading-none text-white/60">
                Gaming · the familiar choice
              </div>
              <div className="mt-1 text-[16px] leading-snug text-white/70">
                Existing team expertise, but generative AI was already
                established in game ideation and prototyping.
              </div>
            </div>
            <div className="border-l-[4px] border-signal pl-4">
              <div className="display text-[24px] leading-none text-signal">
                Architecture · the exploratory choice
              </div>
              <div className="mt-1 text-[16px] font-medium leading-snug text-white">
                Beyond our existing expertise, with greater perceived
                opportunity for AI-assisted creativity.
              </div>
            </div>
            <div className="mono text-[12px] text-white/55">March (1991)</div>
          </div>
        </div>

        {/* Row 2: one dimension line across the first three stages, ending at the reveal */}
        <div
          className="relative col-span-3 grid items-center gap-x-[40px]"
          style={{ gridTemplateColumns: "372px 250px 528px", marginRight: -40 }}
        >
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative h-full">
              <span
                className={`absolute left-0 right-[-40px] top-1/2 h-0 border-t-2 border-ink ${i === 2 ? "border-dashed" : ""}`}
              />
              {i < 2 && (
                <>
                  <span className="absolute left-0 top-1/2 block h-[22px] w-[2px] -translate-y-1/2 rotate-45 bg-ink" />
                  <span className="absolute left-0 top-1/2 block h-[30px] w-[2px] -translate-y-1/2 bg-ink" />
                </>
              )}
            </div>
          ))}
          <span className="absolute right-0 top-1/2 block h-[12px] w-[12px] -translate-y-1/2 translate-x-1/2 rounded-full bg-cobalt" />
        </div>

        {/* Row 3, col 1: the playground */}
        <div className="rise" style={at(100)}>
          <div className="flex flex-wrap gap-x-[10px] gap-y-[12px]">
            {ELEVEN.map((x) => (
              <span
                key={x.d}
                className={`px-3 py-[7px] text-[19px] font-semibold shadow-[0_6px_12px_-8px_rgb(0_0_0/0.5)] ${x.d === "Architecture" ? "text-white" : "text-ink"}`}
                style={{ background: x.c, transform: `rotate(${x.r}deg)` }}
              >
                {x.d}
              </span>
            ))}
          </div>
          <div className="tape relative mt-7 rotate-[-1.5deg] bg-white p-[6px] shadow-[0_12px_24px_-12px_rgb(0_0_0/0.45)]">
            <img
              src={IMG.whiteboard}
              alt="Our brainstorming whiteboard"
              className="block h-[148px] w-full object-cover"
              style={{ objectPosition: "50% 40%" }}
            />
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="serif text-[27px] italic leading-none text-ink">
              “Goals as hypotheses”
            </span>
            <span className="mono text-[12px] text-ink-3">March (1971)</span>
          </div>
          <div className="mt-[6px] text-[18px] leading-snug text-ink-2">
            We allowed our direction to emerge rather than deciding it upfront.
          </div>
        </div>

        {/* Row 3, col 2: the shortlist, set as type */}
        <div className="rise relative" style={at(350)}>
          {FIVE.map((f) => (
            <div
              key={f.d}
              className={`display mb-[10px] whitespace-nowrap leading-[1.05] ${f.hero ? "text-cobalt" : "text-ink"}`}
              style={{
                fontSize: f.size,
                marginLeft: f.x,
                transform: `rotate(${f.r}deg)`,
                transformOrigin: "left center",
              }}
            >
              {f.hero ? <span className="bg-signal px-2">{f.d}</span> : f.d}
            </div>
          ))}
          <div className="hand mt-4 text-[26px] leading-tight text-ink-3">
            five worth testing, in no particular order
          </div>
        </div>

        {/* Row 3, col 3: the lenses */}
        <div className="rise" style={at(600)}>
          <table
            className="w-full border-separate"
            style={{ borderSpacing: "6px 6px", margin: "0 -6px" }}
          >
            <thead>
              <tr>
                <th />
                <th
                  colSpan={3}
                  className="mono h-[24px] border-x-2 border-t-2 border-ink-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3"
                >
                  IDEO’s three
                </th>
                <th className="mono h-[24px] border-x-2 border-t-2 border-signal text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
                  Ours
                </th>
              </tr>
              <tr>
                <th className="w-[124px]" />
                {LENSES.map((l, i) => (
                  <th
                    key={l}
                    className={`h-[54px] px-1 align-middle text-[16px] font-semibold leading-[1.1] ${i === 3 ? "bg-signal text-ink" : "bg-[#e4e0d2] text-ink-2"}`}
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
                    className={`pr-1 text-right text-[21px] font-semibold ${row.d === "Architecture" ? "text-cobalt" : "text-ink"}`}
                  >
                    {row.d}
                  </td>
                  {row.r.map((r, i) => (
                    <td
                      key={i}
                      className="mono h-[48px] text-center text-[17px] font-semibold uppercase"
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
          <div className="mt-4 text-[18px] leading-snug text-ink-2">
            <span className="bg-signal px-1 font-semibold text-ink">
              Creative Opportunity
            </span>
            : our additional lens assessing the scope for unconventional
            ideation and human–AI creative exploration.
          </div>
          <div className="mono mt-2 text-[12px] text-ink-3">
            Preliminary qualitative assessment by the team.
          </div>
        </div>
      </div>

      {/* The decision, written in by hand */}
      <div
        className="rise absolute bottom-[40px] left-[88px] flex items-end gap-4"
        style={at(1200)}
      >
        <BotMascot tools className="h-[92px] w-auto" />
        <div className="hand whitespace-nowrap pb-1 text-[44px] leading-[1.05] text-cobalt">
          We chose architecture for its creative potential, not simply our
          existing expertise.
          <svg
            viewBox="0 0 600 14"
            preserveAspectRatio="none"
            className="mt-1 block h-[12px] w-full"
            aria-hidden="true"
          >
            <path
              d="M4 9 C 150 3, 380 13, 596 5"
              fill="none"
              stroke="#f1cf54"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
