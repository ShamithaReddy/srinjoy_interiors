/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // We ship original SVG/raster assets locally. Keep optimization on for raster,
    // but allow SVG to be served as-is (our SVGs are first-party and trusted).
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
