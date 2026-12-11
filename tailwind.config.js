/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],

  theme: {
    extend: {

       screens: {
      '3xl': '1920px',   // Full HD / Large Desktop
      '4xl': '2560px',   // 2K / QHD
      '5xl': '3200px',   // 4K Ultra Wide
    },
      /* ================= COLORS ================= */
      colors: {
        /* CORE BRAND */
        brand: "#5B4CF4",
        brandBlue: "#2563EB",
        brandDark: "#0B1120",

        /* DARK */
        ink: "#0B1120",
        inkSoft: "#111827",

        /* BLUES */
        bluePrimary: "#2563eb",
        blueBright: "#3b82f6",
        blueSoft: "#60a5fa",

        /* INDIGO */
        indigoPrimary: "#5B4CF4",
        indigoSoft: "#818cf8",
        indigoBg: "#EEF2FF",

        /* ACCENTS */
        accentPurple: "#5B4CF4",
        accentCyan: "#0EA5E9",
        accentGreen: "#0F8A70",
        accentRose: "#D14343",

        /* TEXT */
        textPrimary: "#0F172A",
        textHeading: "#111827",
        textSecondary: "#334155",
        textMuted: "#64748B",
        textSoft: "#94A3B8",

        /* SURFACES */
        surface: "#FFFFFF",
        surfaceSoft: "#F8FAFC",
        surfaceMuted: "#F1F5F9",
        surfaceAlt: "#FCFDFF",

        /* BORDERS */
        borderLight: "#E5E7EB",
        borderMuted: "#CBD5E1",

        white: "#FFFFFF",
      },

      /* ================= BACKGROUNDS ================= */
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(90deg, #6b31ef 0%, #3a7af5 100%)",

        "brand-text":
          "linear-gradient(90deg, #4f46e5 0%, #3b82f6 100%)",

        "dark-overlay":
          "linear-gradient(to bottom, rgba(12,14,18,0.8), transparent, #0c0e12)",

        "fade-divider":
          "linear-gradient(90deg, transparent, #cbd5e1, transparent)",

        "dot-indigo":
          "radial-gradient(#4f46e5 1.2px, transparent 1.2px)",
      },

      /* ================= SHADOWS ================= */
      boxShadow: {
        brand: "0 20px 40px rgba(58,122,245,0.3)",
        glow: "0 0 20px rgba(107,49,239,0.6)",
        soft: "0 10px 30px rgba(0,0,0,0.08)",
      },

      /* ================= RADIUS ================= */
      borderRadius: {
        xl2: "1.5rem",
        xl3: "2rem",
        xl4: "2.5rem",
        xl5: "3rem",
      },

      /* ================= KEYFRAMES ================= */
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },

        glowPulse: {
          "0%, 100%": { opacity: 0.3 },
          "50%": { opacity: 0.8 },
        },

        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },

        slowPing: {
          "0%": { transform: "scale(1)", opacity: "0.5" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },

        /* ✅ MARQUEE ANIMATION */
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },

      /* ================= ANIMATIONS ================= */
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glowPulse 4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "ping-slow": "slowPing 2.5s ease-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "spin-reverse-slow": "spin 25s linear infinite reverse",

        /* ✅ MARQUEE */
        marquee: "marquee 25s linear infinite",
      },
    },
  },

  /* ================= PLUGINS ================= */
  plugins: [
    function ({ addBase }) {
      addBase({
        ":root": {
          "--brand": "#6b31ef",
          "--brandBlue": "#3a7af5",
          "--brandDark": "#0c0e12",

          "--blueBright": "#3b82f6",
          "--accentPurple": "#8b5cf6",
          "--accentCyan": "#06b6d4",
          "--accentGreen": "#10b981",
          "--accentRose": "#f43f5e",

          "--surface": "#ffffff",
          "--surfaceMuted": "#f1f5f9",
        },
      });
    },
  ],
};
