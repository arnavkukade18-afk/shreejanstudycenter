#!/usr/bin/env node
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, extname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const distClient = join(root, "dist", "client");
const distServer = join(root, "dist", "server");

const mimeTypes = {
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".html": "text/html",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

async function serveAsset(request) {
  const url = new URL(request.url);
  const filePath = join(distClient, url.pathname);
  try {
    const content = await readFile(filePath);
    const ext = extname(filePath);
    return new Response(content, {
      headers: { "content-type": mimeTypes[ext] || "application/octet-stream" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}

async function renderRoute(serverModule, pathname, outputPath) {
  const req = new Request(`http://localhost${pathname}`, {
    method: "GET",
    headers: { Accept: "text/html" },
  });

  const waitUntil = () => {};
  const env = { ASSETS: { fetch: serveAsset } };
  const ctx = { context: { waitUntil }, waitUntil };

  const res = await serverModule.fetch(req, env, ctx);
  const html = await res.text();

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf-8");
}

async function run() {
  const serverFiles = await readdir(distServer);
  const manifestFile = serverFiles.find((f) =>
    f.startsWith("_tanstack-start-manifest_v-"),
  );

  if (!manifestFile) {
    throw new Error(
      "Could not find TanStack Start manifest in dist/server. Did the build complete successfully?",
    );
  }

  const manifestPath = join(distServer, manifestFile);
  const manifestModule = await import(manifestPath);
  const manifestFn =
    manifestModule.default || manifestModule.tsrStartManifest;
  if (typeof manifestFn !== "function") {
    throw new Error("TanStack Start manifest does not export a function.");
  }

  const manifest = manifestFn();
  const serverMod = await import(join(distServer, "index.mjs"));
  const serverModule = serverMod.default || serverMod;

  // Render every static route defined in the manifest.
  const routes = Object.keys(manifest.routes).filter((r) => r !== "__root__");
  if (!routes.includes("/")) routes.unshift("/");

  for (const route of routes) {
    const outputPath =
      route === "/"
        ? join(distClient, "index.html")
        : join(distClient, route, "index.html");
    await renderRoute(serverModule, route, outputPath);
    console.log(`Rendered ${route} -> ${outputPath}`);
  }

  console.log("Generated static HTML files for Firebase Hosting.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
