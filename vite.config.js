import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
export default {
  plugins: [react(), tailwind()],
  build: { rollupOptions: { input: ['index.html', 'demo.html', 'tempo.html', 'react.html', 'gallery.html'] } }
}
