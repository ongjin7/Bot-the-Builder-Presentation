"use client";

import { useEffect, useRef, useState } from "react";
import { SLIDES, TOTAL_SECONDS } from "@/lib/deck";
import { advance, CHANNEL, type DeckState, fmt, type Msg, NotesText, post, Stage, useFitScale } from "@/components/Deck";

/** Presenter window: opened with P from the deck. Stays in step through a BroadcastChannel. */
export default function Presenter() {
  const [state, setState] = useState<DeckState>({ index: 0, step: 0 });
  const [start, setStart] = useState<number | null>(null);
  const [slideStart, setSlideStart] = useState<number>(0);
  const [now, setNow] = useState(0);
  const chan = useRef<BroadcastChannel | null>(null);
  const curBox = useRef<HTMLDivElement>(null);
  const nextBox = useRef<HTMLDivElement>(null);
  const curScale = useFitScale(curBox);
  const nextScale = useFitScale(nextBox);

  useEffect(() => {
    const c = new BroadcastChannel(CHANNEL);
    chan.current = c;
    c.onmessage = (e: MessageEvent<Msg>) => {
      if (e.data.type === "state") {
        const s = e.data.state;
        setState((prev) => {
          if (prev.index !== s.index) setSlideStart(Date.now());
          return s;
        });
      }
    };
    post(c, { type: "hello" });
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => {
      chan.current = null;
      c.close();
      clearInterval(t);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", " ", "PageDown", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        send(1);
      } else if (["ArrowLeft", "PageUp", "ArrowUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        send(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function send(dir: 1 | -1) {
    if (start === null) {
      const t = Date.now();
      setStart(t);
      setSlideStart(t);
    }
    post(chan.current, { type: "nav", dir });
  }

  const meta = SLIDES[state.index];
  const next = advance(state, 1);
  const total = start ? (now - start) / 1000 : 0;
  const onSlide = start ? (now - slideStart) / 1000 : 0;
  const over = onSlide > meta.seconds;
  const budgetSoFar = SLIDES.slice(0, state.index).reduce((s, x) => s + x.seconds, 0);

  return (
    <main className="grid h-screen grid-cols-[1.35fr_1fr] gap-5 bg-[#0d0e14] p-5 text-white">
      <section className="flex min-h-0 flex-col gap-3">
        <div className="mono flex items-center justify-between text-[13px] text-white/60">
          <span>
            Now · {String(state.index + 1).padStart(2, "0")} {meta.title} {meta.steps > 1 && `· build ${state.step + 1}/${meta.steps}`}
          </span>
          <span>Keys here control the main deck</span>
        </div>
        <div ref={curBox} className="relative flex-1 overflow-hidden rounded">
          <Stage state={state} scale={curScale} />
        </div>
        <div className="rounded bg-[#14151d] p-5">
          <div className="mono mb-2 text-[12px] text-white/50">Speaker notes</div>
          <p className="text-[21px] leading-relaxed">
            <NotesText text={meta.notes} step={state.step} />
          </p>
        </div>
      </section>

      <section className="flex min-h-0 flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <Clock label="Total (target 5:00)" value={fmt(total)} sub={`Should be ~${fmt(budgetSoFar)} at slide start`} warn={total > TOTAL_SECONDS} />
          <Clock label={`This slide (target ${meta.seconds}s)`} value={fmt(onSlide)} warn={over} />
        </div>
        <div className="mono text-[13px] text-white/60">
          Next · {next.index === state.index ? `build ${next.step + 1}/${meta.steps}` : `${String(next.index + 1).padStart(2, "0")} ${SLIDES[next.index].title}`}
        </div>
        <div ref={nextBox} className="relative aspect-video overflow-hidden rounded opacity-90">
          <Stage state={next} scale={nextScale} />
        </div>
        <ol className="mono mt-auto space-y-1 text-[13px]">
          {SLIDES.map((s, i) => (
            <li key={s.id} className={`flex justify-between ${i === state.index ? "text-signal" : "text-white/45"}`}>
              <span>
                {String(i + 1).padStart(2, "0")} {s.title}
              </span>
              <span>{s.seconds}s</span>
            </li>
          ))}
        </ol>
        <div className="flex gap-2">
          <button className="mono flex-1 rounded bg-white/10 py-3 text-[14px] hover:bg-white/20" onClick={() => send(-1)}>
            ← Back
          </button>
          <button className="mono flex-1 rounded bg-signal py-3 text-[14px] text-ink hover:brightness-95" onClick={() => send(1)}>
            Next →
          </button>
        </div>
      </section>
    </main>
  );
}

function Clock({ label, value, sub, warn }: { label: string; value: string; sub?: string; warn?: boolean }) {
  return (
    <div className={`rounded p-4 ${warn ? "bg-route/80" : "bg-[#14151d]"}`}>
      <div className="mono text-[12px] text-white/60">{label}</div>
      <div className="display mt-1 text-[56px] leading-none tabular-nums">{value}</div>
      {sub && <div className="mono mt-1 text-[11px] text-white/45">{sub}</div>}
    </div>
  );
}
