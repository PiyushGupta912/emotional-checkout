# Recommendation Engine

## Overview

The app is questionnaire-first and curated-first. Mood plus language determine the recommendation lane, and the result is assembled from a library of recognizable English and Hindi songs.

## Questionnaire model

The five questions map directly onto five affect axes:

- `brightness` -> valence
- `energy` -> arousal
- `stimulation` -> stimulation need
- `social` -> social energy
- `clarity` -> mental clarity

The app classifies the final mood using weighted centroids plus the tie-break rules from the product plan:

- If energy `<= 2` and clarity `<= 2`, force `Exhausted`
- If valence `<= 2` and energy `<= 3`, bias `Sad`
- If valence `>= 4` and energy `>= 4`, bias `Excited`
- Otherwise choose the nearest centroid

## Supported moods

- `Happy`
- `Sad`
- `Excited`
- `Exhausted`
- `Chill`

## Supported languages

- `English`
- `Hindi`

## Curated shelf strategy

`src/lib/catalog.ts` contains a local `language x mood` library.

Each shelf is built from mainstream, familiar songs rather than synthetic placeholders. The goal is to make the printed receipt feel organic and culturally recognizable.

Examples of the curation direction:

- English: hip-hop, R&B, pop crossover, and familiar slow-burn tracks
- Hindi: Bollywood, indie, and Coke Studio-adjacent staples

## Candidate gathering

`buildReceiptResult` does the following:

1. Derives the mood profile from the five answers.
2. Pulls the matching curated shelf for the selected language and mood.
3. In surprise mode, shuffles the whole language library and then trims it back down.
4. Optionally asks Spotify's catalog search for stronger artwork and exact track matches.
5. Falls back to the built-in curated track object when Spotify catalog lookup is unavailable.

## Ranking logic

Each candidate receives a score made from:

- mood-language relevance
- freshness and randomness
- artist diversity

The selector then:

- removes duplicate track IDs
- limits selection to at most 2 tracks per primary artist
- returns up to 10 distinct songs

## Surprise mode

Surprise mode bypasses mood-specific shelves after language selection and samples from the full English or Hindi library instead.

## Cover art behavior

When Spotify catalog lookup finds a solid match, the receipt uses the matched album art.

When it does not, the app generates a small custom cover sleeve so every line item still feels visually alive.
