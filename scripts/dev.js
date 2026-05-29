// Local dev server. Regenerates config.js from .env, then serves the project on
// http://localhost:3000. Plain static file serving — no bundling, no transforms.

import { join } from "node:path";

const port = 3000;
const root = process.cwd();

// Regenerate config.js so latest .env values are in the browser
const { default: _ } = await import("./build-config.js");

Bun.serve({
  port,
  development: true,
  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname === "/" ? "/index.html" : url.pathname;
    const file = Bun.file(join(root, path));
    if (!(await file.exists())) {
      return new Response("Not found", { status: 404 });
    }
    return new Response(file);
  },
});

console.log(`Oncovera landing at http://localhost:${port}`);
