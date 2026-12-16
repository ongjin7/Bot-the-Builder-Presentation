import type { CSSProperties } from "react";
import { BotMascot } from "../ui";

/*
 * 08 — Conclusion, after the walkthrough. A blueprint bookend to the cover:
 * what we covered today (a dimension line, left to right), the key learning, and what it means.
 */
const at = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const JOURNEY = [
  "Ideation",
  "Design",
  "Prototype",
  "Experiments",
  "Iterations",
];

const PRINCIPLES = [
  {
    n: "01",
    t: "Design a process",
    d: "to capture required features, brief and requirements",
  },
  { n: "02", t: "Build a strong creative engine", d: "" },
  { n: "03", t: "Empower human–AI collaboration", d: "" },
];

export default function S8Conclusion() {
  return (
    <div className="grid-cobalt absolute inset-0 overflow-hidden px-[88px] pt-[64px] text-white">
      {/* ── Today, we covered ── */}
      <div className="rise flex items-center gap-8" style={at(0)}>
        <span className="hand shrink-0 text-[40px] leading-none text-white/85">
          Today, we covered
        </span>
        <div className="relative flex-1">
          <div className="absolute inset-x-0 top-[13px] h-0 border-t-2 border-white/70" />
          <div className="relative flex justify-between">
            {JOURNEY.map((j) => (
              <div key={j} className="flex flex-col items-center">
                <span className="block h-[26px] w-[2px] rotate-45 bg-white" />
                <span className="mono mt-2 text-[15px] font-semibold uppercase tracking-[0.14em] text-white/85">
                  {j}
                </span>
              </div>
            ))}
            <div className="flex flex-col items-center">
              <span className="mt-[3px] block h-[20px] w-[20px] rounded-full bg-signal" />
              <span className="mono mt-[7px] bg-signal px-2 text-[15px] font-semibold uppercase tracking-[0.14em] text-ink">
                BOT the Builder, today
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Key learning ── */}
      <div className="rise mt-[80px]" style={at(300)}>
        <div className="mono text-[16px] font-semibold uppercase tracking-[0.2em] text-signal">
          Our key learning
        </div>
        <h2 className="display mt-3 text-[130px] leading-[0.88]">
          AI can <span className="text-signal">spark</span> creativity
          <br />
          in architecture.
        </h2>
        <p className="serif mt-5 max-w-[1180px] text-[38px] italic leading-[1.2] text-white/90">
          But how we design the process, and where humans step in, is what makes
          the difference.
        </p>
      </div>

      {/* ── What it means ── */}
      <div className="mt-[56px] grid grid-cols-3 gap-[48px] pr-[300px]">
        {PRINCIPLES.map((p, i) => (
          <div
            key={p.n}
            className="rise border-t-[3px] border-white pt-4"
            style={at(600 + i * 180)}
          >
            <div className="grid grid-cols-[auto_1fr] items-start gap-x-4">
              <span className="display text-[64px] leading-[0.8] text-signal">
                {p.n}
              </span>
              <span className="pt-[2px]">
                <span className="display block text-[40px] leading-[1]">
                  {p.t}
                </span>
                {p.d && (
                  <span className="mt-2 block text-[24px] leading-snug text-white/85">
                    {p.d}
                  </span>
                )}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Closing thought ── */}
      <div
        className="rise absolute bottom-[56px] left-[88px] right-[340px] border-l-[5px] border-signal pl-6"
        style={at(1200)}
      >
        <p className="text-[30px] font-medium leading-snug">
          Every concept becomes information that helps spark{" "}
          <span className="text-signal">better designs</span> in the future.
        </p>
      </div>

      <div
        className="rise absolute bottom-[40px] right-[88px] flex flex-col items-center"
        style={at(1400)}
      >
        <BotMascot
          tools
          className="bob h-[230px] w-auto drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)]"
        />
        <div className="hand mt-1 text-[30px] leading-none text-white">
          Thank you!
        </div>
      </div>
    </div>
  );
}
