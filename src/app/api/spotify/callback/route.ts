import { NextResponse } from "next/server";

import {
  clearSpotifyAuthCookies,
  getSpotifyLoginState,
  saveSpotifySession,
} from "@/lib/spotify-auth";
import { exchangeCodeForTokens } from "@/lib/spotify";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const error = url.searchParams.get("error");
  const loginState = await getSpotifyLoginState();
  const fallbackRedirect = new URL("/quiz?auth_error=spotify-login-failed", request.url);

  if (error) {
    await clearSpotifyAuthCookies();
    fallbackRedirect.searchParams.set("auth_error", error);
    return NextResponse.redirect(fallbackRedirect);
  }

  if (!code || !state || !loginState || state !== loginState.state) {
    await clearSpotifyAuthCookies();
    return NextResponse.redirect(fallbackRedirect);
  }

  try {
    const token = await exchangeCodeForTokens(code, loginState.codeVerifier);
    await saveSpotifySession({
      accessToken: token.access_token,
      refreshToken: token.refresh_token,
      expiresAt: Date.now() + token.expires_in * 1000,
      tokenType: token.token_type,
      scope: token.scope ?? "",
    });

    const redirectUrl = new URL(loginState.returnTo, request.url);
    redirectUrl.searchParams.set("spotify", "connected");
    return NextResponse.redirect(redirectUrl);
  } catch {
    await clearSpotifyAuthCookies();
    return NextResponse.redirect(fallbackRedirect);
  }
}


