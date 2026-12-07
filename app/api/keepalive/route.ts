import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

// Pinged by the Vercel cron in vercel.json. Free Supabase projects are
// auto-paused after ~7 days without activity; this query counts as
// activity, so the database stays awake.
export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = createClient();
  const { error } = await supabase
    .from("entries")
    .select("id", { count: "exact", head: true });

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
  // The endpoint is public (the cron carries no auth), so don't reveal
  // anything about the data — just that the database answered.
  return NextResponse.json({ ok: true });
}
