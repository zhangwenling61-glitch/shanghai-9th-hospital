import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/61wling/shanghai_nine_hospital",
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "127.0.0.1:3000",
    "localhost:3000",
    "192.168.101.206",
    "192.168.101.206:3000",
  ],
};

export default nextConfig;
