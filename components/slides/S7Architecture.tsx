import type { CSSProperties, ReactNode } from "react";

/*
 * 07 — The architecture behind BOT.
 * Left: the ARCHITECT master prompt. Right: the product as an exploded architectural section —
 * the Creative Engine is the structural core, the interactive workspace (Functions 1 and 2) sits on it,
 * the Concept Gallery crowns it, infrastructure is the foundation and project inputs enter from the side.
 * Verified against the app repo: prompts/bot-the-builder.md; docs/WORKFLOW.md; lib/server/ai/studio.ts
 * (design history and previous review sent with each request); lib/server/ai/openai-provider.ts (web search
 * for precedents); lib/server/projects/store.ts (Neon Postgres + Vercel Blob); app/api/* (server-side AI).
 */
const at = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const FLOORS = [
  { l: "A", t: "Assume a role", s: "Architectural creativity partner" },
  { l: "R", t: "Requirements", s: "Users, spaces, priorities" },
  { l: "C", t: "Context", s: "Site, surroundings, identity" },
  {
    l: "H",
    t: "Heuristics",
    s: "Analogical Thinking + Creative Blending",
    hero: true,
  },
  { l: "I", t: "Intent", s: "One whole-building idea" },
  { l: "T", t: "Test assumptions", s: "Evidence vs assumption" },
  { l: "E", t: "Explore alternatives", s: "Options, combinations, own ideas" },
  { l: "C", t: "Constraints", s: "Never relax safety or access" },
  { l: "T", t: "Target output", s: "Rationale + concept sheet" },
];

/* ── Exploded section geometry (right container, px) ── */
const X0 = 236; // front-left x of every slab
const SW = 440; // slab width
const DX = 78; // oblique depth
const DY = -44;
type Slab = {
  key: string;
  y: number;
  h: number;
  face: string;
  top: string;
  side: string;
  stroke: string;
};
const GALLERY: Slab = {
  key: "gallery",
  y: 58,
  h: 56,
  face: "#f1cf54",
  top: "#f7dc7a",
  side: "#d9b73f",
  stroke: "#1c1d24",
};
const WORK: Slab = {
  key: "work",
  y: 196,
  h: 128,
  face: "#ffffff",
  top: "#fbfaf6",
  side: "#e6e9fb",
  stroke: "#1c1d24",
};
const ENGINE: Slab = {
  key: "engine",
  y: 410,
  h: 126,
  face: "#293fd5",
  top: "#5266e4",
  side: "#17258f",
  stroke: "#17258f",
};
const INFRA: Slab = {
  key: "infra",
  y: 622,
  h: 64,
  face: "#ece8de",
  top: "#f4f1e7",
  side: "#d6d2c4",
  stroke: "#4a4b55",
};
const SLABS = [GALLERY, WORK, ENGINE, INFRA];

function SlabShape({ s }: { s: Slab }) {
  const { y, h } = s;
  const front = `${X0},${y} ${X0 + SW},${y} ${X0 + SW},${y + h} ${X0},${y + h}`;
  const top = `${X0},${y} ${X0 + DX},${y + DY} ${X0 + SW + DX},${y + DY} ${X0 + SW},${y}`;
  const side = `${X0 + SW},${y} ${X0 + SW + DX},${y + DY} ${X0 + SW + DX},${y + h + DY} ${X0 + SW},${y + h}`;
  return (
    <g strokeLinejoin="round">
      <polygon points={top} fill={s.top} stroke={s.stroke} strokeWidth="2.2" />
      <polygon
        points={side}
        fill={s.side}
        stroke={s.stroke}
        strokeWidth="2.2"
      />
      <polygon
        points={front}
        fill={s.face}
        stroke={s.stroke}
        strokeWidth="2.6"
      />
    </g>
  );
}

/** Dashed "exploded" guides between two slabs, at the visible corners. */
function Guides({ a, b }: { a: Slab; b: Slab }) {
  const y1 = a.y + a.h;
  const y2 = b.y;
  return (
    <g stroke="#7b7c86" strokeWidth="1.4" strokeDasharray="5 5" fill="none">
      <line x1={X0} y1={y1} x2={X0} y2={y2} />
      <line x1={X0 + SW} y1={y1} x2={X0 + SW} y2={y2} />
      <line x1={X0 + SW + DX} y1={y1 + DY} x2={X0 + SW + DX} y2={y2 + DY} />
    </g>
  );
}

