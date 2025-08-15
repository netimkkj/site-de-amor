import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
   server: {
    host: '0.0.0.0', // Permite o acesso de qualquer endereço IP da sua rede
    port: 5173,      // Porta que você deseja usar
    open: true,      // Opcional: abre automaticamente no navegador
  },
})
