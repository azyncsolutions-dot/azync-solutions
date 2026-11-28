/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:    '#2196F3',
          deep:    '#1565C0',
          indigo:  '#3F51B5',
          dark:    '#1A1A2E',
          gray:    '#5C6370',
          light:   '#F4F7FC',
          tint:    '#E8F1FC',
          border:  '#DDE6F5',
        },
        accent: '#FF5C7A',
        az: {
          blue: '#106DFF',
          violet: '#4517EA',
          ink: '#0B1533',
          mist: '#F5F8FF',
          tint: '#E9F0FB', // soft blue band used to separate sections from white ones
          edge: '#D6E1F3',
          line: '#E4E9F4',
        },
      },
      backgroundImage: {
        // exact AZync logo colours: blue #106DFF → indigo-violet #4517EA
        'azync': 'linear-gradient(135deg, #106DFF 0%, #4517EA 100%)',
        'brand-gradient': 'linear-gradient(135deg, #2196F3 0%, #3F51B5 50%, #1565C0 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(33,150,243,0.12) 0%, rgba(63,81,181,0.08) 100%)',
      },
      boxShadow: {
        'brand': '0 4px 14px rgba(33, 150, 243, 0.35)',
        'brand-lg': '0 8px 32px rgba(21, 101, 192, 0.15)',
        'card': '0 4px 24px rgba(21, 101, 192, 0.07)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(4%, 6%, 0) scale(1.08)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1) translate3d(0, 0, 0)' },
          '100%': { transform: 'scale(1.08) translate3d(-1.5%, -1%, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -12px, 0)' },
        },
        'ping-slow': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '80%, 100%': { transform: 'scale(1.8)', opacity: '0' },
        },
        eq: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        aurora: 'aurora 14s cubic-bezier(0.45, 0, 0.55, 1) infinite',
        'aurora-slow': 'aurora 22s cubic-bezier(0.45, 0, 0.55, 1) infinite reverse',
        kenburns: 'kenburns 18s cubic-bezier(0.45, 0, 0.55, 1) infinite alternate',
        float: 'float 6s cubic-bezier(0.45, 0, 0.55, 1) infinite',
        'float-slow': 'float 8s cubic-bezier(0.45, 0, 0.55, 1) infinite',
        'ping-slow': 'ping-slow 2.4s cubic-bezier(0, 0, 0.2, 1) infinite',
        eq: 'eq 0.9s cubic-bezier(0.45, 0, 0.55, 1) infinite',
      }
    },
  },
  plugins: [],
}
