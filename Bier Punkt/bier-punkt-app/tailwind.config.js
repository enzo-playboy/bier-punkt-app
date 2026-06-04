/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Custom Bier Punkt colors
        surface: {
          DEFAULT: '#fff8f5',
          dim: '#e9d6cd',
          bright: '#fff8f5',
          variant: '#f1dfd5',
        },
        'surface-container': {
          DEFAULT: '#fdeae0',
          low: '#fff1ea',
          high: '#f7e5db',
          highest: '#f1dfd5',
          lowest: '#ffffff',
        },
        'on-surface': {
          DEFAULT: '#231a14',
          variant: '#554337',
        },
        outline: {
          DEFAULT: '#887365',
          variant: '#dcc1b2',
        },
        'primary-container': '#b35900',
        'on-primary-container': '#fff6f3',
        'inverse-primary': '#ffb786',
        'secondary-container': '#f8dac8',
        'on-secondary-container': '#755e50',
        'secondary-fixed': '#fbddca',
        'on-secondary-fixed': '#28180d',
        'tertiary-container': '#717272',
        'on-tertiary-container': '#f9f8f8',
        'tertiary-fixed': '#e3e2e2',
        'on-tertiary-fixed': '#1a1c1c',
        'inverse-surface': '#392e28',
        'inverse-on-surface': '#ffede4',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        success: '#4C6B2F',
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        card: '0 4px 20px rgba(35, 26, 20, 0.08)',
        'card-hover': '0 8px 32px rgba(35, 26, 20, 0.12)',
        button: '0 4px 16px rgba(142, 69, 0, 0.25)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
