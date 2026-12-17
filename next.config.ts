import type { NextConfig } from "next";

// `npm run export` sets STATIC_EXPORT=1 to produce a static site in ./out
// with relative asset paths, so it can be hosted from any folder or URL.
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = isExport
  ? {
      output: "export",
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
