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
          classic: '#0078d4',
          hover: '#106ebe',
          dark: '#005a9e',
          light: '#deecf9',
          selected: '#eff6fc',
          border: '#edebe9',
        },
        fiori: {
          blue: '#1866b4',
          teal: '#007a7a',
          orange: '#e06c00',
          red: '#bb0000',
          green: '#2b7d2b',
          gray: '#f5f5f5',
          darkText: '#323130',
          lightText: '#605e5c',
        },
        enterprise: {
          primary: '#0078d4',
          success: '#107c41',
          warning: '#d83b01',
          danger: '#a80000',
          info: '#0078d4',
          neutralPrimary: '#323130',
          neutralSecondary: '#605e5c',
          neutralTertiary: '#a19f9d',
          neutralLight: '#f3f2f1',
          neutralLighter: '#faf9f8',
        }
      },
      fontFamily: {
        sans: [
          'Segoe UI',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif'
        ],
      },
      boxShadow: {
        'fiori-card': '0 0 2px 0 rgba(0,0,0,0.1), 0 2px 4px 0 rgba(0,0,0,0.1)',
        'fiori-depth': '0 4px 16px 0 rgba(0,0,0,0.15)',
        'dynamics-shadow': '0 1.6px 3.6px 0 rgba(0,0,0,0.132), 0 0.3px 0.9px 0 rgba(0,0,0,0.108)',
      }
    },
  },
  plugins: [],
}
