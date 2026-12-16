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
    <p className="serif mt-1 text-[24px] italic leading-[1.25] text-ink">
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
}) =>
  core ? (
    <div className="h-full bg-cobalt px-6 py-5 text-white shadow-[8px_8px_0_#1c1d24]">
      <div className="mono text-[13px] font-semibold uppercase tracking-[0.16em] text-signal">
        ★ What it means for BOT · our core opportunity
      </div>
      <p className="mt-2 text-[28px] font-bold leading-[1.2]">{children}</p>
    </div>
  ) : (
    <div className="pt-1">
      <div className="mono text-[13px] font-semibold uppercase tracking-[0.16em] text-cobalt">
        What it means for BOT
      </div>
      <p className="mt-2 text-[25px] font-bold leading-[1.2] text-cobalt">
        {children}
      </p>
    </div>
  );

/** Fixed-height header: number and heading share a top line, the divider sits at the same y in every column. */
/** Each finding is framed as a need: a small kicker, a big verb, then the rest of the phrase. Fixed height, so dividers align. */
function Title({
  n,
  verb,
  rest,
  core = false,
}: {
  n: string;
  verb: string;
  rest: string;
  core?: boolean;
}) {
  return (
    <div className="grid h-[106px] grid-cols-[auto_1fr] items-start gap-x-4 border-b-[3px] border-ink">
      <span
        className={`display text-[84px] leading-[0.8] ${core ? "text-cobalt" : "text-cobalt/80"}`}
      >
        {n}
      </span>
      <span className="block">
        <span className="mono block text-[13px] font-semibold uppercase tracking-[0.18em] text-ink-3">
          There is a need to
        </span>
        <span
          className={`display mt-[2px] block text-[54px] leading-[0.9] ${core ? "bg-signal px-2 text-cobalt" : "text-cobalt"} w-fit`}
        >
          {verb}
        </span>
        <span className="display mt-[2px] block text-[26px] leading-[1] text-ink">
          {rest}
        </span>
      </span>
    </div>
  );
}

/*
 * Illustrative isometric sketch (not a project from the interview): a building shaped by its setting.
 * Terraces step down towards the lake, the tower sits back beside the taller neighbours,
 * and a pedestrian through-link joins the park to the waterfront.
 */
const S = 18; // px per grid unit
const OX = 178;
const OY = 98;
const C30 = Math.cos(Math.PI / 6);
const iso = (x: number, y: number, z = 0): [number, number] => [
  OX + (x - y) * C30 * S,
  OY + (x + y) * 0.5 * S - z * S,
];
const pts = (p: [number, number][]) =>
  p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

type Box = {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0?: number;
  z1: number;
  kind: "neigh" | "ours";
  terrace?: boolean;
};

function Block({ b }: { b: Box }) {
  const z0 = b.z0 ?? 0;
  const top = pts([
    iso(b.x0, b.y0, b.z1),
    iso(b.x1, b.y0, b.z1),
    iso(b.x1, b.y1, b.z1),
    iso(b.x0, b.y1, b.z1),
  ]);
  const left = pts([
    iso(b.x0, b.y1, b.z1),
    iso(b.x1, b.y1, b.z1),
    iso(b.x1, b.y1, z0),
    iso(b.x0, b.y1, z0),
  ]);
  const right = pts([
    iso(b.x1, b.y0, b.z1),
    iso(b.x1, b.y1, b.z1),
    iso(b.x1, b.y1, z0),
    iso(b.x1, b.y0, z0),
  ]);
  const ours = b.kind === "ours";
  const stroke = ours ? "#17258f" : "#7b7c86";
  // floor lines on the two visible faces
  const floors: string[] = [];
  for (let z = z0 + 0.6; z < b.z1 - 0.2; z += 0.6) {
    floors.push(
      `M${iso(b.x0, b.y1, z).join(" ")} L${iso(b.x1, b.y1, z).join(" ")} L${iso(b.x1, b.y0, z).join(" ")}`,
    );
  }
  return (
    <g strokeLinejoin="round">
      <polygon
        points={left}
        fill={ours ? "#ffffff" : "#ece8de"}
        stroke={stroke}
        strokeWidth={ours ? 1.8 : 1.2}
      />
      <polygon
        points={right}
        fill={ours ? "#e6e9fb" : "#e2ded2"}
        stroke={stroke}
        strokeWidth={ours ? 1.8 : 1.2}
      />
      {floors.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={ours ? "rgb(23 37 143 / 0.35)" : "rgb(123 124 134 / 0.35)"}
          strokeWidth="0.9"
        />
      ))}
      <polygon
        points={top}
        fill={b.terrace ? "#f1cf54" : ours ? "#ffffff" : "#f4f1e7"}
        stroke={stroke}
        strokeWidth={ours ? 1.8 : 1.2}
      />
      {b.terrace &&
        [0.3, 0.6].map((f) => {
          const [cx, cy] = iso(b.x0 + (b.x1 - b.x0) * f, b.y1 - 0.45, b.z1);
          return (
            <circle
              key={f}
              cx={cx}
              cy={cy - 2}
              r="3.2"
              fill="#7cc27a"
              stroke="#3d7a3b"
              strokeWidth="0.8"
            />
          );
        })}
    </g>
  );
}

