import type { CSSProperties, ReactNode } from "react";
import { IMG } from "@/lib/assets";

/*
 * 04 — Understanding how architects create.
 * Pinned interview card (left) and three findings. Every finding reads the same way:
 * WHAT WE HEARD (the interview, report Appendix C) → [OUR OBSERVATION, finding 01 only] → WHAT IT MEANS FOR BOT (our interpretation).
 * One grid, so the headings, findings, evidence and implications line up across the three columns.
 * Finding 03, the core opportunity, is wider and carries the solid blue implication.
 */
const at = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const Heard = ({ children }: { children: ReactNode }) => (
  <div>
    <div className="mono text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-3">
      What we heard
    </div>
    <p className="serif mt-1 text-[23px] italic leading-[1.25] text-ink">
      {children}
    </p>
  </div>
);

const Means = ({
  children,
  core = false,
}: {
  children: ReactNode;
  core?: boolean;
}) => (
  <div
    className={`h-full px-5 py-4 ${core ? "bg-cobalt text-white shadow-[8px_8px_0_#1c1d24]" : "border-t-[4px] border-cobalt bg-cobalt-50 text-navy"}`}
  >
    <div
      className={`mono text-[13px] font-semibold uppercase tracking-[0.16em] ${core ? "text-signal" : "text-cobalt"}`}
    >
      {core
        ? "★ What it means for BOT · our core opportunity"
        : "What it means for BOT"}
    </div>
    <p
      className={`mt-1 font-semibold leading-[1.28] ${core ? "text-[24px]" : "text-[21px]"}`}
    >
      {children}
    </p>
  </div>
);

/** Fixed-height header: number and heading share a top line, the divider sits at the same y in every column. */
function Title({
  n,
  children,
  core = false,
}: {
  n: string;
  children: ReactNode;
  core?: boolean;
}) {
  return (
    <div className="grid h-[90px] grid-cols-[auto_1fr] items-start gap-x-3 border-b-[4px] border-ink">
      <span
        className={`display text-[84px] leading-[0.8] ${core ? "text-cobalt" : "text-cobalt/80"}`}
      >
        {n}
      </span>
      <span className="display pt-[3px] text-[32px] leading-[1] text-ink">
        {children}
      </span>
    </div>
  );
}

/** A loose site sketch: boundary, neighbours, trees, north point. */
function SiteSketch() {
  return (
    <svg
      viewBox="0 0 360 160"
      className="block h-full w-full"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#1c1d24"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M14 128 C 90 122, 210 132, 346 124"
          stroke="#7b7c86"
          strokeDasharray="6 6"
        />
        <path
          d="M14 30 C 120 36, 230 26, 346 32"
          stroke="#7b7c86"
          strokeDasharray="6 6"
        />
        <rect x="24" y="52" width="64" height="58" stroke="#7b7c86" />
        <rect x="270" y="48" width="66" height="64" stroke="#7b7c86" />
        <path
          d="M110 46 L240 44 L250 116 L104 118 Z"
          stroke="#e2402a"
          strokeWidth="3"
          strokeDasharray="10 6"
        />
        <circle cx="132" cy="70" r="11" fill="#cdebc8" />
        <circle cx="222" cy="96" r="13" fill="#cdebc8" />
        <path
          d="M150 104 C 170 80, 200 76, 226 58"
          stroke="#293fd5"
          strokeWidth="3"
        />
      </g>
      <g transform="translate(318 140)">
        <path d="M0 -14 L6 6 L0 2 L-6 6 Z" fill="#1c1d24" />
      </g>
      <text
        x="176"
        y="148"
        textAnchor="middle"
        className="hand"
        fontSize="20"
        fill="#e2402a"
      >
        site, surroundings, client
      </text>
    </svg>
  );
}

