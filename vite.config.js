import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vercel serves from the domain root, so the default base "/" is correct.
export default defineConfig({
  plugins: [react()],
});
