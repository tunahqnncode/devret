import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages için: repo adınla aynı olmalı. Vercel kullanırsan bu satırı sil.
  base: "/devret/",
});
