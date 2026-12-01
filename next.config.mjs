/** @type {import('next').NextConfig} */
const nextConfig = {
  // Clips carry a version in their file name, so browsers can keep them for a year
  async headers() {
    return [{ source: "/videos/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
};
export default nextConfig;
