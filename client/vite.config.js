// vite.config.js

// TODO: Importa defineConfig desde 'vite'
// TODO: Importa el plugin de React para Vite

// TODO: Exporta la configuración por defecto de Vite
// - Incluir el plugin de React en la propiedad plugins
// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  server: {
    proxy: { "/api": { target: "http://127.0.0.1:4000", changeOrigin: true } },
  },
});
