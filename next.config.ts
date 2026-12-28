import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old CV address is already out in the world, so keep it working.
  async redirects() {
    return [{ source: "/AbuzarKhan_Resume%20J.pdf", destination: "/Abuzar-Khan-CV.pdf", permanent: false }];
  },
};

export default nextConfig;
