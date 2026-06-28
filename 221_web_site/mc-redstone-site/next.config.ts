import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  pageExtensions: ["ts", "tsx", "mdx"],
  // GitHub Pages 部署在子路径下，repo 名为 221_coding
  basePath: "/221_coding",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;