function Note({
  n,
  title,
  children,
  y,
  strong = false,
}: {
  n: string;
  title: string;
  children: ReactNode;
  y: number;
  strong?: boolean;
}) {
  return (
    <div
      className="absolute"
      style={{
        left: X0 + SW + DX + 34,
        top: y,
        width: 1218 - (X0 + SW + DX + 34),
      }}
    >
      <div className="flex items-baseline gap-2">
        <span
          className={`mono text-[13px] font-bold ${strong ? "text-cobalt" : "text-ink-3"}`}
        >
          L{n}
        </span>
        <span
          className={`display leading-none ${strong ? "text-[32px] text-cobalt" : "text-[26px] text-ink"}`}
        >
          {title}
        </span>
      </div>
      <div
        className={`mt-1 leading-snug ${strong ? "text-[18px] font-semibold text-navy" : "text-[17px] text-ink-2"}`}
      >
        {children}
      </div>
    </div>
  );
}

function Leader({ y }: { y: number }) {
  return (
    <line
      x1={X0 + SW + DX + 6}
      y1={y}
      x2={X0 + SW + DX + 28}
      y2={y}
      stroke="#1c1d24"
      strokeWidth="1.6"
    />
  );
}

export default function S7Architecture() {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden px-[88px] pt-[60px]">
      <h2 className="display text-[92px] leading-none text-ink">
        The architecture <span className="text-cobalt">behind BOT.</span>
      </h2>

      {/* ARCHITECT → Creative Engine: one connector, drawn at slide scale */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M562 548 H594 V668 H830"
          fill="none"
          stroke="#f1cf54"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M818 658 L832 668 L818 678"
          fill="none"
          stroke="#f1cf54"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="604" y="656" className="hand" fontSize="22" fill="#1c1d24">
          governs
        </text>
      </svg>

      <div className="mt-[44px] flex gap-[56px]">
        {/* ── Left: the ARCHITECT master prompt ── */}
        <div className="rise w-[470px] shrink-0" style={at(0)}>
          <div className="mono text-[14px] font-semibold uppercase tracking-[0.18em] text-ink-3">
            The method · our master prompt
          </div>
          <div className="display mt-1 text-[44px] leading-none text-ink">
            A·R·C·H·I·T·E·C·T
          </div>
          <div className="relative mt-4">
            <div className="mx-auto h-0 w-0 border-x-[26px] border-b-[20px] border-x-transparent border-b-signal" />
            <div className="border-[3px] border-ink bg-sheet shadow-[8px_8px_0_#1c1d24]">
              {FLOORS.map((f, i) => (
                <div
                  key={i}
                  className={`flex h-[66px] items-center ${i > 0 ? "border-t-2 border-ink" : ""} ${f.hero ? "bg-cobalt text-white" : ""}`}
                >
                  <span
                    className={`display grid h-full w-[60px] shrink-0 place-items-center border-r-2 border-ink text-[38px] ${f.hero ? "bg-signal text-ink" : "text-cobalt"}`}
                  >
                    {f.l}
                  </span>
                  <span className="px-4 leading-tight">
                    <span className="block text-[22px] font-semibold">
                      {f.t}
                    </span>
                    <span
                      className={`block text-[16px] ${f.hero ? "text-white/85" : "text-ink-3"}`}
                    >
                      {f.s}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="hand mt-4 text-[27px] leading-[1.1] text-cobalt">
            sent, unchanged, with every AI request
          </div>
        </div>

        {/* ── Right: the product, as an exploded section ── */}
        <div className="rise relative h-[800px] min-w-0 flex-1" style={at(200)}>
          <div className="mono absolute left-0 top-0 text-[14px] font-semibold uppercase tracking-[0.18em] text-ink-3">
            The product · exploded section
          </div>

          <svg
            viewBox="0 0 1218 800"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {/* structural core: the engine powers every level above it */}
            <rect
              x={X0 + SW / 2 - 7 + DX / 2}
              y={GALLERY.y + GALLERY.h + DY / 2}
              width="14"
              height={ENGINE.y - GALLERY.y - GALLERY.h}
              fill="#f1cf54"
              stroke="#1c1d24"
              strokeWidth="1.5"
            />
            <Guides a={GALLERY} b={WORK} />
            <Guides a={WORK} b={ENGINE} />
            <Guides a={ENGINE} b={INFRA} />
            {SLABS.map((s) => (
              <SlabShape key={s.key} s={s} />
            ))}
            {/* the crown, as on the cover */}
            <path
              d={`M${X0 + 40} ${GALLERY.y} L${X0 + 70} ${GALLERY.y - 30} L${X0 + 150} ${GALLERY.y - 30} L${X0 + 180} ${GALLERY.y} M${X0 + 230} ${GALLERY.y} L${X0 + 260} ${GALLERY.y - 30} L${X0 + 340} ${GALLERY.y - 30} L${X0 + 370} ${GALLERY.y}`}
              fill="#f7dc7a"
              stroke="#1c1d24"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* workspace divider between the two functions */}
            <line
              x1={X0 + 280}
              y1={WORK.y + 10}
              x2={X0 + 280}
              y2={WORK.y + WORK.h - 10}
              stroke="#1c1d24"
              strokeWidth="1.5"
              strokeDasharray="4 5"
            />
            {/* inputs enter from the side */}
            <path
              d={`M196 ${WORK.y + 64} H${X0 - 6}`}
              fill="none"
              stroke="#e2402a"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d={`M${X0 - 18} ${WORK.y + 55} L${X0 - 6} ${WORK.y + 64} L${X0 - 18} ${WORK.y + 73}`}
              fill="none"
              stroke="#e2402a"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* leaders to the notes */}
            <Leader y={GALLERY.y + 18} />
            <Leader y={WORK.y + 10} />
            <Leader y={ENGINE.y + 10} />
            <Leader y={INFRA.y + 6} />
          </svg>

          {/* text on the slab faces */}
          <div
            className="absolute flex items-center justify-between px-4"
            style={{ left: X0, top: GALLERY.y, width: SW, height: GALLERY.h }}
          >
            <span className="display text-[30px] leading-none text-ink">
              Concept Gallery
            </span>
            <span className="mono text-[12px] font-bold text-ink">L05</span>
          </div>
          <div
            className="absolute flex"
            style={{ left: X0, top: WORK.y, width: SW, height: WORK.h }}
          >
            <div className="w-[280px] px-4 py-3">
              <div className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-cobalt">
                Function 1 · Generate &amp; develop
              </div>
              <div className="display mt-2 text-[34px] leading-[0.95] text-ink">
                Spark · Remix
              </div>
            </div>
            <div className="flex-1 px-4 py-3">
              <div className="mono text-[11px] font-bold uppercase tracking-[0.12em] text-route">
                Function 2 · Evaluate &amp; refine
              </div>
              <div className="display mt-2 text-[34px] leading-[0.95] text-ink">
                Build
              </div>
            </div>
          </div>
          <div
            className="absolute flex flex-col justify-center px-5"
            style={{ left: X0, top: ENGINE.y, width: SW, height: ENGINE.h }}
          >
            <div className="mono text-[12px] font-bold uppercase tracking-[0.16em] text-signal">
              L03 · the structural core
            </div>
            <div className="display mt-1 text-[44px] leading-none text-white">
              BOT’s Creative Engine
            </div>
          </div>
          <div
            className="absolute flex items-center justify-between px-4"
            style={{ left: X0, top: INFRA.y, width: SW, height: INFRA.h }}
          >
            <span className="display text-[26px] leading-none text-ink-2">
              AI &amp; app infrastructure
            </span>
            <span className="mono text-[12px] font-bold text-ink-3">L04</span>
          </div>

          {/* L01: inputs, entering from the side */}
          <div
            className="absolute left-0 w-[192px]"
            style={{ top: WORK.y - 4 }}
          >
            <div className="mono text-[13px] font-bold text-route">
              L01 · Project inputs
            </div>
            <ul className="mt-1 space-y-[2px] text-[16px] leading-snug text-ink">
              <li>Brief &amp; requirements</li>
              <li>Site plan &amp; location map</li>
              <li>Preferences &amp; constraints</li>
              <li className="font-semibold">Your own ideas</li>
            </ul>
          </div>
          <div
            className="hand absolute left-0 w-[220px] text-[22px] leading-[1.1] text-cobalt"
            style={{ top: WORK.y + WORK.h + 8 }}
          >
            the architect adds, selects, challenges &amp; refines at every step
          </div>

          {/* notes */}
          <Note n="05" title="Concept Gallery" y={GALLERY.y + 4}>
            Concept sheet · day, night &amp; rain views · rationale &amp;
            evaluation · creative journey &amp; contribution record · saved
            builds
          </Note>
          <Note n="02" title="Interactive creative workspace" y={WORK.y - 4}>
            <b className="text-ink">Spark</b> discovers and combines
            inspirations; <b className="text-ink">Remix</b> explores and
            transforms concepts. <b className="text-ink">Build</b> assesses
            originality, contextual fit and preliminary feasibility, then
            refines.
          </Note>
          <Note n="03" title="BOT’s Creative Engine" y={ENGINE.y - 4} strong>
            ARCHITECT master prompt · Analogical Thinking (Borrow) · Creative
            Blending (Blend) · project context &amp; earlier decisions · human /
            AI contribution tracking
          </Note>
          <Note n="04" title="AI & app infrastructure" y={INFRA.y - 8}>
            OpenAI text &amp; image models · web search for precedents · Next.js
            on Vercel, AI on the server · project &amp; image storage
            <span className="mono mt-1 block text-[12px] text-ink-3">
              Demo Mode · Live AI Mode
            </span>
          </Note>

          <div className="absolute bottom-0 left-0 right-0 text-[17px] text-ink-2">
            Built with <b className="text-ink">Claude Code</b> · creative
            intelligence by <b className="text-ink">OpenAI</b>
          </div>
        </div>
      </div>
    </div>
  );
}
