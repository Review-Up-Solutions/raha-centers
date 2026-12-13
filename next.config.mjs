/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "rahacenters.com" }],
        destination: "https://www.rahacenters.com/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
