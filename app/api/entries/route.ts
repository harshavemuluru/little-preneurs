import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { hasEventColumn } from "@/utils/supabase/event-column";
import { cleanEntryInput } from "@/utils/entry";
import { EVENT } from "@/utils/event";

const SEARCH_LIMIT = 50;

export async function POST(request: NextRequest) {
  const supabase = createClient();
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const input = cleanEntryInput(body);
  if (typeof input === "string") {
    return NextResponse.json({ error: input }, { status: 400 });
  }

  const row = (await hasEventColumn(supabase)) ? { ...input, event: EVENT.slug } : input;
  let { data, error } = await supabase.from("entries").insert(row).select().single();

  // If the `persons` column hasn't been added to the database yet, don't
  // lose the registration — store it without the count.
  if (error && input.persons != null && /persons/i.test(error.message)) {
    const { persons: _persons, ...rest } = row;
    ({ data, error } = await supabase.from("entries").insert(rest).select().single());
  }

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ error: "This phone number already has a guest pass" }, { status: 409 });
    }
    // Keep the submission in the logs so staff can add it by hand.
    console.error("registration insert failed", error, "submission:", JSON.stringify(input));
    return NextResponse.json(
      { error: "We couldn't save your registration just now. Please try again in a minute." },
      { status: 503 }
    );
  }

  return NextResponse.json(data, { status: 201 });
}

// Admin search. Filtering happens in Postgres — PostgREST caps responses
// at 1,000 rows, so fetching everything and filtering here would silently
// miss older registrations.
export async function GET(request: NextRequest) {
  const supabase = createClient();

  // Strip characters that have meaning inside a PostgREST or() filter.
  const q = (request.nextUrl.searchParams.get("q") ?? "").replace(/[,()"\\%*]/g, " ").trim();

  const kind = request.nextUrl.searchParams.get("kind");

  let query = supabase
    .from("entries")
    .select()
    .order("created_at", { ascending: false })
    .limit(SEARCH_LIMIT);

  if (await hasEventColumn(supabase)) query = query.eq("event", EVENT.slug);
  if (kind === "guest" || kind === "stall") query = query.eq("kind", kind);

  if (q) {
    const digits = q.replace(/[\s+\-]/g, "");
    const numberTerm = /^\d{3,}$/.test(digits) ? digits : q;
    // `*` is PostgREST's URL-safe alias for the `%` wildcard.
    query = query.or(
      [
        `name.ilike.*${q}*`,
        `email.ilike.*${q}*`,
        `number.ilike.*${numberTerm}*`,
        `stall_name.ilike.*${q}*`,
        `child_name.ilike.*${q}*`,
        `child2_name.ilike.*${q}*`,
        `category.ilike.*${q}*`,
      ].join(",")
    );
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
