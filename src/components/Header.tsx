"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, type SectionId } from "@/lib/data";
import { Close, Menu } from "./icons";
import { CompanyLogo, Logo } from "./ui";

export default function Header() {
  const [active, setActive] = useState<SectionId>("home");
  const [open, setOpen] = useState(false);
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

  // Close the mobile menu on Escape or when the viewport grows to desktop width.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const pick = (id: SectionId) => {
    lockUntil.current = Date.now() + 900;
    setActive(id);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gold/[0.22] bg-ink/[0.97] text-cream">
      <div className="mx-auto box-border flex w-full max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:gap-[18px] sm:px-6 sm:py-4">
        <a href="#home" onClick={() => pick("home")} className="flex min-w-0 items-center gap-2.5 no-underline sm:gap-4">
          <CompanyLogo className="h-[34px] sm:h-[46px]" />
          <span aria-hidden="true" className="h-8 w-px bg-gold/30 sm:h-10" />
          <span className="max-[359px]:hidden">
            <Logo />
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-x-[30px] text-[13px] xl:flex">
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

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href="#contact"
            onClick={() => pick("contact")}
            className="box-border hidden min-h-11 items-center rounded-full bg-gold px-6 text-[13px] font-semibold text-ink no-underline hover:text-ink sm:inline-flex"
          >
            Enquire Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-transparent text-cream xl:hidden"
          >
            {open ? <Close size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet navigation */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-gold/[0.18] bg-ink px-4 pt-2 pb-5 sm:px-6 xl:hidden"
        >
          <ul className="mx-auto m-0 grid max-w-[1200px] list-none grid-cols-1 gap-1 p-0 sm:grid-cols-2">
            {NAV_ITEMS.map((n) => {
              const on = n.id === active;
              return (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => pick(n.id)}
                    aria-current={on ? "true" : undefined}
                    className={`flex min-h-12 items-center rounded-lg px-3 text-[15px] no-underline ${
                      on ? "bg-gold/[0.12] text-gold" : "text-pale hover:text-gold"
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            onClick={() => pick("contact")}
            className="mx-auto mt-3 flex min-h-12 max-w-[1200px] items-center justify-center rounded-full bg-gold text-sm font-semibold text-ink no-underline hover:text-ink sm:hidden"
          >
            Enquire Now
          </a>
        </nav>
      )}
    </header>
  );
}
