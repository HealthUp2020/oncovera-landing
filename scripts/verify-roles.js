// Quick check that the updated CHECK constraint accepts all 3 roles
// and rejects an invalid one. Bun auto-loads .env.

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
const ts = Date.now();
const roles = ["patient", "family", "medical_professional"];
let pass = 0;

for (const role of roles) {
  const { error } = await supabase.from("waitlist").insert({
    first_name: "RoleTest",
    email: `role-${role}-${ts}@oncovera-test.local`,
    role,
  });
  console.log(`${error ? "✗" : "✓"} role="${role}" ${error ? `— ${error.message}` : "accepted"}`);
  if (!error) pass++;
}

const { error: badErr } = await supabase.from("waitlist").insert({
  first_name: "RoleTest",
  email: `role-invalid-${ts}@oncovera-test.local`,
  role: "hacker",
});
const rejectedCorrectly = badErr?.code === "23514";
console.log(`${rejectedCorrectly ? "✓" : "✗"} role="hacker" rejected — ${badErr ? `code ${badErr.code}` : "NO ERROR!"}`);

console.log(`\n${pass}/3 valid roles accepted, invalid ${rejectedCorrectly ? "blocked" : "LEAKED"}`);
