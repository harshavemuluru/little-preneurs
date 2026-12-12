import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Server-only Supabase client. Every database call goes through the route
// handlers in app/api (or server components), so this uses the secret
// (service-role) key and the tables carry no RLS policies for the public key
// — see supabase/migrations.
//
// The key must never be exposed with a NEXT_PUBLIC_ prefix. Both the
// Supabase-on-Vercel integration's names and the original names work.
// Supabase's edge occasionally returns gateway errors (e.g. 526 for a few
// minutes on 12 Dec 2026) or drops the connection. Those requests never
// reached the database, so they are safe to repeat — including inserts.
// A plain 500 can come from the database itself after the write happened,
// so it is not retried.
const RETRY_STATUS = new Set([502, 503, 504, 520, 521, 522, 523, 524, 525, 526, 530]);
const RETRY_DELAYS_MS = [400, 1000, 2000, 3500];

const retryingFetch: typeof fetch = async (input, init) => {
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(input, init);
      if (!RETRY_STATUS.has(res.status) || attempt >= RETRY_DELAYS_MS.length) return res;
      console.warn(`supabase ${res.status}, retrying (${attempt + 1}/${RETRY_DELAYS_MS.length})`);
    } catch (err) {
      if (attempt >= RETRY_DELAYS_MS.length) throw err;
      console.warn(`supabase fetch failed, retrying (${attempt + 1}/${RETRY_DELAYS_MS.length})`, err);
    }
    await new Promise((r) => setTimeout(r, RETRY_DELAYS_MS[attempt]));
  }
};

export const createClient = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL (or SUPABASE_URL) and SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY)"
    );
  }

  return createSupabaseClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: retryingFetch },
  });
};
