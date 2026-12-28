import type { NextConfig } from "next";

// Builds to plain files in /out, so the site can go on any host.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};
export default config;
