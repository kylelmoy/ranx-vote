/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.myanimelist.net",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "myanimelist.net",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "anishelf-images.s3.us-west-2.amazonaws.com",
        pathname: "**",
      },
    ],
  },
};

export default nextConfig;
