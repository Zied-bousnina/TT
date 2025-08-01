import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // permet d'accepter les connexions externes
    port: 5173,
    allowedHosts: ['1ccf-197-240-217-125.ngrok-free.app'], // ✅ sans espace final
    // optionnel : CORS si API externe aussi
    cors: true,
  },
});
