import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "senioren-unterhaltsreinigung.ch",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/videos/:path*.mov",
        headers: [
          {
            key: "Content-Type",
            value: "video/mp4",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=0",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/umzugsreinigung",
        destination: "/dienstleistungen/umzugsreinigung/",
        permanent: true,
      },
      {
        source: "/reinigungsfirma",
        destination: "/portrait/",
        permanent: true,
      },
      {
        source: "/zuerich-wollishofen-rueschlikon-kilchberg-adliswil/dienstleistungen",
        destination: "/dienstleistungen/",
        permanent: true,
      },
      {
        source: "/zuerich-wollishofen-rueschlikon-kilchberg-adliswil/dienstleistungen/:slug",
        destination: "/dienstleistungen/:slug/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
