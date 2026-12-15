import type { CSSProperties, ReactNode } from "react";
import { IMG } from "@/lib/assets";
import { BotMascot } from "../ui";

/*
 * 04 — A drawing board, not a matrix.
 * Field notes from the interview (left) → the core challenge, shown with the Katong evidence (centre)
 * → three supporting requirements as blueprint callouts (right) → the design mission (bottom).
 * Each requirement reads: the need (title), what we heard (italic), what we would build (bold, our interpretation).
 * The board assembles itself in under 2.5 s on arrival; nothing waits for a click.
 */
const at = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const SUPPORT = [
  {
    n: "01",
    need: "Broader inspiration",
    heard: "Architects draw on existing references and experience.",
    build: "Introduce inspirations from unfamiliar domains.",
  },
  {
    n: "02",
    need: "Design with context",
    heard: "Architecture must respond to the site and client requirements.",
    build:
      "Incorporate project briefs, site plans and surrounding environments.",
  },
  {
    n: "04",
    need: "Experience the design",
    heard:
      "Architects value seeing buildings under different environmental conditions.",
    build: "Generate consistent day, night and rain perspectives.",
  },
];

function Bubble({
  n,
  size = 44,
  solid = false,
}: {
  n: string;
  size?: number;
  solid?: boolean;
}) {
  return (
    <span
      className={`mono grid shrink-0 place-items-center rounded-full border-[3px] font-semibold ${solid ? "border-signal bg-signal text-ink" : "border-cobalt bg-paper text-cobalt"}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {n}
    </span>
  );
}

function Hi({ children }: { children: ReactNode }) {
  return (
    <span className="bg-signal px-[6px] text-ink [box-decoration-break:clone]">
      {children}
    </span>
  );
}

export default function S4Architects() {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden">
      {/* ── Headline ── */}
      <div className="absolute left-[88px] top-[56px]">
        <div className="mono text-[16px] font-semibold uppercase tracking-[0.18em] text-ink-3">
          Practitioner research · what we heard, what we’ll build
        </div>
        <h2 className="display mt-3 text-[92px] leading-[0.9] text-ink">
          If AI can already draw,
          <br />
          <span className="text-cobalt">can it help us </span>
          <span className="relative inline-block text-cobalt">
            create?
            <svg
              viewBox="0 0 300 24"
              preserveAspectRatio="none"
              className="absolute -bottom-[10px] left-0 h-[18px] w-full"
              aria-hidden="true"
            >
              <path
                d="M4 16 C 80 6, 180 20, 296 8"
                fill="none"
                stroke="#f1cf54"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>
      </div>

      {/* Legend, as on a drawing sheet */}
      <div
        className="rise absolute right-[88px] top-[70px] w-[470px] border-2 border-ink bg-sheet px-5 py-4"
        style={at(1500)}
      >
        <div className="mono text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-3">
          How to read the callouts
        </div>
        <div className="mt-2 flex items-center gap-3 text-[17px] leading-snug">
          <span className="display text-[22px] text-ink">Need</span>
          <span className="text-ink-3">·</span>
          <span className="serif italic text-ink-2">what we heard</span>
          <span className="font-bold text-route">→</span>
          <span className="font-semibold text-cobalt">what we’ll build</span>
        </div>
        <div className="hand mt-1 text-[24px] leading-none text-ink-2">
          capabilities are our team’s interpretation, not the architect’s spec
        </div>
      </div>

      {/* ── Field notes: the interview, pinned to the board ── */}
      <div
        className="rise absolute left-[88px] top-[318px] w-[360px]"
        style={at(0)}
      >
        <div className="relative rotate-[-2.5deg] bg-white px-4 pb-5 pt-6 shadow-[0_18px_34px_-16px_rgb(0_0_0/0.5)]">
          <span className="absolute left-1/2 top-[-12px] block h-[26px] w-[26px] -translate-x-1/2 rounded-full bg-route shadow-[0_4px_6px_rgb(0_0_0/0.35)]" />
          <div className="mono mb-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-route">
            Field notes · interview
          </div>
          <img
            src={IMG.modeCard}
            alt="Business card: Ong Eng Woon, Director, Mode Architects Pte Ltd"
            className="block w-full border border-line"
          />
          <div className="mt-4 text-[26px] font-semibold leading-tight text-ink">
            Ong Eng Woon
          </div>
          <div className="text-[18px] leading-snug text-ink-2">
            Founder &amp; Director
            <br />
            Mode Architects Pte Ltd
          </div>
          <div className="hand mt-3 text-[28px] leading-[1.05] text-cobalt">
            Interviewed by Jin,
            <br />
            face to face
          </div>
          <div className="mono mt-2 text-[12px] text-ink-3">
            Report Appendix C
          </div>
        </div>
      </div>

      {/* ── The core challenge, with the Katong evidence ── */}
      <div className="absolute left-[500px] top-[292px] w-[740px]">
        <div className="rise flex items-end gap-4" style={at(450)}>
          <figure className="w-[268px] shrink-0 rotate-[-1deg] bg-white p-[6px] shadow-[0_10px_22px_-12px_rgb(0_0_0/0.45)]">
            <img
              src={IMG.katongPlan}
              alt="Katong competition location plan"
              className="block h-[118px] w-full object-cover"
            />
            <figcaption className="hand mt-1 text-[22px] leading-none text-ink-2">
              a location plan…
            </figcaption>
          </figure>
          <div className="mb-[54px] flex flex-col items-center">
            <span className="hand text-[22px] leading-none text-route">
              + “Peranakan”
            </span>
            <svg
              viewBox="0 0 60 24"
              className="mt-1 h-[22px] w-[56px]"
              aria-hidden="true"
            >
              <path
                d="M3 14 C 20 4, 36 22, 52 11 M44 5 L53 11 L45 18"
                fill="none"
                stroke="#e2402a"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <figure className="w-[352px] shrink-0 rotate-[1.2deg] bg-white p-[6px] shadow-[0_14px_28px_-12px_rgb(0_0_0/0.5)]">
            <img
              src={IMG.katongConcept}
              alt="ChatGPT's Peranakan concept for the Katong site"
              className="block h-[190px] w-full object-cover"
            />
            <figcaption className="hand mt-1 text-[22px] leading-none text-ink-2">
              …and ChatGPT gave a good first cut
            </figcaption>
          </figure>
        </div>

        {/* The core opportunity */}
        <div
          className="rise relative mt-6 bg-cobalt px-8 pb-7 pt-6 text-white shadow-[10px_10px_0_#1c1d24]"
          style={at(900)}
        >
          <div className="absolute -top-[18px] left-8 flex items-center gap-3">
            <Bubble n="03" size={40} solid />
            <span className="mono bg-ink px-3 py-1 text-[14px] font-semibold uppercase tracking-[0.16em] text-signal">
              ★ Our core opportunity
            </span>
          </div>
          <div className="display mt-2 text-[50px] leading-none">
            Push creative boundaries
          </div>
          <p className="serif mt-3 text-[23px] italic leading-snug text-white/85">
            ChatGPT already produces useful architectural visualisations.
          </p>
          <p className="mt-2 flex gap-3 text-[25px] font-semibold leading-snug">
            <span className="text-signal">→</span>
            <span>
              Develop a structured human–AI creative exploration process that
              goes beyond ordinary prompting.
            </span>
          </p>
        </div>
      </div>

      {/* ── Supporting requirements: blueprint callouts hung on one dashed spine, tied to the core opportunity ── */}
      <div
        className="rise absolute left-[1240px] top-[700px] h-0 w-[40px] border-t-2 border-dashed border-cobalt"
        style={at(1250)}
      />
      <div className="absolute left-[1280px] top-[318px] w-[552px] border-l-2 border-dashed border-cobalt pb-2 pt-1">
        {SUPPORT.map((s, i) => (
          <div
            key={s.n}
            className={`rise flex gap-4 ${i ? "mt-[30px]" : ""}`}
            style={at(1250 + i * 180)}
          >
            <span className="-ml-[23px]">
              <Bubble n={s.n} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="display text-[30px] leading-none text-ink">
                {s.need}
              </div>
              <p className="serif mt-1 text-[18px] italic leading-snug text-ink-2">
                {s.heard}
              </p>
              <p className="mt-1 text-[19px] font-semibold leading-snug text-cobalt">
                → {s.build}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── The design mission ── */}
      <div
        className="rise absolute bottom-[44px] left-[88px] right-[88px] flex items-stretch"
        style={at(1900)}
      >
        <div className="flex w-[300px] shrink-0 flex-col justify-center bg-ink px-7 py-5">
          <div className="mono text-[13px] font-semibold uppercase tracking-[0.2em] text-white/60">
            Brief no. 001
          </div>
          <div className="display mt-1 text-[46px] leading-[0.92] text-signal">
            Our design
            <br />
            mission
          </div>
        </div>
        <div className="grid-cobalt relative flex-1 py-5 pl-9 pr-[250px]">
          <p className="text-[29px] font-medium leading-[1.4] text-white">
            How might we help architects explore a wider range of{" "}
            <Hi>unconventional yet practical</Hi> design concepts,{" "}
            <span className="underline decoration-signal decoration-[4px] underline-offset-[6px]">
              grounded in the context
            </span>{" "}
            of each project, while preserving their <Hi>creative freedom</Hi>{" "}
            and professional judgement?
          </p>
          <BotMascot
            tools
            className="absolute bottom-[10px] right-[34px] h-[168px] w-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>
    </div>
  );
}
