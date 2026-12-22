import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export", // GitHub Pages serves plain files
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;
