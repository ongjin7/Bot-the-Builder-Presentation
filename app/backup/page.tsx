import type { Metadata } from "next";
import { APP_URL } from "@/lib/deck";
import { JOURNEYS, type Journey } from "@/lib/journeys";

export const metadata: Metadata = { title: "Prepared demo — BOT the Builder" };

const SCORE_LABELS: [keyof Journey["review"], string][] = [
  ["o", "Originality"],
  ["i", "Interestingness"],
  ["u", "Usefulness"],
  ["d", "Integrative depth"],
  ["f", "Preliminary feasibility"],
];

/**
 * Backup for the live walkthrough: the saved outputs of BOT's three published demo journeys.
 * Nothing on this page calls an AI service.
 */
export default function Backup() {
  return (
    <div className="grid-paper min-h-screen overflow-y-auto text-ink" style={{ height: "100vh" }}>
      <header className="sticky top-0 z-10 border-b-2 border-ink bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-8 py-4">
          <div>
            <div className="display text-[34px] leading-none">
              <span className="text-cobalt">BOT</span> the Builder · Prepared demo
            </div>
            <div className="mono mt-1 text-[12px] text-ink-3">
              Saved outputs from earlier Live AI runs · nothing on this page is generated now
            </div>
          </div>
          <nav className="mono flex flex-wrap items-center gap-2 text-[13px]">
            {JOURNEYS.map((j) => (
              <a key={j.slot} href={`#journey-${j.slot}`} className="border-2 border-ink px-3 py-1 hover:bg-ink hover:text-white">
                {j.slot} · {j.name.split(" — ")[0]}
              </a>
            ))}
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="bg-signal px-3 py-[6px] font-semibold">
              Open the live app →
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] space-y-16 px-8 py-10">
        <p className="max-w-[980px] text-[18px] leading-relaxed text-ink-2">
          These are BOT the Builder’s published demo journeys. The same journeys replay inside the app in Demo Mode at no AI cost. Each section follows the
          workflow: <b>Project setup → SPARK → REMIX → BUILD → Concept Gallery</b>. All images are illustrative AI concepts, not verified site, structural or
          regulatory designs.
        </p>
        {JOURNEYS.map((j) => (
          <JourneySection key={j.slot} j={j} />
        ))}
      </main>
    </div>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[180px_1fr] gap-6 border-t-2 border-ink pt-4">
      <div>
        <div className="mono text-[12px] text-cobalt">{n}</div>
        <div className="display text-[30px] leading-none">{title}</div>
      </div>
      <div>{children}</div>
    </div>
  );
}

