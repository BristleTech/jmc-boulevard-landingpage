"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { PHOTO_AERIAL, VIDEO_EMBED_URL, VIDEO_URL } from "@/lib/data";
import { ArrowUpRight, Play } from "./icons";

/** Site walkthrough: a poster with a play button that loads the YouTube player in place. */
export default function SiteVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="flex flex-wrap overflow-hidden rounded-[14px] bg-ink text-cream">
      <div className="relative aspect-video min-w-0 flex-[1.6_1_480px] bg-black max-sm:basis-full">
        {playing ? (
          <iframe
            src={VIDEO_EMBED_URL}
            title="JMC Boulevard site walkthrough"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play the JMC Boulevard site walkthrough video"
            className="group absolute inset-0 cursor-pointer border-none bg-transparent p-0"
          >
            <img
              src={PHOTO_AERIAL}
              alt=""
              className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <span className="absolute top-1/2 left-1/2 flex h-[60px] w-[60px] -translate-x-1/2 sm:h-[76px] sm:w-[76px] -translate-y-1/2 items-center justify-center rounded-full bg-[#E62117] text-white shadow-[0_0_0_10px_rgba(230,33,23,0.22)] transition-transform group-hover:scale-110 motion-reduce:transition-none">
              <Play size={28} />
            </span>
            <span className="absolute bottom-4 left-5 rounded-full bg-ink/75 px-3 py-1.5 text-xs font-semibold tracking-[0.08em] text-cream">
              DRONE WALKTHROUGH
            </span>
          </button>
        )}
      </div>

      <div className="flex min-w-0 flex-[1_1_300px] flex-col justify-center gap-3 px-5 py-6 sm:px-[30px] sm:py-7">
        <span className="text-[11px] font-bold tracking-[0.24em] text-gold">SITE VIDEO</span>
        <span className="font-serif text-[26px] leading-[1.1] sm:text-[32px]">Watch the JMC Boulevard walkthrough</span>
        <span className="text-sm leading-[1.65] text-stone">
          A drive through the layout at Lakshmi Nagar, Chittoor: the entrance gate, internal roads and open plots, on
          our YouTube channel.
        </span>
        <div className="flex flex-wrap gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full border-none bg-gold px-5 font-sans text-sm font-semibold text-ink"
          >
            <Play size={16} /> Play video
          </button>
          <a
            href={VIDEO_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-gold/60 px-5 text-sm font-semibold text-gold no-underline"
          >
            Open on YouTube <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
