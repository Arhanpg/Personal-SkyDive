import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const uiEntry = fileURLToPath(new URL("../../packages/ui/src/index.ts", import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@personal-skydive/ui": uiEntry,
    },
  },
  server: { host: "0.0.0.0", port: 4174, strictPort: true },
  build: { sourcemap: true, target: "es2022" },
});
