import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: "images.unsplash.com",
                port: '',
                search: ''
            },
            {
                protocol: "https",
                hostname: "cdn.discordapp.com",
                port: '',
                search: ''
            }
        ],
    },
};

export default nextConfig;
