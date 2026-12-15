import { IMG } from "@/lib/assets";
import { Rv } from "../ui";

const INK = "#1c1d24";
const COBALT = "#293fd5";
const SIGNAL = "#f1cf54";
const ROUTE = "#e2402a";
const SHEET = "#fbfaf6";

/** Crayon look: wobble the line, then let the paper show through as grain. */
function CrayonFilter() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <filter id="crayon" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="4" xChannelSelector="R" yChannelSelector="G" result="wobbly" />
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="8" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.55" result="mask" />
          <feComposite in="wobbly" in2="mask" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}

/** The architect at the drafting table, pencil in hand. */
function Architect() {
  return (
    <g transform="translate(330 560) scale(1.4)" strokeWidth="3.6">
      <path d="M50 182 L46 282 L66 282 L74 206 L82 282 L102 282 L98 182 Z" fill="#3a3b46" />
      <path d="M40 284 L68 284 L68 293 L34 293 Z" fill={INK} />
      <path d="M80 284 L106 284 L116 293 L80 293 Z" fill={INK} />
      <path d="M42 84 Q74 72 106 84 L114 186 L34 186 Z" fill={COBALT} />
      <path d="M62 80 L74 110 L86 80" fill={SHEET} />
      <path d="M44 92 L34 150 L48 156" fill="none" />
      {/* arm reaching to the board with a pencil */}
      <path d="M104 92 L136 124 L170 118" fill="none" />
      <path d="M168 104 L196 132" stroke={SIGNAL} strokeWidth="9" />
      <path d="M196 132 L202 138" strokeWidth="3" />
      <line x1="74" y1="64" x2="74" y2="78" />
      <circle cx="74" cy="42" r="24" fill={SHEET} />
      <path d="M50 40 Q50 14 74 14 Q98 14 98 38 Q88 26 72 28 Q58 30 50 40 Z" fill={INK} />
      <circle cx="66" cy="44" r="7.5" fill="#fff" strokeWidth="2.6" />
      <circle cx="88" cy="44" r="7.5" fill="#fff" strokeWidth="2.6" />
      <line x1="73.5" y1="43" x2="80.5" y2="43" strokeWidth="2.6" />
      <circle cx="67" cy="45" r="2.4" fill={INK} stroke="none" />
      <circle cx="89" cy="45" r="2.4" fill={INK} stroke="none" />
      <path d="M70 58 Q78 64 86 58" fill="none" strokeWidth="2.6" />
      <circle cx="96" cy="54" r="4.5" fill="#f4a9a0" stroke="none" />
      <circle cx="58" cy="54" r="4.5" fill="#f4a9a0" stroke="none" />
    </g>
  );
}

/** BOT (same geometry as the app's mascot), waving a spanner. */
function Bot() {
  return (
    <g transform="translate(858 696) scale(1.9)" strokeWidth="2.8">
      <line x1="88" y1="92" x2="112" y2="70" />
      <line x1="112" y1="70" x2="122" y2="44" />
      <rect x="112" y="28" width="30" height="14" rx="3" fill={COBALT} transform="rotate(28 127 35)" />
      <circle cx="112" cy="70" r="5" fill="#fff" />
      <line x1="32" y1="92" x2="12" y2="80" />
      <line x1="60" y1="20" x2="60" y2="32" />
      <path d="M60 4 L68 12 L60 20 L52 12 Z" fill={SIGNAL} />
      <rect x="24" y="32" width="72" height="40" rx="12" fill="#fff" />
      <circle cx="48" cy="52" r="11" fill="#fff" />
      <circle cx="46" cy="52" r="7" fill={COBALT} />
      <path d="M68 50 Q76 58 84 50" fill="none" />
      <rect x="32" y="78" width="56" height="40" rx="8" fill={COBALT} />
      <rect x="40" y="86" width="22" height="18" rx="3" fill="#cbd1f7" />
      <circle cx="76" cy="90" r="4" fill={SIGNAL} />
      <line x1="68" y1="100" x2="82" y2="100" stroke="#fff" />
      <line x1="68" y1="107" x2="80" y2="107" stroke="#fff" />
      <line x1="60" y1="118" x2="60" y2="130" />
      <line x1="60" y1="130" x2="40" y2="146" />
      <line x1="60" y1="130" x2="80" y2="146" />
      <line x1="60" y1="130" x2="60" y2="146" />
    </g>
  );
}

