import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin root to this project so Next doesn't pick /Users/akbar/package-lock.json
    root: path.join(__dirname),
  },
};

export default nextConfig;
