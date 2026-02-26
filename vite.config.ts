import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { ngrok } from "vite-plugin-ngrok";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    // Allow external network access (listen on all addresses)
    host: true,
    port: 8080,
    strictPort: false,
    cors: true,
    // allow any host (including dynamic ngrok URLs) to access dev server
    // or use a regex for ngrok domains: `/\.ngrok\.io$/`
    allowedHosts: "all",
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    // mode === "development" && ngrok(), // Disabled ngrok
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
