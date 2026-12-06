import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: SITE_NAME,
        short_name: "Renacer",
        description: SITE_DESCRIPTION,
        start_url: "/",
        display: "standalone",
        lang: "es-AR",
        background_color: "#0a0908",
        theme_color: "#0a0908",
        icons: [
            { src: "/icons/android-icon-96x96.png", sizes: "96x96", type: "image/png" },
            { src: "/icons/android-icon-144x144.png", sizes: "144x144", type: "image/png" },
            { src: "/icons/android-icon-192x192.png", sizes: "192x192", type: "image/png" },
        ],
    };
}