export default function S4Architects() {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden px-[88px] pt-[60px]">
      <h2 className="display text-[92px] leading-none text-ink">
        Understanding how{" "}
        <span className="text-cobalt">architects create.</span>
      </h2>

      <div
        className="mt-[44px] grid gap-x-[40px]"
        style={{
          gridTemplateColumns: "300px 350px 350px 1fr",
          gridTemplateRows: "auto auto 262px auto",
          rowGap: 18,
        }}
      >
        {/* ── The interview, pinned ── */}
        <div
          className="rise relative row-span-4"
          style={{ ...at(0), gridRow: "1 / span 4" }}
        >
          <div className="relative rotate-[-2.5deg] bg-white px-4 pb-5 pt-6 shadow-[0_18px_34px_-16px_rgb(0_0_0/0.5)]">
            <span className="absolute left-1/2 top-[-12px] block h-[26px] w-[26px] -translate-x-1/2 rounded-full bg-route shadow-[0_4px_6px_rgb(0_0_0/0.35)]" />
            <div className="mono mb-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-route">
              Practitioner interview
            </div>
            <img
              src={IMG.modeCard}
              alt="Business card: Ong Eng Woon, Director, Mode Architects Pte Ltd"
              className="block w-full border border-line"
            />
            <div className="mt-4 text-[25px] font-semibold leading-tight text-ink">
              Ong Eng Woon
            </div>
            <div className="text-[18px] leading-snug text-ink-2">
              Founder &amp; Director
              <br />
              Mode Architects Pte Ltd
            </div>
            <div className="hand mt-3 text-[27px] leading-[1.05] text-cobalt">
              Interviewed by Jin,
              <br />
              face to face
            </div>
            <div className="mono mt-2 text-[12px] text-ink-3">
              Report Appendix C
            </div>
          </div>

          {/* Also noted: a sticky note */}
          <div className="relative mt-8 rotate-[1.5deg] bg-signal-50 px-4 pb-4 pt-3 shadow-[0_10px_20px_-12px_rgb(0_0_0/0.45)]">
            <div className="hand text-[24px] leading-[1.1] text-ink">
              Also noted: seeing one building in different conditions matters
            </div>
            <div className="mt-2 flex items-center gap-2">
              {[IMG.lkDay, IMG.lkNight, IMG.lkRain].map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={["Day view", "Night view", "Rain view"][i]}
                  className="h-[52px] w-[80px] object-cover"
                />
              ))}
            </div>
            <div className="hand mt-1 text-[22px] leading-none text-cobalt">
              → BOT’s day, night &amp; rain views
            </div>
          </div>
        </div>

        {/* ── Row 1: titles ── */}
        <div className="rise" style={at(250)}>
          <Title n="01">Expanding sources of inspiration</Title>
        </div>
        <div className="rise" style={at(450)}>
          <Title n="02">Designing with context</Title>
        </div>
        <div className="rise" style={at(650)}>
          <Title n="03" core>
            Beyond AI visualisation
          </Title>
        </div>

        {/* ── Row 2: what we heard ── */}
        <div className="rise" style={at(300)}>
          <Heard>
            Architects draw inspiration from experience, architectural books,
            online references and brainstorming.
          </Heard>
        </div>
        <div className="rise" style={at(500)}>
          <Heard>
            Good architecture responds to site conditions, surroundings and
            client requirements.
          </Heard>
        </div>
        <div className="rise" style={at(700)}>
          <Heard>
            Ordinary ChatGPT prompting already produced a useful proposal for a
            Katong design competition.
          </Heard>
        </div>

        {/* ── Row 3: evidence ── */}
        <div className="rise flex flex-col" style={at(350)}>
          <div className="flex h-[112px] shrink-0 gap-3">
            <img
              src={IMG.srcBooks}
              alt="Architecture books"
              className="h-full w-1/2 rotate-[-1.5deg] border-[5px] border-white object-cover shadow-[0_8px_16px_-8px_rgb(0_0_0/0.45)]"
            />
            <img
              src={IMG.srcWeb}
              alt="An online search for architectural references"
              className="h-full w-1/2 rotate-[1.5deg] border-[5px] border-white object-cover object-left-top shadow-[0_8px_16px_-8px_rgb(0_0_0/0.45)]"
            />
          </div>
          <div className="mt-5 border-l-[3px] border-dashed border-route pl-3">
            <div className="mono text-[13px] font-semibold uppercase tracking-[0.16em] text-route">
              Our observation
            </div>
            <p className="mt-1 text-[18px] leading-[1.3] text-ink-2">
              In a compact city like Singapore, our everyday exposure to
              different cultures, landscapes and architecture is geographically
              limited.
            </p>
          </div>
        </div>
        <div
          className="rise border-2 border-dashed border-ink-3/60 bg-sheet/70"
          style={at(550)}
        >
          <SiteSketch />
        </div>
        <div className="rise flex items-center gap-2" style={at(750)}>
          <figure className="h-full w-[38%] shrink-0 rotate-[-1.5deg] bg-white p-[5px] shadow-[0_8px_16px_-8px_rgb(0_0_0/0.45)]">
            <img
              src={IMG.katongPlan}
              alt="Katong competition site plan"
              className="h-full w-full object-cover"
            />
          </figure>
          <div className="flex shrink-0 flex-col items-center">
            <span className="hand text-[20px] leading-none text-route">
              + prompt
            </span>
            <svg
              viewBox="0 0 44 20"
              className="h-[18px] w-[40px]"
              aria-hidden="true"
            >
              <path
                d="M2 10 H36 M28 3 L37 10 L28 17"
                fill="none"
                stroke="#e2402a"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <figure className="h-full flex-1 rotate-[1.2deg] bg-white p-[5px] shadow-[0_12px_22px_-10px_rgb(0_0_0/0.5)]">
            <img
              src={IMG.katongConcept}
              alt="ChatGPT's architectural proposal for the Katong site"
              className="h-full w-full object-cover"
            />
          </figure>
        </div>

        {/* ── Row 4: what it means for BOT ── */}
        <div className="rise" style={at(400)}>
          <Means>
            Expand architects’ sources of inspiration through ideas from
            unfamiliar cultures, environments and disciplines.
          </Means>
        </div>
        <div className="rise" style={at(600)}>
          <Means>
            Ground creative exploration in the project brief, site plan and
            surroundings.
          </Means>
        </div>
        <div className="rise" style={at(800)}>
          <Means core>
            Go beyond image generation to push the boundaries of architectural
            creativity through structured human–AI co-creation.
          </Means>
        </div>
      </div>

      {/* ── Our design brief ── */}
      <div
        className="rise absolute bottom-[44px] left-[88px] right-[88px] flex items-center gap-8 border-y-2 border-ink py-5"
        style={at(1000)}
      >
        <div className="shrink-0">
          <div className="mono text-[12px] font-semibold uppercase tracking-[0.2em] text-ink-3">
            Brief No. 001
          </div>
          <div className="display text-[40px] leading-none text-cobalt">
            Our design brief
          </div>
        </div>
        <span className="block h-[70px] w-[2px] shrink-0 bg-ink/20" />
        <p className="serif text-[29px] leading-[1.3] text-ink">
          How might we help architects explore a wider range of{" "}
          <span className="bg-signal px-1">unconventional yet practical</span>{" "}
          design concepts,{" "}
          <span className="bg-signal px-1">grounded in the context</span> of
          each project, while preserving their{" "}
          <span className="bg-signal px-1">creative freedom</span> and
          professional judgement?
        </p>
      </div>
    </div>
  );
}
