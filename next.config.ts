import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @ts-expect-error - devIndicators: false is supported in runtime but not types
  devIndicators: false,
};

export default nextConfig;
