import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        compliance: "compliance-checker.html",
        crediverify: "crediverify.html",
        nexus: "nexus-ai.html"
      }
    }
  }
});