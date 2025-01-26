// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

import { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static-assets.codecademy.com",
        port: "",
        pathname: "**",
      },
    ],
  },
};

export default nextConfig;
