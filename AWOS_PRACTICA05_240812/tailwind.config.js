/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.ejs", "./public/**/*.js"],
  theme: {
    extend: {
      colors: {
        nasa: {
          blue: '#0B3D91',
          red: '#FC3D21'
        },
        fifa: {
          green: '#0B4F37',
          blue: '#3266CC'
        },
        inegi: {
          purple: '#6B21A8',
          teal: '#14B8A6'
        }
      }
    },
  },
  plugins: [],
}