import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const appRoutes = new Set([
  "/about", "/admin", "/energy-monitor", "/energy-monitor/dashboard",
  "/login", "/login/settings", "/modbus-rtu", "/privacy", "/terms",
  "/data-deletion", "/dashboard"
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
          if (appRoutes.has(path) && !url.searchParams.has("legacy")) {
            req.url = "/index.html";
          }
          next();
        });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        app: "index.html",
        aboutTemplate: "about/index.html",
        adminTemplate: "admin/index.html",
        energyMonitorTemplate: "energy-monitor/index.html",
        dashboardTemplate: "energy-monitor/dashboard/index.html",
        loginTemplate: "login/index.html",
        settingsTemplate: "login/settings/index.html",
        modbusTemplate: "modbus-rtu/index.html",
        privacyTemplate: "privacy.html",
        termsTemplate: "terms.html",
        deletionTemplate: "data-deletion.html"
      }
    }
  }
});
