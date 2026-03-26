import { NextResponse } from "next/server";

import { beginSpotifyLogin, hasSpotifyClientCredentials } from "@/lib/spotify-auth";

export async function GET(request: Request) {
  if (!hasSpotifyClientCredentials()) {
    const url = new URL("/quiz?auth_error=spotify-not-configured", request.url);
    return NextResponse.redirect(url);
  }

  const url = new URL(request.url);
  const returnTo = url.searchParams.get("returnTo") ?? "/quiz";
  const authorizationUrl = await beginSpotifyLogin(returnTo);
  return NextResponse.redirect(authorizationUrl);
}


