/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./Pages/**/*.{js,ts,jsx,tsx}",
    "./Components/**/*.{js,ts,jsx,tsx}",
    "./Layout.jsx"
  ],
  theme: {
    extend: {
      fontFamily: {
        'sofia': ['Sofia Pro', 'Helvetica', 'Helvetica Neue', 'Arial', 'sans-serif'],
        'sans': ['Sofia Pro', 'Helvetica', 'Helvetica Neue', 'Arial', 'sans-serif'],
        'body': ['Sofia Pro', 'Helvetica', 'Helvetica Neue', 'Arial', 'sans-serif'],
        'heading': ['Sofia Pro', 'Helvetica', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      fontWeight: {
        'normal': '400',
        'medium': '500',
        'semibold': '600',
        'bold': '700',
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
  // Performance optimizations
  corePlugins: {
    // Disable unused plugins for better performance
    preflight: true,
    container: false,
    accessibility: false,
  },
  // Optimize for production
  future: {
    hoverOnlyWhenSupported: true,
  },
} 