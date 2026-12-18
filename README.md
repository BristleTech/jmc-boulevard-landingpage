# JMC Boulevard — Landing Page

Landing page for **JMC Boulevard**, a plotted layout in Lakshmi Nagar, Chittoor, by Shri Gurukeshav Projects. It's a single page with these sections: About, Highlights, Layouts, Amenities, Gallery, Location and Contact.

Built with Next.js 16 (App Router, webpack), React 19, Tailwind CSS 4 and TypeScript.

## Requirements

- Node.js 20.9 or newer (developed on Node 22)
- npm
- An internet connection when you build, because the fonts (Cormorant Garamond and Manrope) are downloaded from Google Fonts at build time

## Setup

```bash
git clone https://github.com/BristleTech/jmc-boulevard-landingpage.git
cd jmc-boulevard-landingpage
npm install
```

## Development

```bash
npm run dev
```

Then open http://localhost:3000. The page reloads as you edit.

## Production build

There are two ways to deploy the site.

**Node server** (for example Vercel, or any host that runs Node):

```bash
npm run build
npm start
```

**Static site** (any static host, a subfolder or a plain file server):

```bash
npm run export
```

This writes a fully static site to `out/`. Upload the contents of `out/` as they are. The export script ([scripts/relativize-export.mjs](scripts/relativize-export.mjs)) renames `_next/` to `assets/` and makes every asset path relative. Because of that, the site works from any folder or URL, including hosts that block names starting with `_`.

## Project structure

```
src/app/        Root layout (fonts, metadata), page and global styles
src/components/ One component per page section, plus shared UI and icons
src/lib/data.ts Site content and settings: phone, WhatsApp, email,
                video ID, image paths, navigation, plot data
public/images/  Illustrations (SVG), site photos and the company logo
scripts/        Next.js launcher and post-processing for the static export
```

## Editing content

Most content lives in [src/lib/data.ts](src/lib/data.ts):

- **Contact details:** `PHONE_DISPLAY`, `PHONE_TEL`, `WHATSAPP_URL`, `EMAIL`
- **Walkthrough video:** `VIDEO_ID` (a YouTube video ID)
- **Images:** the paths to the photos, the layout plan and the logo, relative to `public/`

The page title and description are set in [src/app/layout.tsx](src/app/layout.tsx).
