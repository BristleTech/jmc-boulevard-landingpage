import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JMC Boulevard · Chittoor · Shri Gurukeshav Projects",
  description:
    "A Municipal-approved plotted layout in Lakshmi Nagar, Chittoor by Shri Gurukeshav Projects. 35 plots, 8 available now.",
  other: {
    "claude:search":
      "A real-estate landing page for JMC Boulevard, a 35-plot layout in Lakshmi Nagar, Chittoor. Visitors browse the layout plan, amenities, a photo gallery and nearby places, and fill in a site-visit enquiry form. Dark charcoal and cream with gold accents and serif headings, like a property brochure website.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
