/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: [
      "react-icons",
      "three",
      "@react-three/fiber",
      "@react-three/drei",
      "@react-three/rapier",
    ],
  },
};

export default nextConfig;
