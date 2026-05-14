# Firework Watch

**Know before the bangs begin.**

A privacy-first UK web app prototype where people can anonymously post approximate firework notices so parents, families and pet owners can prepare.

## Stack

- Next.js
- React
- Tailwind CSS
- Supabase-ready schema

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` and add your Supabase details if you want to connect the database.

```bash
cp .env.example .env.local
```

## Supabase setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Paste and run `supabase/schema.sql`.
4. Add your Supabase URL and anon key to `.env.local`.

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repo into Vercel.
3. Add the environment variables from `.env.example`.
4. Deploy.

## MVP features included

- Landing page
- Anonymous notice posting
- Approximate locations only
- Postcode/area search
- Radius and noise filters
- Privacy and trust messaging
- Supabase database schema

## Next production steps

- Replace sample data with Supabase reads/writes
- Add postcode geocoding
- Add fuzzy location display
- Add moderation dashboard
- Add push/email alerts
- Add Mapbox or Google Maps view
