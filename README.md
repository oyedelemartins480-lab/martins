# martins.wmars.live

Vision site for Martins Oyedele. Next.js (static) + Tailwind v4 + motion. Dark cinematic theme.

## Deploy (about 10 minutes)
1. Push this folder to a new GitHub repo, import it in Vercel as a new project.
2. In Supabase, run `supabase/migrations/001_partner_messages.sql` (SQL editor).
3. In Vercel > Settings > Environment Variables add the values from `.env.example`
   (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `NOTIFY_TO`, `NOTIFY_FROM`). Redeploy.
   Until these exist the form shows "The form isn't connected yet."
4. In Vercel > Domains add `martins.wmars.live`, then add the CNAME it shows at your DNS host.
5. Google Search Console: add `wmars.live` as a Domain property (DNS TXT), then submit
   `https://martins.wmars.live/sitemap.xml` and request indexing.

## Things to confirm in `lib/site.ts`
- `writing`: points at the portfolio home. Change to the real writing route when it exists.
- `company`: "Follow Wmars" currently points at wmars.live.
- `email`: currently the Gmail address. Swap to your wmars.live address if you prefer.
- Hero/nav use a text name. Drop your MARS logo into `public/` and swap it in `components/Nav.tsx` when ready.

## Copy to verify before launch
"Africa has some of the world's most farmable land" is a factual claim. Add a source you trust or soften it.
