// One-off verifier for the waitlist table + RLS setup.
// Bun auto-loads .env, so credentials come from there.
//
// Run with: bun run scripts/verify-supabase.js
//
// Expected outcome with correct setup:
//   - INSERT succeeds (the only allowed anonymous action)
//   - SELECT returns 0 rows (silent block — no policy = no rows visible)
//   - UPDATE affects 0 rows (silent block)
//   - DELETE affects 0 rows (silent block)
//   - Duplicate INSERT returns Postgres error code 23505 (unique violation)

import { createClient } from "@supabase/supabase-js";

const { SUPABASE_URL, SUPABASE_ANON_KEY } = process.env;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error("✗ Missing SUPABASE_URL or SUPABASE_ANON_KEY in .env");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const testEmail = `verify-${Date.now()}@oncovera-test.local`;

let pass = 0;
let fail = 0;

function check(label, ok, detail = "") {
  console.log(`${ok ? "✓" : "✗"} ${label}${detail ? ` — ${detail}` : ""}`);
  ok ? pass++ : fail++;
}

// 1. Anonymous INSERT should succeed.
// Note: no .select() — that would trigger an implicit SELECT-after-insert which RLS blocks,
// surfacing a misleading "RLS violation" error even though the INSERT itself worked.
// The real form must follow this same pattern.
const { error: insertErr } = await supabase
  .from("waitlist")
  .insert({ first_name: "Verify", email: testEmail, role: "patient" });

check(
  "Anonymous INSERT allowed",
  !insertErr,
  insertErr ? `${insertErr.code ?? ""} ${insertErr.message}` : `email ${testEmail}`,
);

// If the INSERT failed, the rest of the checks are meaningless.
if (insertErr) {
  console.log("\nINSERT failed — likely causes:");
  console.log("  • table 'waitlist' does not exist");
  console.log("  • RLS is enabled but the INSERT policy is missing");
  console.log("  • role CHECK constraint disallows 'patient'");
  console.log("\nSee BRIEF.md for the exact SQL to apply.");
  process.exit(1);
}

// 2. Anonymous SELECT should return empty (RLS silently blocks reads).
const { data: selectData, error: selectErr } = await supabase
  .from("waitlist")
  .select("*")
  .eq("email", testEmail);

check(
  "Anonymous SELECT blocked",
  !selectErr && (selectData?.length ?? 0) === 0,
  selectData?.length ? `LEAK: ${selectData.length} rows returned` : "empty result",
);

// 3. Anonymous UPDATE should affect 0 rows.
const { data: updateData, error: updateErr } = await supabase
  .from("waitlist")
  .update({ first_name: "Hacker" })
  .eq("email", testEmail)
  .select();

check(
  "Anonymous UPDATE blocked",
  !updateErr && (updateData?.length ?? 0) === 0,
  updateData?.length ? `LEAK: ${updateData.length} rows updated` : "no rows affected",
);

// 4. Anonymous DELETE should affect 0 rows.
const { data: deleteData, error: deleteErr } = await supabase
  .from("waitlist")
  .delete()
  .eq("email", testEmail)
  .select();

check(
  "Anonymous DELETE blocked",
  !deleteErr && (deleteData?.length ?? 0) === 0,
  deleteData?.length ? `LEAK: ${deleteData.length} rows deleted` : "no rows affected",
);

// 5. Duplicate email should be rejected with Postgres unique-violation code 23505.
const { error: dupErr } = await supabase
  .from("waitlist")
  .insert({ first_name: "Verify", email: testEmail, role: "patient" });

check(
  "Duplicate email rejected (code 23505)",
  dupErr?.code === "23505",
  dupErr ? `code ${dupErr.code}: ${dupErr.message}` : "NO ERROR — unique constraint missing?",
);

console.log(`\n${pass}/${pass + fail} checks passed`);

if (pass === pass + fail) {
  console.log(`\nNote: test row '${testEmail}' was inserted and cannot be deleted via anon key.`);
  console.log("Clean it up later in the Supabase SQL editor:");
  console.log(`  delete from waitlist where email like '%@oncovera-test.local';`);
}

process.exit(fail === 0 ? 0 : 1);
