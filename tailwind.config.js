/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        // Cyber Nexus AI Theme - Modern & Professional
        cyber: {
          // Backgrounds
          bg: {
            primary: '#0F172A',      // Deep slate - Main background
            secondary: '#1E293B',    // Slate 800 - Cards & containers
            tertiary: '#334155',     // Slate 700 - Hover states
            elevated: '#475569',     // Slate 600 - Elevated elements
            light: '#F8FAFC',        // Almost white - Light mode
          },
          // Primary Colors (Electric Blue - AI/Tech)
          primary: {
            50: '#EFF6FF',
            100: '#DBEAFE',
            200: '#BFDBFE',
            300: '#93C5FD',
            400: '#60A5FA',
            500: '#3B82F6',          // Main primary
            600: '#2563EB',
            700: '#1D4ED8',
            800: '#1E40AF',
            900: '#1E3A8A',
          },
          // Secondary Colors (Purple - AI/Creativity)
          secondary: {
            50: '#FAF5FF',
            100: '#F3E8FF',
            200: '#E9D5FF',
            300: '#D8B4FE',
            400: '#C084FC',
            500: '#A855F7',          // Main secondary
            600: '#8B5CF6',
            700: '#7C3AED',
            800: '#6D28D9',
            900: '#5B21B6',
          },
          // Accent Colors (Cyan - Modern Tech)
          accent: {
            50: '#ECFEFF',
            100: '#CFFAFE',
            200: '#A5F3FC',
            300: '#67E8F9',
            400: '#22D3EE',
            500: '#06B6D4',          // Main accent
            600: '#0891B2',
            700: '#0E7490',
            800: '#155E75',
            900: '#164E63',
          },
          // Text colors
          text: {
            primary: '#F1F5F9',      // Slate 100 - Main text
            secondary: '#94A3B8',    // Slate 400 - Secondary text
            tertiary: '#64748B',     // Slate 500 - Muted text
            dark: '#1E293B',         // Dark text for light mode
          },
          // Border colors
          border: {
            default: '#334155',      // Slate 700
            muted: '#475569',        // Slate 600
            strong: '#64748B',       // Slate 500
            light: '#E2E8F0',        // Light mode borders
          },
          // Status colors
          success: '#10B981',        // Green
          warning: '#F59E0B',        // Amber
          error: '#EF4444',          // Red
          info: '#3B82F6',           // Blue
        },
        // Legacy compatibility
        slate: {
          950: '#020617',
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
          400: '#94A3B8',
          300: '#CBD5E1',
          200: '#E2E8F0',
          100: '#F1F5F9',
          50: '#F8FAFC'
        },
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'gradient': 'gradient 3s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(139, 92, 246, 0.5)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(59, 130, 246, 0.4)',
        'glow-secondary': '0 0 20px rgba(139, 92, 246, 0.4)',
        'glow-accent': '0 0 20px rgba(6, 182, 212, 0.4)',
        'glow-soft': '0 10px 40px rgba(59, 130, 246, 0.2)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-cyber': 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #06B6D4 100%)',
      }
    },
  },
  plugins: [],
};