import type { ReactNode } from "react";
import { IMG } from "@/lib/assets";

/* Requirements analysis: what the architect told us (report Appendix C) → the need we read from it → the feature we proposed. */
type Row = {
  insight: string;
  need: string;
  feature: string;
  insightArt?: ReactNode;
  featureArt?: ReactNode;
};

const thumb = "block shrink-0 border border-white/70 object-cover";

const ROWS: Row[] = [
  {
    insight:
      "Inspiration draws heavily on experience, books and existing references.",
    need: "Discover ideas beyond familiar architectural designs.",
    feature: "AI-generated cross-domain inspirations.",
    insightArt: (
      <div className="flex gap-1">
        <img
          src={IMG.srcBooks}
          alt="Architecture books"
          className={`${thumb} h-[78px] w-[66px] border-line`}
        />
        <img
          src={IMG.srcWeb}
          alt="Web search for modern architecture"
          className={`${thumb} h-[78px] w-[66px] border-line object-left`}
        />
      </div>
    ),
  },
  {
    insight:
      "Architecture must respond to its site, surroundings and client requirements.",
    need: "Generate contextually relevant designs.",
    feature: "Structured project brief, site plan and location map inputs.",
    featureArt: (
      <img
        src={IMG.lkSite}
        alt="A location map uploaded to BOT"
        className={`${thumb} h-[78px] w-[100px]`}
        style={{ objectPosition: "62% 70%" }}
      />
    ),
  },
  {
    insight: "ChatGPT already produces useful first-cut visualisations.",
    need: "Explore and develop ideas before committing to a design.",
    feature: "Interactive creative exploration and human–AI co-creation.",
    insightArt: (
      <div className="flex items-center gap-1">
        <img
          src={IMG.katongPlan}
          alt="Katong location plan"
          className={`${thumb} h-[78px] w-[62px] border-line bg-white`}
        />
        <span className="text-[16px] font-bold text-route">›</span>
        <img
          src={IMG.katongConcept}
          alt="ChatGPT-generated Peranakan concept for Katong"
          className={`${thumb} h-[78px] w-[62px] border-line`}
        />
      </div>
    ),
  },
  {
    insight:
      "Viewing the same building under different conditions is valuable.",
    need: "Understand the design in different environmental settings.",
    feature: "Consistent day, night and rain perspectives.",
    featureArt: (
      <div className="flex gap-1">
        {[IMG.lkDay, IMG.lkNight, IMG.lkRain].map((src, i) => (
          <img
            key={src}
            src={src}
            alt={["Day view", "Night view", "Rain view"][i]}
            className={`${thumb} h-[78px] w-[44px]`}
          />
        ))}
      </div>
    ),
  },
];

const NUM_W = 56;
const ARROW_W = 46;
const CARD_W = 412;
const ROW_H = 124;
const HEAD_H = 68;
const NOTCH = 26;

const HEADS = [
  {
    t: "Practitioner insight",
    s: "What we heard",
    bg: "#e4e0d2",
    fg: "#1c1d24",
    sub: "#4a4b55",
  },
  {
    t: "User need",
    s: "What architects need",
    bg: "#cbd1f7",
    fg: "#17258f",
    sub: "#17258f",
  },
  {
    t: "Proposed feature",
    s: "Our interpretation",
    bg: "#293fd5",
    fg: "#ffffff",
    sub: "#f1cf54",
  },
];

function chevron(i: number) {
  const tip =
    i < 2
      ? `calc(100% - ${NOTCH}px) 0, 100% 50%, calc(100% - ${NOTCH}px) 100%`
      : "100% 0, 100% 100%";
  const tail = i > 0 ? `, ${NOTCH}px 50%` : "";
  return `polygon(0 0, ${tip}, 0 100%${tail})`;
}

