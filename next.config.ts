import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  transpilePackages: ["three"],
  // TEMPORAL: sirve public/cobro/index.html en cobro.jorgeandres.online
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "cobro.jorgeandres.online" }],
          destination: "/cobro/index.html",
        },
      ],
    };
  },
};

export default nextConfig;
