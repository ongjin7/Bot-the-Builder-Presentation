import { IMG } from "@/lib/assets";
import { BotMascot, Rv } from "../ui";

/* Every word on this storyboard comes from BOT's LKCSB demo journey (lib/journeys.ts, slot A). */
const IDEAS = [
  { name: "Campus cloister", d: "near", c: "#293fd5" },
  { name: "Tropical verandah", d: "middle", c: "#f1cf54" },
  { name: "Terraced hillside", d: "far", c: "#e2402a" },
];

/** The architect, drawn in the same geometric line style as BOT. Faces right, towards the building. */
function Architect({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 300" className={className} aria-hidden="true">
      <g stroke="#1c1d24" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        {/* legs + shoes */}
        <path d="M50 182 L46 282 L66 282 L74 206 L82 282 L102 282 L98 182 Z" fill="#1c1d24" />
        <path d="M42 284 L68 284 L68 292 L36 292 Z" fill="#1c1d24" />
        <path d="M80 284 L106 284 L114 292 L80 292 Z" fill="#1c1d24" />
        {/* drawing roll under the left arm */}
        <g transform="rotate(-24 38 126)">
          <rect x="2" y="117" width="72" height="18" rx="3" fill="#f1cf54" />
          <ellipse cx="2" cy="126" rx="4" ry="9" fill="#fbfaf6" />
          <line x1="22" y1="117" x2="22" y2="135" strokeWidth="2" />
        </g>
        {/* jacket */}
        <path d="M42 84 Q74 72 106 84 L114 186 L34 186 Z" fill="#293fd5" />
        <path d="M62 80 L74 110 L86 80" fill="#fbfaf6" />
        <line x1="74" y1="110" x2="74" y2="186" />
        {/* left arm (holding the roll) */}
        <path d="M44 90 L30 148 L46 152" fill="none" />
        {/* right arm, pointing up to the building */}
        <path d="M104 90 L128 62 L140 38" fill="none" />
        <circle cx="141" cy="35" r="6" fill="#fbfaf6" />
        {/* head */}
        <line x1="74" y1="64" x2="74" y2="78" />
        <circle cx="74" cy="42" r="24" fill="#fbfaf6" />
        <path d="M50 40 Q50 14 74 14 Q98 14 98 38 Q88 26 72 28 Q58 30 50 40 Z" fill="#1c1d24" />
        <circle cx="70" cy="44" r="7" fill="none" strokeWidth="2.5" />
        <circle cx="88" cy="44" r="7" fill="none" strokeWidth="2.5" />
        <line x1="77" y1="44" x2="81" y2="44" strokeWidth="2.5" />
        <path d="M78 56 Q84 59 90 55" fill="none" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

function Node({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="mono grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full border-[3px] border-route bg-paper text-[15px] font-semibold text-ink">{n}</span>
      <span className="mono text-[18px] font-semibold uppercase tracking-[0.14em] text-ink-2">{label}</span>
    </div>
  );
}

/** 02 — From a brief to a building: the architect and BOT, from first ideas to a render, then today's two parts. */
export default function S2Agenda({ step }: { step: number }) {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden">
      {/* The building: pencil sketch, then reality sweeps in */}
      <div className="fade-left absolute inset-y-0 left-[600px] right-0">
        <img src={IMG.lkFuse} alt="BOT's pencil sketch of Verandah Cloister" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "50% 58%" }} />
        <img src={IMG.lkDay} alt="BOT's render of the LKCSB residential transformation" className="reality absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "44% 50%" }} />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 46% 42% at 16% 100%, rgb(244 241 231 / 0.96) 0%, rgb(244 241 231 / 0.75) 45%, transparent 100%)" }}
        />
      </div>

      {/* Route that ties the story together */}
      <svg viewBox="0 0 1920 1080" className="bp-fade pointer-events-none absolute inset-0 h-full w-full" style={{ animationDelay: "300ms" }} aria-hidden="true">
        <path d="M107 449 V849 M444 849 H616" fill="none" stroke="#e2402a" strokeWidth="3.5" strokeDasharray="10 10" />
      </svg>

      {/* Headline */}
      <h2 className="display absolute left-[88px] top-[84px] text-[112px] leading-[0.86] text-ink">
        Today, we build
        <br />
        <span className="text-cobalt">something</span>
        <br />
        <span className="text-cobalt">different.</span>
      </h2>

      {/* 01 · The brief */}
      <Rv step={step} at={0} delay={300} className="absolute left-[88px] top-[430px] w-[480px]">
        <Node n="01" label="A brief" />
        <div className="ml-[56px] mt-3 flex gap-4 border-2 border-ink bg-sheet p-4 shadow-[6px_6px_0_#1c1d24]">
          <div className="flex-1">
            <div className="mono text-[13px] uppercase tracking-wider text-ink-3">LKCSB · 50 Stamford Road</div>
            <div className="serif mt-1 text-[23px] leading-[1.15] text-ink">Reimagine an educational landmark as an urban residential community.</div>
          </div>
          <img src={IMG.lkSite} alt="LKCSB site map" className="h-[92px] w-[92px] shrink-0 border border-line object-cover" style={{ objectPosition: "62% 70%" }} />
        </div>
      </Rv>

      {/* 02 · The ideas */}
      <Rv step={step} at={0} delay={800} className="absolute left-[88px] top-[640px] w-[620px]">
        <Node n="02" label="Unexpected ideas" />
        <div className="ml-[56px] mt-3 flex flex-wrap gap-[10px]">
          {IDEAS.map((x, i) => (
            <span
              key={x.name}
              className="flex items-center gap-2 border-2 border-ink bg-sheet py-[5px] pl-3 pr-2 text-[18px] font-semibold"
              style={{ transform: `rotate(${[-1.5, 1, -0.5][i]}deg)` }}
            >
              <span className="block h-[12px] w-[12px] rounded-full" style={{ background: x.c }} />
              {x.name}
              <span className="mono bg-paper-2 px-[5px] text-[11px] uppercase text-ink-3">{x.d}</span>
            </span>
          ))}
        </div>
      </Rv>

      {/* 03 · Together */}
      <Rv step={step} at={0} delay={1300} className="absolute left-[88px] top-[830px]">
        <Node n="03" label="Shaped together" />
        <div className="hand ml-[56px] mt-1 text-[34px] leading-none text-cobalt">the architect decides, BOT develops</div>
      </Rv>

      {/* The architect and BOT */}
      <Rv step={step} at={0} delay={1500} from="fade" className="absolute bottom-[22px] left-[628px] flex items-end">
        <Architect className="h-[300px] w-auto" />
        <BotMascot tools className="bob -ml-[18px] mb-[2px] h-[176px] w-auto" />
      </Rv>

      {/* Their exchange */}
      <Rv step={step} at={0} delay={1900} className="absolute left-[596px] top-[512px] w-[290px]">
        <div className="relative border-2 border-ink bg-sheet px-4 py-3 shadow-[5px_5px_0_#1c1d24]">
          <div className="mono text-[12px] uppercase tracking-wider text-ink-3">Architect</div>
          <div className="mt-1 text-[21px] font-semibold leading-snug">Fuse it: Cloister Spine + Verandah Weave.</div>
          <span className="absolute -bottom-[16px] left-[92px] block h-[28px] w-[28px] rotate-45 border-b-2 border-r-2 border-ink bg-sheet" />
        </div>
      </Rv>
      <Rv step={step} at={0} delay={2500} className="absolute left-[880px] top-[664px] w-[350px]">
        <div className="relative bg-cobalt px-5 py-4 text-white shadow-[5px_5px_0_#1c1d24]">
          <div className="mono text-[12px] uppercase tracking-wider text-signal">BOT</div>
          <div className="display mt-1 text-[36px] leading-none">Verandah Cloister</div>
          <div className="mt-2 text-[19px] leading-snug text-white/90">Homes gather around shaded courts wrapped by breezy social verandahs.</div>
          <span className="absolute -bottom-[12px] left-[22px] block h-[24px] w-[24px] rotate-45 bg-cobalt" />
        </div>
      </Rv>

      {/* 04 · Reality */}
      <Rv step={step} at={0} delay={3600} from="fade" className="absolute left-[1290px] top-[64px]">
        <div className="flex items-center gap-3">
          <span className="mono grid h-[38px] w-[38px] place-items-center rounded-full border-[3px] border-signal bg-ink text-[15px] font-semibold text-signal">04</span>
          <span className="mono bg-ink/80 px-3 py-1 text-[18px] font-semibold uppercase tracking-[0.14em] text-white">To reality</span>
        </div>
        <div className="mono mt-2 bg-ink/55 px-2 py-1 text-[13px] leading-snug text-white/85">
          LKCSB — Residential Transformation · rendered in BOT the Builder
          <br />
          Illustrative AI concept, not a verified design
        </div>
      </Rv>

      {/* Today: the two parts */}
      <Rv step={step} at={1} from="right" className="absolute bottom-[56px] right-[64px] w-[620px]">
        <div className="bg-ink/90 px-9 pb-8 pt-7 text-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] backdrop-blur-md">
          <div className="mono text-[17px] uppercase tracking-[0.2em] text-signal">Today, in two parts</div>
          <div className="mt-5 flex items-start gap-5 border-t border-white/20 pt-5">
            <span className="display w-[44px] shrink-0 text-[72px] leading-[0.8] text-signal">1</span>
            <div className="flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <span className="display whitespace-nowrap text-[44px] leading-none">The process</span>
                <span className="mono shrink-0 text-[16px] text-white/60">5 min</span>
              </div>
              <div className="serif mt-2 text-[25px] leading-snug text-white/85">What got us to design and build this tool?</div>
            </div>
          </div>
          <div className="mt-5 flex items-start gap-5 border-t border-white/20 pt-5">
            <span className="display w-[44px] shrink-0 text-[72px] leading-[0.8] text-signal">2</span>
            <div className="flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <span className="display whitespace-nowrap text-[44px] leading-none">Platform walkthrough</span>
                <span className="mono shrink-0 text-[16px] text-white/60">7 min</span>
              </div>
              <div className="serif mt-2 text-[25px] leading-snug text-white/85">BOT the Builder, live.</div>
            </div>
          </div>
        </div>
      </Rv>
    </div>
  );
}
