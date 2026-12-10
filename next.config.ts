import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.GITHUB_ACTIONS ? "/FreakyScore" : undefined,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
