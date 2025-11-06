import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  resolve: {
    alias: {
      "@ui": path.resolve(__dirname, "../../../../packages/ui/src"),
      "@engine": path.resolve(__dirname, "../../../../packages/engine/src"),
      "@types": path.resolve(__dirname, "../../../../packages/types/src"),
      "@utils": path.resolve(__dirname, "../../../../packages/utils/src"),
      "@assets": path.resolve(__dirname, "../../../../packages/assets"),
      "@config": path.resolve(__dirname, "../../../../packages/config"),
    },
  },
});



