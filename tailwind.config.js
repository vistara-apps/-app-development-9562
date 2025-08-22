/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'hsl(220 80% 95%)',
          100: 'hsl(220 80% 90%)',
          500: 'hsl(220 80% 50%)',
          600: 'hsl(220 80% 45%)',
          900: 'hsl(220 80% 20%)',
        },
        secondary: {
          50: 'hsl(180 60% 95%)',
          100: 'hsl(180 60% 90%)',
          500: 'hsl(180 60% 45%)',
          600: 'hsl(180 60% 40%)',
        },
        accent: {
          50: 'hsl(30 90% 95%)',
          100: 'hsl(30 90% 90%)',
          500: 'hsl(30 90% 55%)',
          600: 'hsl(30 90% 50%)',
        },
        background: 'hsl(220 15% 95%)',
        surface: 'hsl(220 20% 98%)',
        'text-primary': 'hsl(220 15% 20%)',
        'text-secondary': 'hsl(220 15% 40%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h1': ['1.875rem', { lineHeight: '1.4', fontWeight: '600' }],
        'h2': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'caption': ['0.875rem', { lineHeight: '1.4', fontWeight: '400' }],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'sm': '0 1px 2px hsla(0, 0%, 0%, 0.05)',
        'md': '0 4px 10px hsla(0, 0%, 0%, 0.1)',
        'lg': '0 12px 28px hsla(0, 0%, 0%, 0.15)',
      },
      animation: {
        'fast': '150ms cubic-bezier(0.22,1,0.36,1)',
        'base': '250ms cubic-bezier(0.22,1,0.36,1)',
        'slow': '400ms cubic-bezier(0.22,1,0.36,1)',
      }
    },
  },
  plugins: [],
}