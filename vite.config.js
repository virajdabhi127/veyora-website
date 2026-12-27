import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const appRoutes = new Set([
  "/about", "/about/index.html",
  "/admin", "/admin/index.html",
  "/energy-monitor", "/energy-monitor/index.html",
  "/energy-monitor/dashboard", "/energy-monitor/dashboard/index.html",
  "/login", "/login/index.html",
  "/login/settings", "/login/settings/index.html",
  "/modbus-rtu", "/modbus-rtu/index.html",
  "/privacy", "/privacy.html", "/terms", "/terms.html",
  "/data-deletion", "/data-deletion.html", "/dashboard"
]);

export default defineConfig({
  plugins: [
    react(),
    {
      name: "veyora-react-route-fallback",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const url = new URL(req.url || "/", "http://localhost");
          const path = url.pathname.replace(/\/$/, "") || "/";
          if (appRoutes.has(path) && !url.searchParams.has("legacy")) req.url = "/index.html";
          next();
        });
      }
    }
  ]
});
