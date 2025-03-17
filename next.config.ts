import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
                port: "",
                pathname: "**",
            },
            {
                protocol: "http",
                hostname: "res.cloudinary.com",
                port: "",
                pathname: "**",
            },
        ],
    },
    experimental:{
        serverActions:{
            bodySizeLimit:"5mb",
        }
    }
};

export default nextConfig;
