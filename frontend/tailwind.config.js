/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Identitas GeoTron: tema gelap geospasial dengan aksen cyan.
        surface: {
          DEFAULT: '#0b1120', // latar aplikasi
          raised: '#111a2e', // card
          overlay: '#1a2740', // panel di atas card
        },
        accent: {
          DEFAULT: '#22d3ee', // aksen utama (aksi, tautan aktif)
          soft: '#0e7490',
        },
      },
      borderRadius: {
        card: '0.75rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
