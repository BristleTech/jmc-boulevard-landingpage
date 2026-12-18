"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { AMENITIES, AMENITY_TABS, type AmenityCategory } from "@/lib/data";
import { Expand } from "./icons";
import Lightbox from "./Lightbox";
import { Eyebrow, ScrollButtons, scrollRow } from "./ui";

const BADGES = ["Municipal approved", "Clear documentation", "Real road access", "Owners’ team on site", "Plot sizes on request"];

export default function Amenities() {
  const [filter, setFilter] = useState<"all" | AmenityCategory>("all");
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  const list = filter === "all" ? AMENITIES : AMENITIES.filter((a) => a.cat === filter);

  return (
    <section id="amenities" className="relative bg-cream px-5 pt-[30px] pb-[60px] sm:px-6 sm:pb-[70px]">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-7">
        <div className="flex flex-col items-center gap-3 text-center">
          <Eyebrow lead trail>
            AMENITIES
          </Eyebrow>
          <h2 className="m-0 font-serif text-[clamp(32px,4.4vw,60px)] leading-[1.05] font-medium">
            Thoughtfully Designed Layout Amenities
          </h2>
          <p className="m-0 text-[15px] leading-[1.6] text-muted sm:text-base">
            Built with the approvals, safeguards and utility infrastructure a growing family needs.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Filter amenities" className="flex flex-wrap gap-2">
            {AMENITY_TABS.map((t) => {
              const on = t.id === filter;
              const count = t.id === "all" ? AMENITIES.length : AMENITIES.filter((a) => a.cat === t.id).length;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setFilter(t.id);
                    rowRef.current?.scrollTo({ left: 0 });
                  }}
                  className={`min-h-11 cursor-pointer rounded-full border border-tan px-4 font-sans text-sm sm:px-5 font-semibold ${
                    on ? "bg-ink text-cream" : "bg-transparent text-dark"
                  }`}
                >
                  {t.label} <span className="font-medium opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-[13px] text-muted sm:inline">Scroll for more</span>
            <ScrollButtons label="amenities" onLeft={() => scrollRow(rowRef.current, -1)} onRight={() => scrollRow(rowRef.current, 1)} />
          </div>
        </div>

        <div
          ref={rowRef}
          className="hscroll row3 grid snap-x snap-mandatory grid-flow-col gap-[22px] overflow-x-auto px-0.5 pt-1 pb-4"
        >
          {list.map((a, i) => (
            <button
              key={a.title}
              type="button"
              onClick={() => setLbIndex(i)}
              aria-label={`Open photo: ${a.title}`}
              className="am-card flex cursor-zoom-in snap-start flex-col overflow-hidden rounded-md border border-sand bg-paper p-0 text-left font-sans text-text"
            >
              <span className="relative block aspect-video w-full overflow-hidden bg-sand">
                <img className="am-img block h-full w-full object-cover" src={a.src} alt={a.title} />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-ink/[0.82] px-3 py-[5px] font-serif text-base leading-none font-semibold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="am-zoom absolute top-3.5 right-3.5 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/[0.92] text-ink">
                  <Expand size={15} />
                </span>
              </span>
              <span className="flex flex-col gap-2 px-[22px] pt-5 pb-6">
                <span className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-bronze">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {a.label}
                </span>
                <span className="font-serif text-[24px] leading-[1.1] font-medium sm:text-[28px]">{a.title}</span>
                <span className="text-sm leading-[1.65] text-muted">{a.desc}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-7 rounded-[10px] bg-ink px-5 py-6 text-cream sm:px-[30px]">
          <div className="flex flex-wrap gap-6 sm:gap-[34px]">
            {[
              ["35", "Total plots"],
              ["8", "Available now"],
              ["600+", "Happy customers"],
            ].map(([v, l]) => (
              <span key={l} className="flex flex-col">
                <b className="font-serif text-[38px] leading-none font-semibold text-gold">{v}</b>
                <span className="text-xs text-stone">{l}</span>
              </span>
            ))}
          </div>
          <div className="flex flex-[1_1_360px] flex-wrap justify-start gap-2 lg:justify-end">
            {BADGES.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-3.5 py-2 text-[13px] text-pale"
              >
                <span className="h-[5px] w-[5px] rounded-full bg-gold" />
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {lbIndex !== null && (
        <Lightbox items={list} index={lbIndex} onIndex={setLbIndex} onClose={() => setLbIndex(null)} />
      )}
    </section>
  );
}
