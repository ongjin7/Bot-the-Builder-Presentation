import type { CSSProperties, ReactNode } from "react";

/*
 * 05 — What we learnt from our experiments.
 * Two experiments, equal columns, read row by row: what we tested → what we learnt → how it informed BOT.
 * Sources: Experiment 01, report draft Appendix G1.4 (weighted means, participant self-assessment).
 *          Experiment 02, team summary of 14 Dec (mean participant self-ratings; six tests, one matched pair).
 * One grid, so each row lines up across both experiments.
 */
const at = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const E01 = [
  { name: "Creative Blending", score: 4.13 },
  { name: "TRIZ Separation", score: 4.0 },
  { name: "Analogical Thinking", score: 3.88 },
  { name: "Ordinary AI (baseline)", score: 2.95, base: true },
];

function RowLabel({ children, row }: { children: ReactNode; row: number }) {
  return (
    <div
      className="border-t-2 border-ink pt-4"
      style={{ gridColumn: 1, gridRow: row }}
    >
      <div className="mono text-[15px] font-semibold uppercase leading-snug tracking-[0.14em] text-ink-2">
        {children}
      </div>
    </div>
  );
}

function Cell({
  children,
  col,
  row,
  delay,
}: {
  children: ReactNode;
  col: number;
  row: number;
  delay: number;
}) {
  return (
    <div
      className="rise border-t-2 border-ink pb-6 pt-4"
      style={{ gridColumn: col, gridRow: row, ...at(delay) }}
    >
      {children}
    </div>
  );
}

function Learnt({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 text-[22px] leading-snug text-ink">
      <span className="mt-[11px] block h-[9px] w-[9px] shrink-0 rotate-45 bg-cobalt" />
      <span>{children}</span>
    </li>
  );
}

