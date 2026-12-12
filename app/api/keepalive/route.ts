import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

// Pinged by the Vercel cron in vercel.json. Free Supabase projects are
// auto-paused after ~7 days without activity; this query counts as
// activity, so the database stays awake.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = createClient();
    const { error, status } = await supabase.from("entries").select("id").limit(1);
    if (error) {
      console.error("keepalive failed", status, error);
      return NextResponse.json(
        { ok: false, status, code: error.code, message: error.message, hint: error.hint, details: error.details, raw: error },
        { status: 500 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("keepalive threw", err);
    return NextResponse.json({ ok: false, thrown: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
