// Builds the colour checker into public/tools/colour-checker/ as loader.js, app-<hash>.js (React) and app.css.
// The React chunk's name carries a content hash, so loader.js changes whenever React does; build.mjs then adds
// ?v=<hash> to the page's links to loader.js and app.css, so browsers never keep an old copy after a deploy.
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
      input: here("loader.js"), // tiny; imports main.jsx (React, as app-<hash>.js) once the page has loaded
      output: { entryFileNames: "loader.js", chunkFileNames: "app-[hash].js", assetFileNames: "app[extname]" },
    },
  },
});
