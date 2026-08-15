import { defineConfig } from "vite";

export default defineConfig({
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
