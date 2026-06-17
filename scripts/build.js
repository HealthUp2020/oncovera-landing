// Builds the deployable site into ./dist:
//   - index.html and main.js are copied as-is
//   - mobile/project/ is copied (used by the "Tak działa Oncovera" animation iframes)
//   - config.js is generated from SUPABASE_URL + SUPABASE_ANON_KEY env vars
//
// Used by `bun run build` locally and by the GitHub Pages pipeline.

import { mkdir, rm, cp } from "node:fs/promises";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("✗ Missing SUPABASE_URL or SUPABASE_ANON_KEY in environment");
  process.exit(1);
}

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });

await cp("index.html", "dist/index.html");
await cp("main.js", "dist/main.js");

// Mobile-app prototype screens loaded by the landing page's animation section iframes.
// Only the project/ subfolder is needed at runtime; README and chat history stay in the repo.
await cp("mobile/project", "dist/mobile/project", { recursive: true });

await Bun.write(
  "dist/config.js",
  `// Generated at build time — anon key is safe in the browser (RLS protects the table).
window.OncoveraConfig = ${JSON.stringify({ url, key }, null, 2)};
`,
);

console.log("✓ Built dist/");
