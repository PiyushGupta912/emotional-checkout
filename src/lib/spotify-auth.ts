import { createHash, randomBytes } from "node:crypto";

import {
  SPOTIFY_LOGIN_COOKIE,
  SPOTIFY_SESSION_COOKIE,
} from "@/lib/constants";
import { clearCookie, getEncryptedCookie, setEncryptedCookie } from "@/lib/session";
import type { SpotifyLoginPayload, SpotifyTokenPayload } from "@/lib/types";

function toBase64Url(buffer: Buffer) {
  return buffer
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export function getSpotifyRedirectUri() {
  return (
    process.env.SPOTIFY_REDIRECT_URI ??
    `${process.env.NEXT_PUBLIC_APP_URL ?? "http://127.0.0.1:3000"}/api/spotify/callback`
  );
}

export function getSpotifyScopes() {
  return "user-top-read playlist-modify-private";
}

export function hasSpotifyClientCredentials() {
  return Boolean(process.env.SPOTIFY_CLIENT_ID && process.env.SPOTIFY_CLIENT_SECRET);
}

export async function beginSpotifyLogin(returnTo = "/quiz") {
  const clientId = process.env.SPOTIFY_CLIENT_ID;

  if (!clientId) {
    throw new Error("Spotify client ID is missing.");
  }

  const codeVerifier = toBase64Url(randomBytes(48));
  const state = toBase64Url(randomBytes(24));
  const challenge = toBase64Url(
    createHash("sha256").update(codeVerifier).digest(),
  );

  const payload: SpotifyLoginPayload = {
    codeVerifier,
    state,
    returnTo,
  };

  await setEncryptedCookie(SPOTIFY_LOGIN_COOKIE, payload, 60 * 10);

  const authorizationUrl = new URL("https://accounts.spotify.com/authorize");
  authorizationUrl.searchParams.set("client_id", clientId);
  authorizationUrl.searchParams.set("response_type", "code");
  authorizationUrl.searchParams.set("redirect_uri", getSpotifyRedirectUri());
  authorizationUrl.searchParams.set("scope", getSpotifyScopes());
  authorizationUrl.searchParams.set("state", state);
  authorizationUrl.searchParams.set("code_challenge_method", "S256");
  authorizationUrl.searchParams.set("code_challenge", challenge);

  return authorizationUrl.toString();
}

export async function getSpotifyLoginState() {
  return getEncryptedCookie<SpotifyLoginPayload>(SPOTIFY_LOGIN_COOKIE);
}

export async function saveSpotifySession(payload: SpotifyTokenPayload) {
  await setEncryptedCookie(SPOTIFY_SESSION_COOKIE, payload, 60 * 60 * 24 * 30);
}

export async function getSpotifySession() {
  return getEncryptedCookie<SpotifyTokenPayload>(SPOTIFY_SESSION_COOKIE);
}

export async function clearSpotifyAuthCookies() {
  await clearCookie(SPOTIFY_LOGIN_COOKIE);
  await clearCookie(SPOTIFY_SESSION_COOKIE);
}


