"use client";

import { useState } from "react";
import { PLACES, PLACE_TABS, type PlaceTab } from "@/lib/data";
import { Pin } from "./icons";

export default function Location() {
  const [tab, setTab] = useState<PlaceTab>("transit");

  return (
    <section id="location" className="relative bg-cream px-5 pb-20 sm:px-6 sm:pb-[100px]">
      <div className="mx-auto flex max-w-[1060px] flex-col gap-[30px] border-t border-line pt-[50px]">
        <div className="flex flex-col items-center gap-1.5 text-center">
          <p className="m-0 text-[11px] font-semibold tracking-[0.28em] text-bronze">LOCATION ADVANTAGE</p>
          <h2 className="m-0 font-serif text-[clamp(32px,5.5vw,42px)] leading-[1.1] font-medium text-text">Connected to Everything</h2>
        </div>
        <div className="flex flex-wrap items-stretch gap-6 lg:gap-9">
          <div
            role="img"
            aria-label="Location map of Lakshmi Nagar, Chittoor"
            className="min-h-[260px] min-w-0 flex-[1_1_400px] sm:min-h-[360px] rounded-xl bg-[#EAE3D6] bg-cover bg-center shadow-[0_8px_22px_rgba(23,24,27,0.08)]"
            style={{ backgroundImage: "url(images/map.svg)" }}
          />
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-4">
            <p className="m-0 text-sm leading-[1.6] text-muted">Lakshmi Nagar, Chittoor, Andhra Pradesh</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=JMC+Boulevard+Lakshmi+Nagar+Chittoor"
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-2.5 self-start rounded-full bg-ink px-[18px] text-[13px] font-semibold text-cream no-underline hover:text-cream"
            >
              <Pin size={16} strokeWidth={1.6} className="text-gold" />
              Get Directions
            </a>
            <div role="tablist" aria-label="Nearby places" className="flex flex-wrap gap-2">
              {PLACE_TABS.map((t) => {
                const on = t.id === tab;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setTab(t.id)}
                    className={`min-h-10 cursor-pointer rounded-full border border-tan px-[18px] font-sans text-[13px] font-semibold ${
                      on ? "bg-ink text-cream" : "bg-transparent text-dark"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_8px_22px_rgba(23,24,27,0.06)]">
              {PLACES[tab].map((p) => (
                <div key={p.name} className="flex items-center gap-3.5 border-b border-[#F0E9DD] px-3.5 py-3.5 sm:px-[18px]">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-beige text-bronze">
                    <Pin size={17} strokeWidth={1.4} />
                  </span>
                  <span className="flex min-w-0 grow flex-col gap-0.5">
                    <span className="font-serif text-[17px] leading-[1.15] font-semibold sm:text-[19px]">{p.name}</span>
                    <span className="text-xs text-muted">{p.dist}</span>
                  </span>
                  <span className="font-serif text-[18px] font-semibold whitespace-nowrap text-bronze sm:text-[22px]">{p.time} min</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
