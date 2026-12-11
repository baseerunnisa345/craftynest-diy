import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Cache Components is intentionally OFF: this is a fully static,
     file-driven site, and generateStaticParams must be allowed to
     return zero slugs before the first real article exists (Next 16
     Cache Components requires at least one). Classic static generation
     (generateStaticParams + dynamicParams = false) is the right fit. */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  /* Image Optimization is OFF: Vercel's Hobby-plan optimization quota
     ran out (2026-12-11, OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED),
     which broke images wherever a visitor's browser requested an
     uncached size. Article images are already sized and compressed
     at source (768px, under ~100 KB), so serving them as-is is fine
     and removes the quota dependency entirely. */
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
