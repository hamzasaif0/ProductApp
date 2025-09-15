// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tailwindcss({
      config: {
        darkMode: "class", // 👈 important
        theme: {
          extend: {},
        },
        plugins: [],
      },
    }),
    react(),
  ],
  server:{
    proxy:{
      '/api':{
        target: 'http://localhost:5000',
      }
  }
}
});
