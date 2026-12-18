"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { GALLERY } from "@/lib/data";
import { ArrowRight, Expand } from "./icons";
import SiteVideo from "./SiteVideo";
import Lightbox from "./Lightbox";
import { ScrollButtons, scrollRow } from "./ui";

export default function Gallery() {
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  return (
    <section id="gallery" className="relative bg-cream px-5 pt-[30px] pb-16 sm:px-6 sm:pb-20">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-[26px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <p className="m-0 text-[11px] font-semibold tracking-[0.28em] text-bronze">INSIDE JMC BOULEVARD</p>
            <h2 className="m-0 font-serif text-[clamp(32px,5.5vw,42px)] leading-[1.1] font-medium">Our Gallery</h2>
            <span className="text-sm text-muted">{GALLERY.length} photos · click any photo to view it full size</span>
          </div>
          <div className="flex items-center gap-3">
            <ScrollButtons label="gallery" onLeft={() => scrollRow(rowRef.current, -1)} onRight={() => scrollRow(rowRef.current, 1)} />
          </div>
        </div>

        <SiteVideo />

        <div
          ref={rowRef}
          className="hscroll row4 grid snap-x snap-mandatory grid-flow-col gap-[18px] overflow-x-auto px-0.5 pt-1 pb-4"
        >
          {GALLERY.map((g, i) => (
            <button
              key={g.label}
              type="button"
              onClick={() => setLbIndex(i)}
              aria-label={`Open photo: ${g.title}`}
              className="am-card flex cursor-zoom-in snap-start flex-col overflow-hidden rounded-[10px] border-none bg-white p-0 text-left font-sans text-text shadow-[0_8px_22px_rgba(23,24,27,0.07)]"
            >
              <span className="relative block aspect-[10/7] w-full overflow-hidden bg-sand">
                <img className="am-img block h-full w-full object-cover" src={g.src} alt={g.title} />
                <span className="absolute bottom-0 left-3 flex w-10 flex-col items-center rounded-t bg-white pt-1.5 pb-[5px] leading-none">
                  <span className="text-[9px] font-semibold tracking-[0.08em] text-muted">{g.mon}</span>
                  <span className="mt-[3px] text-lg font-bold">{g.day}</span>
                </span>
                <span className="am-zoom absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.92] text-ink">
                  <Expand size={15} />
                </span>
              </span>
              <span className="flex flex-col gap-2.5 px-3.5 pt-3 pb-4">
                <span className="min-h-10 text-sm leading-[1.4] font-semibold">{g.title}</span>
                <span className="inline-flex items-center gap-2.5 text-xs text-muted">
                  View Photo <ArrowRight size={14} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {lbIndex !== null && (
        <Lightbox items={GALLERY} index={lbIndex} onIndex={setLbIndex} onClose={() => setLbIndex(null)} />
      )}
    </section>
  );
}
