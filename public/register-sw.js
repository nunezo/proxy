async function registerSW() {
  if (!("serviceWorker" in navigator)) {
    throw new Error("This browser does not support service workers.");
  }

  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    throw new Error("Search needs a secure HTTPS connection.");
  }

  await navigator.serviceWorker.register("/uv/sw.js");
}