function Arrow() {
  return (
    <div
      className="flex shrink-0 items-center justify-center"
      style={{ width: ARROW_W }}
    >
      <svg viewBox="0 0 30 20" className="h-[18px] w-[28px]" aria-hidden="true">
        <path
          d="M2 10 H24 M17 3 L25 10 L17 17"
          fill="none"
          stroke="#e2402a"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** 04 — From practitioner insights to product requirements. */
export default function S4Architects() {
  return (
    <div className="grid-paper absolute inset-0 px-[88px] pt-[70px]">
      <h2 className="display text-[78px] leading-none text-ink">
        From practitioner insights{" "}
        <span className="text-cobalt">to product requirements.</span>
      </h2>

      <div className="mt-[44px] flex gap-[44px]">
        {/* The practitioner */}
        <div className="w-[296px] shrink-0">
          <div className="mono text-[15px] font-semibold uppercase tracking-[0.12em] text-ink-2">
            Practitioner interview
          </div>
          <div className="relative mt-4 rotate-[-2deg] bg-white p-[8px] shadow-[0_12px_28px_-14px_rgb(0_0_0/0.5)]">
            <img
              src={IMG.modeCard}
              alt="Business card: Ong Eng Woon, Director, Mode Architects Pte Ltd"
              className="block w-full"
            />
          </div>
          <div className="mt-6 text-[25px] font-semibold leading-tight">
            Ong Eng Woon
          </div>
          <div className="mt-1 text-[19px] leading-snug text-ink-2">
            Founder &amp; Director
            <br />
            Mode Architects Pte Ltd
          </div>
          <div className="mt-4 border-t-2 border-ink pt-3 text-[17px] leading-snug text-ink-2">
            Face-to-face interview conducted by <b className="text-ink">Jin</b>
          </div>
          <div className="serif mt-2 text-[17px] italic text-ink-3">
            Detailed findings: Report Appendix C
          </div>
        </div>

        {/* Requirements analysis */}
        <div className="flex-1">
          {/* Column heads as one chevron band */}
          <div className="flex" style={{ paddingLeft: NUM_W }}>
            {HEADS.map((h, i) => (
              <div
                key={h.t}
                className="flex flex-col justify-center"
                style={{
                  width: i < 2 ? CARD_W + ARROW_W + NOTCH - 8 : CARD_W,
                  marginRight: i < 2 ? -(NOTCH - 8) : 0,
                  height: HEAD_H,
                  background: h.bg,
                  clipPath: chevron(i),
                  paddingLeft: i === 0 ? 18 : NOTCH + 14,
                }}
              >
                <span
                  className="display text-[30px] leading-none"
                  style={{ color: h.fg }}
                >
                  {h.t}
                </span>
                <span
                  className="mono mt-1 text-[13px] font-semibold uppercase tracking-[0.1em]"
                  style={{ color: h.sub }}
                >
                  {h.s}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-[12px]">
            {ROWS.map((r, i) => (
              <div
                key={r.need}
                className="flex items-stretch"
                style={{ height: ROW_H }}
              >
                <div
                  className="display flex shrink-0 items-center text-[46px] leading-none text-cobalt"
                  style={{ width: NUM_W }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                {/* insight */}
                <div
                  className="flex shrink-0 items-center gap-3 border-2 border-ink bg-sheet px-4"
                  style={{ width: CARD_W }}
                >
                  <p className="serif flex-1 text-[22px] italic leading-[1.2] text-ink">
                    {r.insight}
                  </p>
                  {r.insightArt}
                </div>
                <Arrow />
                {/* need */}
                <div
                  className="flex shrink-0 items-center bg-cobalt-100 px-5"
                  style={{ width: CARD_W }}
                >
                  <p className="text-[23px] font-semibold leading-[1.25] text-navy">
                    {r.need}
                  </p>
                </div>
                <Arrow />
                {/* feature */}
                <div
                  className="flex shrink-0 items-center gap-3 bg-cobalt px-5 text-white"
                  style={{ width: CARD_W }}
                >
                  <p className="flex-1 text-[23px] font-semibold leading-[1.25]">
                    {r.feature}
                  </p>
                  {r.featureArt}
                </div>
              </div>
            ))}
          </div>

          <div
            className="mono mt-3 text-[13px] text-ink-3"
            style={{ paddingLeft: NUM_W }}
          >
            Requirements analysis · insights paraphrase the interview · needs
            and features are our team’s interpretation, not the architect’s
            specification
          </div>
        </div>
      </div>

      <div className="absolute inset-x-[88px] bottom-[48px] flex items-stretch bg-signal">
        <div className="mono flex w-[150px] shrink-0 items-center bg-ink px-5 text-[15px] leading-tight text-white">
          Problem statement
        </div>
        <p className="px-7 py-5 text-[29px] font-semibold leading-[1.22] text-ink">
          How might we help architects explore a wider range of unconventional
          yet practical design concepts, grounded in the context of each
          project, while preserving their creative freedom and professional
          judgement?
        </p>
      </div>
    </div>
  );
}
