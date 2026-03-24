import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: Number(process.env.CLIENT_PORT ?? 3000),
    proxy: {
      "/api": {
        target: process.env.SERVICE_URL ?? "http://localhost:5173",
        changeOrigin: true,
      },
    },
  },
});


