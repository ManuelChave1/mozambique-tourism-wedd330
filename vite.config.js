import { resolve } from "path";
import { defineConfig } from "vite";


export default defineConfig({
  root: "src/",
  publicDir: "../public",
  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        home: resolve(__dirname, "src/index.html"),
        details: resolve(__dirname, "src/details/details.html"),
        favorites: resolve(__dirname, "src/favorites/favorites.html"),
      },
    },
  },
});
