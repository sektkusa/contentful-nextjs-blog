import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {protocol: 'http', hostname: 'images.ctfassets.net'},
      {protocol: 'http', hostname: 'assets.ctfassets.net'}
    ]
  }
};

export default nextConfig;
