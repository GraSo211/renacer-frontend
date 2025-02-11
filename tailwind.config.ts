import type { Config } from "tailwindcss";

export default {
    content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
    theme: {
        extend: {
            backgroundImage: {


                "vela-c": "url(/images/velaC.webp)",
                "vela-m": "url(/images/velaM.webp)",
                esencias: "url(/images/esencias.webp)",
            },
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
            },
            fontFamily: {
                mont: ["var(--font-montserrat)"],
            },
        },
    },
    plugins: [],
} satisfies Config;