function Tree({ x, y, r = 0.55 }: { x: number; y: number; r?: number }) {
  const [cx, cy] = iso(x, y, 0);
  return (
    <g>
      <line
        x1={cx}
        y1={cy}
        x2={cx}
        y2={cy - 9}
        stroke="#3d7a3b"
        strokeWidth="1.2"
      />
      <circle
        cx={cx}
        cy={cy - 12}
        r={r * S * 0.62}
        fill="#cdebc8"
        stroke="#3d7a3b"
        strokeWidth="1"
      />
    </g>
  );
}

function ContextSketch() {
  // painter's order: back (small x+y) to front
  const boxes: Box[] = [
    { x0: 0, x1: 2, y0: 0, y1: 2, z1: 5.2, kind: "neigh" },
    { x0: 0, x1: 2.2, y0: 2.8, y1: 4.8, z1: 3.2, kind: "neigh" },
    { x0: 3, x1: 5.2, y0: 0, y1: 1.5, z1: 2.2, kind: "neigh" },
    // ours: one podium, a terraced middle tier, and a tower set back towards the taller neighbours
    { x0: 3, x1: 7.2, y0: 2.4, y1: 6.6, z1: 1, kind: "ours", terrace: true },
    {
      x0: 3,
      x1: 5.8,
      y0: 2.4,
      y1: 5.2,
      z0: 1,
      z1: 2.4,
      kind: "ours",
      terrace: true,
    },
    { x0: 3, x1: 4.4, y0: 2.4, y1: 3.8, z0: 2.4, z1: 4.6, kind: "ours" },
  ];
  const lakePts: [number, number][] = [
    iso(8, 1.2),
    iso(10.2, 0.6),
    iso(11, 3.6),
    iso(10.4, 7.2),
    iso(8.6, 8),
    iso(7.9, 4.8),
  ];
  const mid = (a: [number, number], b: [number, number]) => [
    (a[0] + b[0]) / 2,
    (a[1] + b[1]) / 2,
  ];
  const lakeD =
    `M${mid(lakePts[5], lakePts[0]).join(" ")} ` +
    lakePts
      .map(
        (q, k) =>
          `Q${q.join(" ")} ${mid(q, lakePts[(k + 1) % lakePts.length]).join(" ")}`,
      )
      .join(" ") +
    " Z";
  const park = pts([iso(0.2, 6.6), iso(6.6, 7.4), iso(7.2, 10), iso(0.2, 10)]);
  const site = pts([
    iso(2.7, 2.1),
    iso(7.5, 2.1),
    iso(7.5, 6.9),
    iso(2.7, 6.9),
  ]);
  const link = [
    iso(1.4, 8.8),
    iso(3.4, 7.4),
    iso(6, 7.3),
    iso(7.6, 6.6),
    iso(8.4, 6),
  ];
  const linkD = `M${link.map((p) => p.join(" ")).join(" L")}`;
  const views = [iso(5.4, 3.0, 3.2), iso(8.8, 3.6, 1.0)];
  const ang = Math.atan2(views[1][1] - views[0][1], views[1][0] - views[0][0]);
  const head = (d: number) =>
    [views[1][0] - 10 * Math.cos(ang + d), views[1][1] - 10 * Math.sin(ang + d)]
      .map((v) => v.toFixed(1))
      .join(" ");
  return (
    <svg
      viewBox="0 0 350 262"
      className="block h-full w-full"
      aria-hidden="true"
    >
      <polygon
        points={park}
        fill="rgb(205 235 200 / 0.55)"
        stroke="#9ccf98"
        strokeWidth="1"
      />
      <path d={lakeD} fill="#cbd1f7" stroke="#293fd5" strokeWidth="1.2" />
      {[2.2, 3.8, 5.4].map((y) => (
        <path
          key={y}
          d={`M${iso(8.8, y).join(" ")} q6 -3 12 0 t12 0`}
          fill="none"
          stroke="#293fd5"
          strokeWidth="1"
          opacity="0.6"
        />
      ))}
      <polygon
        points={site}
        fill="none"
        stroke="#e2402a"
        strokeWidth="1.2"
        strokeDasharray="5 4"
      />
      {[
        [1.2, 7.4],
        [2.4, 8.6],
        [0.8, 9.2],
        [4.2, 9],
        [5.6, 8.4],
        [3.2, 9.8],
        [6.4, 9.6],
      ].map(([x, y]) => (
        <Tree key={`${x}-${y}`} x={x} y={y} />
      ))}
      {boxes.map((b, i) => (
        <Block key={i} b={b} />
      ))}
      {/* pedestrian through-link: park → under the building → waterfront */}
      <path
        d={linkD}
        fill="none"
        stroke="#e2402a"
        strokeWidth="2.2"
        strokeDasharray="1 5"
        strokeLinecap="round"
      />
      {/* orientation: terraces and views open to the lake */}
      <path
        d={`M${views[0].join(" ")} L${views[1].join(" ")}`}
        fill="none"
        stroke="#293fd5"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d={`M${head(0.5)} L${views[1].join(" ")} L${head(-0.5)}`}
        fill="none"
        stroke="#293fd5"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* annotations */}
      <g className="hand" fontSize="19">
        <text x="238" y="50" fill="#293fd5">
          views to the lake
        </text>
        <text x="14" y="40" fill="#7b7c86">
          taller neighbours
        </text>
        <text x="254" y="80" fill="#1c1d24" fontSize="17">
          terraces step
        </text>
        <text x="254" y="97" fill="#1c1d24" fontSize="17">
          down to water
        </text>
        <text x="254" y="114" fill="#1c1d24" fontSize="17">
          &amp; park
        </text>
        <text x="12" y="252" fill="#e2402a">
          park → waterfront link
        </text>
      </g>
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
          gridTemplateColumns: "300px 340px 380px 1fr",
          gridTemplateRows: "auto auto 268px auto",
          rowGap: 22,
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
          <Title n="01" verb="Expand" rest="sources of inspiration" />
        </div>
        <div className="rise" style={at(450)}>
          <Title n="02" verb="Design" rest="with context" />
        </div>
        <div className="rise" style={at(650)}>
          <Title n="03" verb="Go beyond" rest="basic AI visualisation" core />
        </div>

        {/* ── Row 2: what we heard ── */}
        <div className="rise" style={at(300)}>
          <Heard>
            Architects draw inspiration from experience, books, online
            references and brainstorming.
          </Heard>
        </div>
        <div className="rise" style={at(500)}>
          <Heard>
            Architecture responds to site conditions, surroundings and client
            requirements.
          </Heard>
        </div>
        <div className="rise" style={at(700)}>
          <Heard>
            ChatGPT already produced a useful architectural proposal for a
            Katong design competition.
          </Heard>
        </div>

        {/* ── Row 3: evidence ── */}
        <div className="rise flex flex-col" style={at(350)}>
          <div className="flex h-[110px] shrink-0 gap-3">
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
          <p className="hand mt-5 text-[25px] leading-[1.12] text-ink-2">
            <span className="text-route">Our observation:</span> living in a
            compact city like Singapore limits our everyday exposure to diverse
            architectural environments.
          </p>
        </div>
        <div className="rise relative" style={at(550)}>
          <ContextSketch />
          <span className="mono absolute bottom-[-18px] right-0 text-[11px] uppercase tracking-[0.14em] text-ink-3">
            Illustrative example
          </span>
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
            Expand inspiration beyond familiar cultures, environments and
            disciplines.
          </Means>
        </div>
        <div className="rise" style={at(600)}>
          <Means>
            Ground creative exploration in the project brief, site and
            surroundings.
          </Means>
        </div>
        <div className="rise" style={at(800)}>
          <Means core>
            Push the boundaries of architectural creativity beyond ordinary AI
            prompting.
          </Means>
        </div>
      </div>

      {/* ── Problem statement ── */}
      <div
        className="rise absolute bottom-[46px] left-[88px] right-[88px] flex items-baseline gap-10 border-t border-ink/30 pt-6"
        style={at(1000)}
      >
        <div className="shrink-0">
          <div className="display text-[36px] leading-none text-cobalt">
            Problem statement
          </div>
        </div>
        <p className="text-[27px] leading-[1.38] text-ink">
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
