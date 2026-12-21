# Valentino

Valentino is a responsive search interface that displays supported search-provider results through the Ultraviolet service worker.

## Run locally

Requires Node.js 24 or newer.

```sh
npm install
npm start
```

Open the localhost URL printed at startup (normally `http://localhost:8080`). If that port is busy and `PORT` isn't set, Valentino tries the next available port. Ultraviolet service workers require HTTPS outside localhost, so deploy behind an HTTPS-enabled host. GitHub Pages alone cannot run the Node/WISP server. Opening `index.html` directly from a file is supported as a preview, but search opens the selected provider directly because browsers do not allow Ultraviolet service workers on `file://`.

## Deploy on Render

The included `render.yaml` configures a Node 24 web service with the existing start command and health check. To deploy, push the project to GitHub, create a new Blueprint from the repository in Render, and select the Valentino service. Render will provide an HTTPS `onrender.com` address; the Wisp WebSocket endpoint runs on the same service. Render's free service may spin down while idle, so the first request after inactivity can take longer.

## Notes

- Search sends queries to the selected provider: Bing, DuckDuckGo, Google, or Brave. Ultraviolet's Wisp transport is restricted to those providers and required search asset domains on ports 80/443. Direct URLs and game links open inside Valentino's browser frame; sites can prevent embedded viewing, and external destinations are not proxied.
- Search results are loaded on demand, and browser engine assets are loaded concurrently. The service worker and transport are initialized once per page session.
- Valentino does not save browsing history, but this does not conceal screen contents or activity from device, network, or hosting administrators. Search queries pass through the selected provider and Valentino's host; direct destinations connect from the user's browser.
- Settings include color themes, selectable desktop wallpapers (F1 night is the default), wallpaper visibility, reduced motion, search-provider selection, tab title/icon presets, and a button to open a genuinely empty `about:blank` tab. Preferences are stored locally in the browser.
- Cloak presets only change the local browser-tab title and icon; they do not hide network traffic or bypass monitoring.
- The Files settings page previews selected text and raster-image files in memory for the current page session; files are not uploaded or persisted. Files are limited to 20 MB each, and text previews to 1 MB.
- The proxy backend is fixed to Ultraviolet/Wisp in this installation. The settings page does not accept custom relay endpoints.
- In-app updates are not automatic; use the project releases and your host's deployment process.
- Ultraviolet's upstream project is marked unsupported and superseded by Scramjet. This implementation follows the requested Ultraviolet stack; its dependencies should be revisited before production use.