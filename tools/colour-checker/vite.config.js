// Builds the colour checker into public/tools/colour-checker/ as loader.js, app.js (React) and app.css (fixed names, no hash:
// the page fragment links them directly, and the Worker's asset caching handles revalidation).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  plugins: [react()],
  root: here("."),
  publicDir: false, // the site's public/ is the output, never an input
  build: {
    outDir: here("../../public/tools/colour-checker"),
    emptyOutDir: true,
    modulePreload: false,
    target: "es2022", minify: "terser", terserOptions: { compress: { passes: 2 } }, // evergreen browsers only; fewer down-level helpers
    cssCodeSplit: false, // one app.css, linked by the page, so it's there before React
    rollupOptions: {
      input: here("loader.js"), // tiny; imports main.jsx (React, as app.js) once the page has loaded
      output: { entryFileNames: "loader.js", chunkFileNames: "app.js", assetFileNames: "app[extname]" },
    },
  },
});
