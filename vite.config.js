import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const appRoutes = new Set(["/about","/admin","/energy-monitor","/energy-monitor/dashboard","/login","/login/settings","/modbus-rtu","/privacy","/terms","/data-deletion","/dashboard"]);
export default defineConfig({
  plugins: [react(), {
    name: "veyora-react-route-fallback",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url || "/", "http://localhost");
        const path = url.pathname.replace(/\/$/, "") || "/";
        if (appRoutes.has(path) && !url.searchParams.has("legacy")) req.url = "/index.html";
        next();
      });
    }
  }]
});
