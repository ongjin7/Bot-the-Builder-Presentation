import { IMG } from "@/lib/assets";
import { DEMO_URL, LAUNCH_URL } from "@/lib/deck";
import { BotMascot } from "../ui";

// Round names as they appear in the app (docs/WORKFLOW.md).
const FLOW = ["Spark", "Remix", "Build", "Concept Gallery"];

/** 08 — Product walkthrough: a quiet hand-off from the process to the live app. The render carries the slide. */
export default function S7Reveal() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink text-white">
      <img
        src={IMG.lkNight}
        alt="BOT's night render of the LKCSB residential transformation"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "60% 55%" }}
      />
      {/* light veils: enough for the type, not enough to hide the building */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgb(13 14 20 / 0.78) 0%, rgb(13 14 20 / 0.45) 30%, rgb(13 14 20 / 0) 55%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[260px]"
        style={{
          background:
            "linear-gradient(0deg, rgb(13 14 20 / 0.82), transparent)",
        }}
      />

      {/* Title */}
      <div className="absolute left-[88px] top-[96px]">
        <div className="h-[6px] w-[72px] bg-signal" />
        <h2 className="display mt-6 text-[104px] leading-[0.9]">
          Product walkthrough
        </h2>
        <p className="serif mt-4 text-[36px] italic leading-tight text-white/85">
          From project brief to architectural concept.
        </p>

        <div className="mt-12 flex items-center gap-6">
          <a
            href={LAUNCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="display flex items-center gap-4 bg-signal px-8 py-4 text-[36px] leading-none text-ink transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            Launch BOT the Builder
            <svg
              viewBox="0 0 48 24"
              className="h-[22px] w-[42px]"
              aria-hidden="true"
            >
              <path
                d="M2 12 H44 M33 2 L45 12 L33 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mono border border-white/50 px-5 py-[14px] text-[16px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            View prepared demo
          </a>
        </div>
      </div>

      {/* BOT, standing on the walkthrough line, ready to go */}
      <BotMascot
        tools
        className="bob absolute bottom-[122px] right-[96px] z-10 h-[150px] w-auto"
        style={{
          filter:
            "drop-shadow(0 0 1.5px rgb(255 255 255 / 0.95)) drop-shadow(0 0 1.5px rgb(255 255 255 / 0.95)) drop-shadow(0 10px 16px rgb(0 0 0 / 0.5))",
        }}
      />

      {/* The walkthrough, understated */}
      <div className="absolute inset-x-[88px] bottom-[64px] grid grid-cols-4 border-t border-white/40">
        {FLOW.map((f, i) => (
          <div
            key={f}
            className={`flex items-baseline gap-4 pt-5 ${i ? "border-l border-white/20 pl-6" : ""}`}
          >
            <span
              className={`mono text-[15px] font-semibold ${i === 3 ? "text-signal" : "text-white/60"}`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="display text-[40px] leading-none">{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
