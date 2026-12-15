import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Runs on port 5174 so it can run together with the seller app (5173).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    // Same Express backend as the seller app (used later when you connect the user API).
    proxy: {
      "/api": "http://localhost:5000",
      "/uploads": "http://localhost:5000",
    },
  },
});
