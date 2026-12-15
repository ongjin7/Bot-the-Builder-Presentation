import { IMG } from "@/lib/assets";
import { Level, Rv } from "../ui";

/** ARCHITECT master prompt (report draft Appendix E1.2), drawn as a nine-storey building, top floor first. */
const FLOORS = [
  { l: "A", t: "Assume a role", s: "Architectural creativity partner" },
  { l: "R", t: "Requirements", s: "Users, spaces, priorities" },
  { l: "C", t: "Context", s: "Site, scale, identity" },
  { l: "H", t: "Heuristics", s: "Analogical Thinking + Creative Blending", hero: true },
  { l: "I", t: "Intent", s: "A whole-building idea" },
  { l: "T", t: "Test assumptions", s: "Evidence vs assumption" },
  { l: "E", t: "Explore alternatives", s: "Options, combine, own idea" },
  { l: "C", t: "Constraints", s: "Never relax safety or access" },
  { l: "T", t: "Target output", s: "Rationale + concept sheet" },
];

const TESTERS = [
  { who: "Teammates", why: "know the methods", q: "Do the mechanisms work as designed?" },
  { who: "Friends", why: "new to the concepts", q: "Is it clear without the theory?" },
  { who: "A practising architect", why: "", q: "Is it professionally relevant?" },
];

type Cycle = {
  tag: string;
  src: string;
  cells: [string, string, string, string];
  before: { src: string; alt: string; pos?: string };
  after: { src: string; alt: string; pos?: string };
};

const CYCLES: Cycle[] = [
  {
    tag: "Cycle 1 · V1 → V2",
    src: "Team testing of the live V1",
    cells: [
      "Six Q&A stages felt like a questionnaire; ≈ $1 a run",
      "Keep the methods, simplify the experience",
      "Six stages → three rounds: SPARK · REMIX · BUILD",
      "Default build: ≈ 4 text calls + 1 image",
    ],
    before: { src: IMG.v1Questionnaire, alt: "V1: long text option cards, one question at a time", pos: "left top" },
    after: { src: IMG.appSpark, alt: "Today: SPARK ingredient cards and The Blender", pos: "center 72%" },
  },
  {
    tag: "Cycle 2 · V2 → V4",
    src: "Team testing of V2",
    cells: [
      "Concepts described, not shown; “micro / meso / macro” felt like coursework",
      "Creativity must be visible, in plain language",
      "A sketch per concept, a before → after reveal; The Home · The Spaces · The Building",
      "Each remix shows what changed (not yet formally tested)",
    ],
    before: { src: IMG.v2Developed, alt: "V2: text-only concept with micro, meso and macro boxes", pos: "left top" },
    after: { src: IMG.appRemix, alt: "Today: transformation reveal with before and after sketches", pos: "center 30%" },
  },
  {
    tag: "Cycle 3 · Experiment → platform",
    src: "Experiment 01 session records",
    cells: [
      "All 16 recorded responses were picks of AI options",
      "Agency is not the same as original contribution",
      "My own idea · My twist · contributions recorded by the platform",
      "The gallery separates the architect’s ideas from AI suggestions",
    ],
    before: { src: IMG.v1Options, alt: "Choosing between AI options A to E", pos: "left top" },
    after: { src: IMG.v2Contributions, alt: "Who contributed what: original human ideas, AI suggestions, developed together, human decisions", pos: "left top" },
  },
];

const HEADS = ["Observed", "Learnt", "Decided", "Improved"];

