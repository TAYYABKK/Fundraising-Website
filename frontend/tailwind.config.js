module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Updated color palette: interactive gradient primary, teal accent, warm highlight
      colors: {
        primary: {
          DEFAULT: '#5B21B6', // violet
          600: '#5B21B6',
          500: '#7C3AED',
          400: '#A78BFA',
        },
        accent: {
          DEFAULT: '#06B6D4', // teal/cyan
          400: '#06B6D4',
          300: '#34D399',
        },
        highlight: {
          DEFAULT: '#F59E0B', // amber/orange
          400: '#F59E0B',
        },
        danger: '#EF4444',
        neutral: {
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          700: '#374151'
        }
      },
    },
  },
  plugins: [],
}
