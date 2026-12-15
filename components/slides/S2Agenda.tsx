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
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="2"
            seed="3"
            result="wobble"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="wobble"
            scale="4"
            xChannelSelector="R"
            yChannelSelector="G"
            result="wobbly"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.1"
            numOctaves="2"
            seed="8"
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.55"
            result="mask"
          />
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
      <path
        d="M50 182 L46 282 L66 282 L74 206 L82 282 L102 282 L98 182 Z"
        fill="#3a3b46"
      />
      <path d="M40 284 L68 284 L68 293 L34 293 Z" fill={INK} />
      <path d="M80 284 L106 284 L116 293 L80 293 Z" fill={INK} />
      <path d="M42 84 Q74 72 106 84 L114 186 L34 186 Z" fill={COBALT} />
      <path d="M62 80 L74 110 L86 80" fill={SHEET} />
      <path d="M44 92 L34 150 L48 156" fill="none" />
      {/* arm reaching to the board with a pencil */}
      <g className="anim-arm">
        <path d="M104 92 L136 124 L170 118" fill="none" />
        <path d="M168 104 L196 132" stroke={SIGNAL} strokeWidth="9" />
        <path d="M196 132 L202 138" strokeWidth="3" />
      </g>
      <line x1="74" y1="64" x2="74" y2="78" />
      <g className="anim-head">
        <circle cx="74" cy="42" r="24" fill={SHEET} />
        <path
          d="M50 40 Q50 14 74 14 Q98 14 98 38 Q88 26 72 28 Q58 30 50 40 Z"
          fill={INK}
        />
        <circle cx="66" cy="44" r="7.5" fill="#fff" strokeWidth="2.6" />
        <circle cx="88" cy="44" r="7.5" fill="#fff" strokeWidth="2.6" />
        <line x1="73.5" y1="43" x2="80.5" y2="43" strokeWidth="2.6" />
        <circle cx="67" cy="45" r="2.4" fill={INK} stroke="none" />
        <circle cx="89" cy="45" r="2.4" fill={INK} stroke="none" />
        <path d="M70 58 Q78 64 86 58" fill="none" strokeWidth="2.6" />
        <circle cx="96" cy="54" r="4.5" fill="#f4a9a0" stroke="none" />
        <circle cx="58" cy="54" r="4.5" fill="#f4a9a0" stroke="none" />
      </g>
    </g>
  );
}

