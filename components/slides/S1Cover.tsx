"use client";

import { useEffect, useState } from "react";
import { IMG } from "@/lib/assets";
import { MODULE, TEAM } from "@/lib/deck";
import { BotMascot, Tag } from "../ui";

const VIEWS = [
  { src: IMG.goDay, label: "Day" },
  { src: IMG.goNight, label: "Night" },
  { src: IMG.goRain, label: "Rain" },
];

/** 01 — Cinematic cover. One BOT concept, cycling through the day / night / rain views the architect asked for. */
export default function S1Cover() {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setV((x) => (x + 1) % VIEWS.length), 3600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="absolute inset-0 flex">
      {/* Left: wordmark */}
      <div className="grid-paper relative z-10 flex h-full w-[860px] shrink-0 flex-col px-[88px] pb-[64px] pt-[72px]">
        <div className="flex items-center justify-between">
          <div className="mono flex items-center gap-3 text-[17px] font-medium text-ink-2">
            <span className="block h-[14px] w-[14px] bg-cobalt" />
            {MODULE.code} · {MODULE.name}
          </div>
          <img src={IMG.smu} alt="Singapore Management University" className="h-[54px] w-auto mix-blend-multiply" />
        </div>

        <h1 className="display mt-[64px] text-cobalt" style={{ fontSize: 340, lineHeight: 0.8 }}>
          BOT
        </h1>
        <div className="display mt-[10px] whitespace-nowrap text-ink" style={{ fontSize: 122, lineHeight: 0.92 }}>
          The Builder
        </div>

        <div className="display mt-[42px] flex gap-[22px] text-[58px] tracking-tight">
          <span>Borrow.</span>
          <span>Blend.</span>
          <span className="bg-signal px-3 text-ink">Build.</span>
        </div>
        <p className="serif mt-[26px] max-w-[640px] text-[38px] leading-[1.2] text-ink-2">
          Reimagining architectural creativity through human–AI collaboration.
        </p>

        <div className="mt-auto flex items-end">
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <Tag>{MODULE.group}</Tag>
              <span className="text-[22px] font-medium text-ink">{TEAM.join(" · ")}</span>
            </div>
            <div className="flex items-center gap-4">
              <Tag tone="ink">Course</Tag>
              <span className="text-[20px] text-ink-2">
                {MODULE.code} · {MODULE.prof} · {MODULE.date}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: BOT's own output */}
      <div className="relative h-full flex-1 overflow-hidden bg-ink">
        {VIEWS.map((x, i) => (
          <img
            key={x.label}
            src={x.src}
            alt=""
            className="kenburns absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms]"
            style={{ opacity: v === i ? 1 : 0, objectPosition: "42% 50%" }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

        <div className="absolute bottom-[56px] right-[56px] flex flex-col items-end gap-3 text-white">
          <div className="flex gap-2">
            {VIEWS.map((x, i) => (
              <span
                key={x.label}
                className={`mono px-3 py-1 text-[16px] transition-colors duration-500 ${v === i ? "bg-signal text-ink" : "bg-black/40 text-white/75"}`}
              >
                {x.label}
              </span>
            ))}
          </div>
          <div className="display text-[44px] leading-none">Garden Oasis</div>
          <div className="mono text-[15px] text-white/75">Mixed-use concept · Jurong Lake District · developed with BOT</div>
        </div>
        <div className="mono absolute left-[40px] top-[36px] bg-black/35 px-3 py-1 text-[13px] text-white/70">
          Illustrative AI concept — not a verified design
        </div>
      </div>

      {/* BOT at the seam, tools in hand */}
      <BotMascot tools className="bob absolute bottom-[40px] left-[748px] z-20 h-[210px] w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.25)]" />
    </div>
  );
}
