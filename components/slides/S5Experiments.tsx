import { IMG } from "@/lib/assets";
import { Arrow, Fig, Level, Rv } from "../ui";

/** Experiment 01, report draft Appendix G1.4 (dashboard review, 12 Dec). Scale 1–5, participant self-assessment. */
const RESULTS = [
  { name: "Creative Blending", w: 4.13, wn: 2, ci: 4.0, cin: 2, base: false },
  { name: "TRIZ Separation", w: 4.0, wn: 2, ci: 4.17, cin: 3, base: false },
  { name: "Analogical Thinking", w: 3.88, wn: 2, ci: 3.5, cin: 2, base: false },
  { name: "Strong ordinary AI", w: 2.95, wn: 1, ci: 2.0, cin: 1, base: true },
];
const BAR = 340; // px for a score of 5

const FORWARD = [
  { learnt: "Blending scored highest overall (4.13)", into: "The Blender · Fuse it" },
  { learnt: "Analogy transfers working principles from distant domains", into: "Near / middle / far ingredients · Borrow it · Surprise me" },
  { learnt: "TRIZ: most interesting (4.67), least feasible (2.50)", into: "Not carried forward as a core engine" },
  { learnt: "In two recorded sessions, all 16 responses picked AI options", into: "My own idea · My twist · a record of who contributed what" },
];

function Band({ k, title }: { k: string; title: string }) {
  return (
    <div className="flex items-center gap-3 border-b-[4px] border-ink pb-2">
      <span className="display grid h-[40px] w-[40px] place-items-center bg-ink text-[28px] text-white">{k}</span>
      <span className="display text-[36px] leading-none">{title}</span>
    </div>
  );
}

