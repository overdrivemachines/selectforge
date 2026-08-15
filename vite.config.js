import { defineConfig } from "vite";

export default defineConfig({
  test: {
    environment: "jsdom",
  },

  build: {
    lib: {
      entry: "src/selectforge.js",
      name: "SelectForge",
      fileName: "selectforge",
    },

    rollupOptions: {
      output: {
        assetFileNames: "selectforge.[ext]",
      },
    },
  },
});
