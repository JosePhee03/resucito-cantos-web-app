import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    svelte(),
    VitePWA({
      registerType: "autoUpdate",

      manifest: {
        name: "Resucitó Cantos",
        short_name: "Resucitó",
        description:
          "Aplicación web para visualizar los cantos del camino neocatecumenal",
        theme_color: "#E7000B",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/src/assets/hero.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/src/aseets/hero.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        globPatterns: [
          "**/*.{js,css,html,ico,png,svg,webmanifest,sqlite,wasm}",
        ],
      },
      globIgnores: ["**/sqlite3-*.js"],
    }),
  ],
  optimizeDeps: {
    exclude: ["@sqlite.org/sqlite-wasm"],
  },
});
