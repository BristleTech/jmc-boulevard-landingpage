import { PHOTO_AERIAL } from "@/lib/data";
import { GoldPill, Wave } from "./ui";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[480px] flex-col overflow-hidden text-cream sm:min-h-[540px]"
      style={{ background: "linear-gradient(180deg, #17181B 0, #17181B calc(100% - 8px), #F5F0E8 calc(100% - 8px))" }}
    >
      {/* Background photo + left-to-right darkening */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-2 bg-[#1A1D25] bg-cover bg-[position:70%_center] bg-no-repeat"
        style={{ backgroundImage: `url(${PHOTO_AERIAL})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-2"
        style={{
          background:
            "linear-gradient(90deg, rgba(23,24,27,0.97) 0%, rgba(23,24,27,0.85) 30%, rgba(23,24,27,0.2) 58%, rgba(23,24,27,0) 100%)",
        }}
      />

      {/* Decorative slide indicator */}
      <div aria-hidden="true" className="absolute top-[150px] left-9 z-[4] hidden flex-col items-center gap-3.5 2xl:flex">
        <span className="h-[5px] w-[5px] rounded-full border border-cream/60" />
        <span className="h-[26px] w-px bg-cream/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-cream" />
        <span className="h-[26px] w-px bg-cream/25" />
        <span className="h-[5px] w-[5px] rounded-full border border-cream/60" />
      </div>

      <div className="relative z-[4] mx-auto box-border flex w-full max-w-[1200px] grow flex-col justify-center gap-[18px] px-5 pt-10 pb-[90px] sm:px-6 sm:pb-[110px]">
        <h1 className="m-0 font-serif text-[clamp(36px,7vw,76px)] leading-[1.04] font-medium">
          JMC Boulevard,
          <br />
          <span className="text-gold">Lakshmi Nagar</span>
        </h1>
        <div className="h-[1.5px] w-[60px] bg-gold" />
        <p className="m-0 max-w-[440px] text-[15px] leading-[1.6] text-mist sm:text-base">
          A Municipal-approved plotted layout in Chittoor by Shri Gurukeshav Projects, built on clear documentation,
          legal confidence and long-term location value.
        </p>
        <div className="pt-1.5">
          <GoldPill href="#plan">View Plot Availability</GoldPill>
        </div>
      </div>
      <Wave position="bottom" />
    </section>
  );
}
