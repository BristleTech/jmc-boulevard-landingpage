import { OTHER_LAYOUTS } from "@/lib/data";
import { ArrowUpRight } from "./icons";
import { Eyebrow } from "./ui";

const GRID = Array.from({ length: 23 }, (_, i) => i * 16);

/** Simple site-plan illustration used on each layout card. */
function PlotSketch({ letter }: { letter: string }) {
  return (
    <svg viewBox="0 0 350 190" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="block">
      <rect width="350" height="190" fill="#E6EDE1" />
      {GRID.map((x) => (
        <path key={`v${x}`} d={`M${x} 0V190`} stroke="#D5E0CF" strokeWidth={1} />
      ))}
      {GRID.slice(0, 12).map((y) => (
        <path key={`h${y}`} d={`M0 ${y}H360`} stroke="#D5E0CF" strokeWidth={1} />
      ))}
      <path d="M128 16H222" stroke="#2F4F3A" strokeWidth={1.5} />
      <path d="M236 32V136" stroke="#2F4F3A" strokeWidth={1.5} />
      <rect x="128" y="30" width="94" height="110" fill="#CBD9BF" stroke="#2F4F3A" strokeWidth={2} />
      <rect x="138" y="40" width="74" height="90" fill="none" stroke="#2F4F3A" strokeWidth={1} strokeDasharray="4 3" />
      <text x="175" y="92" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="18" fill="#2F4F3A">
        {letter}
      </text>
      <circle cx="56" cy="60" r="16" fill="#A9C39A" />
      <circle cx="274" cy="104" r="17" fill="#A9C39A" />
      <circle cx="290" cy="76" r="11" fill="#C3D4B7" />
      <rect x="0" y="142" width="350" height="30" fill="#CFD7CB" />
      <path d="M0 157H350" stroke="#FFFFFF" strokeWidth={1.5} strokeDasharray="10 7" />
    </svg>
  );
}

export default function Layouts() {
  return (
    <section id="layouts" className="relative bg-cream px-5 pt-12 pb-14 sm:px-6 sm:pt-14 sm:pb-16">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-9">
        <div className="flex flex-col items-center gap-3 text-center">
          <Eyebrow lead>OUR LAYOUTS</Eyebrow>
          <h2 className="m-0 font-serif text-[clamp(32px,4.4vw,60px)] leading-[1.05] font-medium">
            Explore More Plotted Layouts
          </h2>
          <p className="m-0 text-[15px] leading-[1.6] text-muted sm:text-base">
            Discover other plotted layouts by Shri Gurukeshav Projects across Andhra Pradesh, Karnataka and Tamil Nadu.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-[22px]">
          {OTHER_LAYOUTS.map((l) => (
            <div
              key={l.letter}
              className="flex flex-col gap-[18px] overflow-hidden rounded-lg border border-sand bg-card pb-[22px]"
            >
              <div className="relative aspect-[350/190]">
                <PlotSketch letter={l.letter} />
                <span className="absolute top-3.5 left-3.5 rounded-md bg-white px-2.5 py-[5px] text-xs font-bold text-text">
                  Layout {l.letter}
                </span>
              </div>
              <span className="px-[22px] font-serif text-[28px] leading-[1.1] font-medium">{l.name}</span>
              <span className="-mt-2 px-[22px] text-sm leading-normal text-muted">{l.meta}</span>
              <a
                href={l.href}
                target="_blank"
                rel="noopener"
                className="mx-[22px] mt-auto flex min-h-[52px] items-center justify-center gap-3 rounded-md border border-border text-[15px] font-bold text-text no-underline hover:border-bronze hover:text-bronze"
              >
                Open Site <ArrowUpRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
