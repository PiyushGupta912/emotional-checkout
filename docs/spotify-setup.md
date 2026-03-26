# Spotify Setup

Spotify is optional in this version of the project.

The website no longer asks the user to log into their own Spotify account, so you do not need redirect URIs, PKCE setup, or playlist scopes just to run it locally.

## What Spotify is used for now

If you add Spotify app credentials, the server can try to match each curated track against Spotify's public catalog so the receipt can show stronger album art and open more precise Spotify links.

If you skip this setup, the app still works fully and falls back to generated cover sleeves plus Spotify search links.

## 1. Create the app

1. Go to the Spotify Developer Dashboard.
2. Create a new app for this project.
3. Copy the client ID and client secret into `.env.local`.

## 2. Required environment variables

Add these to `.env.local`:

```bash
SPOTIFY_CLIENT_ID=...
SPOTIFY_CLIENT_SECRET=...
```

## 3. Local behavior without Spotify config

If `SPOTIFY_CLIENT_ID` or `SPOTIFY_CLIENT_SECRET` is missing:

- recommendations still work
- the curated library still returns 10 songs
- cover art falls back to generated sleeves
- outbound links fall back to Spotify search URLs

## 4. Why this works locally

Because the app only uses Spotify's app-level client credentials flow for catalog lookup, it does not need the user to authorize against a localhost callback URL.

## 5. Prototype note

This remains a portfolio-grade prototype. Catalog results can vary as Spotify changes search behavior, metadata, or platform limits over time.
