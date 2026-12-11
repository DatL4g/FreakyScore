import type { NextConfig } from "next"

const basePath = process.env.GITHUB_ACTIONS ? "/FreakyScore" : ""

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
