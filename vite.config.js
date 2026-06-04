import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import path from "path";
// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@common": path.resolve(__dirname, "./src/components/common"),
      "@slices": path.resolve(__dirname, "./src/store/slices"),
      "@api": path.resolve(__dirname, "./src/api"),
    },
  },
  plugins: [react()],
});
