import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: () => "index.js",
      cssFileName: "style",
    },
    rollupOptions: {
      external: ["react", "react/jsx-runtime"],
      // Vite extracts the source CSS. Keep it attached to the published ES entry.
      output: { banner: 'import "./style.css";' },
    },
  },
});
