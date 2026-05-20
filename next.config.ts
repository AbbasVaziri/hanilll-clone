import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "example.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "trustseal.enamad.ir",
        pathname: "/**",
      },
      {
        //only for testing purposes
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "example.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "hanil-sheborn-strj-01.s3.ir-thr-at1.arvanstorage.ir",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "hanil-sheborn-strj-01.s3.ir-thr-at1.arvanstorage.ir",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "infinitystore.giti.life",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "events.hanil.life",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "hanil.life",
        port: "",
        pathname: "/**",
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
