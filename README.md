# Late Checkout — website, guest list and door check-in

The site at latecheckoutclub.in. Current event: **K-Fest Asia, Third Edition** (Seoulful Pop Up × Late Checkout, 26 January 2027, Akan, Hyderabad). Built with Next.js 16 (App Router) and Supabase, deployed on Vercel from `main`.

## Pages

| Route | Who | What |
| --- | --- | --- |
| `/` | Public | Late Checkout homepage (static files in `public/late-checkout`) |
| `/seoulful` | Public | K-Fest Asia: programme, tickets (BookMyShow), stall enquiries (WhatsApp) |
| `/seoulful/register` | Invited guests | Guest registration with a QR pass. Not linked from the site; share the link. `/register` leads here too |
| `/littlepreneurs` | Public | Littlepreneurs, a past event |
| `/staff/login` | Staff | Shared passcode (`ADMIN_SECRET`) |
| `/staff/verify` | Staff | Camera scanner. Each pass works once; passes from other events are refused |
| `/staff/onboard` | Staff | Register a guest or stall, or bulk-import from `.xlsx` / `.csv` (samples in `public/sample_*.csv`) |
| `/staff/admin` | Staff | Search, edit, reprint or delete (current event) |
| `/staff/guests` | Staff | Guest list per event, with **Download CSV** |

`/staff/*` and the API need the staff passcode (enforced in `proxy.ts`). The old `/littlepreneurs/verify`-style links redirect.

## Starting the next event

1. `utils/event.ts`: change `EVENT`, with a **new `slug`**, and keep the old event in `EVENTS` so its guest list stays available.
2. Add the event's page and colours (see `app/seoulful` and `.kfest` in `globals.css`) and point the redirects in `next.config.ts` at it.
3. Update the homepage feature, event cards, menu and contact section in `public/late-checkout`.

## Setup

1. **Supabase** — open the SQL editor of your Supabase project and run `supabase/setup.sql` (equivalent to running every file in `supabase/migrations` in order). It creates `public.entries` with RLS on and no policies, so the public key can't read or write it; all access goes through the server.
2. **Environment variables** (Vercel → Settings → Environment Variables, and `.env.local` for local dev — see `.env.example`):

   | Variable | Notes |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Project URL. `SUPABASE_URL` also works (the Vercel↔Supabase integration sets it) |
   | `SUPABASE_SECRET_KEY` | Service-role / secret key. `SUPABASE_SERVICE_ROLE_KEY` also works. Server-only |
   | `ADMIN_SECRET` | Staff passcode — choose a strong one |

3. Redeploy on Vercel after adding the variables.

```bash
npm install
npm run dev   # http://localhost:3000
```

## Data model

One table, `entries`, with `event` (the `EVENT.slug` it belongs to) and `kind = 'guest' | 'stall'`.

- **Visitor**: `name`, `email`, `number`. One pass per phone number, per event.
- **Stall**: `name` (parent / guardian), `email`, `number`, `stall_name`, `category`, `table_type` (`single` / `shared`), `child_name`, `child_age`, and for shared tables `child2_name`, `child2_age`. A parent can register several stalls with the same phone.
- Check-in: `checkedin`, `checked_in_at`. The scan only flips `checkedin` from `false` to `true`, so two devices scanning the same pass can't both succeed.

Phone numbers are stored in E.164 (`+919876543210`); numbers without a country code are treated as +91.