/** BOT (same geometry as the app's mascot), waving a spanner. */
function Bot() {
  return (
    <g transform="translate(858 696) scale(1.9)" strokeWidth="2.8">
      <g className="anim-bob">
        <g className="anim-wave">
          <line x1="88" y1="92" x2="112" y2="70" />
          <line x1="112" y1="70" x2="122" y2="44" />
          <rect
            x="112"
            y="28"
            width="30"
            height="14"
            rx="3"
            fill={COBALT}
            transform="rotate(28 127 35)"
          />
          <circle cx="112" cy="70" r="5" fill="#fff" />
        </g>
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

      {/* Everything but the agenda steps back once the agenda appears */}
      <div
        className={`rv absolute inset-0 ${step >= 1 ? "opacity-55 saturate-50" : ""}`}
      >
        <div className="hand absolute left-[92px] top-[318px] text-[46px] leading-none text-ink-2">
          an architect and a bot, spinning ideas together…
        </div>

        {/* The scene */}
        <svg
          viewBox="0 0 1920 1080"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <g
            filter="url(#crayon)"
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <g transform="translate(-190 45) scale(0.85)">
              {/* ground */}
              <path
                d="M330 982 C 560 974, 820 990, 1160 978"
                fill="none"
                strokeWidth="6"
              />
              {/* drafting table */}
              <path d="M560 716 L842 668 L858 732 L574 782 Z" fill={SHEET} />
              <path
                d="M610 760 L652 728 M640 754 L700 712 M690 748 L760 700 M760 735 L800 706"
                stroke={COBALT}
                strokeWidth="4"
                fill="none"
              />
              <path
                d="M604 778 L584 980 M820 738 L846 980 M594 880 L834 860"
                fill="none"
              />

              <Architect />
              <Bot />
            </g>

            {/* the idea swirl, from the board up to the building */}
            <path
              className="bp-fade"
              d="M420 626 C 360 520, 480 450, 540 500 C 600 550, 500 610, 470 530 C 430 420, 640 380, 720 430 C 790 476, 720 540, 690 486 C 650 410, 830 360, 910 400 C 990 440, 1010 480, 1090 456 C 1160 436, 1190 430, 1236 420"
              fill="none"
              stroke={COBALT}
              strokeWidth="7"
              style={{ animationDelay: "400ms" }}
            />

            {/* doodles riding the swirl */}
            <g className="bp-fade" style={{ animationDelay: "700ms" }}>
              <g className="anim-float">
                <circle cx="250" cy="470" r="28" fill={SIGNAL} />
                <path d="M237 500 L263 500 M239 511 L261 511" fill="none" />
                <path
                  d="M250 424 L250 406 M208 440 L195 428 M292 440 L305 428"
                  fill="none"
                  stroke={SIGNAL}
                  strokeWidth="6"
                />
              </g>
            </g>
            <g className="bp-fade" style={{ animationDelay: "1000ms" }}>
              <g className="anim-float" style={{ animationDelay: "-1.2s" }}>
                <path
                  d="M640 400 L651 428 L681 429 L658 448 L666 477 L640 461 L614 477 L622 448 L599 429 L629 428 Z"
                  fill={ROUTE}
                />
              </g>
            </g>
            <g className="bp-fade" style={{ animationDelay: "1300ms" }}>
              <g className="anim-float" style={{ animationDelay: "-2.1s" }}>
                <path
                  d="M820 600 L820 552 Q846 518 872 552 L872 600"
                  fill="none"
                  stroke={ROUTE}
                  strokeWidth="6"
                />
                <path d="M806 600 L886 600" fill="none" />
              </g>
            </g>
            <g className="bp-fade" style={{ animationDelay: "1600ms" }}>
              <g className="anim-float" style={{ animationDelay: "-0.6s" }}>
                <path
                  d="M1010 560 Q1050 510 1090 550 Q1050 598 1010 560 Z"
                  fill="#7cc27a"
                />
                <path d="M1012 560 L1084 552" fill="none" strokeWidth="3" />
              </g>
            </g>
            <g
              className="bp-fade"
              stroke={SIGNAL}
              strokeWidth="6"
              fill="none"
              style={{ animationDelay: "1900ms" }}
            >
              <path d="M540 380 l0 30 M525 395 l30 0" />
              <path d="M1160 520 l0 26 M1147 533 l26 0" />
              <path d="M960 330 l0 24 M948 342 l24 0" />
            </g>
          </g>
        </svg>

        {/* Together, they are BOT the Builder */}
        <Rv
          step={step}
          at={0}
          delay={900}
          from="up"
          className="absolute left-[96px] top-[924px] flex items-center gap-4"
        >
          <span className="hand text-[44px] leading-none text-ink">
            architect
          </span>
          <span className="hand text-[48px] leading-none text-route">+</span>
          <span className="hand text-[44px] leading-none text-ink">bot</span>
          <span className="hand text-[48px] leading-none text-route">=</span>
          <span className="display -rotate-2 bg-signal px-4 py-1 text-[46px] leading-none text-ink shadow-[4px_4px_0_#1c1d24]">
            BOT <span className="text-cobalt">the Builder</span>
          </span>
        </Rv>

        {/* …and it becomes a building */}
        <Rv
          step={step}
          at={0}
          delay={1600}
          from="scale"
          className="absolute left-[1250px] top-[96px] w-[600px]"
        >
          <div className="relative rotate-[2deg]">
            <img
              src={IMG.lkDay}
              alt="BOT's render of the LKCSB residential transformation"
              className="block aspect-[3/2] w-full object-cover"
            />
            <svg
              viewBox="0 0 600 400"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -inset-[10px] h-[calc(100%+20px)] w-[calc(100%+20px)]"
              aria-hidden="true"
            >
              <rect
                x="6"
                y="6"
                width="588"
                height="388"
                fill="none"
                stroke={COBALT}
                strokeWidth="10"
                filter="url(#crayon)"
              />
            </svg>
            <span className="absolute -top-[16px] left-1/2 block h-[30px] w-[120px] -translate-x-1/2 -rotate-3 bg-signal/85" />
          </div>
          <div className="hand mt-4 text-[38px] leading-none text-ink">
            …and ideas become a building!
          </div>
          <div className="mono mt-2 text-[13px] text-ink-3">
            LKCSB · rendered in BOT the Builder · illustrative concept, not a
            verified design
          </div>
        </Rv>
      </div>

      {/* Today, in two parts: the focus of the session */}
      <Rv
        step={step}
        at={1}
        from="scale"
        className="absolute left-[1120px] top-[628px] w-[760px]"
      >
        <div className="flex items-end gap-4">
          <span className="mono bg-route px-3 py-1 text-[18px] font-semibold uppercase tracking-[0.16em] text-white">
            Today’s focus
          </span>
          <span className="hand text-[56px] leading-[0.8] text-ink">
            in two parts
          </span>
        </div>
        <svg
          viewBox="0 0 420 16"
          className="mt-1 h-[16px] w-[420px]"
          aria-hidden="true"
        >
          <path
            d="M4 10 C 120 2, 260 14, 416 6"
            fill="none"
            stroke={ROUTE}
            strokeWidth="6"
            strokeLinecap="round"
            filter="url(#crayon)"
          />
        </svg>
        <div className="mt-5 flex gap-7">
          <div className="w-[360px] -rotate-2 bg-signal px-7 pb-7 pt-5 shadow-[0_22px_34px_-14px_rgb(0_0_0/0.5)]">
            <div className="flex items-baseline justify-between">
              <span className="hand text-[84px] leading-none text-ink">1</span>
              <span className="mono text-[18px] font-semibold text-ink-2">
                5 min
              </span>
            </div>
            <div className="display mt-1 text-[56px] leading-none">
              The process
            </div>
            <div className="mt-3 text-[25px] leading-snug text-ink-2">
              What got us to design and build this tool?
            </div>
          </div>
          <div className="w-[360px] rotate-[1.5deg] bg-cobalt px-7 pb-7 pt-5 text-white shadow-[0_22px_34px_-14px_rgb(0_0_0/0.5)]">
            <div className="flex items-baseline justify-between">
              <span className="hand text-[84px] leading-none text-signal">
                2
              </span>
              <span className="mono text-[18px] font-semibold text-white/80">
                7 min
              </span>
            </div>
            <div className="display mt-1 text-[56px] leading-none">
              Platform walkthrough
            </div>
            <div className="mt-3 text-[25px] leading-snug text-white/85">
              BOT the Builder, live.
            </div>
          </div>
        </div>
      </Rv>
    </div>
  );
}
