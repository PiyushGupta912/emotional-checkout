# Emotional Checkout

A cashier-style mood recommender built with Next.js. Users answer five mood questions, pick either English or Hindi, and receive a printed 10-song receipt made from curated mainstream tracks.

## Live site

Once GitHub Pages finishes deploying, the project site will be available at:

- [PiyushGupta912.github.io/emotional-checkout](https://PiyushGupta912.github.io/emotional-checkout)

## What it does

- Landing page styled like a register monitor and receipt printer
- Light and dark theme toggle with persisted preference
- Five-question mood model for `Happy`, `Sad`, `Excited`, `Exhausted`, and `Chill`
- Language selector limited to `English` and `Hindi`
- Surprise mode that skips the questionnaire and prints 10 random songs from the selected language shelf
- Receipt-first result flow with cover art beside every song
- Fully static and GitHub Pages friendly
- No login, no backend, and no deployment secrets required

## Tech stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Curated song library with client-side recommendation logic
- Vitest test files and Playwright specs included in the repo

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

3. Open [http://127.0.0.1:3000](http://127.0.0.1:3000)

## GitHub Pages deployment

This repo includes [deploy-pages.yml](./.github/workflows/deploy-pages.yml).

On every push to `main`, GitHub Actions will:

- install dependencies
- lint the app
- build a static export with the project-site base path
- deploy the `out` folder to GitHub Pages

## Scripts

- `npm run dev`: start the local app
- `npm run build`: create the static production export in `out`
- `npm run start`: serve the production build
- `npm run lint`: run ESLint
- `npm run test`: run Vitest
- `npm run test:e2e`: run Playwright

## Project structure

- `src/app`: routes and layout
- `src/components`: UI shell, providers, printer, landing, quiz, and receipt experiences
- `src/lib`: mood logic, curated catalog, and recommendation engine
- `docs/recommendation-engine.md`: questionnaire rationale and curated selection logic
- `docs/spotify-setup.md`: legacy note from the earlier prototype phase
- `tests`: unit, contract, component, and e2e specs

## Verification notes

- `npm run lint` passes.
- `npm run build` passes.
- `npm run test` passes.
- `npm run test:e2e` passes.

## UX summary

- `/`: cashier landing scene with the witty greeting and two entry points
- `/quiz`: questionnaire or surprise mode, no login required, printer preview
- `/receipt`: full-page expanded receipt with track list and album covers
