import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];

const nextConfig: NextConfig = {
  typedRoutes: true,
  outputFileTracingRoot: process.cwd(),
  ...(isGitHubPages ? { output: "export", basePath: repository ? `/${repository}` : "", images: { unoptimized: true } } : {}),
};

export default nextConfig;
