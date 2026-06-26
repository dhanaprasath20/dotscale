import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the ngrok tunnel host to load /_next/* dev resources (HMR, JS chunks).
  // Without this, Next.js 16 blocks cross-origin dev requests and the page fails
  // to hydrate when viewed through ngrok.
  allowedDevOrigins: [
    "moose-choice-monster.ngrok-free.app",
    "*.ngrok-free.app",
    "*.ngrok.app",
    "*.ngrok.io",
  ],
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
