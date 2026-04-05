/**
 * Tailwind CSS configuration for the Complio application.
 * Follows the Noxen CSS design system with earthy tones, minimal styles, and intent-based UI.
 */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html',
  ],
  theme: {
    extend: {
      colors: {
        'noxen-primary': '#5C6B57', // Earthy green
        'noxen-secondary': '#8C7F6E', // Warm brown
        'noxen-accent': '#D4B48C', // Light tan
        'noxen-background': '#F5F5F5', // Off-white
        'noxen-text': '#333333', // Dark gray
        'noxen-muted': '#666666', // Medium gray
      },
      fontFamily: {
        'sans': ['Roboto', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'slide-up': {
          '0%': { transform: 'translateY(1rem)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}