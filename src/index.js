import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { baremuxPath } from "@mercuryworkshop/bare-mux/node";
import { epoxyPath } from "@mercuryworkshop/epoxy-transport";
import { uvPath } from "@titaniumnetwork-dev/ultraviolet";
import { server as wisp } from "@mercuryworkshop/wisp-js/server";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const app = express();

wisp.options.hostname_whitelist = [
  /^(?:[a-z0-9-]+\.)*bing\.com$/i,
  /^(?:[a-z0-9-]+\.)*duckduckgo\.com$/i,
  /^(?:[a-z0-9-]+\.)*duck\.com$/i,
  /^(?:[a-z0-9-]+\.)*google\.com$/i,
  /^(?:[a-z0-9-]+\.)*gstatic\.com$/i,
  /^(?:[a-z0-9-]+\.)*googleusercontent\.com$/i,
  /^(?:[a-z0-9-]+\.)*brave\.com$/i,
];
wisp.options.port_whitelist = [80, 443];
wisp.options.allow_udp_streams = false;
wisp.options.allow_direct_ip = false;
wisp.options.allow_private_ips = false;
wisp.options.allow_loopback_ips = false;
wisp.options.stream_limit_per_host = 16;
wisp.options.stream_limit_total = 64;

app.get("/", (request, response) => {
  response.sendFile(join(root, "index.html"));
});
app.use(express.static(join(root, "public")));
app.use("/uv/", express.static(uvPath));
app.use("/epoxy/", express.static(epoxyPath));
app.use("/baremux/", express.static(baremuxPath));
app.use((request, response) => {
  response.status(404).sendFile(join(root, "public", "404.html"));
});

const server = createServer((request, response) => {
  response.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  response.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
  app(request, response);
});

server.on("upgrade", (request, socket, head) => {
  if (new URL(request.url, "http://localhost").pathname === "/wisp/") {
    wisp.routeRequest(request, socket, head);
    return;
  }
  socket.end();
});

const hasExplicitPort = process.env.PORT !== undefined;
const port = Number.parseInt(process.env.PORT ?? "8080", 10);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}

const listen = (candidatePort) => {
  const onError = (error) => {
    server.removeListener("listening", onListening);
    if (error.code === "EADDRINUSE" && !hasExplicitPort && candidatePort < 65535) {
      console.warn(`Port ${candidatePort} is already in use; trying ${candidatePort + 1}.`);
      listen(candidatePort + 1);
      return;
    }

    console.error(`Valentino could not listen on port ${candidatePort}: ${error.message}`);
    process.exitCode = 1;
  };
  const onListening = () => {
    server.removeListener("error", onError);
    console.log(`Valentino listening at http://localhost:${candidatePort}`);
  };

  server.once("error", onError);
  server.once("listening", onListening);
  server.listen(candidatePort, "0.0.0.0");
};

listen(port);

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close((error) => {
      if (error) {
        console.error("Failed to close the HTTP server cleanly.", error);
        process.exitCode = 1;
      }
    });
  });
}
