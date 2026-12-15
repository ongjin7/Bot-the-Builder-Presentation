import type { CSSProperties, ReactNode } from "react";

/** BOT mascot — the same drawing as the app's components/brand.tsx, with optional tools in hand. */
export function BotMascot({
  className = "",
  style,
  tools = false,
}: {
  className?: string;
  style?: CSSProperties;
  tools?: boolean;
}) {
  return (
    <svg
      viewBox={tools ? "-34 0 188 150" : "0 0 120 150"}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g
        stroke="#1c1d24"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {tools && (
          <>
            <line x1="32" y1="92" x2="8" y2="70" />
            <line x1="8" y1="70" x2="-4" y2="44" />
            <rect
              x="-22"
              y="30"
              width="30"
              height="14"
              rx="3"
              fill="#293fd5"
              transform="rotate(-28 -7 37)"
            />
            <circle cx="8" cy="70" r="5" fill="#fff" />
            <line x1="88" y1="92" x2="108" y2="72" />
            <path d="M104 50 L132 76 L104 76 Z" fill="#f1cf54" />
            <path
              d="M110 62 L120 71 L110 71 Z"
              fill="#fbfaf6"
              strokeWidth="2"
            />
          </>
        )}
        <line x1="60" y1="20" x2="60" y2="32" />
        <path d="M60 4 L68 12 L60 20 L52 12 Z" fill="#f1cf54" />
        <rect x="24" y="32" width="72" height="40" rx="12" fill="#fff" />
        <circle cx="48" cy="52" r="11" fill="#fff" />
        <circle cx="48" cy="52" r="7" fill="#293fd5" />
        <circle cx="50" cy="50" r="2" fill="#fff" stroke="none" />
        <line x1="70" y1="52" x2="82" y2="52" />
        <rect x="32" y="78" width="56" height="40" rx="8" fill="#293fd5" />
        <rect x="40" y="86" width="22" height="18" rx="3" fill="#cbd1f7" />
        <path
          d="M51 90 l6 3.5 v7 l-6 3.5 l-6 -3.5 v-7 z"
          fill="#fff"
          strokeWidth="2"
        />
        <circle cx="76" cy="90" r="4" fill="#f1cf54" />
        <line x1="68" y1="100" x2="82" y2="100" stroke="#fff" />
        <line x1="68" y1="107" x2="80" y2="107" stroke="#fff" />
        <line x1="60" y1="118" x2="60" y2="130" />
        <line x1="60" y1="130" x2="40" y2="146" />
        <line x1="60" y1="130" x2="80" y2="146" />
        <line x1="60" y1="130" x2="60" y2="146" />
      </g>
    </svg>
  );
}

/**
 * Progressive reveal. `at` is the build step from which the element shows;
 */
export function Rv({
  step,
  at = 0,
  from = "up",
  delay = 0,
  className = "",
  style,
  children,
}: {
  step: number;
  at?: number;
  from?: "up" | "left" | "right" | "scale" | "fade";
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const on = step >= at;
  const dir = from === "up" ? "" : `rv-${from}`;
  return (
    <div
      className={`rv ${dir} ${on ? "" : "rv-off"} ${className}`}
      style={{ transitionDelay: on ? `${delay}ms` : "0ms", ...style }}
    >
      {children}
    </div>
  );
}

/** Game-style level marker used as each slide's kicker (the report's "LEVELS 01–07"). */
export function Level({
  n,
  label,
  tone = "ink",
}: {
  n: number;
  label: string;
  tone?: "ink" | "light";
}) {
  const light = tone === "light";
  return (
    <div
      className={`mono flex items-center gap-4 text-[20px] font-medium ${light ? "text-white/85" : "text-ink-2"}`}
    >
      <span className="flex gap-[5px]" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className="block h-[14px] w-[14px]"
            style={{
              background:
                i < n ? (light ? "#f1cf54" : "#293fd5") : "transparent",
              border: `2px solid ${light ? "rgb(255 255 255 / 0.7)" : "#293fd5"}`,
            }}
          />
        ))}
      </span>
      <span>
        Level {String(n).padStart(2, "0")}{" "}
        <span className={light ? "text-white/45" : "text-ink-3"}>·</span>{" "}
        {label}
      </span>
    </div>
  );
}

/** Small uppercase label with a coloured block, as in the report ("COURSE", "GROUP"). */
export function Tag({
  children,
  tone = "cobalt",
  className = "",
}: {
  children: ReactNode;
  tone?: "cobalt" | "ink" | "signal" | "route" | "outline";
  className?: string;
}) {
  const tones = {
    cobalt: "bg-cobalt text-white",
    ink: "bg-ink text-white",
    signal: "bg-signal text-ink",
    route: "bg-route text-white",
    outline: "border-2 border-ink text-ink",
  } as const;
  return (
    <span
      className={`mono inline-block px-3 py-1 text-[17px] font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/** Figure caption, report style. */
export function Fig({
  children,
  className = "",
  light = false,
}: {
  children: ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <div
      className={`mono text-[15px] leading-snug ${light ? "text-white/60" : "text-ink-3"} ${className}`}
    >
      {children}
    </div>
  );
}

/** Arrow glyph drawn as SVG so it renders identically on every machine. */
export function Arrow({
  className = "",
  color = "currentColor",
  width = 3,
}: {
  className?: string;
  color?: string;
  width?: number;
}) {
  return (
    <svg viewBox="0 0 48 24" className={className} aria-hidden="true">
      <path
        d="M2 12 H44 M34 3 L45 12 L34 21"
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
