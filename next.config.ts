import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Lets resource articles be written as .mdx files (Markdown with optional components).
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Don't advertise which framework the site runs on.
  poweredByHeader: false,
  // Standard browser protections, sent with every page.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Stops other sites showing this site inside a hidden frame (clickjacking).
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          // Browsers must treat files as the type the server says they are.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Links to other sites share only this site's domain, never the exact page a visitor was reading.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // The site never needs the camera, microphone or location.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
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
