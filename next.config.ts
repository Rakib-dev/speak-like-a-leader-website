import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Lets resource articles be written as .mdx files (Markdown with optional components).
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  // remark-gfm adds tables and checklists to Markdown. Named as a string so Turbopack can load it.
  options: { remarkPlugins: ["remark-gfm"] },
});

export default withMDX(nextConfig);
