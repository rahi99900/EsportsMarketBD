import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#0df259",
                "background-light": "#f5f8f6",
                "background-dark": "#111813",
                "surface-dark": "#1a261e",
                "surface-glass": "rgba(26, 38, 30, 0.7)",
                border: "#28392e",
            },
            fontFamily: {
                display: ["var(--font-space-grotesk)", "sans-serif"],
                body: ["var(--font-noto-sans)", "sans-serif"],
            },
            borderRadius: {
                DEFAULT: "0.25rem",
                lg: "0.5rem",
                xl: "0.75rem",
            },
            keyframes: {
                "pulse-glow": {
                    "0%, 100%": { boxShadow: "0 0 20px rgba(13, 242, 89, 0.4)" },
                    "50%": { boxShadow: "0 0 30px rgba(13, 242, 89, 0.6)" },
                },
            },
            animation: {
                "pulse-glow": "pulse-glow 2s ease-in-out infinite",
            },
        },
    },
    plugins: [],
};

export default config;