/** 06 — Master prompt → rapid build → testing and refinement cycles. */
export default function S6Iterations({ step }: { step: number }) {
  return (
    <div className="grid-paper absolute inset-0 px-[88px] pt-[60px]">
      <Level n={5} label="Prototype · Test · Iterate" />
      <h2 className="display mt-[20px] text-[80px] text-ink">
        From experiments <span className="text-cobalt">to experience.</span>
      </h2>

      <div className="mt-[26px] flex gap-[40px]">
        {/* A — the ARCHITECT master prompt as a building */}
        <Rv step={step} at={0} until={0} className="w-[392px] shrink-0">
          <div className="mono text-[15px] text-ink-3">A · Master prompt</div>
          <div className="relative mt-3">
            {/* roof */}
            <div className="mx-auto h-0 w-0 border-x-[22px] border-b-[18px] border-x-transparent border-b-signal" />
            <div className="border-[3px] border-ink bg-sheet">
              {FLOORS.map((f, i) => (
                <div
                  key={i}
                  className={`flex h-[57px] items-center border-ink ${i > 0 ? "border-t-2" : ""} ${f.hero ? "bg-cobalt text-white" : ""}`}
                >
                  <span className={`display grid h-full w-[58px] shrink-0 place-items-center border-r-2 border-ink text-[38px] ${f.hero ? "bg-signal text-ink" : "text-cobalt"}`}>
                    {f.l}
                  </span>
                  <span className="px-3 leading-tight">
                    <span className="block text-[20px] font-semibold">{f.t}</span>
                    <span className={`block text-[15px] ${f.hero ? "text-white/85" : "text-ink-3"}`}>{f.s}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mono mt-2 text-[14px] leading-snug text-ink-2">Sent unchanged with every AI request. Six stages, now played as three rounds.</div>
          </div>
        </Rv>

        <div className="flex-1">
          {/* B — build and test */}
          <Rv step={step} at={1} until={1} className="flex gap-[28px]">
            <div className="w-[420px] shrink-0">
              <div className="mono text-[15px] text-ink-3">B · Rapid prototyping</div>
              <div className="mt-2 space-y-2">
                <div className="flex items-center gap-3 text-[20px]">
                  <span className="mono w-[130px] shrink-0 bg-ink px-2 py-1 text-center text-[14px] text-white">Claude Code</span>
                  builds the web app
                </div>
                <div className="flex items-center gap-3 text-[20px]">
                  <span className="mono w-[130px] shrink-0 bg-cobalt px-2 py-1 text-center text-[14px] text-white">OpenAI</span>
                  BOT’s text, web search, images
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="mono text-[15px] text-ink-3">Tested with</div>
              <div className="mt-2 grid grid-cols-3 gap-3">
                {TESTERS.map((t) => (
                  <div key={t.who} className="border-l-[4px] border-cobalt pl-3">
                    <div className="text-[19px] font-semibold leading-tight">
                      {t.who} {t.why && <span className="font-normal text-ink-3">({t.why})</span>}
                    </div>
                    <div className="serif mt-1 text-[19px] leading-tight text-ink-2">{t.q}</div>
                  </div>
                ))}
              </div>
            </div>
          </Rv>

          {/* C — cycles: observation → learning → decision → improvement */}
          <div className="mt-[18px] grid grid-cols-3 gap-[22px]">
            {CYCLES.map((c, i) => (
              <Rv key={c.tag} step={step} at={2 + i} from="up" className="flex flex-col">
                <div className="flex items-baseline justify-between bg-ink px-4 py-2 text-white">
                  <span className="display text-[34px] leading-none">{c.tag.split(" · ")[0]}</span>
                  <span className="mono text-[14px] text-signal">{c.tag.split(" · ")[1]}</span>
                </div>
                <div className="relative h-[206px] overflow-hidden border-x-2 border-b-2 border-ink bg-white">
                  <img src={c.after.src} alt={c.after.alt} className="h-full w-full object-cover" style={{ objectPosition: c.after.pos }} />
                  <span className="mono absolute right-2 top-2 bg-cobalt px-2 py-[2px] text-[12px] text-white">After</span>
                  <figure className="absolute bottom-2 left-2 h-[104px] w-[168px] overflow-hidden border-2 border-white bg-white shadow-[0_6px_16px_-6px_rgb(0_0_0/0.5)]">
                    <img src={c.before.src} alt={c.before.alt} className="h-full w-full object-cover" style={{ objectPosition: c.before.pos }} />
                    <span className="mono absolute left-1 top-1 bg-ink-3 px-1.5 text-[11px] text-white">Before</span>
                  </figure>
                </div>
                <ol className="mt-3 space-y-[7px]">
                  {c.cells.map((t, k) => (
                    <li key={k} className="grid grid-cols-[92px_1fr] items-baseline gap-2">
                      <span className={`mono text-[12px] font-semibold ${k === 3 ? "text-cobalt" : "text-ink-3"}`}>{HEADS[k]}</span>
                      <span className={`text-[19px] leading-snug ${k >= 2 ? "font-semibold" : ""} ${k === 3 ? "text-navy" : k === 2 ? "text-ink" : "text-ink-2"}`}>{t}</span>
                    </li>
                  ))}
                </ol>
                <div className="mono mt-2 text-[12px] text-ink-3">Source: {c.src}</div>
              </Rv>
            ))}
          </div>
        </div>
      </div>

      <Rv step={step} at={4} from="fade" delay={300} className="absolute inset-x-[88px] bottom-[40px]">
        <div className="flex items-center gap-5 bg-signal px-7 py-[14px]">
          <span className="mono shrink-0 bg-ink px-3 py-1 text-[15px] text-white">Takeaway</span>
          <span className="text-[27px] font-semibold leading-tight text-ink">
            BOT evolved through experimentation, user feedback and iterative learning, not in a single attempt.
          </span>
        </div>
      </Rv>
    </div>
  );
}
