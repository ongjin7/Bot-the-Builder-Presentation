import { BotMascot, Level, Rv } from "../ui";

const VERBS = [
  { n: "01", verb: "Discover", rest: "unconventional inspirations" },
  { n: "02", verb: "Develop", rest: "them into architectural concepts" },
  { n: "03", verb: "Evaluate", rest: "and refine them, with the architect in charge" },
];

/** 02 — Orientation: what BOT is (and is not), and the 5 + 7 minute structure. */
export default function S2Agenda({ step }: { step: number }) {
  return (
    <div className="absolute inset-0 flex">
      <div className="grid-paper relative flex h-full w-[1080px] shrink-0 flex-col px-[88px] pt-[72px]">
        <Level n={1} label="Orientation" />
        <h2 className="display mt-[54px] text-[124px] text-ink">
          Today, we build
          <br />
          <span className="text-cobalt">something different.</span>
        </h2>

        <p className="serif mt-[48px] text-[44px] leading-[1.15] text-ink">BOT is an AI-powered creativity partner for architects.</p>

        <div className="mt-[44px] grid grid-cols-3 gap-[36px]">
          {VERBS.map((v) => (
            <div key={v.n} className="border-t-[5px] border-ink pt-5">
              <div className="mono text-[18px] text-cobalt">{v.n}</div>
              <div className="display mt-2 text-[56px] leading-[0.95]">{v.verb}</div>
              <div className="mt-3 text-[25px] leading-snug text-ink-2">{v.rest}</div>
            </div>
          ))}
        </div>

        <div className="mt-[56px] flex items-center gap-5 text-[34px] text-ink-2">
          <svg viewBox="0 0 24 24" className="h-[40px] w-[40px] shrink-0" aria-hidden="true">
            <path d="M5 5 L19 19 M19 5 L5 19" stroke="#e2402a" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <span>
            Not just another <span className="font-semibold text-ink">AI image generator.</span>
          </span>
        </div>
      </div>

      {/* Agenda: a play on the name */}
      <div className="grid-cobalt relative flex h-full flex-1 flex-col px-[72px] pt-[72px] text-white">
        <div className="mono text-[20px] text-white/80">Agenda · 12 minutes</div>

        <Rv step={step} at={1} from="right" className="mt-[44px]">
          <div className="mono text-[22px] text-signal">01 · 5 minutes</div>
          <div className="display mt-3 text-[104px] leading-[0.9]">
            How we
            <br />
            <span className="text-signal">built</span> BOT
          </div>
          <p className="mt-4 max-w-[640px] text-[27px] leading-snug text-white/85">From eleven initial ideas to a working architectural creativity platform.</p>
        </Rv>

        <Rv step={step} at={1} from="right" delay={180} className="mt-[52px]">
          <div className="mono text-[22px] text-signal">02 · 7 minutes</div>
          <div className="display mt-3 text-[104px] leading-[0.9]">
            What BOT
            <br />
            can <span className="text-signal">build</span>
          </div>
          <p className="mt-4 max-w-[640px] text-[27px] leading-snug text-white/85">A live walkthrough of an architect and AI developing a building together.</p>
        </Rv>

        <Rv step={step} at={1} from="fade" delay={360} className="mt-auto mb-[64px]">
          <div className="flex h-[56px] w-full overflow-hidden">
            <div className="mono flex items-center whitespace-nowrap bg-white px-5 text-[17px] font-semibold text-cobalt" style={{ flex: 5 }}>
              5 min · Our journey
            </div>
            <div className="mono flex items-center whitespace-nowrap bg-signal px-5 text-[17px] font-semibold text-ink" style={{ flex: 7 }}>
              7 min · Experience BOT the Builder
            </div>
          </div>
        </Rv>

        <BotMascot tools className="bob absolute right-[60px] top-[44px] h-[150px] w-auto" />
      </div>
    </div>
  );
}
