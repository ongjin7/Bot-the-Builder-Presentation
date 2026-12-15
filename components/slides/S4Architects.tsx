import { IMG } from "@/lib/assets";
import { Arrow, Fig, Level, Rv } from "../ui";

const REQUIREMENTS = [
  "Broader sources of inspiration",
  "Project-specific context",
  "Reads site plans & location maps",
  "Meaningful creative alternatives",
  "Human creative involvement",
  "Practical concept development",
];

function Insight({ n, title, children, so }: { n: string; title: string; children: React.ReactNode; so: string }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start gap-4 border-t-[5px] border-ink pt-4">
        <span className="display text-[86px] leading-[0.8] text-cobalt">{n}</span>
        <h3 className="display text-[44px] leading-[0.95]">{title}</h3>
      </div>
      <div className="mt-4 flex-1 text-[22px] leading-snug text-ink-2">{children}</div>
      <div className="mt-4 flex items-start gap-3 bg-cobalt-50 px-4 py-3 text-[21px] font-semibold leading-snug text-navy">
        <Arrow className="mt-[6px] h-[16px] w-[30px] shrink-0" color="#293fd5" />
        {so}
      </div>
    </div>
  );
}

/** 04 — Practitioner research: three insights, six requirements, one problem statement. */
export default function S4Architects({ step }: { step: number }) {
  return (
    <div className="grid-paper absolute inset-0 px-[88px] pt-[64px]">
      <Level n={3} label="Empathise · Define" />
      <h2 className="display mt-[26px] text-[96px] text-ink">
        Understanding how <span className="text-cobalt">architects create.</span>
      </h2>

      <div className="mt-[34px] flex gap-[44px]">
        {/* The practitioner */}
        <div className="w-[290px] shrink-0">
          <div className="mono text-[16px] text-ink-3">Practitioner interview</div>
          <div className="relative mt-4 rotate-[-2deg] bg-white p-[8px] shadow-[0_12px_28px_-14px_rgb(0_0_0/0.5)]">
            <img src={IMG.modeCard} alt="Business card: Ong Eng Woon, Director, Mode Architects Pte Ltd" className="block w-full" />
          </div>
          <div className="mt-5 text-[22px] font-semibold leading-tight">Ong Eng Woon</div>
          <div className="text-[19px] leading-snug text-ink-2">Founder & Director, Mode Architects Pte Ltd</div>
          <Fig className="mt-2">Face-to-face · findings F1–F11, report Appendix C</Fig>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-[34px]" style={{ height: 440 }}>
          <Rv step={step} at={0} until={2}>
            <Insight n="1" title="Inspiration can be expanded" so="Bring in unfamiliar cultures, environments and disciplines.">
              <div className="mb-3 flex gap-2">
                <img src={IMG.srcBooks} alt="Architecture books" className="h-[86px] w-auto" />
                <img src={IMG.srcWeb} alt="Web search for modern architecture" className="h-[86px] w-[150px] object-cover object-left" />
              </div>
              Today: experience, books, web searches and brainstorming (F1). Ideation is still largely manual (F2).
            </Insight>
          </Rv>
          <Rv step={step} at={1} until={2}>
            <Insight n="2" title="Context can inspire creativity" so="Treat the site as a source of ideas, not only a constraint.">
              A sloping site invites a basement; rivers, greenery and parks can shape identity (F5–F6).
              <span className="serif mt-3 block text-[25px] leading-tight text-ink">
                “What do we want people in the vicinity to think when they look at the building?”
              </span>
            </Insight>
          </Rv>
          <Rv step={step} at={2} until={2}>
            <Insight n="3" title="AI can offer more than visuals" so="Support the creative process that leads to the image.">
              <div className="mb-3 flex items-center gap-2">
                <img src={IMG.katongPlan} alt="Katong location plan" className="h-[82px] w-[150px] border border-line bg-white object-cover" />
                <Arrow className="h-[16px] w-[30px] shrink-0" color="#e2402a" />
                <img src={IMG.katongConcept} alt="ChatGPT-generated Peranakan concept for a Katong pedestrian mall" className="h-[82px] w-[150px] object-cover" />
              </div>
              Katong competition: a location plan + “Peranakan concept” in ChatGPT gave a good first cut (F9). But AI images can increase design fixation (Wadinambiarachchi et al., 2024).
            </Insight>
          </Rv>
        </div>
      </div>

      <Rv step={step} at={3} className="absolute inset-x-[88px] bottom-[50px]">
        <div className="mb-4 flex items-center gap-3">
          <span className="mono shrink-0 text-[16px] text-ink-3">So BOT must offer</span>
          {REQUIREMENTS.map((r) => (
            <span key={r} className="flex items-center gap-2 border-2 border-cobalt bg-sheet px-3 py-[5px] text-[18px] font-semibold text-navy">
              <span className="block h-[10px] w-[10px] bg-cobalt" />
              {r}
            </span>
          ))}
        </div>
        <div className="flex items-stretch bg-signal">
          <div className="mono flex w-[150px] shrink-0 items-center bg-ink px-5 text-[15px] leading-tight text-white">Problem statement</div>
          <p className="px-7 py-5 text-[31px] font-semibold leading-[1.22] text-ink">
            How might we help architects explore a wider range of unconventional yet practical design concepts, grounded in the context of each project, while preserving their creative freedom and professional judgement?
          </p>
        </div>
      </Rv>
    </div>
  );
}
