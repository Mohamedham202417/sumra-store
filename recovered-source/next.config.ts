import path from "node:path";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const projectRoot = path.resolve(process.cwd());

const nextConfig: NextConfig = {
  // The workspace above this folder has its own lockfile (an unrelated Vite app),
  // so pin tracing and Turbopack to this project to avoid picking up that root.
  outputFileTracingRoot: projectRoot,
  turbopack: { root: projectRoot },
  // Keep the project tree free of CLI-generated agent instruction files.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
