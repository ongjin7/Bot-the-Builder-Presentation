import { BotMascot } from "../ui";

/**
 * 05 — Our early prototypes. PLACEHOLDER.
 * A teammate is designing this slide; replace this component's body with that design when it arrives.
 * Kept deliberately plain so it is obvious in rehearsal that it still needs content.
 */
export default function S5Prototypes() {
  return (
    <div className="grid-paper absolute inset-0 overflow-hidden px-[88px] pt-[60px]">
      <h2 className="display text-[92px] leading-none text-ink">
        Our early <span className="text-cobalt">prototypes.</span>
      </h2>

      <div className="mt-[48px] flex h-[760px] flex-col items-center justify-center gap-6 border-[3px] border-dashed border-ink-3/50 bg-sheet/60 text-center">
        <BotMascot tools className="h-[180px] w-auto" />
        <div className="mono text-[16px] font-semibold uppercase tracking-[0.2em] text-route">Placeholder</div>
        <p className="display max-w-[1100px] text-[44px] leading-[1.05] text-ink">This slide’s design is coming from our teammate.</p>
        <p className="hand text-[32px] leading-none text-ink-3">BOT is keeping the space warm…</p>
      </div>
    </div>
  );
}
