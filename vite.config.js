import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig(({ command }) => ({
  base: "./",
  plugins: [...(command === "build" ? react() : []), tailwindcss()],
  esbuild: { jsx: "automatic" },
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  server: { host: "127.0.0.1" },
  preview: { host: "127.0.0.1" },
  build: {
    target: "es2022",
    sourcemap: false,
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        mayak: fileURLToPath(new URL("./tcim-mayak.html", import.meta.url)),
        technology: fileURLToPath(
          new URL("./technology.html", import.meta.url),
        ),
        about: fileURLToPath(new URL("./about.html", import.meta.url)),
        contacts: fileURLToPath(new URL("./contacts.html", import.meta.url)),
        motionReview: fileURLToPath(
          new URL("./motion-preview.html", import.meta.url),
        ),
        template: fileURLToPath(
          new URL("./template-demo.html", import.meta.url),
        ),
      },
    },
  },
}));
