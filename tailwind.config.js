/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      backgroundImage: {
        'clear-day': "url('/src/assets/Images/clear-day.webp')",
        'clear-night': "url('/src/assets/Images/clear-night.webp')",

        'cloudy-day': "url('/src/assets/Images/cloudy-day.webp')",
        'cloudy-night': "url('/src/assets/Images/cloudy-night.webp')",

        'cold-day': "url('/src/assets/Images/cold-day.webp')",
        'cold-night': "url('/src/assets/Images/cold-night.webp')",

        'freezing-rain-day': "url('/src/assets/Images/freezing-rain-day.webp')",
        'freezing-rain-night': "url('/src/assets/Images/freezing-rain-night.webp')",

        'rain-day': "url('/src/assets/Images/rain-day.webp')",
        'rain-night': "url('/src/assets/Images/rain-night.webp')",

        'snow-day': "url('/src/assets/Images/snow-day.webp')",
        'snow-night': "url('/src/assets/Images/snow-night.webp')",

        'thunder-day': "url('/src/assets/Images/thunder-day.webp')",
        'thunder-night': "url('/src/assets/Images/thunder-night.webp')",
      },
    },
  },
  plugins: [],
}
