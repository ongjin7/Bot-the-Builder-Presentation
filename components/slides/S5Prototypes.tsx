import type { ReactNode } from "react";

/*
 * 05 — Our early prototypes. Built from our teammate's slide design (16 Dec).
 * Four prototypes, each read the same way: what we built (or did) → what we learnt,
 * with handwritten notes between them naming why we moved on.
 * Screenshots: cropped from the teammate's slide image (public/img/proto-1..4.webp); replace with
 * full-resolution originals when available (same file names).
 */
const STAGES = [
  {
    n: "01",
    title: ["A guided", "path"],
    tag: "Prototypes 1 & 2 · Build1, Build2",
    from: ["Confirmed by the interview", "Creative freedom"],
    builtLabel: "What we built",
    built:
      "Guided steps to a finished idea. BOT suggests, the architect chooses.",
    img: "/img/proto-1.webp",
    alt: "Prototypes 1 and 2: a guided, step-by-step screen asking what to design",
    learnt: "Looked finished, but felt like a phone app and led nowhere.",
  },
  {
    n: "02",
    title: ["Back to the", "whiteboard"],
    tag: "Team sketch · The flow by hand",
    from: ["Screen 3 became", "Prototype 3"],
    builtLabel: "What we did",
    built: "We drew the whole journey as four screens before building again.",
    img: "/img/proto-2.webp",
    alt: "The team's whiteboard sketch of the journey as four screens",
    learnt: "Start with the project: building type, site and brief.",
  },
  {
    n: "03",
    title: ["Context on", "one page"],
    tag: "Prototype 3 · ARC1",
    from: ["From the interview", "02 Context"],
    builtLabel: "What we built",
    built: "Building type, a firm to design for and a site plan, all up front.",
    img: "/img/proto-3.webp",
    alt: "Prototype 3 (ARC1): one page asking for building type, firm and site plan",
    learnt: "Still a form to fill in.",
  },
  {
    n: "04",
    title: ["A working", "studio"],
    tag: "Prototype 4 · BOT the Builder",
    from: ["From the interview", "Day, night & rain"],
    builtLabel: "What we built",
    built: "A board for ideas, live AI, and day, night and rain views.",
    img: "/img/proto-4.webp",
    alt: "Prototype 4: the BOT the Builder studio board",
    learnt: "Our test architect never used the creative tools.",
  },
];

const NOTES = ["too rigid", "context first", "different conditions"];

const COL = 400;
const GAP = 48;
const IMG_H = 232;

function Label({ children }: { children: ReactNode }) {
  return (
    <div className="mono text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-3">
      {children}
    </div>
  );
}

export default function S5Prototypes() {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden px-[88px] pt-[60px]">
      <h2 className="display text-[92px] leading-none text-ink">
        Our early <span className="text-cobalt">prototypes.</span>
      </h2>

      <div
        className="relative mt-[40px] grid"
        style={{ gridTemplateColumns: `repeat(4, ${COL}px)`, columnGap: GAP }}
      >
        {STAGES.map((s) => (
          <div key={s.n}>
            {/* header: fixed height so the dividers align */}
            <div className="grid h-[84px] grid-cols-[auto_1fr] items-start gap-x-3 border-b-[3px] border-ink">
              <span className="display text-[80px] leading-[0.8] text-cobalt">
                {s.n}
              </span>
              <span className="display pt-[4px] text-[30px] leading-[1] text-ink">
                {s.title[0]}
                <br />
                {s.title[1]}
              </span>
            </div>
            <div className="mono mt-3 whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.06em] text-route">
              {s.tag}
            </div>
            <div className="mono mt-1 whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-2">
              ↳ {s.from[0]} · <span className="text-cobalt">{s.from[1]}</span>
            </div>

            <div className="mt-4">
              <Label>{s.builtLabel}</Label>
              <p className="serif mt-1 h-[58px] text-[22px] italic leading-[1.25] text-ink">
                {s.built}
              </p>
            </div>

            <figure
              className="mt-3 bg-white p-[6px] shadow-[0_12px_24px_-14px_rgb(0_0_0/0.5)]"
              style={{ height: IMG_H }}
            >
              <img
                src={s.img}
                alt={s.alt}
                className="h-full w-full object-cover"
              />
            </figure>

            <div className="mt-4">
              <Label>
                <span className="text-cobalt">What we learnt</span>
              </Label>
              <p className="mt-1 text-[23px] font-bold leading-[1.2] text-cobalt">
                {s.learnt}
              </p>
            </div>
          </div>
        ))}

        {/* handwritten notes, straddling the gaps between screenshots */}
        {NOTES.map((t, i) => {
          const centre = (i + 1) * COL + i * GAP + GAP / 2;
          return (
            <div
              key={t}
              className="absolute z-10 w-[204px] bg-signal-50 px-3 pb-3 pt-4 text-center shadow-[0_8px_16px_-8px_rgb(0_0_0/0.45)]"
              style={{
                left: centre,
                top: 314,
                transform: `translateX(-50%) rotate(${[-3, 2, -2][i]}deg)`,
              }}
            >
              <div className="hand text-[26px] leading-none text-route">
                {t}
              </div>
              <svg
                viewBox="0 0 60 14"
                className="mx-auto mt-1 h-[12px] w-[52px]"
                aria-hidden="true"
              >
                <path
                  d="M3 8 C 18 2, 36 12, 52 6 M45 2 L53 6 L46 11"
                  fill="none"
                  stroke="#e2402a"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          );
        })}
      </div>

      {/* what was missing */}
      <div className="absolute left-[88px] right-[88px] top-[838px] flex items-center gap-8 bg-cobalt px-8 py-5 text-white shadow-[8px_8px_0_#1c1d24]">
        <div className="mono shrink-0 text-[13px] font-semibold uppercase leading-snug tracking-[0.14em] text-signal">
          ★ What was missing
          <br />
          <span className="text-white/70">· Interview point 03</span>
        </div>
        <p className="flex-1 text-[30px] leading-tight">
          <b>A creative engine.</b> Better screens did not give us better ideas.
        </p>
        <span className="mono shrink-0 text-[14px] font-semibold uppercase tracking-[0.14em] text-white/80">
          Next · our experiments →
        </span>
      </div>
      <svg
        viewBox="0 0 120 60"
        className="absolute right-[120px] top-[786px] h-[52px] w-[110px]"
        aria-hidden="true"
      >
        <path
          d="M4 6 C 50 10, 90 20, 108 50 M98 44 L108 52 L112 40"
          fill="none"
          stroke="#e2402a"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* lab note */}
      <div className="absolute bottom-[40px] left-[88px] flex items-baseline gap-4">
        <span className="mono shrink-0 -rotate-2 bg-route px-2 py-[2px] text-[13px] font-bold uppercase tracking-[0.16em] text-white">
          Lab note
        </span>
        <p className="hand text-[36px] leading-none text-cobalt">
          Our prototypes showed us{" "}
          <span className="bg-signal/70 px-1">
            how architects should meet the tool
          </span>
          .{" "}
          <span className="bg-signal/70 px-1">
            What the AI should actually do
          </span>
          , we had to test.
        </p>
      </div>
    </div>
  );
}
