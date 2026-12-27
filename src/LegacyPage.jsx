import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const PAGE_TEMPLATES = {
  "/": "/legacy/home.html",
  "/about": "/about/index.html",
  "/admin": "/admin/index.html",
  "/energy-monitor": "/energy-monitor/index.html",
  "/energy-monitor/dashboard": "/energy-monitor/dashboard/index.html",
  "/dashboard": "/energy-monitor/dashboard/index.html",
  "/login": "/login/index.html",
  "/login/settings": "/login/settings/index.html",
  "/modbus-rtu": "/modbus-rtu/index.html",
  "/privacy": "/privacy.html",
  "/terms": "/terms.html",
  "/data-deletion": "/data-deletion.html"
};

function normalizedPath(pathname) {
  return pathname.replace(/\/$/, "") || "/";
}

/**
 * React owns route lifecycle and the app shell. This compatibility renderer
 * mounts each existing HTML page without rewriting its markup, CSS, or logic.
 * It preserves legacy DOM IDs, inline handlers and classic-script behavior.
 */
export default function LegacyPage() {
  const location = useLocation();
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const template = PAGE_TEMPLATES[normalizedPath(location.pathname)];
    if (!template) {
      document.title = "Page not found | Veyora";
      setError("The page you requested could not be found.");
      return () => { cancelled = true; };
    }

    setError("");
    const root = document.getElementById("legacy-page");
    if (!root) return () => { cancelled = true; };
    const addedHeadNodes = [];
    const addedScripts = [];

    const appendHead = (node) => {
      document.head.appendChild(node);
      addedHeadNodes.push(node);
    };

    const runScript = (source) => new Promise((resolve) => {
      const script = document.createElement("script");
      for (const attr of source.attributes) script.setAttribute(attr.name, attr.value);
      if (source.src) {
        script.async = false;
        script.onload = resolve;
        script.onerror = resolve;
      } else {
        script.textContent = source.textContent;
      }
      document.body.appendChild(script);
      addedScripts.push(script);
      if (!source.src) resolve();
    });

    async function mountPage() {
      try {
        const response = await fetch(`${template}?legacy=1`, { cache: "no-store" });
        if (!response.ok) throw new Error(`Unable to load page template (${response.status})`);
        const html = await response.text();
        if (cancelled) return;
        const parsed = new DOMParser().parseFromString(html, "text/html");

        document.title = parsed.title || "Veyora";
        document.documentElement.lang = parsed.documentElement.lang || "en";
        document.body.className = parsed.body.className;
        document.body.style.cssText = parsed.body.style.cssText;

        parsed.head.querySelectorAll("meta, link, style").forEach((node) => {
          appendHead(node.cloneNode(true));
        });

        const scripts = [...parsed.querySelectorAll("script")];
        scripts.forEach((script) => script.remove());
        root.innerHTML = parsed.body.innerHTML;

        for (const script of scripts) {
          if (cancelled) return;
          if (script.type === "application/ld+json") appendHead(script.cloneNode(true));
          else await runScript(script);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Unable to load this page.");
      }
    }

    mountPage();
    return () => {
      cancelled = true;
      addedScripts.forEach((node) => node.remove());
      addedHeadNodes.forEach((node) => node.remove());
      root.innerHTML = "";
    };
  }, [location.pathname]);

  if (error) return <main role="alert" style={{ padding: "2rem", fontFamily: "sans-serif" }}>{error}</main>;
  return <div id="legacy-page" />;
}
