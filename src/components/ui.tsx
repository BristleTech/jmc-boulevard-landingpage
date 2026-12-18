import type { ReactNode } from "react";
import { COMPANY_LOGO } from "@/lib/data";
import { ChevronLeft, ChevronRight, LogoMark } from "./icons";

/** Gold-edged wave that joins a dark band to the cream page. */
export function Wave({ position }: { position: "top" | "bottom" }) {
  const isTop = position === "top";
  return (
    <svg
      viewBox="0 0 1440 50"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`absolute left-0 z-[3] block h-[50px] w-full ${isTop ? "top-0" : "bottom-0"}`}
    >
      {isTop ? (
        <>
          <path d="M0 0H1440V22C1240 34 1020 40 780 26S300 8 0 20Z" fill="#F5F0E8" />
          <path d="M1440 22C1240 34 1020 40 780 26S300 8 0 20" fill="none" stroke="#C9A46A" strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
        </>
      ) : (
        <>
          <path d="M0 22C200 8 420 6 640 18S1080 40 1260 34 1400 24 1440 20V50H0Z" fill="#F5F0E8" />
          <path d="M0 22C200 8 420 6 640 18S1080 40 1260 34 1400 24 1440 20" fill="none" stroke="#C9A46A" strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
        </>
      )}
    </svg>
  );
}

/** Small uppercase label above section headings. */
export function Eyebrow({
  children,
  lead = false,
  trail = false,
  className = "",
}: {
  children: ReactNode;
  lead?: boolean;
  trail?: boolean;
  className?: string;
}) {
  return (
    <p className={`m-0 flex items-center gap-3.5 text-xs font-bold tracking-[0.26em] text-bronze ${className}`}>
      {lead && <span className="h-[1.5px] w-10 bg-bronze" />}
      {children}
      {trail && <span className="h-[1.5px] w-10 bg-bronze" />}
    </p>
  );
}

/** Gold pill link with a divider and chevron, used for the main CTAs. */
export function GoldPill({
  href,
  children,
  small = false,
  onClick,
}: {
  href: string;
  children: ReactNode;
  small?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`box-border inline-flex items-center gap-3.5 rounded-full bg-gold pr-[18px] pl-6 text-sm font-semibold text-ink no-underline hover:text-ink ${
        small ? "min-h-[42px]" : "min-h-[46px]"
      }`}
    >
      {children}
      <span className="h-[18px] w-px bg-ink/35" />
      <ChevronRight size={14} strokeWidth={2} />
    </a>
  );
}

/** Pair of round left/right scroll buttons. */
export function ScrollButtons({ label, onLeft, onRight }: { label: string; onLeft: () => void; onRight: () => void }) {
  return (
    <>
      <button
        type="button"
        aria-label={`Scroll ${label} left`}
        onClick={onLeft}
        className="flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-tan bg-white text-dark"
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        aria-label={`Scroll ${label} right`}
        onClick={onRight}
        className="flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink bg-ink text-cream"
      >
        <ChevronRight />
      </button>
    </>
  );
}

/** Shri Gurukeshav Projects logo on a light badge matching the logo's own background. */
export function CompanyLogo({ height, className }: { height?: number; className?: string }) {
  return (
    <span className="inline-flex shrink-0 rounded-lg bg-[#F7F7F7] p-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={COMPANY_LOGO}
        alt="Shri Gurukeshav Projects"
        style={height ? { height, width: "auto" } : undefined}
        className={`block w-auto ${className ?? ""}`}
      />
    </span>
  );
}

export function Logo({ large = false }: { large?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={large ? 54 : 36} />
      <span className="flex flex-col gap-1">
        <span
          className={`font-serif leading-none font-medium tracking-[0.16em] text-cream ${large ? "text-[34px]" : "text-[22px]"}`}
        >
          BOULEVARD
        </span>
        <span className={`font-semibold tracking-[0.32em] text-gold ${large ? "text-[10px]" : "text-[8px]"}`}>
          JMC · CHITTOOR
        </span>
      </span>
    </span>
  );
}

/** Scroll a horizontal row by most of its visible width. */
export function scrollRow(el: HTMLElement | null, dir: 1 | -1) {
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: reduce ? "auto" : "smooth" });
}
