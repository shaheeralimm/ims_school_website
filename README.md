# IMS School website

This Next.js app serves the IMS Matriculation High School website and a staff notice board. The school logos, campus photograph, and uniform poster in `public/images` match the Stitch export.

## Local development

1. Run `npm ci`.
2. Copy `.env.example` to `.env.local`. Run `npm run dev` and open `http://localhost:3000`.
3. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before creating a preview. The production build fetches the Playfair Display and Plus Jakarta Sans font files.

The public pages work without a Supabase project. The notices page displays an unavailable message when the service is unconfigured. Admissions and Contact show call, WhatsApp, email, and directions only for configured values. Use the school's approved destinations. Add approved faculty profiles to the Faculty page and link it in the navigation when the school approves publication.

## Staff notices setup

1. Use a Supabase project owned by the school or designated maintainer. Apply the migration in `supabase/migrations` using the Supabase CLI or the project's SQL Editor. Use a separate project or isolated database for preview data.
2. Set the Supabase project URL and publishable key from `.env.example`. The app uses the publishable key and staff sessions for all writes.
3. Disable public signup and anonymous sign-ins in Supabase Auth. Provision each approved staff account in Authentication → Users and confirm its email. Add that same user's UUID to the allowlist using the SQL Editor:

   ```sql
   insert into public.admins (user_id)
   values ('00000000-0000-0000-0000-000000000000')
   on conflict do nothing;
   ```

   Replace the example UUID with the approved user's real Auth UUID. To remove staff access, delete that user's row from `public.admins`.

4. Enable the Google provider and add the project callback URL shown by Supabase to the Google OAuth client. In Supabase Auth → URL Configuration, set the production Site URL and allowlist each exact app callback, including `http://localhost:3000/admin/callback` for development and the applicable Vercel preview URL.
5. Configure SMTP for staff email delivery. In the Supabase Magic Link template, point the link at the app callback using the token hash. For an invitation template using the same callback, use `type=invite`.

   ```html
   <a href="{{ .RedirectTo }}?token_hash={{ .TokenHash }}&amp;type=email">Sign in to IMS School</a>
   ```

6. Visit `/admin/login` with an approved account. Save a draft, publish it, and check Home and `/notices`. Unpublish the notice and confirm it disappears. Test with a signed-out session and a Supabase account outside the allowlist.

## Vercel preview and release

1. Link the development branch to an authorized Vercel project and set the preview environment values. Keep `SITE_INDEXABLE=false` and configure Supabase Auth for the preview callback. Check the Vercel plan and any recurring costs with the project owner.
2. Confirm the school name, location and contact details, content, and approved photos. Check navigation, calling, WhatsApp, directions, and notices on Android and iPhone. Run mobile Lighthouse on the preview.
3. Publish after school sign-off. Set the canonical HTTPS origin in `SITE_URL` and enable `SITE_INDEXABLE=true` in production to publish the sitemap and allow indexing.
4. Hand over the Vercel project, Supabase project, domain, and email delivery account to designated maintainers. If using Supabase Free, assign someone to respond to inactivity pause notices.

Staff use `/admin/login` to sign in, save a draft, and publish it when ready. Editing a published notice updates the public site. Unpublishing removes it from the public pages while preserving the draft for future edits.

For a hosting move, deploy the Next.js production build with the same environment variables and update the Supabase Auth redirect URLs. Retain the database or apply the migrations and transfer the school's data to the replacement Supabase project.
