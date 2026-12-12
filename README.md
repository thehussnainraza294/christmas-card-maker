# Christmas Card Maker

Write a personal Christmas message with AI and download it as a ready-to-share card.

**Live demo:** https://christmas-card-maker-two.vercel.app/

![Christmas Card Maker preview](docs/preview.png)

## What it does

1. Enter your name, their name, who they are to you and the tone you want.
2. AI (Google Gemini) writes a short, personal English message. You can edit it.
3. The card is drawn in your browser. Pick one of 6 designs.
4. Download the card as a PNG and the message as a text file.

## Card designs

Orange Night, Classic Red, Snow Blue, Santa Sleigh, Snowy Night, Forest Gold.

## Free-use limit

Each person gets **2 AI messages**. The limit is tracked in Supabase using a hash of the IP address plus a cookie, so refreshing or clearing the browser does not reset it. A daily global cap protects the AI quota. If the AI call fails, the try is given back.

## Tech stack

- Next.js 14 (App Router) and React 18
- Google Gemini API (`gemini-2.5-flash`) for the message
- Supabase (Postgres) for usage limits
- HTML Canvas API for drawing the card (1080 x 1350 PNG)
- Vercel for hosting

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in your keys
npm run dev
```

Open http://localhost:3000. Without keys the app still runs in demo mode with a sample message and an in-memory limit.

## Environment variables

| Name | Purpose |
|------|---------|
| `GEMINI_API_KEY` | Google Gemini key for the message |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase secret key (server only, never expose it) |
| `MAX_GENERATIONS` | AI messages per person (default 2) |
| `LIMIT_WINDOW_DAYS` | Days before the limit resets (default 30) |
| `DAILY_CAP` | Total AI messages per day for all users (default 300) |

## Deploy

1. Run `supabase.sql` once in the Supabase SQL Editor.
2. Push the repo to GitHub and import it in Vercel.
3. Add the environment variables above in Vercel and deploy.

## Project structure

```
app/page.js              UI (form, preview, downloads)
app/api/generate/route.js  AI message + limit check
app/api/usage/route.js     remaining tries
lib/card.js              canvas card designs
lib/limit.js             Supabase usage limiter
lib/clean.js             input cleaning
supabase.sql             tables and functions
```

## Notes

- The secret key stays on the server only. Never prefix it with `NEXT_PUBLIC`.
- User input is length-limited, treated as plain text in the prompt, and links are stripped from the AI reply.

Built by [Hussnain Raza](https://hussnainraza-ai.netlify.app/).
