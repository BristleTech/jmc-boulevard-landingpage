"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent, type ReactNode } from "react";
import { INTEREST_OPTIONS, PHONE_DISPLAY, PHONE_TEL, PHOTO_GATE, SLOT_OPTIONS, WHATSAPP_URL } from "@/lib/data";
import { ArrowRight, Calendar, Check, Clock, Mail, Phone, User, WhatsApp } from "./icons";

const fieldClass =
  "fx box-border w-full min-h-[50px] rounded-[10px] border border-line bg-field pr-3.5 pl-11 font-sans text-[15px] text-text";
const labelClass = "flex flex-col gap-2 text-[13px] font-semibold text-dark";

function Required() {
  return <span className="text-required">*</span>;
}

function IconField({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="relative block">
      <span className="pointer-events-none absolute top-1/2 left-3.5 flex -translate-y-1/2 text-bronze">{icon}</span>
      {children}
    </span>
  );
}

function ChipGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: [string, string][];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-[13px] font-semibold text-dark">{label}</span>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map(([name, sub]) => {
          const on = name === value;
          return (
            <button
              key={name}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(name)}
              className={`inline-flex min-h-11 cursor-pointer flex-col items-start justify-center rounded-[10px] border px-4 font-sans text-sm leading-[1.2] font-semibold ${
                on ? "border-ink bg-ink text-cream" : "border-line bg-field text-text"
              }`}
            >
              {name}
              <span className="text-[11px] font-medium opacity-75">{sub}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const PERKS = [
  "Site visits with the owners’ team",
  "Paperwork and clearance questions answered directly",
  "Plot sizes and prices on request",
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [interest, setInterest] = useState("Site visit");
  const [slot, setSlot] = useState("Morning");
  const [who, setWho] = useState("");
  const [visitDate, setVisitDate] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim().split(" ")[0];
    const date = String(data.get("date") ?? "");
    setWho(name);
    setVisitDate(
      date ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : ""
    );
    // TODO: send the enquiry to your backend / CRM here.
    setSent(true);
  };

  return (
    <section id="contact" className="relative bg-cream px-4 pt-2.5 pb-20 sm:px-6 sm:pb-[120px]">
      <div className="mx-auto flex max-w-[1180px] flex-wrap overflow-hidden rounded-2xl bg-white shadow sm:rounded-[20px]-[0_24px_60px_rgba(23,24,27,0.12)]">
        {/* Left: dark info panel */}
        <div className="flex min-w-0 flex-[1_1_380px] flex-col bg-ink text-cream max-sm:basis-full">
          <div className="relative h-[180px] overflow-hidden sm:h-[220px]">
            <img src={PHOTO_GATE} alt="JMC Boulevard entrance gate" className="block h-full w-full object-cover" />
            <span className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(23,24,27,0) 40%, #17181B 100%)" }} />
            <span className="absolute top-4 left-5 inline-flex sm:top-6 sm:left-[30px] items-center gap-2 rounded-full border border-gold/50 bg-ink/75 px-3.5 py-[7px] text-xs font-semibold text-gold">
              <span className="h-[7px] w-[7px] rounded-full bg-[#5FBF77]" />8 of 35 plots available
            </span>
          </div>
          <div className="flex grow flex-col gap-[18px] px-5 pt-2 pb-7 sm:px-[34px] sm:pb-[34px]">
            <p className="m-0 text-[11px] font-bold tracking-[0.28em] text-gold">BOOK A SITE VISIT</p>
            <h2 className="m-0 font-serif text-[clamp(32px,5.5vw,42px)] leading-[1.05] font-medium">
              Begin Your Layout
              <br />
              <span className="text-gold">Journey Here</span>
            </h2>
            <p className="m-0 text-sm leading-[1.7] text-stone">
              Tell us what you need for JMC Boulevard. Our team will get back to you with plot availability, prices and
              a site-visit slot.
            </p>
            <div className="flex flex-col gap-3">
              {PERKS.map((p) => (
                <span key={p} className="flex items-center gap-3 text-sm text-pale">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-gold/[0.16] text-gold">
                    <Check size={14} strokeWidth={2} />
                  </span>
                  {p}
                </span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-2.5 border-t border-cream/[0.14] pt-[18px]">
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-11 items-center gap-2.5 rounded-[10px] border border-cream/25 px-4 text-sm font-semibold text-cream no-underline hover:text-cream"
              >
                <Phone size={17} strokeWidth={1.6} className="text-gold" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-[10px] bg-whatsapp px-4 text-sm font-semibold text-white no-underline hover:text-white"
              >
                <WhatsApp size={17} strokeWidth={1.6} />
                WhatsApp us
              </a>
            </div>
          </div>
        </div>

        {/* Right: form / thank-you */}
        <div className="box-border min-w-0 flex-[1.4_1_520px] px-5 py-8 sm:px-8 sm:py-10 lg:px-11 max-sm:basis-full">
          {!sent ? (
            <form onSubmit={onSubmit} className="flex flex-col gap-[22px]">
              <div className="flex flex-wrap items-end justify-between gap-2.5">
                <span className="flex flex-col gap-1">
                  <span className="font-serif text-[28px] leading-[1.05] font-semibold sm:text-[34px]">Enquiry Form</span>
                  <span className="text-[13px] text-muted">
                    Fields marked <Required /> are required
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-champagne px-3 py-2 text-xs font-semibold text-bronze">
                  <Clock size={15} strokeWidth={1.6} />
                  Takes under a minute
                </span>
              </div>

              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
                <label className={labelClass}>
                  <span>
                    Full name <Required />
                  </span>
                  <IconField icon={<User strokeWidth={1.5} />}>
                    <input className={fieldClass} type="text" name="name" required placeholder="Rahul Sharma" autoComplete="name" />
                  </IconField>
                </label>
                <label className={labelClass}>
                  <span>
                    Phone number <Required />
                  </span>
                  <IconField icon={<Phone strokeWidth={1.5} />}>
                    <input className={fieldClass} type="tel" name="phone" required placeholder="+91 81225 44644" autoComplete="tel" />
                  </IconField>
                </label>
              </div>

              <label className={labelClass}>
                <span>Email address</span>
                <IconField icon={<Mail strokeWidth={1.5} />}>
                  <input className={fieldClass} type="email" name="email" placeholder="rahul@email.com" autoComplete="email" />
                </IconField>
              </label>

              <ChipGroup label="I’m interested in" options={INTEREST_OPTIONS} value={interest} onChange={setInterest} />
              <input type="hidden" name="interest" value={interest} />

              <div className="flex flex-wrap items-end gap-4">
                <label className={`${labelClass} flex-[1_1_220px]`}>
                  <span>Preferred visit date</span>
                  <IconField icon={<Calendar strokeWidth={1.5} />}>
                    <input className={fieldClass} type="date" name="date" />
                  </IconField>
                </label>
                <ChipGroup label="Time of day" options={SLOT_OPTIONS} value={slot} onChange={setSlot} />
                <input type="hidden" name="slot" value={slot} />
              </div>

              <label className={labelClass}>
                <span>
                  Message <span className="font-normal text-muted">(optional)</span>
                </span>
                <textarea
                  className="fx box-border w-full resize-y rounded-[10px] border border-line bg-field p-3.5 font-sans text-[15px] text-text"
                  name="message"
                  rows={3}
                  placeholder="Tell us about your budget, facing preference or any questions."
                />
              </label>

              <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-normal text-muted">
                <input type="checkbox" name="consent" required className="m-0 h-5 w-5 shrink-0 accent-bronze" />I agree to
                be contacted about Boulevard by phone, SMS, WhatsApp or email.
              </label>

              <button
                type="submit"
                className="cta flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-xl border-none bg-ink font-sans text-base font-bold text-cream"
              >
                Book My Site Visit
                <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-gold text-ink">
                  <ArrowRight size={14} />
                </span>
              </button>
            </form>
          ) : (
            <div className="flex min-h-[420px] flex-col items-center justify-center gap-[18px] text-center sm:min-h-[560px]" aria-live="polite">
              <span className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-ink text-gold shadow-[0_0_0_10px_#F6EEDF]">
                <Check size={36} strokeWidth={2} />
              </span>
              <span className="font-serif text-[clamp(30px,5.5vw,40px)] leading-[1.1] font-semibold">Thank you, {who || "there"}!</span>
              <span className="max-w-[420px] text-[15px] leading-[1.7] text-muted">
                Your site-visit request is in. Our relationship manager will call you within 24 hours to confirm.
              </span>
              <div className="flex flex-wrap justify-center gap-2.5">
                {[
                  ["INTERESTED IN", interest],
                  ["VISIT", (visitDate ? `${visitDate} · ` : "") + slot],
                ].map(([k, v]) => (
                  <span key={k} className="inline-flex flex-col items-start gap-0.5 rounded-xl bg-champagne px-[18px] py-3 text-left">
                    <span className="text-[11px] font-bold tracking-[0.12em] text-bronze">{k}</span>
                    <span className="font-serif text-[21px] font-semibold">{v}</span>
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-2.5 pt-1.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[10px] bg-whatsapp px-5 text-sm font-semibold text-white no-underline hover:text-white"
                >
                  <WhatsApp size={17} strokeWidth={1.6} />
                  Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="min-h-[46px] cursor-pointer rounded-[10px] border border-tan bg-white px-5 font-sans text-sm font-semibold text-text"
                >
                  Send another enquiry
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
