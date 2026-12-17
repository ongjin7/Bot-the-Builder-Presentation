"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { SLIDES, TOTAL_SECONDS } from "@/lib/deck";
import { PRELOAD } from "@/lib/assets";
import { SlideView } from "./slides";

export const W = 1920;
export const H = 1080;

export type DeckState = { index: number; step: number };
type Msg =
  | { type: "state"; state: DeckState }
  | { type: "nav"; dir: 1 | -1 }
  | { type: "goto"; index: number }
  | { type: "hello" };

const CHANNEL = "bot-the-builder-deck";

function clampState(s: DeckState): DeckState {
  const index = Math.max(0, Math.min(SLIDES.length - 1, s.index));
  const step = Math.max(0, Math.min(SLIDES[index].steps - 1, s.step));
  return { index, step };
}

export function advance(s: DeckState, dir: 1 | -1): DeckState {
  const meta = SLIDES[s.index];
  if (dir === 1) {
    if (s.step < meta.steps - 1) return { index: s.index, step: s.step + 1 };
    if (s.index < SLIDES.length - 1) return { index: s.index + 1, step: 0 };
    return s;
  }
  if (s.step > 0) return { index: s.index, step: s.step - 1 };
  if (s.index > 0)
    return { index: s.index - 1, step: SLIDES[s.index - 1].steps - 1 };
  return s;
}

