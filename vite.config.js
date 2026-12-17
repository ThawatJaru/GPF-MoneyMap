import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" ทำให้ deploy ได้ทั้ง GitHub Pages (/GPF-MoneyMap/) และ Vercel โดยไม่ต้องแก้
export default defineConfig({
  plugins: [react()],
  base: "./",
});