function JourneySection({ j }: { j: Journey }) {
  return (
    <section id={`journey-${j.slot}`} className="scroll-mt-28 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mono text-[13px] text-ink-3">Demo journey {j.slot}</div>
          <h2 className="display text-[64px] leading-[0.9]">{j.name}</h2>
          <p className="serif mt-2 text-[22px] text-ink-2">{j.subtitle}</p>
        </div>
        <div className="mono text-right text-[13px] text-ink-2">
          {j.building}
          <br />
          {j.location}
          <br />
          <a
            href={`${APP_URL}setup?mode=demo&journey=${j.slot}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block bg-ink px-3 py-1 text-white hover:bg-cobalt"
          >
            Replay journey {j.slot} in the app (Demo Mode) →
          </a>
        </div>
      </div>
      {j.operatorNote && <div className="mono inline-block bg-signal-50 px-3 py-1 text-[12px] text-ink-2">{j.operatorNote}</div>}

      <Step n="00" title="Project setup">
        <img src={j.site} alt={`${j.name} site map`} className="max-h-[420px] w-auto border border-line bg-white" />
      </Step>

      <Step n="01" title="SPARK">
        <div className="flex flex-wrap gap-3">
          {j.ingredients.map((x) => (
            <div key={x.name} className={`border-2 px-4 py-2 ${x.origin === "Architect" ? "border-signal bg-signal-50" : "border-cobalt bg-sheet"}`}>
              <div className="mono text-[11px] text-ink-3">
                {x.origin === "Architect" ? "Architect’s own idea" : `BOT · ${x.distance}`}
              </div>
              <div className="text-[19px] font-semibold">{x.name}</div>
              {x.principle && <div className="text-[14px] text-ink-2">{x.principle}</div>}
            </div>
          ))}
        </div>
      </Step>

      <Step n="02" title="REMIX">
        <div className="mono mb-2 text-[12px] text-ink-3">Three directions</div>
        <div className="flex flex-wrap gap-4">
          {j.concepts.map((c) => (
            <figure key={c.name} className="w-[300px]">
              {c.img && <img src={c.img} alt={c.name} className="h-[220px] w-full border border-line bg-white object-contain" />}
              <figcaption className="mt-1 text-[16px] font-semibold">{c.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-start gap-6">
          <div className="max-w-[380px]">
            <div className="mono bg-ink px-2 py-1 text-[12px] text-white">{j.move.label}</div>
            <p className="mt-2 text-[16px] text-ink-2">{j.move.detail}</p>
            <div className="display mt-3 text-[34px] leading-none text-cobalt">{j.result.name}</div>
            <p className="mt-1 text-[17px]">{j.result.proposition}</p>
          </div>
          {j.result.img && <img src={j.result.img} alt={j.result.name} className="max-h-[420px] w-auto border-2 border-cobalt bg-white" />}
        </div>
      </Step>

      <Step n="03" title="BUILD">
        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <div className="space-y-2">
            <div className="mono text-[12px] text-ink-3">BOT’s indicative review (1–5)</div>
            {SCORE_LABELS.map(([k, label]) => (
              <div key={k} className="flex items-center gap-3">
                <span className="w-[180px] text-[15px]">{label}</span>
                <span className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="block h-[12px] w-[26px]" style={{ background: s <= (j.review[k] as number) ? "#293fd5" : "#d6d2c4" }} />
                  ))}
                </span>
                <span className="mono text-[13px]">{j.review[k] as number}</span>
              </div>
            ))}
            <div className="mono pt-1 text-[11px] text-ink-3">AI evaluation, not human user testing.</div>
          </div>
          <div className="space-y-3 text-[16px]">
            {j.review.strongest && (
              <p>
                <b>Strongest feature:</b> {j.review.strongest}
              </p>
            )}
            <p>
              <b>One last challenge:</b> {j.review.challenge}
            </p>
            {j.refinement && (
              <div className="flex flex-wrap items-start gap-5 border-l-4 border-signal pl-4">
                <div className="max-w-[420px]">
                  <div className="mono text-[12px] text-ink-3">Refinement chosen</div>
                  <div className="text-[18px] font-semibold">{j.refinement.chosen}</div>
                  <p className="text-ink-2">{j.refinement.detail}</p>
                  <p className="mt-2 font-semibold text-cobalt">{j.refinement.result}</p>
                  <p className="mt-2 text-ink-2">
                    <b className="text-ink">New challenge:</b> {j.refinement.challenge}
                  </p>
                </div>
                {j.refinement.img && <img src={j.refinement.img} alt="Refined concept sketch" className="max-h-[320px] w-auto border border-line bg-white" />}
              </div>
            )}
            {j.novelty && (
              <div className="bg-sheet p-4">
                <div className="mono text-[12px] text-ink-3">Novelty & fit (web search)</div>
                <p className="mt-1">
                  <b>{j.novelty.verdict}.</b> Closest precedents: {j.novelty.precedents.join(", ")}.
                </p>
                <p className="mt-1 text-ink-2">Capability gaps: {j.novelty.gaps}.</p>
              </div>
            )}
          </div>
        </div>
      </Step>

      <Step n="04" title="Concept Gallery">
        <img src={j.sheet} alt={`${j.name} concept sheet`} className="w-full border border-line bg-white" />
        <div className="mt-4 grid grid-cols-3 gap-3">
          {(["day", "night", "rain"] as const).map((v) => (
            <figure key={v}>
              <img src={j.views[v]} alt={`${j.name}, ${v}`} className="aspect-[3/2] w-full object-cover" />
              <figcaption className="mono mt-1 text-[12px] capitalize text-ink-3">{v}</figcaption>
            </figure>
          ))}
        </div>
        {j.note && <p className="mono mt-3 text-[12px] text-ink-3">{j.note}</p>}
      </Step>
    </section>
  );
}
