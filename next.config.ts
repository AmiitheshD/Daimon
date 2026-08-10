import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Cover photos / spotlight photos / thumbnails come from Supabase Storage
    // or wherever content creators paste a URL from — allow any https host
    // rather than maintaining a domain allowlist by hand.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
