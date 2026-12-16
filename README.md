# Valentino

Valentino is a responsive search interface that displays Bing results through the Ultraviolet service worker.

## Run locally

Requires Node.js 24 or newer.

```sh
npm install
npm start
```

Open `http://localhost:8080`. Ultraviolet service workers require HTTPS outside localhost, so deploy behind an HTTPS-enabled host. GitHub Pages alone cannot run the Node/Wisp server.

## Notes

- Search sends queries to Bing. Ultraviolet's Wisp transport is restricted to `bing.com` and its subdomains on ports 80/443; external result destinations are not proxied.
- Search results are loaded on demand, and the service worker and transport are initialized once per page session.
- Ultraviolet's upstream project is marked unsupported and superseded by Scramjet. This implementation follows the requested Ultraviolet stack; its dependencies should be revisited before production use.