export default function S5Experiments() {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden px-[88px] pt-[60px]">
      <h2 className="display text-[92px] leading-none text-ink">
        What we learnt from{" "}
        <span className="text-cobalt">our experiments.</span>
      </h2>

      <div
        className="mt-[36px] grid gap-x-[48px]"
        style={{
          gridTemplateColumns: "170px 1fr 1fr",
          gridTemplateRows: "auto auto auto auto",
        }}
      >
        {/* ── Experiment headers ── */}
        <div style={{ gridColumn: 1, gridRow: 1 }} />
        {[
          {
            n: "01",
            t: "Testing creativity techniques",
            s: "Three techniques against ordinary AI prompting",
          },
          {
            n: "02",
            t: "Testing human–AI interaction",
            s: "In two recorded sessions, all 16 responses picked AI options. Could a different approach draw out more of the user’s own ideas?",
          },
        ].map((e, i) => (
          <div
            key={e.n}
            className="rise flex items-start gap-4 pb-5"
            style={{ gridColumn: i + 2, gridRow: 1, ...at(i * 250) }}
          >
            <span className="display text-[96px] leading-[0.78] text-cobalt">
              {e.n}
            </span>
            <div>
              <div className="mono text-[13px] font-semibold uppercase tracking-[0.18em] text-ink-3">
                Experiment {e.n}
              </div>
              <div className="display mt-1 text-[40px] leading-none text-ink">
                {e.t}
              </div>
              <div className="mt-2 text-[18px] leading-snug text-ink-2">
                {e.s}
              </div>
            </div>
          </div>
        ))}

        {/* ── What we tested ── */}
        <RowLabel row={2}>What we tested</RowLabel>
        <Cell col={2} row={2} delay={300}>
          <div className="mono mb-3 text-[13px] text-ink-3">
            Preliminary weighted score (/5)
          </div>
          <div className="space-y-[10px]">
            {E01.map((r) => (
              <div key={r.name} className="flex items-center gap-4">
                <span
                  className={`w-[250px] shrink-0 text-right text-[21px] font-semibold ${r.base ? "text-ink-3" : "text-ink"}`}
                >
                  {r.name}
                </span>
                <span className="relative h-[30px] flex-1">
                  <span
                    className="absolute inset-y-0 left-0 block"
                    style={{
                      width: `${(r.score / 5) * 100}%`,
                      background: r.base ? "#a9aab2" : "#293fd5",
                    }}
                  />
                </span>
                <span
                  className={`display w-[64px] shrink-0 text-[34px] leading-none ${r.base ? "text-ink-3" : "text-ink"}`}
                >
                  {r.score.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </Cell>
        <Cell col={3} row={2} delay={550}>
          <div className="mono mb-3 text-[13px] text-ink-3">
            Mean participant self-rating (/5)
          </div>
          <div className="flex items-end gap-10">
            <div>
              <div className="display text-[96px] leading-[0.82] text-ink-3">
                4.03
              </div>
              <div className="display mt-3 text-[28px] leading-none text-ink">
                Fast Ideation
              </div>
              <div className="mt-1 text-[18px] leading-snug text-ink-2">
                Selecting from AI-generated options
              </div>
            </div>
            <div className="hand pb-[70px] text-[40px] leading-none text-route">
              vs
            </div>
            <div>
              <div className="display inline-block bg-signal px-2 text-[96px] leading-[0.92] text-cobalt">
                4.82
              </div>
              <div className="display mt-3 text-[28px] leading-none text-ink">
                Deep Co-creation
              </div>
              <div className="mt-1 text-[18px] leading-snug text-ink-2">
                Starting with open-ended questions
              </div>
            </div>
          </div>
        </Cell>

        {/* ── What we learnt ── */}
        <RowLabel row={3}>What we learnt</RowLabel>
        <Cell col={2} row={3} delay={400}>
          <ul className="space-y-2">
            <Learnt>
              Creative Blending achieved the highest overall score.
            </Learnt>
            <Learnt>
              Analogical Thinking was useful for adapting principles from other
              domains.
            </Learnt>
            <Learnt>
              TRIZ produced interesting ideas, but some were less practical.
            </Learnt>
          </ul>
        </Cell>
        <Cell col={3} row={3} delay={650}>
          <ul className="space-y-2">
            <Learnt>
              Open-ended questions showed potential to encourage more original
              human contributions.
            </Learnt>
          </ul>
        </Cell>

        {/* ── How it informed BOT ── */}
        <RowLabel row={4}>How it informed BOT</RowLabel>
        <Cell col={2} row={4} delay={500}>
          <p className="text-[22px] font-semibold leading-snug text-ink">
            Combine the complementary strengths of two techniques:
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span className="display bg-cobalt px-3 py-1 text-[30px] leading-none text-white">
              Borrow
            </span>
            <span className="text-[19px] text-ink-2">Analogical Thinking</span>
            <span className="hand px-1 text-[34px] leading-none text-route">
              +
            </span>
            <span className="display bg-signal px-3 py-1 text-[30px] leading-none text-ink">
              Blend
            </span>
            <span className="text-[19px] text-ink-2">Creative Blending</span>
          </div>
        </Cell>
        <Cell col={3} row={4} delay={750}>
          <p className="text-[22px] font-semibold leading-snug text-ink">
            More room for architects’ own inspirations, edits and
            co-development.
          </p>
          <div className="mt-3 space-y-[6px] text-[18px] leading-snug">
            <div>
              <span className="mono mr-2 bg-ink px-2 py-[2px] text-[12px] font-semibold uppercase tracking-wider text-white">
                Already in BOT
              </span>
              My Own Idea · My Twist
            </div>
            <div>
              <span className="mono mr-2 border-2 border-dashed border-cobalt px-2 py-[1px] text-[12px] font-semibold uppercase tracking-wider text-cobalt">
                Proposed next
              </span>
              open-ended prompts and iterative refinement with AI
            </div>
          </div>
        </Cell>
      </div>

      {/* ── Close ── */}
      <div className="absolute inset-x-[88px] bottom-[40px]">
        <p className="serif text-[27px] italic leading-snug text-ink">
          Our experiments helped us decide which creativity techniques to use,
          and how architects could contribute more actively to the creative
          process.
        </p>
        <p className="mono mt-2 text-[13px] leading-snug text-ink-3">
          Exploratory experiments with small samples and participant
          self-assessments: directional, not proof. E01: weighted means, 1–3
          rated concepts per condition (report App. G1). E02: 14 Dec, six tests,
          one matched pair.
        </p>
      </div>
    </div>
  );
}
