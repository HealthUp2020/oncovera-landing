// Generates config.js from .env so the browser can read SUPABASE_URL + ANON_KEY
// at runtime. config.js is gitignored.
//
// Run automatically by `bun run dev` / `bun run build`.

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("✗ Missing SUPABASE_URL or SUPABASE_ANON_KEY in .env");
  process.exit(1);
}

const content = `// Generated from .env — do not edit by hand, do not commit.
window.OncoveraConfig = ${JSON.stringify({ url, key }, null, 2)};
`;

await Bun.write("config.js", content);
console.log("✓ Wrote config.js");
