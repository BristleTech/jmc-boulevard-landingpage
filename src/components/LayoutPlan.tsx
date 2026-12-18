"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { LAYOUT_PLAN_SRC } from "@/lib/data";
import { Download, ZoomIn } from "./icons";

const DOWNLOAD_NAME = "JMC-Boulevard-Layout-Plan.svg";

export default function LayoutPlan() {
  const [big, setBig] = useState(false);

  return (
    <section id="plan" className="relative bg-cream px-5 pb-14 sm:px-6 sm:pb-16">
      {big ? (
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3.5 rounded-[10px] border border-sand bg-plan p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-serif text-[22px] font-semibold sm:text-[26px]">JMC Boulevard Layout Plan</span>
            <span className="flex flex-wrap gap-2.5">
              <a
                href={LAYOUT_PLAN_SRC}
                download={DOWNLOAD_NAME}
                className="inline-flex min-h-11 items-center gap-2.5 rounded bg-ink px-[18px] text-sm font-bold text-cream no-underline hover:text-cream"
              >
                <Download />
                Download
              </a>
              <button
                type="button"
                onClick={() => setBig(false)}
                className="min-h-11 cursor-pointer rounded border border-border bg-white px-[18px] font-sans text-sm font-bold text-text"
              >
                Close
              </button>
            </span>
          </div>
          <img src={LAYOUT_PLAN_SRC} alt="JMC Boulevard layout plan, enlarged" className="block h-auto w-full rounded-md bg-white" />
        </div>
      ) : (
        <div className="mx-auto flex max-w-[1200px] flex-wrap overflow-hidden rounded-[10px] border border-sand bg-[#FCFBF7]">
          <div className="flex min-w-0 flex-[1_1_560px] flex-col items-start bg-plan px-3 pt-3 sm:px-4 sm:pt-4">
            <button
              type="button"
              onClick={() => setBig(true)}
              aria-label="Enlarge the layout plan"
              className="block w-full cursor-zoom-in border-none bg-transparent p-0"
            >
              <img
                src={LAYOUT_PLAN_SRC}
                alt="JMC Boulevard layout plan showing 35 numbered plots, roads and a park"
                className="block h-auto w-full rounded-md"
              />
            </button>
            <button
              type="button"
              onClick={() => setBig(true)}
              className="mt-3.5 inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-t-[3px] border-none bg-ink px-3.5 font-sans text-sm font-bold text-cream"
            >
              <ZoomIn size={15} />
              Layout Plan · Click to enlarge
            </button>
          </div>
          <div className="box-border flex min-w-0 flex-[1_1_380px] flex-col justify-center gap-[18px] px-5 py-8 sm:px-8 sm:py-10 lg:px-11 lg:py-12">
            <p className="m-0 text-[13px] font-bold tracking-[0.26em] text-bronze">LAYOUT PLAN</p>
            <h2 className="m-0 font-serif text-[clamp(32px,5.5vw,44px)] leading-[1.08] font-medium">Explore the Layout Plan</h2>
            <p className="m-0 text-[15px] leading-[1.8] text-muted sm:text-base">
              JMC Boulevard has 35 plots in a Municipal-approved layout at Lakshmi Nagar, Chittoor, with 8 available
              now. Plot sizes and prices are shared on request. Download the layout plan to see every plot number.
            </p>
            <div className="flex flex-wrap gap-[18px] text-[13px] text-dark">
              <span className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded-full border-[1.5px] border-[#2C3E70] bg-white" />
                Available
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded-full bg-[#C0392B]" />
                Sold
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded-[3px] bg-[#7FB55B]" />
                Park / open space
              </span>
            </div>
            <div className="pt-1.5">
              <a
                href={LAYOUT_PLAN_SRC}
                download={DOWNLOAD_NAME}
                className="inline-flex min-h-14 items-center gap-3 rounded bg-ink px-5 text-[15px] sm:px-7 sm:text-base font-bold text-cream no-underline hover:text-cream"
              >
                <Download />
                Download Layout Plan
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
