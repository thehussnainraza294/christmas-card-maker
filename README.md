# Christmas Card Maker
AI writes a personal English message, the browser draws a card, user downloads it or emails it. Limits: 2 messages and 2 emails per person (browser + IP).

Run: `npm install`, copy `.env.example` to `.env.local`, fill keys, `npm run dev`.
Without keys it runs in demo mode (sample message, no real email).
Deploy: push to GitHub, import in Vercel, add the same env vars. Run `supabase.sql` in your Supabase SQL Editor and set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY so limits survive restarts.
