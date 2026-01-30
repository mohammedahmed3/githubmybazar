Email system setup (Supabase + Resend)

1) Create the email logs table
- Run the SQL in `docs/email_setup.sql` in Supabase SQL editor.

2) Create an admin user
- In `public.profiles`, set `role = 'admin'` for your admin user's `id`.

3) Configure Supabase Edge Function secrets
- `RESEND_API_KEY`: Resend API key.
- `FROM_EMAIL`: Verified Resend sender, for example `no-reply@yourdomain.com`.
- `SITE_URL`: Frontend URL, for example `https://your-app.vercel.app`.
- `SUPABASE_URL`: Your Supabase project URL (provided by Supabase automatically in functions).
- `SERVICE_ROLE_KEY`: Service role key for logging emails.

4) Deploy the function
- Name: `send-confirmation`
- File: `supabase/functions/send-confirmation/index.ts`

5) Enable signup confirmation emails
- The app calls the function after signup to send a confirmation email.
- You can adjust the template in `supabase/functions/send-confirmation/index.ts`.

Frontend Supabase config (Vite)
- Create `frontend/.env.local` with:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_KEY` (publishable/anon key)

Admin email management
- The Admin Dashboard includes an "Email Logs" tab for admins only.
- It reads from `public.email_logs` and can trigger resends.
