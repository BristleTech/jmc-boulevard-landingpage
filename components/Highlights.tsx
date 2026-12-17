import type { ReactNode } from "react";
import { Road, Shield, Squares, Tree } from "./icons";
import { Wave } from "./ui";

const STATS: { icon: ReactNode; value: string; label: string }[] = [
  { icon: <Squares strokeWidth={1.4} />, value: "8", label: "Plots Available" },
  { icon: <Road strokeWidth={1.4} />, value: "2022", label: "Building Since" },
  { icon: <Tree strokeWidth={1.4} />, value: "600+", label: "Happy Customers" },
  { icon: <Shield strokeWidth={1.4} />, value: "Municipal", label: "Approved Layout" },
];

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="relative overflow-hidden px-6 pt-[84px] pb-[88px] text-cream"
      style={{
        background:
          "linear-gradient(180deg, #F5F0E8 0, #F5F0E8 8px, #17181B 8px, #17181B calc(100% - 8px), #F5F0E8 calc(100% - 8px))",
      }}
    >
      <Wave position="top" />
      <div className="relative z-[4] mx-auto flex max-w-[1060px] flex-wrap items-center gap-16">
        <div className="mx-auto box-border flex h-60 w-60 flex-none flex-col items-center justify-center rounded-full border border-gold/40">
          <span className="font-serif text-[100px] leading-none text-gold">35</span>
          <span className="mt-2 font-serif text-[34px] leading-none">Plots</span>
        </div>
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
          <p className="m-0 text-[11px] font-semibold tracking-[0.28em] text-gold">PROJECT HIGHLIGHTS</p>
          <h2 className="m-0 font-serif text-[40px] leading-[1.1] font-medium">Built on Clear Documentation</h2>
          <p className="m-0 max-w-[560px] text-sm leading-[1.75] text-stone">
            Every plot at JMC Boulevard comes with clear documentation, legal confidence and real road access. Request a
            site visit or ask paperwork and clearance questions directly to the owners’ team.
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-4 pt-2.5">
            {STATS.map((s) => (
              <div key={s.label} className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/70 text-gold">
                  {s.icon}
                </span>
                <span className="flex flex-col">
                  <b className="font-serif text-[21px] leading-[1.1] font-semibold">{s.value}</b>
                  <span className="text-[11px] text-stone">{s.label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Wave position="bottom" />
    </section>
  );
}
