module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",  // The app directory under src
    "./src/app/components/**/*.{js,ts,jsx,tsx}",  // The components directory under src/app
    "./src/app/styles/**/*.css",  // The styles directory under src/app (if you have specific CSS files)
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
