/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // cache optimized remote images for 30 days
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  experimental: {
    // Tree-shake big icon/animation packages so only what's used ships to the browser.
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async headers() {
    // Files in /public are not content-hashed, so cache for 7 days and revalidate
    // in the background (instead of the default "re-download every visit").
    const publicAssetCache = {
      key: "Cache-Control",
      value: "public, max-age=604800, stale-while-revalidate=86400",
    };
    return [
      {
        source: "/:file(.*\\.(?:mp4|webm|webp|png|jpg|jpeg|svg|ico|woff2))",
        headers: [publicAssetCache],
      },
    ];
  },
};

module.exports = nextConfig;
