import type { ReactNode } from "react";
import { PHONE_DISPLAY, PHONE_TEL, PHOTO_AERIAL, PHOTO_GATE } from "@/lib/data";
import { Grid, House, Phone, Road, Shield } from "./icons";
import { GoldPill } from "./ui";

const FACTS: { icon: ReactNode; label: string; value: string }[] = [
  { icon: <House strokeWidth={1.4} />, label: "Total plots", value: "35 plots" },
  { icon: <Grid strokeWidth={1.4} />, label: "Available now", value: "8 plots" },
  { icon: <Road strokeWidth={1.4} />, label: "Plot sizes", value: "On request" },
  { icon: <Shield strokeWidth={1.4} />, label: "Approval", value: "Municipal Approved" },
];

export default function About() {
  return (
    <section id="about" className="relative bg-cream px-5 pt-12 pb-16 sm:px-6 sm:pt-14 sm:pb-20">
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-10 lg:gap-16">
        {/* Photo collage */}
        <div className="relative min-w-0 flex-[1_1_440px] pb-10 sm:pb-14">
          <div
            role="img"
            aria-label="Aerial drone view of the JMC Boulevard layout"
            className="ml-auto aspect-[5/4] w-[86%] rounded-[14px] bg-[#8DA877] bg-cover bg-center shadow-[0_16px_36px_rgba(23,24,27,0.14)]"
            style={{ backgroundImage: `url(${PHOTO_AERIAL})` }}
          />
          <div
            role="img"
            aria-label="JMC Boulevard entrance gate"
            className="absolute bottom-0 left-0 aspect-[4/3] w-[48%] rounded-xl border-[6px] border-cream bg-[#24301F] bg-cover bg-center shadow-[0_16px_36px_rgba(23,24,27,0.18)]"
            style={{ backgroundImage: `url(${PHOTO_GATE})` }}
          />
          <div className="absolute right-2 bottom-3 flex items-center gap-2.5 rounded-xl border border-gold/40 bg-ink px-3.5 py-3 text-cream sm:right-[18px] sm:bottom-[26px] sm:gap-3.5 sm:px-5 sm:py-4">
            <span className="font-serif text-[34px] leading-none text-gold sm:text-[44px]">
              600<span className="text-[26px]">+</span>
            </span>
            <span className="text-xs leading-[1.45] text-mist">
              Happy customers
              <br />
              since 2022
            </span>
          </div>
        </div>

        {/* Copy */}
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px]">
          <p className="m-0 flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-bronze">
            <span className="h-px w-9 bg-bronze" />
            ABOUT THE PROJECT
          </p>
          <h2 className="m-0 font-serif text-[clamp(34px,6vw,46px)] leading-[1.06] font-medium">
            An Address Built
            <br />
            for <span className="text-bronze">Generations</span>
          </h2>
          <p className="m-0 text-[15px] leading-[1.75] text-muted">
            JMC Boulevard is a Municipal-approved plotted layout in Lakshmi Nagar, Chittoor, developed by Shri
            Gurukeshav Projects. It has 35 plots with clear documentation and real road access, and 8 of them are
            available now.
          </p>
          <p className="m-0 text-[15px] leading-[1.75] text-muted">
            Since 2022, Shri Gurukeshav Projects has focused on one thing: plotted layouts with clear documentation,
            real road access and locations families can actually picture living in.
          </p>
          <div className="grid grid-cols-1 gap-3 pt-1 min-[420px]:grid-cols-2">
            {FACTS.map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-3 rounded-[10px] bg-white px-3.5 py-3 shadow-[0_6px_16px_rgba(23,24,27,0.05)]"
              >
                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-beige text-bronze">
                  {f.icon}
                </span>
                <span className="flex flex-col gap-px">
                  <span className="text-[11px] text-muted">{f.label}</span>
                  <span className="font-serif text-xl leading-[1.15] font-semibold">{f.value}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-[22px] pt-2">
            <GoldPill href="#contact">Request Brochure</GoldPill>
            <a
              href={PHONE_TEL}
              className="inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold text-text no-underline hover:text-bronze"
            >
              <Phone strokeWidth={1.5} className="text-bronze" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
