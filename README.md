# Emotional Checkout

A cashier-style mood recommender built with Next.js. Users answer five mood questions, pick either English or Hindi, and receive a printed 10-song receipt made from curated mainstream tracks.

## What it does

- Landing page styled like a register monitor and receipt printer
- Light and dark theme toggle with persisted preference
- Five-question mood model for `Happy`, `Sad`, `Excited`, `Exhausted`, and `Chill`
- Language selector limited to `English` and `Hindi`
- Surprise mode that skips the questionnaire and prints 10 random songs from the selected language shelf
- Receipt-first result flow with cover art beside every song
- Optional Spotify catalog enrichment for stronger album art and direct track matches
- Fully usable without Spotify credentials or user login

## Tech stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Curated song library plus optional Spotify app-level catalog search
- Vitest test files and Playwright specs included in the repo

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Optional: copy the environment template if you want the app to try Spotify catalog matches for richer art and links:

```bash
cp .env.example .env.local
```

3. Start the app:

```bash
npm run dev
```

4. Open [http://127.0.0.1:3000](http://127.0.0.1:3000)

## Environment variables

See [.env.example](./.env.example).

Optional only:

- `SPOTIFY_CLIENT_ID`
- `SPOTIFY_CLIENT_SECRET`

If these are missing, the app still works fully. It simply uses the built-in curated library plus generated cover sleeves.

## Scripts

- `npm run dev`: start the local app
- `npm run build`: create a production build
- `npm run start`: serve the production build
- `npm run lint`: run ESLint
- `npm run test`: run Vitest
- `npm run test:e2e`: run Playwright

## Project structure

- `src/app`: routes and API handlers
- `src/components`: UI shell, providers, printer, landing, quiz, and receipt experiences
- `src/lib`: mood logic, curated catalog, Spotify catalog helpers, and recommendation engine
- `docs/spotify-setup.md`: optional Spotify app setup for catalog enrichment
- `docs/recommendation-engine.md`: questionnaire rationale and curated selection logic
- `tests`: unit, contract, component, and e2e specs

## Verification notes

- `npm run lint` passes.
- `npm run build` passes.
- The Vitest suite is present, but in this desktop sandbox Vitest itself fails before execution because Vite's config loader hits a Windows `spawn EPERM` issue while starting. The test files remain in place for a normal local environment.

## UX summary

- `/`: cashier landing scene with the witty greeting and two entry points
- `/quiz`: questionnaire or surprise mode, no login required, printer preview
- `/receipt`: full-page expanded receipt with track list and album covers

## Spotify note

This version does not ask users to connect their own Spotify accounts. If you add Spotify app credentials, the server will try to match the curated picks against Spotify's public catalog to improve cover art and outbound track links.
