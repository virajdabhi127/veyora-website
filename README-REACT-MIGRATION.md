# React migration

This branch adds a Vite + React application shell and client-side route handling
while preserving the existing HTML page templates, CSS, API client, assets, and
classic page scripts.

## Commands

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Compatibility-first migration

The current pages use DOM IDs, inline event attributes, global functions,
Chart.js, Socket.IO, and classic scripts. Rewriting these all at once into JSX
would risk changing working behavior and presentation. The React route shell
therefore loads the original HTML template for each URL and replays its existing
stylesheets and scripts in document order.

No existing page markup, CSS, or page JavaScript is intentionally rewritten.
This is the React conversion foundation; it preserves the current HTML/CSS/JS
architecture inside a React-managed application lifecycle.
