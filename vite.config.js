import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "copy-existing-portfolio-assets",
      closeBundle() {
        const source = path.resolve("assets");
        const destination = path.resolve("dist/assets");
        if (fs.existsSync(source)) {
          fs.cpSync(source, destination, { recursive: true });
        }
      }
    }
  ],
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