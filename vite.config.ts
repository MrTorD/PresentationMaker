import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/imageProxy": {
        target: "https://fra.cloud.appwrite.io",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/imageProxy/, ""),
      },
    },
  },
});
