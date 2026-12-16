# Valentino

Valentino is a responsive search interface that displays supported search-provider results through the Ultraviolet service worker.

## Run locally

Requires Node.js 24 or newer.

```sh
npm install
npm start
```

Open the localhost URL printed at startup (normally `http://localhost:8080`). If that port is busy and `PORT` isn't set, Valentino tries the next available port. Ultraviolet service workers require HTTPS outside localhost, so deploy behind an HTTPS-enabled host. GitHub Pages alone cannot run the Node/WISP server. Opening `index.html` directly from a file is supported as a preview, but search opens the selected provider directly because browsers do not allow Ultraviolet service workers on `file://`.

## Notes

- Search sends queries to the selected provider: Bing, DuckDuckGo, Google, or Brave. Ultraviolet's Wisp transport is restricted to those providers and required search asset domains on ports 80/443; external result destinations are not proxied.
- Search results are loaded on demand, and the service worker and transport are initialized once per page session.
- Accent themes, background decorations, accessibility options, and the selected search provider are saved locally in the browser.
- Ultraviolet's upstream project is marked unsupported and superseded by Scramjet. This implementation follows the requested Ultraviolet stack; its dependencies should be revisited before production use.