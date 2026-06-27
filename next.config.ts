import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    /* config options here */
    output: "export",
    trailingSlash: true,
    images: {
      unoptimized: true,
    },
    assetPrefix: isDev ? undefined : "./",
    turbopack: {
      root: process.cwd(),
    },
  };
};

export default nextConfig;
