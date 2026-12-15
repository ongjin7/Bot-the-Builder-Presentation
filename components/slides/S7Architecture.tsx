import type { CSSProperties, ReactNode } from "react";

/*
 * 07 — The architecture behind BOT: the ARCHITECT master prompt (left) and the product at a glance (right).
 * Sources: the app repo's prompts/bot-the-builder.md (ARCHITECT), docs/WORKFLOW.md (rounds, power-ups,
 * contribution record, AI calls), package.json and .env.example (stack and model tiers).
 */
const at = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const FLOORS = [
  { l: "A", t: "Assume a role", s: "Architectural creativity partner" },
  { l: "R", t: "Requirements", s: "Users, spaces, priorities" },
  { l: "C", t: "Context", s: "Site, surroundings, identity" },
  {
    l: "H",
    t: "Heuristics",
    s: "Analogical Thinking + Creative Blending",
    hero: true,
  },
  { l: "I", t: "Intent", s: "One whole-building idea" },
  { l: "T", t: "Test assumptions", s: "Evidence vs assumption" },
  { l: "E", t: "Explore alternatives", s: "Options, combinations, own ideas" },
  { l: "C", t: "Constraints", s: "Never relax safety or access" },
  { l: "T", t: "Target output", s: "Rationale + concept sheet" },
];

const ROUNDS = [
  {
    n: "01",
    t: "Spark",
    you: "Add your own idea, blend ingredients, Surprise me",
    bot: "Six contextual inspirations, near to far; reads the site",
    tag: "Borrow + Blend",
  },
  {
    n: "02",
    t: "Remix",
    you: "Pick, combine or overrule; power-ups incl. My Twist",
    bot: "Three concept directions; remix and scale up, with a before → after sketch",
    tag: "Borrow + Blend",
  },
  {
    n: "03",
    t: "Build",
    you: "Refine or rewind, then confirm: “Hard hats on”",
    bot: "Scorecard, key challenge, refinements, web-checked precedents",
    tag: "Evaluate + refine",
  },
  {
    n: "04",
    t: "Gallery",
    you: "Save, revisit, request more views",
    bot: "Concept sheet; day, night and rain views; the creative journey",
    tag: "Reveal",
  },
];

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="border-2 border-ink bg-sheet px-3 py-[5px] text-[18px] font-semibold text-ink">
      {children}
    </span>
  );
}

export default function S7Architecture() {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden px-[88px] pt-[60px]">
      <h2 className="display text-[92px] leading-none text-ink">
        The architecture <span className="text-cobalt">behind BOT.</span>
      </h2>

      <div className="mt-[44px] flex gap-[56px]">
        {/* ── Left: the ARCHITECT master prompt, drawn as a nine-storey building ── */}
        <div className="rise w-[470px] shrink-0" style={at(0)}>
          <div className="mono text-[14px] font-semibold uppercase tracking-[0.18em] text-ink-3">
            The method · our master prompt
          </div>
          <div className="display mt-1 text-[44px] leading-none text-ink">
            A·R·C·H·I·T·E·C·T
          </div>
          <div className="relative mt-4">
            <div className="mx-auto h-0 w-0 border-x-[26px] border-b-[20px] border-x-transparent border-b-signal" />
            <div className="border-[3px] border-ink bg-sheet shadow-[8px_8px_0_#1c1d24]">
              {FLOORS.map((f, i) => (
                <div
                  key={i}
                  className={`flex h-[66px] items-center ${i > 0 ? "border-t-2 border-ink" : ""} ${f.hero ? "bg-cobalt text-white" : ""}`}
                >
                  <span
                    className={`display grid h-full w-[60px] shrink-0 place-items-center border-r-2 border-ink text-[38px] ${f.hero ? "bg-signal text-ink" : "text-cobalt"}`}
                  >
                    {f.l}
                  </span>
                  <span className="px-4 leading-tight">
                    <span className="block text-[22px] font-semibold">
                      {f.t}
                    </span>
                    <span
                      className={`block text-[16px] ${f.hero ? "text-white/85" : "text-ink-3"}`}
                    >
                      {f.s}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="hand mt-4 text-[27px] leading-[1.1] text-cobalt">
            sent, unchanged, with every AI request
          </div>
        </div>

        {/* ── Right: the product at a glance ── */}
        <div className="min-w-0 flex-1">
          <div className="rise" style={at(250)}>
            <div className="mono text-[14px] font-semibold uppercase tracking-[0.18em] text-ink-3">
              The product · at a glance
            </div>
            {/* Inputs */}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="display mr-1 text-[28px] leading-none text-ink">
                You bring
              </span>
              <Chip>Project brief</Chip>
              <Chip>Site plan</Chip>
              <Chip>Location map</Chip>
              <Chip>Your own ideas</Chip>
            </div>
          </div>

          {/* The four stations on one line */}
          <div className="rise relative mt-10" style={at(450)}>
            <div
              className="absolute left-[22px] top-[22px] h-0 border-t-2 border-dashed border-route"
              style={{ right: "calc((100% - 72px) / 4 - 22px)" }}
            />
            <div className="grid grid-cols-4 gap-6">
              {ROUNDS.map((r, i) => (
                <div key={r.n} className="relative">
                  <span
                    className={`mono relative z-10 grid h-[44px] w-[44px] place-items-center rounded-full border-[3px] text-[15px] font-bold ${i === 3 ? "border-signal bg-signal text-ink" : "border-cobalt bg-paper text-cobalt"}`}
                  >
                    {r.n}
                  </span>
                  <div className="display mt-3 text-[44px] leading-none text-ink">
                    {r.t}
                  </div>
                  <span className="mono mt-2 inline-block bg-cobalt-50 px-2 py-[2px] text-[12px] font-semibold uppercase tracking-wider text-navy">
                    {r.tag}
                  </span>
                  <div className="mt-4 text-[19px] leading-snug">
                    <div className="mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                      You
                    </div>
                    <div className="text-ink">{r.you}</div>
                    <div className="mono mt-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-cobalt">
                      BOT
                    </div>
                    <div className="font-semibold text-navy">{r.bot}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Running throughout */}
          <div
            className="rise mt-10 border-l-[5px] border-signal bg-signal-50 px-5 py-4"
            style={at(650)}
          >
            <span className="mono mr-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-2">
              Throughout
            </span>
            <span className="text-[21px] text-ink">
              A contribution record separates <b>your original ideas</b>,{" "}
              <b>AI suggestions</b>, <b>ideas developed together</b> and{" "}
              <b>your decisions</b>.
            </span>
          </div>

          {/* The engine */}
          <div
            className="rise mt-10 grid grid-cols-4 gap-0 border-t-[3px] border-ink"
            style={at(850)}
          >
            {[
              { k: "Built with", v: "Claude Code", d: "Next.js web app" },
              {
                k: "Creative intelligence",
                v: "OpenAI",
                d: "Text models, web search, image model",
              },
              {
                k: "Per default build",
                v: "4 text calls + 1 image",
                d: "More views only on request",
              },
              {
                k: "Two modes",
                v: "Demo · Live AI",
                d: "Saved journeys, or live generation",
              },
            ].map((e, i) => (
              <div
                key={e.k}
                className={`pt-3 ${i ? "border-l border-ink/20 pl-5" : ""}`}
              >
                <div className="mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  {e.k}
                </div>
                <div className="display mt-1 text-[32px] leading-none text-cobalt">
                  {e.v}
                </div>
                <div className="mt-1 text-[18px] leading-snug text-ink-2">
                  {e.d}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
