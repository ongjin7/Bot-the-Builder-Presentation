import type { CSSProperties, ReactNode } from "react";
import { BotMascot } from "../ui";

/*
 * 06 — How our experiments shaped BOT.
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

const INK = "#1c1d24";
const COBALT = "#293fd5";
const SIGNAL = "#f1cf54";

/** A person, head and shoulders, in BOT's line style. */
function Person({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={INK}
      strokeWidth="2.6"
      strokeLinejoin="round"
    >
      <path d="M-22 58 Q-22 30 0 30 Q22 30 22 58 Z" fill={COBALT} />
      <circle cx="0" cy="14" r="13" fill="#fbfaf6" />
      <path
        d="M-13 12 Q-12 -2 0 -1 Q12 -2 13 10 Q6 4 -2 5 Q-9 6 -13 12 Z"
        fill={INK}
      />
    </g>
  );
}

/** BOT's head and body, small. */
function MiniBot({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={INK}
      strokeWidth="2.4"
      strokeLinejoin="round"
    >
      <path d="M0 -6 L5 -1 L0 4 L-5 -1 Z" fill={SIGNAL} />
      <line x1="0" y1="4" x2="0" y2="10" />
      <rect x="-20" y="10" width="40" height="24" rx="7" fill="#fff" />
      <circle cx="-7" cy="22" r="5" fill={COBALT} />
      <line x1="5" y1="22" x2="13" y2="22" />
      <rect x="-15" y="36" width="30" height="22" rx="5" fill={COBALT} />
    </g>
  );
}

