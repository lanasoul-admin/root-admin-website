/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ras: {
          black: '#0F1115',
          graphite: '#171B22',
          panel: '#1E2630',
          border: '#2A313C',
          cyan: '#45F0E6',
          cyanDark: '#2ED4CB',
          text: '#EAF2F7',
          muted: '#98A6B5'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
