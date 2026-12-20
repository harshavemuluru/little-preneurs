import type { createClient } from "./server";

// entries.event arrives with migration 20261220200000_add_event.sql. Until
// that has been run, registrations must still be saved, so callers skip the
// event filter when the column is missing. Only a "yes" is remembered: the
// column can appear while the server is running.
let present = false;

export async function hasEventColumn(supabase: ReturnType<typeof createClient>): Promise<boolean> {
  if (present) return true;
  const { error } = await supabase.from("entries").select("event").limit(1);
  // 42703 = undefined_column. Any other error isn't about the column.
  if (error?.code === "42703") return false;
  if (!error) present = true;
  return true;
}