/** Fast Ideation: BOT deals three options; the person picks one. */
function FastSketch() {
  return (
    <svg
      viewBox="0 0 300 96"
      className="block h-[96px] w-[300px]"
      aria-hidden="true"
    >
      <MiniBot x={262} y={30} />
      {[0, 1, 2].map((k) => (
        <g
          key={k}
          transform={`translate(${112 + k * 40} ${22 + (k === 1 ? -4 : 0)}) rotate(${[-6, 0, 6][k]})`}
        >
          <rect
            x="0"
            y="0"
            width="32"
            height="44"
            rx="3"
            fill={k === 1 ? SIGNAL : "#fff"}
            stroke={INK}
            strokeWidth="2.2"
          />
          <text
            x="16"
            y="29"
            textAnchor="middle"
            className="mono"
            fontSize="16"
            fontWeight="700"
            fill={INK}
          >
            {"ABC"[k]}
          </text>
        </g>
      ))}
      <Person x={44} y={30} />
      <path
        d="M72 56 C 100 62, 130 62, 150 72"
        fill="none"
        stroke="#e2402a"
        strokeWidth="2.4"
        strokeDasharray="5 5"
      />
      <path
        d="M144 66 L151 72 L143 76"
        fill="none"
        stroke="#e2402a"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Deep Co-creation: the person brings an idea; they build it together with BOT. */
function DeepSketch() {
  return (
    <svg
      viewBox="0 0 300 96"
      className="block h-[96px] w-[300px]"
      aria-hidden="true"
    >
      <Person x={44} y={30} />
      <g stroke={INK} strokeWidth="2.2">
        <circle cx="70" cy="12" r="10" fill={SIGNAL} />
        <path d="M66 24 h8 M67 28 h6" fill="none" />
      </g>
      <MiniBot x={262} y={30} />
      {/* the shared sketch: a little building they shape together */}
      <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" fill="#fff">
        <path d="M128 78 V50 L152 34 L176 50 V78 Z" />
        <path d="M142 78 V62 H162 V78" fill={SIGNAL} />
      </g>
      <g
        fill="none"
        stroke={COBALT}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M76 54 C 96 50, 108 52, 120 58" />
        <path d="M114 53 L121 58 L113 62" />
        <path d="M236 54 C 216 50, 198 52, 184 58" />
        <path d="M190 53 L183 58 L191 62" />
      </g>
    </svg>
  );
}

function RowLabel({
  children,
  row,
  strong = false,
}: {
  children: ReactNode;
  row: number;
  strong?: boolean;
}) {
  return (
    <div
      className={
        strong
          ? "border-t-[4px] border-cobalt bg-cobalt-50/70 pl-3 pt-5"
          : "border-t-2 border-ink pt-4"
      }
      style={{ gridColumn: 1, gridRow: row }}
    >
      <div
        className={`mono font-semibold uppercase leading-snug tracking-[0.14em] ${strong ? "text-[17px] text-cobalt" : "text-[15px] text-ink-2"}`}
      >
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
  strong = false,
}: {
  children: ReactNode;
  col: number;
  row: number;
  delay: number;
  relative?: boolean;
  strong?: boolean;
}) {
  return (
    <div
      className={`rise relative ${strong ? "border-t-[4px] border-cobalt bg-cobalt-50/70 px-5 pb-6 pt-5" : "border-t-2 border-ink pb-6 pt-4"}`}
      style={{ gridColumn: col, gridRow: row, ...at(delay) }}
    >
      {children}
    </div>
  );
}

function Learnt({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 text-[21px] leading-snug text-ink">
      <span className="mt-[11px] block h-[9px] w-[9px] shrink-0 rotate-45 bg-cobalt" />
      <span>{children}</span>
    </li>
  );
}

export default function S5Experiments() {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden px-[88px] pt-[60px]">
      <h2 className="display text-[92px] leading-none text-ink">
        How our experiments <span className="text-cobalt">shaped BOT.</span>
      </h2>

      <div
        className="mt-[26px] grid gap-x-[48px]"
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
            className="rise flex items-start gap-4 pb-3"
            style={{ gridColumn: i + 2, gridRow: 1, ...at(i * 250) }}
          >
            <span className="display text-[84px] leading-[0.78] text-cobalt">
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
        <Cell col={2} row={2} delay={300} relative>
          <div className="mb-3 flex items-end justify-between">
            <span className="mono text-[13px] text-ink-3">
              Preliminary weighted score (/5)
            </span>
            <span className="flex items-end gap-2">
              <span className="hand text-[24px] leading-none text-ink-3">
                BOT checking the results…
              </span>
              <BotMascot className="h-[60px] w-auto" />
            </span>
          </div>
          <div className="space-y-[12px]">
            {E01.map((r) => (
              <div key={r.name} className="flex items-center gap-4">
                <span
                  className={`w-[250px] shrink-0 text-right text-[21px] font-semibold ${r.base ? "text-ink-3" : "text-ink"}`}
                >
                  {r.name}
                </span>
                <span className="relative h-[32px] flex-1 border-l-2 border-ink">
                  {[1, 2, 3, 4].map((t) => (
                    <span
                      key={t}
                      className="absolute inset-y-[-4px] block border-l border-dashed border-ink/25"
                      style={{ left: `${t * 20}%` }}
                    />
                  ))}
                  <span
                    className="absolute inset-y-0 left-0 block"
                    style={{
                      width: `${(r.score / 5) * 100}%`,
                      background: r.base
                        ? "repeating-linear-gradient(135deg, rgb(255 255 255 / 0.35) 0 2px, transparent 2px 9px), #a9aab2"
                        : "repeating-linear-gradient(135deg, rgb(255 255 255 / 0.16) 0 2px, transparent 2px 9px), #293fd5",
                    }}
                  />
                  {r.name === "Creative Blending" && (
                    <span
                      className="mono absolute top-1/2 -translate-y-1/2 whitespace-nowrap bg-signal px-2 py-[2px] text-[12px] font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_#1c1d24]"
                      style={{
                        right: `calc(${100 - (r.score / 5) * 100}% + 8px)`,
                      }}
                    >
                      ★ Highest overall
                    </span>
                  )}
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
          <div className="flex items-end gap-8">
            <div>
              <FastSketch />
              <div className="display mt-2 text-[78px] leading-[0.82] text-ink-3">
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
              <DeepSketch />
              <div className="display mt-2 inline-block bg-signal px-2 text-[78px] leading-[0.92] text-cobalt">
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
          <ul className="space-y-1">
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
          <ul className="space-y-1">
            <Learnt>
              Open-ended questions showed potential to encourage more original
              human contributions.
            </Learnt>
          </ul>
        </Cell>

        {/* ── How it informed BOT ── */}
        <RowLabel row={4} strong>
          How it informed BOT
        </RowLabel>
        <Cell col={2} row={4} delay={500} strong>
          <div className="flex items-center gap-6">
            <div className="relative h-[164px] w-[296px] shrink-0">
              <div className="absolute left-0 top-0 grid h-[164px] w-[164px] place-items-center rounded-full bg-cobalt text-center text-white mix-blend-multiply">
                <div className="-ml-5">
                  <div className="display text-[38px] leading-none">Borrow</div>
                  <div className="mt-1 text-[15px] leading-tight text-white/85">
                    Analogical
                    <br />
                    Thinking
                  </div>
                </div>
              </div>
              <div className="absolute right-0 top-0 grid h-[164px] w-[164px] place-items-center rounded-full bg-signal text-center text-ink mix-blend-multiply">
                <div className="ml-5">
                  <div className="display text-[38px] leading-none">Blend</div>
                  <div className="mt-1 text-[15px] leading-tight text-ink-2">
                    Creative
                    <br />
                    Blending
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="hand text-[30px] leading-none text-route">
                two ingredients, one method
              </div>
              <p className="mt-2 text-[25px] font-bold leading-snug text-ink">
                We combined their complementary strengths into BOT’s creative
                method.
              </p>
            </div>
          </div>
        </Cell>
        <Cell col={3} row={4} delay={750} strong>
          <p className="text-[25px] font-bold leading-snug text-ink">
            More room for architects’ own inspirations, edits and
            co-development.
          </p>
          <div className="mt-4 space-y-[10px] text-[20px] leading-snug">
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
      <div className="absolute inset-x-[88px] bottom-[46px]">
        <div className="flex items-baseline gap-4">
          <span className="mono shrink-0 -rotate-2 bg-route px-2 py-[2px] text-[13px] font-bold uppercase tracking-[0.16em] text-white">
            Lab note
          </span>
          <p className="hand text-[40px] leading-[1.05] text-cobalt">
            Our experiments informed both the{" "}
            <span className="bg-signal/70 px-1">
              creativity techniques we use
            </span>{" "}
            and{" "}
            <span className="bg-signal/70 px-1">how we involve architects</span>{" "}
            in the creative process.
          </p>
        </div>
      </div>
    </div>
  );
}
