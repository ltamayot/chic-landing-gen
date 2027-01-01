import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import blogPosts from "./vite-plugin-blog";

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), blogPosts(), mode === "development" && componentTagger()].filter(Boolean),
  build: { copyPublicDir: !isSsrBuild },
  // Empaqueta las dependencias en el build que genera el HTML
  ssr: { noExternal: true },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
