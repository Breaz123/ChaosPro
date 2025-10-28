import type { NextConfig } from "next";
const config: NextConfig = {
  reactStrictMode: true,
  experimental: { serverActions: { allowedOrigins: ["localhost:3000"] } },
  images: { remotePatterns: [{ protocol: "http", hostname: "localhost", port: "1337" }] }
};
export default config;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
