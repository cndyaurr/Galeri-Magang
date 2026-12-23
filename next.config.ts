import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Halaman status lama berisi data contoh; arahkan ke halaman status asli.
  async redirects() {
    return [
      "/magang-status-pendaftaran",
      "/kerja-status-pendaftaran",
      "/kerja-status-diterima",
      "/kerja-status-ditolak",
    ].map((source) => ({ source, destination: "/status-pendaftaran", permanent: false }))
      .concat({ source: "/profil-kerja", destination: "/profil", permanent: false });
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
