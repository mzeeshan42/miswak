/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                crm: '#F5F5F0', // Warmer cream
                sage: '#2D3A30', // Deep dark olive
                wood: '#8B5E3C', // Warm wood accent
                charcoal: '#1A1A1A', // Soft black for text
                sand: '#E6E2DD', // A slightly darker beige for sections
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
