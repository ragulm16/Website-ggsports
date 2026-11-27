# Gada Grime Sports

A responsive Next.js website and owner dashboard for Gada Grime Sports. The site uses Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase Auth, PostgreSQL and Storage.

## Local setup

1. Install Node.js 20.9 or later.
2. Copy `.env.example` to `.env.local` and enter the Supabase project URL, anon key, service role key, WhatsApp number and site URL.
3. In the Supabase SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql).
4. In Supabase Authentication, create the owner's user account. Copy that user's UUID from the Auth users list, then grant dashboard access in the SQL Editor:

   ```sql
   insert into public.admin_users (user_id) values ('OWNER_AUTH_USER_UUID');
   ```

5. Install dependencies and start the site:

   ```sh
   npm install
   npm run dev
   ```

Open <http://localhost:3000>. The owner dashboard is at <http://localhost:3000/admin>.

The reference-matched homepage shows sample content when Supabase is not connected. Once Supabase is connected, published database content drives the customer pages and an empty database shows empty states. Content can be managed under Events, Academy classes, Schedules, Play arena, Shop and Services. Images can be uploaded in the dashboard to the public `ggsports-media` Storage bucket.

## Environment variables

| Variable | Where it is used | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser and server | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser and server | Supabase publishable key; database RLS limits it to published content. The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` name is also accepted. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Supabase secret/service role key for admin checks, content mutations, uploads and availability holds. Never prefix this with `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Browser | WhatsApp number in international format, digits only, e.g. `919876543210` |
| `NEXT_PUBLIC_SITE_URL` | Deployment configuration | Canonical app URL, e.g. `https://your-site.vercel.app` |

## Supabase security and booking behavior

- Public database reads are limited by RLS to `published` content. The service key is only referenced in server modules and API routes.
- Admin users must sign in through Supabase Auth and have a matching row in `admin_users`. The dashboard does not allow public account registration.
- Content mutations and media uploads are checked server-side against `admin_users`; slugs, content lengths, JSON data and upload types/sizes are validated.
- A play arena enquiry first requests a short availability hold using the `reserve_ground_slot` database function. A PostgreSQL unique index prevents overlapping active requests for a ground/date/time. Holds expire after 15 minutes. Only the ground and slot are stored for the hold; customer details go to WhatsApp. No payment is collected.
- The dashboard login authenticates through Supabase Auth. Set strong owner passwords and enable MFA in Supabase Auth for accounts with admin access.

## GitHub and Vercel

1. Commit the project to GitHub. `.env*` files are ignored; do not commit real credentials.
2. Import the repository into Vercel and add the five environment variables above in Project Settings for Preview and Production.
3. Deploy using the default Next.js build settings (`npm run build`). Set `NEXT_PUBLIC_SITE_URL` to the production domain and redeploy after changing environment variables.
4. Run `supabase/schema.sql` once against the production Supabase project and add the owner's Auth UUID to `admin_users`.

Vercel's free tier is suitable for an initial site. Supabase quotas, image storage and Auth limits are governed by the selected Supabase plan.

## Updating brand details

The supplied reference logo is recreated as a lightweight inline GG mark and wordmark in `components/brand.tsx`. Replace the inline SVG there if a separate vector logo file becomes available. The contact details follow the supplied design reference (Vellore, Tamil Nadu; info@gbsports.in) and can be updated in `app/[section]/page.tsx` and `components/split-home.tsx`.
