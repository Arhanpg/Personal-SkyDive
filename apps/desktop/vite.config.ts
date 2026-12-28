import { defineConfig } from "vite";
import path from "node:path";
export default defineConfig({
  resolve: { alias: { "@personal-skydive/ui": path.resolve(__dirname, "../../packages/ui/src/index.ts") } },
  server: { host: "0.0.0.0" },
  build: { sourcemap: true, target: "es2022" },
});
