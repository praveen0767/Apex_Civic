/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                apex: {
                    blue: '#5B9BD5',      // Primary Civic Blue
                    sky: '#8CC7E8',       // Secondary Sky Blue
                    deep: '#245B85',      // Deep Civic Blue
                    soft: '#F3F8FC',      // Soft Blue Background
                    charcoal: '#202B33',  // Charcoal
                    white: '#FFFFFF'
                },
                charcoal: '#333333',
                slate: {
                    soft: '#F0F2F5',
                    medium: '#666666',
                }
            },
            fontFamily: {
                serif: ['var(--font-serif)', 'serif'],
                sans: ['var(--font-sans)', 'sans-serif'],
            },
            backdropBlur: {
                '2xl': '40px',
            },
        },
    },
    plugins: [],
}
