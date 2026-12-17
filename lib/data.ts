export const PHONE_DISPLAY = "+91 81225 44644";
export const PHONE_TEL = "tel:+918122544644";
export const WHATSAPP_URL = "https://wa.me/918122544644";
export const EMAIL = "sales@shrigurukeshavprojects.com";
export const LAYOUT_PLAN_SRC = "images/layout-plan.svg";

export const COMPANY_LOGO = "images/brand/shri-gurukeshav-logo.jpg";

// Real site photos (from the JMC Boulevard project page)
export const PHOTO_AERIAL = "images/photos/aerial-drone.jpg";
export const PHOTO_GATE = "images/photos/entrance-gate.jpg";

// Site walkthrough video
export const VIDEO_ID = "VRZe4KtDHto";
export const VIDEO_URL = `https://youtu.be/${VIDEO_ID}`;
export const VIDEO_EMBED_URL = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`;

export type SectionId =
  | "home"
  | "about"
  | "highlights"
  | "layouts"
  | "amenities"
  | "gallery"
  | "location"
  | "contact";

export const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "highlights", label: "Highlights" },
  { id: "layouts", label: "Layouts" },
  { id: "amenities", label: "Amenities" },
  { id: "gallery", label: "Gallery" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];

export interface Photo {
  title: string;
  label: string;
  src: string;
}

export type AmenityCategory = "out" | "inf" | "saf";

export interface Amenity extends Photo {
  cat: AmenityCategory;
  desc: string;
}

export const AMENITIES: Amenity[] = [
  { cat: "out", label: "OUTDOOR", title: "Green Park", desc: "A dedicated open green space for residents to relax and unwind.", src: "images/park.svg" },
  { cat: "out", label: "OUTDOOR", title: "Children’s Play Area", desc: "A safe, fenced play area for children within the community.", src: "images/play-area.svg" },
  { cat: "inf", label: "INFRASTRUCTURE", title: "30 & 40 Feet Roads", desc: "Wide internal roads for easy access and comfortable movement.", src: "images/aerial.svg" },
  { cat: "out", label: "OUTDOOR", title: "Landscaped Garden", desc: "A pergola garden with flowering beds and shaded seating.", src: "images/pergola.svg" },
  { cat: "inf", label: "INFRASTRUCTURE", title: "Avenue Trees & Drains", desc: "Tree-lined avenues with covered storm-water drains on both sides.", src: "images/avenue.svg" },
  { cat: "saf", label: "SAFETY", title: "Compound Wall & Water Tank", desc: "A full compound wall and an overhead tank for 24×7 water supply.", src: "images/compound-wall.svg" },
  { cat: "out", label: "OUTDOOR", title: "Clubhouse", desc: "Lounge, gym, café and a party hall for residents.", src: "images/clubhouse.svg" },
  { cat: "saf", label: "SAFETY", title: "Grand Entrance & Security", desc: "An arched gateway with a manned security cabin and CCTV.", src: PHOTO_GATE },
  { cat: "inf", label: "INFRASTRUCTURE", title: "Underground Utilities", desc: "Power, water and drainage lines laid under every road.", src: "images/aerial-top.svg" },
];

export const AMENITY_TABS: { id: "all" | AmenityCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "out", label: "Outdoor" },
  { id: "inf", label: "Infrastructure" },
  { id: "saf", label: "Safety" },
];

export interface GalleryPhoto extends Photo {
  mon: string;
  day: string;
}

const galleryBase: [string, string][] = [
  ["Entrance Gate", PHOTO_GATE],
  ["Aerial Drone View", PHOTO_AERIAL],
  ["Aerial Layout View", "images/aerial.svg"],
  ["Internal Road", "images/avenue.svg"],
  ["Green Park", "images/park.svg"],
  ["Clubhouse", "images/clubhouse.svg"],
  ["Model Villa", "images/villa.svg"],
  ["Plot Layout", "images/aerial-top.svg"],
  ["Children’s Play Area", "images/play-area.svg"],
  ["Landscaped Garden", "images/pergola.svg"],
  ["Compound Wall", "images/compound-wall.svg"],
];

export const GALLERY: GalleryPhoto[] = galleryBase.map(([name, src], i) => {
  const n = String(i + 1).padStart(2, "0");
  return { mon: "IMG", day: n, title: `JMC Boulevard — ${name}`, label: `IMAGE ${n}`, src };
});

export type PlaceTab = "transit" | "education" | "health" | "lifestyle";

export const PLACE_TABS: { id: PlaceTab; label: string }[] = [
  { id: "transit", label: "Transit" },
  { id: "education", label: "Education" },
  { id: "health", label: "Healthcare" },
  { id: "lifestyle", label: "Lifestyle" },
];

export interface Place {
  name: string;
  time: string;
  dist: string;
}

const onRequest = "Distance on request";

export const PLACES: Record<PlaceTab, Place[]> = {
  transit: [
    { name: "Chittoor Bus Station", time: "[X]", dist: onRequest },
    { name: "Chittoor Railway Station", time: "[X]", dist: onRequest },
    { name: "Bengaluru–Tirupati Highway", time: "[X]", dist: onRequest },
    { name: "Tirupati International Airport", time: "[X]", dist: onRequest },
  ],
  education: [
    { name: "Vemu Institute of Technology", time: "[X]", dist: onRequest },
    { name: "[School name]", time: "[X]", dist: onRequest },
    { name: "[College name]", time: "[X]", dist: onRequest },
  ],
  health: [
    { name: "[Hospital name]", time: "[X]", dist: onRequest },
    { name: "[Clinic / pharmacy]", time: "[X]", dist: onRequest },
  ],
  lifestyle: [
    { name: "Chittoor town centre", time: "[X]", dist: onRequest },
    { name: "[Market / shopping]", time: "[X]", dist: onRequest },
    { name: "Tirupati", time: "[X]", dist: onRequest },
  ],
};

export const OTHER_LAYOUTS = [
  {
    letter: "A",
    name: "Chintamani Layout",
    meta: "3 acres · Near Hoskote, Bengaluru–Chennai Highway",
    href: "https://shrigurukeshavprojects.com/projects/chintamani-layout",
  },
  {
    letter: "B",
    name: "Near Vemu College Layout",
    meta: "1.5 acres · 20 / 35 plots available · Bengaluru–Tirupati Highway",
    href: "https://shrigurukeshavprojects.com/projects/near-vemu-college",
  },
  {
    letter: "C",
    name: "Gudimallam Airport Venture",
    meta: "20 / 35 plots available · Near Tirupati Airport",
    href: "https://shrigurukeshavprojects.com/projects/gudimallam-airport-venture",
  },
];

export const INTEREST_OPTIONS: [string, string][] = [
  ["Site visit", "Meet the owners’ team"],
  ["Plot availability", "8 plots open"],
  ["Brochure", "Layout & details"],
  ["Paperwork", "Clearances & docs"],
];

export const SLOT_OPTIONS: [string, string][] = [
  ["Morning", "9 – 12"],
  ["Afternoon", "12 – 4"],
  ["Evening", "4 – 7"],
];
