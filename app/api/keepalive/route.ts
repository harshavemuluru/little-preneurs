import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

// Pinged by the Vercel cron in vercel.json. Free Supabase projects are
// auto-paused after ~7 days without activity; this query counts as
// activity, so the database stays awake.
export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = createClient();
  const { error, status } = await supabase.from("entries").select("id").limit(1);
  if (error) {
    console.error("keepalive failed", status, error);
    // Public endpoint: report the status only, never the error details.
    return NextResponse.json({ ok: false, status }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
