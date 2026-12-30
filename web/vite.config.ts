import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/@mantine")) {
            return "ui-core-vendor";
          }
          if (id.includes("node_modules/react") || id.includes("node_modules/lucide-react")) {
            return "react-vendor";
          }
          return undefined;
        },
      },
    },
  },
});
