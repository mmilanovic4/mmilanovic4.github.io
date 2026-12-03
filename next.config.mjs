import { generateRSS } from "./scripts/rss.js";

const nextConfig = {
  reactCompiler: true,
  output: "export",
  agentRules: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    inlineCss: true,
    agentUpgrade: "security",
  },
};

if (process.env.NODE_ENV === "production") {
  generateRSS();
}

export default nextConfig;
