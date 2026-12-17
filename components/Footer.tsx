import type { ReactNode } from "react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/data";
import { Facebook, Instagram, Mail, Phone, Pin, WhatsApp, YouTube } from "./icons";
import { CompanyLogo, GoldPill, Logo, Wave } from "./ui";

const SOCIAL: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61563115366463", icon: <Facebook size={16} strokeWidth={1.5} /> },
  { label: "Instagram", href: "https://www.instagram.com/", icon: <Instagram size={16} strokeWidth={1.5} /> },
  { label: "YouTube", href: "https://www.youtube.com/@JMCREALESTATECHITTOOR", icon: <YouTube size={16} strokeWidth={1.5} /> },
  { label: "WhatsApp", href: WHATSAPP_URL, icon: <WhatsApp size={16} strokeWidth={1.5} /> },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden px-6 pt-20 text-cream"
      style={{ background: "linear-gradient(180deg, #F5F0E8 0, #F5F0E8 8px, #17181B 8px)" }}
    >
      <Wave position="top" />
      <div className="relative z-[4] mx-auto grid max-w-[1060px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-y-8 pb-9 md:gap-y-0">
        <div className="flex flex-col gap-2.5 py-1 md:border-r md:border-cream/[0.18] md:pr-9">
          <span className="font-serif text-[40px] leading-[1.05]">Let’s Build</span>
          <span className="font-serif text-[34px] leading-[1.05] text-gold">Your Legacy Together</span>
          <span className="max-w-[300px] text-[13px] leading-[1.6] text-stone">
            Request a site visit, or ask paperwork and clearance questions directly to the owners’ team.
          </span>
          <div className="pt-1.5">
            <GoldPill href="#contact" small>
              Book a Site Visit
            </GoldPill>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-[18px] py-1 md:border-r md:border-cream/[0.18] md:px-9">
          <a href={PHONE_TEL} className="flex items-center gap-4 text-[15px] text-cream no-underline hover:text-gold">
            <Phone size={22} strokeWidth={1.3} className="text-gold" />
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 text-[15px] break-all text-cream no-underline hover:text-gold">
            <Mail size={22} strokeWidth={1.3} className="shrink-0 text-gold" />
            {EMAIL}
          </a>
          <div className="flex items-center gap-4 text-[15px] leading-[1.45]">
            <Pin size={22} strokeWidth={1.3} className="shrink-0 text-gold" />
            <span>
              Offices in Chittoor, Andhra Pradesh
              <br />
              and Hoskote, Karnataka
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-[22px] py-1 md:pl-9">
          <CompanyLogo height={150} />
          <Logo />
          <div className="flex gap-3">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/35 text-cream hover:border-gold hover:text-gold"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="relative z-[4] mx-auto flex max-w-[1060px] flex-wrap justify-between gap-3 border-t border-cream/[0.14] pt-4 pb-5 text-[11px] text-stone">
        <span>© 2026 Shri Gurukeshav Projects. All rights reserved. · Andhra Pradesh · Telangana · Karnataka · Tamil Nadu</span>
        <span className="flex gap-3.5">
          <a href="#home" className="text-mist no-underline">
            Privacy Policy
          </a>
          <span className="text-cream/30">|</span>
          <a href="#home" className="text-mist no-underline">
            Terms of Service
          </a>
        </span>
      </div>
    </footer>
  );
}
