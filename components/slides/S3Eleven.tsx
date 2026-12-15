import { IMG } from "@/lib/assets";
import { Arrow, Level } from "../ui";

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

function StageHead({
  n,
  label,
  sub,
}: {
  n: string;
  label: string;
  sub: string;
}) {
  return (
    <div className="flex items-end gap-4 border-b-[5px] border-ink pb-3">
      <span className="display text-[156px] leading-[0.76] text-cobalt">
        {n}
      </span>
      <span className="pb-1">
        <span className="display block text-[38px] leading-none">{label}</span>
        {sub && (
          <span className="mono mt-2 block whitespace-pre-line text-[15px] font-semibold leading-snug tracking-wide text-ink-2">
            {sub}
          </span>
        )}
      </span>
    </div>
  );
}

function Join() {
  return (
    <div className="flex w-[54px] shrink-0 justify-center pt-[62px]">
      <Arrow className="h-[30px] w-[50px]" color="#e2402a" width={4} />
    </div>
  );
}

/** 03 — Divergence to convergence: 11 → 5 → 4 lenses → 1. */
export default function S3Eleven() {
  return (
    <div className="grid-paper absolute inset-0 px-[88px] pt-[60px]">
      <Level n={2} label="Preliminary exploration" />
      <h2 className="display mt-[22px] text-[100px] text-ink">
        It started with <span className="text-cobalt">eleven ideas.</span>
      </h2>

      <div className="mt-[40px] flex items-start">
        {/* 11 — diverge */}
        <div className="w-[420px] shrink-0">
          <StageHead
            n="11"
            label="Domains"
            sub={"Divergent thinking\nDefer judgement"}
          />
          <div className="mt-5 flex flex-wrap gap-[9px]">
            {ELEVEN.map((d) => (
              <span
                key={d}
                className={`border-2 px-3 py-[2px] text-[22px] font-medium ${d === "Architecture" ? "border-cobalt bg-cobalt text-white" : "border-ink bg-sheet"}`}
              >
                {d}
              </span>
            ))}
          </div>
          <div className="mt-7 flex items-start gap-5">
            <div className="tape relative w-[236px] shrink-0 rotate-[-1.5deg] bg-white p-[7px] shadow-[0_10px_24px_-12px_rgb(0_0_0/0.45)]">
              <img
                src={IMG.whiteboard}
                alt="Our brainstorming whiteboard: ideas, shortlist and 'systems thinking to converge'"
                className="block w-full"
              />
              <div className="mono mt-1 text-[12px] text-ink-3">
                Our whiteboard
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="serif text-[27px] leading-[1.05] text-ink">
                “Goals as hypotheses”
              </div>
              <div className="mt-2 text-[17px] leading-snug text-ink-2">
                We let our project direction emerge rather than deciding it
                upfront.
              </div>
              <div className="mono mt-2 text-[13px] text-ink-3">
                March (1971)
              </div>
            </div>
          </div>
        </div>

        <Join />

        {/* 5 — shortlist, unranked */}
        <div className="w-[292px] shrink-0">
          <StageHead n="5" label="Shortlisted" sub="Convergent thinking" />
          <div className="mt-6 flex flex-col items-start gap-y-3">
            {SHORTLIST.map((d, i) => (
              <span
                key={d}
                className={`display px-2 text-[44px] leading-[1.05] ${d === "Architecture" ? "bg-cobalt text-white" : "border-2 border-ink bg-sheet text-ink"}`}
                style={{
                  transform: `rotate(${[-2, 1.5, -1, 2, -1.5][i]}deg)`,
                  marginLeft: [0, 34, 6, 22, 44][i],
                }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>

        <Join />

        {/* 4 lenses — assess */}
        <div className="w-[530px] shrink-0">
          <StageHead
            n="4"
            label="Assessment lenses"
            sub="IDEO’s three + our own"
          />
          <table
            className="mt-4 w-full border-separate"
            style={{ borderSpacing: "5px 6px" }}
          >
            <thead>
              <tr>
                <th />
                {LENSES.map((l, i) => (
                  <th
                    key={l}
                    className={`h-[60px] w-[98px] px-1 align-middle text-[16px] font-semibold leading-[1.1] ${i === 3 ? "bg-signal text-ink" : "bg-[#e7e3d6] text-ink-2"}`}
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
                    className={`pr-2 text-right text-[22px] font-semibold ${row.d === "Architecture" ? "text-cobalt" : "text-ink"}`}
                  >
                    {row.d}
                  </td>
                  {row.r.map((r, i) => (
                    <td
                      key={i}
                      className="mono h-[46px] text-center text-[17px] font-semibold uppercase"
                      style={{
                        background: CELL[r].bg,
                        color: CELL[r].fg,
                        outline: i === 3 ? "4px solid #f1cf54" : "none",
                        outlineOffset: 0,
                      }}
                    >
                      {CELL[r].t}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 border-l-[6px] border-signal pl-3 text-[19px] leading-snug text-ink-2">
            <b className="text-ink">Creative Opportunity</b>: our additional
            lens, assessing the scope for unconventional ideation and human–AI
            creative exploration.
          </div>
          <div className="mono mt-2 text-[13px] text-ink-3">
            Preliminary qualitative assessment by the team.
          </div>
        </div>

        <Join />

        {/* 1 — selected */}
        <div className="min-w-0 flex-1">
          <StageHead n="1" label="Domain selected" sub="" />
          <div className="mt-5 bg-cobalt px-5 py-4 text-white shadow-[0_20px_40px_-20px_rgb(23_37_143/0.7)]">
            <div className="display text-[58px] leading-none">Architecture</div>
            <div className="mono mt-1 text-[14px] font-semibold text-signal">
              High on all four lenses
            </div>
          </div>

          <div className="mt-5 border-2 border-dashed border-ink-3 px-4 py-3">
            <div className="display text-[25px] leading-none text-ink-3">
              Gaming · the familiar choice
            </div>
            <div className="mt-2 text-[17px] leading-snug text-ink-2">
              Existing team expertise, but generative AI was already established
              in game ideation and prototyping.
            </div>
          </div>
          <div className="mt-3 border-l-[6px] border-cobalt bg-cobalt-50 px-4 py-3">
            <div className="display text-[25px] leading-none text-cobalt">
              Architecture · the exploratory choice
            </div>
            <div className="mt-2 text-[17px] leading-snug text-ink">
              Beyond our existing expertise, with greater perceived opportunity
              for AI-assisted creativity.
            </div>
          </div>
          <div className="mono mt-2 whitespace-nowrap text-[12px] text-ink-3">
            Exploration vs. exploitation · March (1991)
          </div>
        </div>
      </div>

      <div className="absolute inset-x-[88px] bottom-[48px] flex items-center gap-5 bg-signal px-7 py-4">
        <span className="mono shrink-0 bg-ink px-3 py-1 text-[15px] text-white">
          Takeaway
        </span>
        <span className="text-[32px] font-semibold leading-tight text-ink">
          We chose architecture for its creative potential, not simply our
          existing expertise.
        </span>
      </div>
    </div>
  );
}
