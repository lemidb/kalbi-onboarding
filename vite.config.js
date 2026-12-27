import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vercel serves from the domain root, so the default base "/" is correct.
export default defineConfig({
  plugins: [react()],
  // Two real pages, so /setup/ works on any static host without rewrite rules.
  build: { rollupOptions: { input: ["index.html", "setup/index.html"] } },
});
