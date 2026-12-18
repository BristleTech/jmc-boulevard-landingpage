"use client";

import { useEffect } from "react";
import type { Photo } from "@/lib/data";
import { ChevronLeft, ChevronRight, Close } from "./icons";

interface LightboxProps {
  items: Photo[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}

export default function Lightbox({ items, index, onIndex, onClose }: LightboxProps) {
  const item = items[index];
  const n = items.length;
  const prev = () => onIndex((index - 1 + n) % n);
  const next = () => onIndex((index + 1) % n);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, n, onClose, onIndex]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[100] box-border flex flex-col items-center justify-center gap-[18px] bg-[rgba(12,12,14,0.94)] p-3 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close photo viewer"
        onClick={onClose}
        autoFocus
        className="absolute top-3 right-3 z-10 flex h-12 w-12 sm:top-[22px] sm:right-[22px] cursor-pointer items-center justify-center rounded-full border border-cream/35 bg-white/[0.06] text-cream"
      >
        <Close size={20} />
      </button>
      <div className="flex w-full max-w-[1240px] flex-wrap items-center justify-center gap-3 sm:flex-nowrap sm:gap-[18px]">
        <button
          type="button"
          aria-label="Previous photo"
          onClick={prev}
          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-gold text-ink max-sm:order-2 sm:h-[52px] sm:w-[52px]"
        >
          <ChevronLeft />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.src} alt={item.title} className="max-h-[70dvh] w-full min-w-0 flex-auto rounded-lg object-contain max-sm:order-1 max-sm:basis-full sm:max-h-[76vh]" />
        <button
          type="button"
          aria-label="Next photo"
          onClick={next}
          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-gold text-ink max-sm:order-2 sm:h-[52px] sm:w-[52px]"
        >
          <ChevronRight />
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3.5 text-center text-cream">
        <span className="text-xs font-bold tracking-[0.16em] text-gold">{item.label}</span>
        <span className="font-serif text-[20px] sm:text-[26px]">{item.title}</span>
        <span className="text-[13px] text-stone">
          {index + 1} / {n}
        </span>
      </div>
    </div>
  );
}