/** 02 — An architect and BOT spinning ideas into a building; then today's two parts. */
export default function S2Agenda({ step }: { step: number }) {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden">
      <CrayonFilter />

      {/* Headline */}
      <h2 className="display absolute left-[88px] top-[84px] text-[112px] leading-[0.86] text-ink">
        Today, we build
        <br />
        <span className="text-cobalt">something different.</span>
      </h2>
      <div className="hand absolute left-[92px] top-[318px] text-[46px] leading-none text-ink-2">an architect and a bot, spinning ideas together…</div>

      {/* The scene */}
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g filter="url(#crayon)" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          {/* ground */}
          <path d="M240 982 C 500 974, 800 990, 1160 978" fill="none" strokeWidth="6" />
          {/* drafting table */}
          <path d="M560 716 L842 668 L858 732 L574 782 Z" fill={SHEET} />
          <path d="M610 760 L652 728 M640 754 L700 712 M690 748 L760 700 M760 735 L800 706" stroke={COBALT} strokeWidth="4" fill="none" />
          <path d="M604 778 L584 980 M820 738 L846 980 M594 880 L834 860" fill="none" />

          <Architect />
          <Bot />

          {/* the idea swirl, from the board up to the building */}
          <path
            className="bp-fade"
            d="M716 690 C 640 590, 760 520, 820 572 C 880 624, 780 690, 740 610 C 690 500, 880 420, 960 480 C 1030 532, 960 600, 930 540 C 890 460, 1030 380, 1110 410 C 1170 432, 1190 440, 1236 420"
            fill="none"
            stroke={COBALT}
            strokeWidth="7"
            style={{ animationDelay: "400ms" }}
          />

          {/* doodles riding the swirl */}
          <g className="bp-fade" style={{ animationDelay: "700ms" }}>
            <circle cx="620" cy="520" r="30" fill={SIGNAL} />
            <path d="M606 552 L634 552 M608 564 L632 564" fill="none" />
            <path d="M620 470 L620 452 M576 488 L562 476 M664 488 L678 476" fill="none" stroke={SIGNAL} strokeWidth="6" />
          </g>
          <g className="bp-fade" style={{ animationDelay: "1000ms" }}>
            <path d="M860 370 L871 398 L901 399 L878 418 L886 447 L860 431 L834 447 L842 418 L819 399 L849 398 Z" fill={ROUTE} />
          </g>
          <g className="bp-fade" style={{ animationDelay: "1300ms" }}>
            <path d="M1010 600 L1010 552 Q1036 518 1062 552 L1062 600" fill="none" stroke={ROUTE} strokeWidth="6" />
            <path d="M996 600 L1076 600" fill="none" />
          </g>
          <g className="bp-fade" style={{ animationDelay: "1600ms" }}>
            <path d="M1050 330 Q1090 280 1130 320 Q1090 368 1050 330 Z" fill="#7cc27a" />
            <path d="M1052 330 L1124 322" fill="none" strokeWidth="3" />
          </g>
          <g className="bp-fade" stroke={SIGNAL} strokeWidth="6" fill="none" style={{ animationDelay: "1900ms" }}>
            <path d="M740 420 l0 30 M725 435 l30 0" />
            <path d="M1180 520 l0 26 M1167 533 l26 0" />
            <path d="M960 300 l0 24 M948 312 l24 0" />
          </g>
        </g>
      </svg>

      {/* …and it becomes a building */}
      <Rv step={step} at={0} delay={1600} from="scale" className="absolute left-[1250px] top-[96px] w-[600px]">
        <div className="relative rotate-[2deg]">
          <img src={IMG.lkDay} alt="BOT's render of the LKCSB residential transformation" className="block aspect-[3/2] w-full object-cover" />
          <svg viewBox="0 0 600 400" preserveAspectRatio="none" className="pointer-events-none absolute -inset-[10px] h-[calc(100%+20px)] w-[calc(100%+20px)]" aria-hidden="true">
            <rect x="6" y="6" width="588" height="388" fill="none" stroke={COBALT} strokeWidth="10" filter="url(#crayon)" />
          </svg>
          <span className="absolute -top-[16px] left-1/2 block h-[30px] w-[120px] -translate-x-1/2 -rotate-3 bg-signal/85" />
        </div>
        <div className="hand mt-4 text-[38px] leading-none text-ink">…and ideas become a building!</div>
        <div className="mono mt-2 text-[13px] text-ink-3">LKCSB · rendered in BOT the Builder · illustrative concept, not a verified design</div>
      </Rv>

      {/* Today, in two parts */}
      <Rv step={step} at={1} from="up" className="absolute left-[1236px] top-[668px] w-[620px]">
        <div className="hand text-[44px] leading-none text-ink">Today, in two parts:</div>
        <div className="mt-4 flex gap-6">
          <div className="w-[296px] -rotate-2 bg-signal px-6 pb-6 pt-5 shadow-[0_14px_24px_-12px_rgb(0_0_0/0.45)]">
            <div className="flex items-baseline justify-between">
              <span className="hand text-[64px] leading-none text-ink">1</span>
              <span className="mono text-[15px] text-ink-2">5 min</span>
            </div>
            <div className="display mt-1 text-[42px] leading-none">The process</div>
            <div className="mt-2 text-[21px] leading-snug text-ink-2">What got us to design and build this tool?</div>
          </div>
          <div className="w-[296px] rotate-[1.5deg] bg-cobalt px-6 pb-6 pt-5 text-white shadow-[0_14px_24px_-12px_rgb(0_0_0/0.45)]">
            <div className="flex items-baseline justify-between">
              <span className="hand text-[64px] leading-none text-signal">2</span>
              <span className="mono text-[15px] text-white/75">7 min</span>
            </div>
            <div className="display mt-1 text-[42px] leading-none">Platform walkthrough</div>
            <div className="mt-2 text-[21px] leading-snug text-white/85">BOT the Builder, live.</div>
          </div>
        </div>
      </Rv>
    </div>
  );
}
