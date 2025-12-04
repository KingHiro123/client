import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // set up any custom Next.js configurations as needed
  // enable and disable features
  // can test with different settings for optimization, routing, etc.
  images: { remotePatterns: [{ hostname: "prettycure.fandom.com" }] },
};

export default nextConfig;
