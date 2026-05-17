/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#f96706',
                accent: '#0d7ff2',
                surface: { DEFAULT: '#0f1419', card: '#161b22', hover: '#1c2128' },
                'admin-slate': { 100: '#c9d1d9', 200: '#8b949e', 300: '#6e7681', 400: '#484f58', 500: '#30363d', 600: '#21262d', 700: '#161b22', 800: '#0d1117', 900: '#070a0e' },
            },
            fontFamily: {
                display: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
        },
    },
    plugins: [],
}