function readHash(): DeckState {
  if (typeof window === "undefined") return { index: 0, step: 0 };
  const m = window.location.hash.match(/^#\/?(\d+)(?:\.(\d+))?/);
  if (!m) return { index: 0, step: 0 };
  return clampState({
    index: Number(m[1]) - 1,
    step: m[2] ? Number(m[2]) - 1 : 0,
  });
}

/** Scales a fixed 1920×1080 canvas to fit its container, letterboxed. */
export function useFitScale(ref: React.RefObject<HTMLElement | null>) {
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () =>
      setScale(Math.min(el.clientWidth / W, el.clientHeight / H));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return scale;
}

export function Stage({
  state,
  dirClass,
  scale,
}: {
  state: DeckState;
  dirClass?: string;
  scale: number;
}) {
  return (
    <div
      className="absolute left-1/2 top-1/2 overflow-hidden bg-paper shadow-2xl"
      style={{
        width: W,
        height: H,
        transform: `translate(-50%, -50%) scale(${scale})`,
        transformOrigin: "center",
        visibility: scale ? "visible" : "hidden",
      }}
    >
      <div key={state.index} className={`absolute inset-0 ${dirClass ?? ""}`}>
        <SlideView index={state.index} step={state.step} />
      </div>
      {/* Slide number, bottom right */}
      <div
        className={`mono pointer-events-none absolute bottom-[22px] right-[34px] z-50 text-[17px] font-semibold tracking-[0.12em] ${SLIDES[state.index].dark ? "text-white/75" : "text-ink-3"}`}
      >
        {String(state.index + 1).padStart(2, "0")}
        <span className="opacity-50">
          {" "}
          / {String(SLIDES.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

export default function Deck() {
  const [state, setState] = useState<DeckState>({ index: 0, step: 0 });
  const [dir, setDir] = useState<1 | -1>(1);
  const [notes, setNotes] = useState(false);
  const [help, setHelp] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [isFs, setIsFs] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const scale = useFitScale(wrap);
  const chan = useRef<BroadcastChannel | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRender = useRef(true);

  // Initial state from the URL (#/3 or #/3.2), then keep the URL in step.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the URL hash once on mount
    setState(readHash());
    const onHash = () => setState(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const h = `#/${state.index + 1}${state.step ? `.${state.step + 1}` : ""}`;
    if (window.location.hash !== h) history.replaceState(null, "", h);
    post(chan.current, { type: "state", state });
  }, [state]);

  const go = useCallback((d: 1 | -1) => {
    setDir(d);
    setState((s) => advance(s, d));
  }, []);

  const jump = useCallback((index: number) => {
    setState((s) => {
      setDir(index >= s.index ? 1 : -1);
      return clampState({ index, step: 0 });
    });
  }, []);

  // Export mode (?export): no on-screen controls and no shadows, for clean PDF/image export.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("export"))
      document.documentElement.classList.add("export");
  }, []);

  // Presenter window sync.
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const c = new BroadcastChannel(CHANNEL);
    chan.current = c;
    c.onmessage = (e: MessageEvent<Msg>) => {
      const m = e.data;
      if (m.type === "nav") go(m.dir);
      if (m.type === "goto") jump(m.index);
      if (m.type === "hello")
        setState((s) => (post(c, { type: "state", state: s }), s));
    };
    return () => {
      chan.current = null;
      c.close();
    };
  }, [go, jump]);

  // Preload every slide image so builds and transitions never wait on the network.
  useEffect(() => {
    PRELOAD.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  }, []);

  const toggleFs = useCallback(() => {
    if (!document.fullscreenElement)
      document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    const onFs = () => setIsFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      const k = e.key;
      if (
        k === "ArrowRight" ||
        k === " " ||
        k === "PageDown" ||
        k === "ArrowDown" ||
        k === "Enter"
      ) {
        // Enter on a focused link should follow the link, not advance.
        if (k === "Enter" && t?.closest("a,button")) return;
        e.preventDefault();
        go(1);
      } else if (
        k === "ArrowLeft" ||
        k === "PageUp" ||
        k === "ArrowUp" ||
        k === "Backspace"
      ) {
        e.preventDefault();
        go(-1);
      } else if (k === "Home") jump(0);
      else if (k === "End") jump(SLIDES.length - 1);
      else if (k === "f" || k === "F") toggleFs();
      else if (k === "n" || k === "N") setNotes((v) => !v);
      else if (k === "p" || k === "P")
        window.open("/presenter", "bot-presenter", "width=1280,height=800");
      else if (k === "?" || k === "h" || k === "H") setHelp((v) => !v);
      else if (k === "Escape") setHelp(false);
      else if (/^[1-9]$/.test(k)) jump(Number(k) - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, jump, toggleFs]);

  // Controls fade away while presenting and come back when the mouse moves.
  const poke = useCallback(() => {
    setChrome(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setChrome(false), 2600);
  }, []);
  useEffect(() => {
    // Controls start visible; schedule the first auto-hide.
    hideTimer.current = setTimeout(() => setChrome(false), 2600);
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  const meta = SLIDES[state.index];
  const elapsedTarget = SLIDES.slice(0, state.index).reduce(
    (s, x) => s + x.seconds,
    0,
  );

  return (
    <main
      ref={wrap}
      onMouseMove={poke}
      className="fixed inset-0 overflow-hidden bg-[#0d0e14] select-none"
      style={{ cursor: chrome ? "default" : "none" }}
      aria-roledescription="presentation"
      aria-label={`Slide ${state.index + 1} of ${SLIDES.length}: ${meta.title}`}
    >
      <Stage
        state={state}
        scale={scale}
        dirClass={dir === 1 ? "slide-enter" : "slide-enter-back"}
      />

      {/* Progress: one segment per slide along the bottom edge. */}
      <div
        className="deck-chrome pointer-events-none absolute inset-x-0 bottom-0 flex h-[5px] gap-[3px] px-[3px] pb-[2px]"
        aria-hidden="true"
      >
        {SLIDES.map((s, i) => (
          <div
            key={s.id}
            className="h-full flex-1 overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width:
                  i < state.index
                    ? "100%"
                    : i === state.index
                      ? `${((state.step + 1) / s.steps) * 100}%`
                      : "0%",
                background:
                  i === state.index ? "#f1cf54" : "rgb(255 255 255 / 0.45)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Controls */}
      <div
        className={`deck-chrome absolute bottom-4 right-4 flex items-center gap-2 transition-opacity duration-500 ${chrome ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <span className="mono mr-2 rounded bg-black/55 px-3 py-2 text-[12px] text-white/80">
          {String(state.index + 1).padStart(2, "0")} /{" "}
          {String(SLIDES.length).padStart(2, "0")}
          {meta.steps > 1 && (
            <span className="text-white/45">
              {" "}
              · build {state.step + 1}/{meta.steps}
            </span>
          )}
        </span>
        <CtrlButton label="Previous (←)" onClick={() => go(-1)}>
          <path d="M15 5 L8 12 L15 19" />
        </CtrlButton>
        <CtrlButton label="Next (→ or Space)" onClick={() => go(1)}>
          <path d="M9 5 L16 12 L9 19" />
        </CtrlButton>
        <CtrlButton
          label="Speaker notes (N)"
          onClick={() => setNotes((v) => !v)}
          active={notes}
        >
          <path d="M5 6 H19 M5 11 H19 M5 16 H13" />
        </CtrlButton>
        <CtrlButton
          label={isFs ? "Exit full screen (F)" : "Full screen (F)"}
          onClick={toggleFs}
        >
          {isFs ? (
            <path d="M9 4 V9 H4 M15 4 V9 H20 M9 20 V15 H4 M15 20 V15 H20" />
          ) : (
            <path d="M4 9 V4 H9 M20 9 V4 H15 M4 15 V20 H9 M20 15 V20 H15" />
          )}
        </CtrlButton>
        <CtrlButton
          label="Keyboard shortcuts (?)"
          onClick={() => setHelp((v) => !v)}
        >
          <path d="M9.5 9 a2.5 2.5 0 1 1 3.5 2.3 c-0.8 0.4 -1 1 -1 1.7 M12 17 v0.5" />
        </CtrlButton>
      </div>

      {notes && (
        <aside className="absolute inset-x-6 bottom-16 mx-auto max-w-[1100px] rounded-lg border border-white/15 bg-[#14151d]/95 p-6 text-white shadow-2xl backdrop-blur">
          <div className="mono mb-3 flex items-center justify-between text-[12px] text-white/55">
            <span>
              Speaker notes · {String(state.index + 1).padStart(2, "0")}{" "}
              {meta.title}
            </span>
            <span>
              Target {meta.seconds}s · starts at {fmt(elapsedTarget)} of{" "}
              {fmt(TOTAL_SECONDS)} · P opens presenter view
            </span>
          </div>
          <p className="text-[19px] leading-relaxed text-white/90">
            <NotesText text={meta.notes} step={state.step} />
          </p>
        </aside>
      )}

      {help && (
        <div
          className="absolute inset-0 grid place-items-center bg-black/60"
          onClick={() => setHelp(false)}
        >
          <div className="w-[520px] rounded-lg bg-[#14151d] p-8 text-white shadow-2xl">
            <div className="mono mb-4 text-[13px] text-signal">Keyboard</div>
            <dl className="grid grid-cols-[150px_1fr] gap-y-2 text-[15px]">
              {[
                ["→  Space  Enter", "Next build step / slide"],
                ["←  Backspace", "Previous"],
                ["1 – 9", "Jump to slide"],
                ["F", "Full screen"],
                ["N", "Speaker notes"],
                ["P", "Presenter window (notes, next slide, timer)"],
                ["Home / End", "First / last slide"],
              ].map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="mono text-white/60">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </main>
  );
}

/** Posts to a channel that may already be closed (React strict mode re-runs effects). */
export function post(c: BroadcastChannel | null, m: Msg) {
  try {
    c?.postMessage(m);
  } catch {
    /* closed */
  }
}

export function fmt(sec: number) {
  return `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`;
}

/** Notes with the current build segment highlighted ("[click]" separates segments). */
export function NotesText({ text, step }: { text: string; step: number }) {
  const parts = text.split("[click]");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i} className={i === step ? "text-white" : "text-white/45"}>
          {i > 0 && (
            <span className="mono mx-1 rounded bg-signal/90 px-1.5 py-0.5 text-[11px] text-ink">
              click
            </span>
          )}
          {p.trim()}{" "}
        </span>
      ))}
    </>
  );
}

function CtrlButton({
  label,
  onClick,
  active,
  children,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={(e) => {
        e.currentTarget.blur();
        onClick();
      }}
      className={`grid h-10 w-10 place-items-center rounded transition-colors ${active ? "bg-signal text-ink" : "bg-black/55 text-white/85 hover:bg-black/75"}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </button>
  );
}

export { CHANNEL };
export type { Msg };
