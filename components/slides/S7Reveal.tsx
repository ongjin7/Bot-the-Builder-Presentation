import { IMG } from "@/lib/assets";
import { APP_URL, DEMO_URL } from "@/lib/deck";
import { Level, Rv } from "../ui";

// Round names and taglines as they appear in the app (docs/WORKFLOW.md).
const FLOW = [
  { n: "01", name: "SPARK", line: "Inspiration can come from anywhere." },
  { n: "02", name: "REMIX", line: "Make the ordinary extraordinary." },
  { n: "03", name: "BUILD", line: "Brilliant or bonkers? Let’s find out." },
  { n: "04", name: "Concept Gallery", line: "The reveal, and the story behind it." },
];

/** 07 — Product reveal: the culmination, and the hand-off to the live app. */
export default function S7Reveal({ step }: { step: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink text-white">
      <img src={IMG.lkNight} alt="" className="kenburns absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "60% 55%" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgb(13 14 20 / 0.94) 0%, rgb(13 14 20 / 0.78) 38%, rgb(13 14 20 / 0.12) 70%, rgb(13 14 20 / 0.05) 100%)" }} />
      <div className="absolute inset-x-0 bottom-0 h-[420px]" style={{ background: "linear-gradient(0deg, rgb(13 14 20 / 0.92), transparent)" }} />

      <div className="absolute left-[88px] top-[64px]">
        <Level n={7} label="Final level · Player ready" tone="light" />
      </div>

      <h2 className="display absolute left-[88px] top-[170px] text-[176px] leading-[0.86]">
        Enough talking.
        <br />
        <span className="text-signal">Let’s build.</span>
      </h2>

      <Rv step={step} at={1} from="scale" className="absolute left-[88px] top-[560px] flex items-center gap-8">
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pulse-ring display flex items-center gap-5 bg-signal px-12 py-6 text-[64px] leading-none text-ink transition-transform hover:scale-[1.03] focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          Let’s build
          <svg viewBox="0 0 48 24" className="h-[34px] w-[66px]" aria-hidden="true">
            <path d="M2 12 H44 M33 2 L45 12 L33 22" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          href={DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mono border-2 border-white/40 px-5 py-3 text-[17px] text-white/80 transition-colors hover:border-white hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          View prepared demo
        </a>
      </Rv>

      {/* The creative workflow, as a level map along the red route */}
      <div className="absolute inset-x-[88px] bottom-[86px]">
        <svg className="absolute left-0 top-[23px] h-[8px] w-full overflow-visible" aria-hidden="true">
          <line x1="12" y1="4" x2="100%" y2="4" stroke="#e2402a" strokeWidth="4" strokeDasharray="14 10" />
        </svg>
        <div className="relative grid grid-cols-4 gap-8">
          {FLOW.map((f, i) => (
            <div key={f.n}>
              <div className={`grid h-[54px] w-[54px] place-items-center rounded-full border-[4px] ${i === 3 ? "border-signal bg-signal text-ink" : "border-white bg-ink text-white"}`}>
                <span className="mono text-[18px] font-semibold">{f.n}</span>
              </div>
              <div className="display mt-4 whitespace-nowrap text-[60px] leading-none">{f.name}</div>
              <div className="serif mt-2 text-[27px] leading-tight text-white/80">{f.line}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mono absolute right-[56px] top-[56px] text-right text-[14px] leading-relaxed text-white/70">
        LKCSB — Residential Transformation · night view
        <br />
        Developed with BOT · illustrative concept, not a verified design
      </div>
    </div>
  );
}
