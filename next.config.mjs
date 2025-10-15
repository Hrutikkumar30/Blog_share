/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.samvardhan.rayabharitech.com", // Allows your API images
      },
    ],
  },
};

export default nextConfig;
