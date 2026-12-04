import type { NextConfig } from "next";

// When deployed to GitHub Pages the site lives at /portfolio.
// The deploy workflow sets GITHUB_PAGES=true; locally it stays at the root.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/portfolio" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
