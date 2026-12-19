import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Collections renamed: old addresses keep working.
  async redirects() {
    return [
      { source: '/:country(us|ar)/collections/throws', destination: '/:country/collections/puna', permanent: true },
      { source: '/:country(us|ar)/collections/chaguar', destination: '/:country/collections/tramas', permanent: true },
      { source: '/:country(us|ar)/collections/rugs', destination: '/:country/collections/quebrada', permanent: true },
    ];
  },
};

export default nextConfig;
