import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* next-mdx-remote requires transpilation when using Turbopack */
  transpilePackages: ["next-mdx-remote"],
};

export default nextConfig;
