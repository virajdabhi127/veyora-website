import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const PAGE_TEMPLATES = {
  "/": "/legacy/home.html",
  "/about": "/legacy/about__index.html",
  "/about/index.html": "/legacy/about__index.html",
  "/admin": "/legacy/admin__index.html",
  "/admin/index.html": "/legacy/admin__index.html",
  "/energy-monitor": "/legacy/energy-monitor__index.html",
  "/energy-monitor/index.html": "/legacy/energy-monitor__index.html",
  "/energy-monitor/dashboard": "/legacy/energy-monitor__dashboard__index.html",
  "/energy-monitor/dashboard/index.html": "/legacy/energy-monitor__dashboard__index.html",
  "/dashboard": "/legacy/energy-monitor__dashboard__index.html",
  "/login": "/legacy/login__index.html",
  "/login/index.html": "/legacy/login__index.html",
  "/login/settings": "/legacy/login__settings__index.html",
  "/login/settings/index.html": "/legacy/login__settings__index.html",
  "/modbus-rtu": "/legacy/modbus-rtu__index.html",
  "/modbus-rtu/index.html": "/legacy/modbus-rtu__index.html",
  "/privacy": "/legacy/privacy.html",
  "/privacy.html": "/legacy/privacy.html",
  "/terms": "/legacy/terms.html",
  "/terms.html": "/legacy/terms.html",
  "/data-deletion": "/legacy/data-deletion.html",
  "/data-deletion.html": "/legacy/data-deletion.html"
};

export default function LegacyPage() {
  const location = useLocation();
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const path = location.pathname.replace(/\/$/, "") || "/";
    const template = PAGE_TEMPLATES[path];
    const root = document.getElementById("legacy-page");
    if (!template || !root) {
      setError("The page you requested could not be found.");
      return () => { cancelled = true; };
    }

    setError("");
    const headNodes = [];
    const scripts = [];
    const appendHead = node => { document.head.appendChild(node); headNodes.push(node); };
    const runScript = source => new Promise(resolve => {
      const script = document.createElement("script");
      for (const attr of source.attributes) script.setAttribute(attr.name, attr.value);
      if (source.src) {
        script.async = false;
        script.onload = resolve;
        script.onerror = resolve;
      } else script.textContent = source.textContent;
      document.body.appendChild(script);
      scripts.push(script);
      if (!source.src) resolve();
    });

    async function mountPage() {
      try {
        const response = await fetch(template, { cache: "no-store" });
        if (!response.ok) throw new Error(`Unable to load page template (${response.status})`);
        const parsed = new DOMParser().parseFromString(await response.text(), "text/html");
        if (cancelled) return;

        document.title = parsed.title || "Veyora";
        document.documentElement.lang = parsed.documentElement.lang || "en";
        document.body.className = parsed.body.className;
        document.body.style.cssText = parsed.body.style.cssText;
        parsed.head.querySelectorAll("meta, link, style").forEach(node => appendHead(node.cloneNode(true)));

        const pageScripts = [...parsed.querySelectorAll("script")];
        pageScripts.forEach(script => script.remove());
        root.innerHTML = parsed.body.innerHTML;

        for (const script of pageScripts) {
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
      scripts.forEach(node => node.remove());
      headNodes.forEach(node => node.remove());
      root.innerHTML = "";
    };
  }, [location.pathname]);

  return error
    ? <main role="alert" style={{ padding: "2rem", fontFamily: "sans-serif" }}>{error}</main>
    : <div id="legacy-page" />;
}
