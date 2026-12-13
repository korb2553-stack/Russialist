# RUSSIA LIST — Full Admin CMS

Next.js 14 + Supabase + Vercel directory website. Public visitors can browse `/` without an account. Administrators sign in at `/admin`.

## Admin features
- Form-based website settings: site name, tagline, homepage title/description and footer.
- Member management: create, edit and delete members; category, title, avatar URL, Discord ID and multiple social links.
- Category/position management: create, edit, delete and set display order.
- Theme controls: background/surface/text/muted/accent colors, 2–5 color gradient, gradient angle, glow, separate heading/body font selection.
- Media settings: logo, banner and background image URLs, plus direct upload from iPhone/desktop to Supabase Storage (PNG/JPG/WEBP/GIF, max 8 MB).
- Music link settings and display toggles/columns.
- Optional advanced JSON editor.
- All edits save to `site_content` through a server-only service-role client. Public visitors cannot write to the database.

## 1. Supabase SQL
Open Supabase → SQL Editor → New query. Run the full contents of `supabase/schema.sql`.

This creates `public.site_content` and the public-read storage bucket `russia-assets`. The bucket accepts PNG/JPG/WEBP/GIF up to 8 MB. Upload requests are authenticated by the admin session and performed server-side.

If you already created `site_content` using an earlier SQL snippet, running this schema again is safe. It will not overwrite existing content.

## 2. Vercel environment variables
Set these in Project Settings → Environment Variables for Production, Preview and Development as needed:
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase publishable/anon key (kept for compatibility; current DB operations run server-side)
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service-role/secret key. Server-side only; never expose with a `NEXT_PUBLIC_` prefix.
- `ADMIN_PASSWORD` — choose a new, unique, strong admin password. Do not reuse a password posted in chat.
- `SESSION_SECRET` — random secret of at least 32 characters, different from the admin password.

After changing environment variables, redeploy the Vercel project.

## 3. Deploy
Upload this project folder to a private GitHub repository and import it into Vercel, or use Vercel's supported source upload workflow. Framework preset: Next.js. Root Directory: `russia-list` only if importing the parent folder; if importing the project folder itself, leave root as `./`.

Build command: `npm run build`. Install command: `npm install`.

## 4. Use the site
- Public site: `/`
- Admin login: `/admin`
- Sign in with `ADMIN_PASSWORD`.
- Choose a section from the left navigation, edit using buttons/forms, then press **บันทึกและเผยแพร่**.
- Add member/category first if the directory is empty.

## Notes
- Existing empty categories are presented with the starter categories in the public site and admin editor. Save once in admin to persist them.
- Upload requires the `russia-assets` bucket from the SQL above. If upload reports Bucket not found, rerun the schema SQL.
- The music section currently saves and displays a YouTube link; it is not a full embedded player with playback controls.
- The font choices are CSS font-family names. Prompt is loaded by default; for non-system fonts, add the relevant Google Fonts import if required.
- Use a strong unique admin password and rotate any credential that has been shared in a chat.
