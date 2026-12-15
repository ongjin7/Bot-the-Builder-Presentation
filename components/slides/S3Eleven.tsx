import { IMG } from "@/lib/assets";
import { Arrow, Fig, Level, Rv } from "../ui";

// Read from the whiteboard (report Appendix A1).
const ELEVEN = ["Gaming", "Clothing", "Toys", "Robot", "Marketing", "Story writing", "Architecture", "Drones", "Weapons", "Travel planning", "Recipes"];
const SHORTLIST = ["Weapons", "Gaming", "Architecture", "Recipes", "Clothing"];

// Report Table 1 / Appendix B1, ranked.
type R = "H" | "M" | "L";
const LENSES = ["Desirability", "Feasibility", "Viability", "Creative opportunity"];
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
  L: { bg: "#ece8de", fg: "#7b7c86", t: "Low" },
};

function StageHead({ n, label, sub }: { n: string; label: string; sub: string }) {
  return (
    <div className="flex items-end gap-4 border-b-[5px] border-ink pb-3">
      <span className="display text-[136px] leading-[0.78] text-cobalt">{n}</span>
      <span className="pb-1">
        <span className="display block text-[40px] leading-none">{label}</span>
        <span className="mono mt-1 block text-[16px] text-ink-3">{sub}</span>
      </span>
    </div>
  );
}

function Join({ step, at }: { step: number; at: number }) {
  return (
    <Rv step={step} at={at} from="fade" className="flex w-[54px] shrink-0 items-center justify-center pt-[50px]">
      <Arrow className="h-[26px] w-[48px]" color="#e2402a" width={3.5} />
    </Rv>
  );
}

/** 03 — Divergence to convergence: 11 → 5 → 4 lenses → 1. */
export default function S3Eleven({ step }: { step: number }) {
  return (
    <div className="grid-paper absolute inset-0 px-[88px] pt-[64px]">
      <div className="flex items-start justify-between">
        <div>
          <Level n={2} label="Preliminary exploration" />
          <h2 className="display mt-[26px] text-[104px] text-ink">
            It started with <span className="text-cobalt">eleven ideas.</span>
          </h2>
        </div>
      </div>

      <div className="mt-[52px] flex items-start">
        {/* 11 — diverge */}
        <Rv step={step} at={0} className="w-[520px] shrink-0">
          <StageHead n="11" label="Domains" sub="Diverge · judgement suspended" />
          <div className="mt-5 flex flex-wrap gap-[10px]">
            {ELEVEN.map((d) => (
              <span
                key={d}
                className={`border-2 px-3 py-[3px] text-[24px] font-medium transition-colors duration-500 ${d === "Architecture" && step >= 3 ? "border-cobalt bg-cobalt text-white" : "border-ink bg-sheet"}`}
              >
                {d}
              </span>
            ))}
          </div>
          <div className="mt-7 flex items-start gap-6">
            <div className="tape relative w-[290px] shrink-0 rotate-[-1.5deg] bg-white p-[8px] shadow-[0_10px_24px_-12px_rgb(0_0_0/0.45)]">
              <img src={IMG.whiteboard} alt="Our brainstorming whiteboard: ideas, shortlist and 'systems thinking to converge'" className="block w-full" />
              <Fig className="mt-1 !text-[12px]">Our whiteboard · report App. A</Fig>
            </div>
            <div className="pt-2">
              <div className="serif text-[30px] leading-[1.1] text-ink">“Goals as hypotheses.”</div>
              <div className="mono mt-3 text-[15px] leading-snug text-ink-3">March · Technology of Foolishness</div>
            </div>
          </div>
        </Rv>

        <Join step={step} at={1} />

        {/* 5 — shortlist */}
        <Rv step={step} at={1} className="w-[250px] shrink-0">
          <StageHead n="5" label="Shortlist" sub="Reflect alone, reconvene" />
          <ul className="mt-5 space-y-[14px]">
            {SHORTLIST.map((d) => (
              <li key={d} className={`display text-[52px] leading-none transition-colors duration-500 ${d === "Architecture" && step >= 3 ? "text-cobalt" : ""}`}>
                {d}
              </li>
            ))}
          </ul>
        </Rv>

        <Join step={step} at={2} />

        {/* 4 lenses — converge */}
        <Rv step={step} at={2} className="w-[500px] shrink-0">
          <StageHead n="4" label="Lenses" sub="IDEO’s three + our fourth" />
          <table className="mt-5 w-full border-separate" style={{ borderSpacing: 5 }}>
            <thead>
              <tr>
                <th />
                {LENSES.map((l, i) => (
                  <th
                    key={l}
                    className={`mono h-[64px] w-[84px] align-bottom text-[13px] font-semibold leading-tight ${i === 3 ? "bg-signal px-1 py-1 text-ink" : "text-ink-2"}`}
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
                    className={`pr-2 text-right text-[23px] font-semibold transition-colors duration-500 ${row.d === "Architecture" && step >= 3 ? "text-cobalt" : "text-ink"}`}
                  >
                    {row.d}
                  </td>
                  {row.r.map((r, i) => (
                    <td
                      key={i}
                      className="mono h-[52px] text-center text-[15px] font-semibold transition-all duration-500"
                      style={{
                        background: CELL[r].bg,
                        color: CELL[r].fg,
                        outline: row.d === "Architecture" && step >= 3 ? "3px solid #f1cf54" : "none",
                      }}
                    >
                      {CELL[r].t}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 text-[20px] leading-snug text-ink-2">
            <b className="text-ink">Creative opportunity</b> is our addition, drawing on Creative Problem Solving: does the domain leave room to augment creativity?
          </div>
        </Rv>

        <Join step={step} at={3} />

        {/* 1 — selected */}
        <Rv step={step} at={3} from="scale" className="w-[300px] shrink-0">
          <StageHead n="1" label="Domain" sub="Selected" />
          <div className="mt-5 bg-cobalt px-5 py-5 text-white shadow-[0_20px_40px_-20px_rgb(23_37_143/0.7)]">
            <div className="display text-[50px] leading-none">Architecture</div>
            <div className="mono mt-2 text-[14px] text-signal">High on all four lenses</div>
          </div>
          <p className="mt-5 text-[22px] leading-snug text-ink-2">
            <b className="text-ink">Gaming</b> was the comfortable choice: a former game designer on the team, but AI is already common there.
          </p>
          <p className="mt-3 text-[22px] leading-snug text-ink-2">
            <b className="text-ink">Architecture</b> was the exploratory one (March, 1991), with more room for AI to augment creativity.
          </p>
        </Rv>
      </div>

      <Rv step={step} at={3} from="fade" delay={250} className="absolute inset-x-[88px] bottom-[52px]">
        <div className="flex items-center gap-5 bg-signal px-7 py-4">
          <span className="mono shrink-0 bg-ink px-3 py-1 text-[15px] text-white">Takeaway</span>
          <span className="text-[28px] font-semibold leading-tight text-ink">
            Architecture was the outcome of deliberate exploration and convergence, not an idea we picked arbitrarily.
          </span>
        </div>
      </Rv>
    </div>
  );
}