/** 05 — Prototyping the idea and experimenting with creativity mechanisms. */
export default function S5Experiments({ step }: { step: number }) {
  return (
    <div className="grid-paper absolute inset-0 px-[88px] pt-[58px]">
      <Level n={4} label="Ideate · Experiment" />
      <h2 className="display mt-[20px] text-[76px] text-ink">
        Before building BOT, <span className="text-cobalt">we tested how it should think.</span>
      </h2>

      <div className="mt-[26px] flex gap-[44px]">
        {/* A — Make it tangible */}
        <Rv step={step} at={0} className="w-[410px] shrink-0">
          <Band k="A" title="Make it tangible" />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <figure>
              <img src={IMG.artefactJourney} alt="Early mock-up of the complete user journey" className="block h-[190px] w-full border border-line bg-white object-cover object-top" />
              <Fig className="mt-1">Journey mock-up</Fig>
            </figure>
            <figure>
              <img src={IMG.artefactValley} alt="Early concept board: The Forgotten Valley" className="block h-[190px] w-full border border-line bg-white object-cover object-left-top" />
              <Fig className="mt-1">Early concept board</Fig>
            </figure>
          </div>
          <ul className="mt-4 space-y-3 text-[21px] leading-snug text-ink-2">
            <li>
              <b className="text-ink">Walked a practising architect</b> through two showcase artefacts: feedback on the experience and on the inputs that matter (site plan, building type, height, users, style, surroundings).
            </li>
            <li>
              <b className="text-ink">Challenged it as a team</b>, then whiteboarded the architect’s journey: its function and its feel.
            </li>
          </ul>
        </Rv>

        {/* B — Experiment 01 */}
        <div className="w-[760px] shrink-0">
          <Rv step={step} at={1}>
            <Band k="B" title="Experiment 01 · which mechanism?" />
            <div className="mt-3 text-[19px] leading-snug text-ink-2">
              5 team members · 3 briefs (school, condominium, hotel) · each concept self-scored on originality, interestingness, usefulness, integrative depth and feasibility
            </div>

            <div className="relative mt-4">
              <div className="pointer-events-none absolute bottom-[24px] top-0" style={{ left: 236, width: BAR }}>
                {[0, 1, 2, 3, 4, 5].map((t) => (
                  <div key={t} className="absolute top-0 h-full border-l border-ink/10" style={{ left: (t / 5) * BAR }}>
                    <span className="mono absolute -bottom-[22px] -translate-x-1/2 text-[13px] text-ink-3">{t}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-[10px] pb-[28px]">
                {RESULTS.map((r, i) => (
                  <div key={r.name} className="flex h-[42px] items-center">
                    <div className={`w-[236px] shrink-0 pr-4 text-right text-[21px] font-semibold ${r.base ? "text-ink-3" : "text-ink"}`}>{r.name}</div>
                    <div className="relative h-full shrink-0" style={{ width: BAR }}>
                      <div
                        className={`absolute left-0 top-[6px] h-[30px] ${step >= 1 ? "grow-x" : ""}`}
                        style={{ width: (r.w / 5) * BAR, background: r.base ? "#a9aab2" : i === 0 ? "#17258f" : "#293fd5", animationDelay: `${i * 120}ms` }}
                      />
                      <div
                        className="absolute top-[10px] h-[22px] w-[22px] rotate-45 border-[3px] border-ink bg-signal"
                        style={{ left: (r.ci / 5) * BAR - 11 }}
                      />
                    </div>
                    <div className="w-[92px] shrink-0 pl-4 text-[23px] font-semibold tabular-nums">{r.w.toFixed(2)}</div>
                    <div className="shrink-0 text-[19px] tabular-nums text-ink-2">
                      ◆ {r.ci.toFixed(2)}
                      <span className="mono ml-2 text-[13px] text-ink-3">n={r.wn === r.cin ? r.wn : `${r.wn}/${r.cin}`}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
              <div className="mono mt-4 flex gap-6 text-[14px] text-ink-2">
                <span className="flex items-center gap-2">
                  <span className="block h-[14px] w-[26px] bg-cobalt" /> Weighted score
                </span>
                <span className="flex items-center gap-2">
                  <span className="block h-[13px] w-[13px] rotate-45 border-[2px] border-ink bg-signal" /> Creativity index = (originality + interestingness) / 2
                </span>
              </div>
          </Rv>

          <Rv step={step} at={2} className="mt-5">
            <div className="flex items-end gap-4">
              <figure className="relative w-[262px] shrink-0">
                <img src={IMG.expGrove} alt="Framed Grove, developed with Analogical Thinking" className="block h-[170px] w-full border border-line object-cover" />
                <span className="mono absolute left-2 top-2 bg-cobalt px-2 py-[2px] text-[14px] text-white">Analogical · 4.10</span>
              </figure>
              <figure className="relative w-[262px] shrink-0">
                <img src={IMG.expSky} alt="Sky Commons, developed with ordinary AI prompting" className="block h-[170px] w-full border border-line object-cover" />
                <span className="mono absolute left-2 top-2 bg-ink-3 px-2 py-[2px] text-[14px] text-white">Ordinary AI · 2.95</span>
              </figure>
              <div className="pb-1">
                <div className="mono text-[13px] leading-snug text-ink-3">Same participant, same condominium brief</div>
                <div className="mt-1 text-[20px] font-semibold leading-tight">Framed Grove vs Sky Commons</div>
              </div>
            </div>
            <p className="mt-2 text-[20px] leading-snug text-ink-2">
              Sky Commons’ linked towers closely resembled <b className="text-ink">Sky Habitat</b>, a precedent named in the brief: <b className="text-route">design fixation.</b>
            </p>
          </Rv>
        </div>

        {/* C — What we took forward */}
        <Rv step={step} at={3} from="right" className="flex-1">
          <Band k="C" title="What we took forward" />
          <ul className="mt-5 space-y-[22px]">
            {FORWARD.map((f) => (
              <li key={f.learnt}>
                <div className="text-[21px] font-semibold leading-snug text-ink">{f.learnt}</div>
                <div className="mt-1 flex items-start gap-2 text-[19px] leading-snug text-navy">
                  <Arrow className="mt-[6px] h-[14px] w-[26px] shrink-0" color="#293fd5" />
                  {f.into}
                </div>
              </li>
            ))}
          </ul>
        </Rv>
      </div>

      <Rv step={step} at={1} from="fade" className="absolute bottom-[132px] left-[542px] w-[760px]">
        <Fig className="!text-[13px]">
          Exploratory: 1–3 rated concepts per condition, self-assessed, uneven baseline coverage, protocol deviations. Directional, not proof of superiority. Source: report App. G1.
        </Fig>
      </Rv>

      <Rv step={step} at={3} from="fade" delay={300} className="absolute inset-x-[88px] bottom-[40px]">
        <div className="flex items-center gap-5 bg-signal px-7 py-[14px]">
          <span className="mono shrink-0 bg-ink px-3 py-1 text-[15px] text-white">Takeaway</span>
          <span className="text-[27px] font-semibold leading-tight text-ink">
            Not one “best” technique: we designed a creative process that draws on complementary mechanisms, led by Analogical Thinking and Creative Blending.
          </span>
        </div>
      </Rv>
    </div>
  );
}
