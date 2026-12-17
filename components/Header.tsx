"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, type SectionId } from "@/lib/data";
import { CompanyLogo, Logo } from "./ui";

export default function Header() {
  const [active, setActive] = useState<SectionId>("home");
  const lockUntil = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < lockUntil.current) return;
      let cur: SectionId = "home";
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) cur = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pick = (id: SectionId) => {
    lockUntil.current = Date.now() + 900;
    setActive(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gold/[0.22] bg-ink/[0.97] text-cream">
      <div className="mx-auto box-border flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-[18px] px-6 py-4">
        <a href="#home" onClick={() => pick("home")} className="flex items-center gap-4 no-underline">
          <CompanyLogo height={46} />
          <span aria-hidden="true" className="h-10 w-px bg-gold/30" />
          <Logo />
        </a>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-[34px] gap-y-1 text-[13px]">
          {NAV_ITEMS.map((n) => {
            const on = n.id === active;
            return (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => pick(n.id)}
                aria-current={on ? "true" : undefined}
                className={`border-b-[1.5px] py-2 no-underline transition-colors duration-200 ${
                  on ? "border-gold text-gold" : "border-transparent text-pale hover:text-gold"
                }`}
              >
                {n.label}
              </a>
            );
          })}
        </nav>
        <a
          href="#contact"
          onClick={() => pick("contact")}
          className="box-border inline-flex min-h-11 items-center rounded-full bg-gold px-6 text-[13px] font-semibold text-ink no-underline hover:text-ink"
        >
          Enquire Now
        </a>
      </div>
    </header>
  );
}
