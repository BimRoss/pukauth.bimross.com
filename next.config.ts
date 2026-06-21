import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // better-sqlite3 is a native module; mark it external for server bundles
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
