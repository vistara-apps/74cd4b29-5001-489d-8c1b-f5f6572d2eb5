/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand colors
        primary: {
          DEFAULT: 'hsl(240 80% 50%)',
          50: 'hsl(240 80% 95%)',
          100: 'hsl(240 80% 90%)',
          200: 'hsl(240 80% 80%)',
          300: 'hsl(240 80% 70%)',
          400: 'hsl(240 80% 60%)',
          500: 'hsl(240 80% 50%)',
          600: 'hsl(240 80% 40%)',
          700: 'hsl(240 80% 30%)',
          800: 'hsl(240 80% 20%)',
          900: 'hsl(240 80% 10%)',
        },
        accent: {
          DEFAULT: 'hsl(180 70% 45%)',
          50: 'hsl(180 70% 95%)',
          100: 'hsl(180 70% 90%)',
          200: 'hsl(180 70% 80%)',
          300: 'hsl(180 70% 70%)',
          400: 'hsl(180 70% 60%)',
          500: 'hsl(180 70% 45%)',
          600: 'hsl(180 70% 35%)',
          700: 'hsl(180 70% 25%)',
          800: 'hsl(180 70% 15%)',
          900: 'hsl(180 70% 10%)',
        },
        // Background colors
        bg: {
          DEFAULT: 'hsl(220 20% 10%)',
          secondary: 'hsl(220 20% 8%)',
        },
        surface: {
          DEFAULT: 'hsl(220 20% 15%)',
          hover: 'hsl(220 20% 18%)',
          active: 'hsl(220 20% 20%)',
        },
        // Text colors
        text: {
          primary: 'hsl(220 15% 95%)',
          secondary: 'hsl(220 15% 75%)',
          muted: 'hsl(220 15% 60%)',
          inverse: 'hsl(220 15% 10%)',
        },
        // Semantic colors
        success: {
          DEFAULT: 'hsl(142 76% 36%)',
          light: 'hsl(142 76% 46%)',
          dark: 'hsl(142 76% 26%)',
        },
        warning: {
          DEFAULT: 'hsl(38 92% 50%)',
          light: 'hsl(38 92% 60%)',
          dark: 'hsl(38 92% 40%)',
        },
        error: {
          DEFAULT: 'hsl(0 84% 60%)',
          light: 'hsl(0 84% 70%)',
          dark: 'hsl(0 84% 50%)',
        },
        // Border colors
        border: {
          DEFAULT: 'hsl(220 20% 25%)',
          light: 'hsl(220 20% 30%)',
          dark: 'hsl(220 20% 20%)',
        },
      },
      borderRadius: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        '3xl': '32px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 20%, 5%, 0.12)',
        'card-hover': '0 8px 24px hsla(220, 20%, 5%, 0.16)',
        'focus': '0 0 0 3px hsla(180, 70%, 45%, 0.6)',
        'focus-primary': '0 0 0 3px hsla(240, 80%, 50%, 0.6)',
        'inner': 'inset 0 2px 4px hsla(220, 20%, 5%, 0.06)',
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.22,1,0.36,1)',
        'fade-out': 'fadeOut 0.2s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.22,1,0.36,1)',
        'slide-down': 'slideDown 0.3s cubic-bezier(0.22,1,0.36,1)',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.22,1,0.36,1)',
        'spin-slow': 'spin 2s linear infinite',
        'pulse-soft': 'pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      transitionTimingFunction: {
        'bounce-soft': 'cubic-bezier(0.22,1,0.36,1)',
        'ease-out-back': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
