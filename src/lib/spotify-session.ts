import { clearSpotifyAuthCookies, getSpotifySession, saveSpotifySession } from "@/lib/spotify-auth";
import { refreshUserToken } from "@/lib/spotify";

export async function getValidSpotifyAccessToken() {
  const session = await getSpotifySession();

  if (!session) {
    return null;
  }

  if (session.expiresAt > Date.now() + 60_000) {
    return session.accessToken;
  }

  if (!session.refreshToken) {
    await clearSpotifyAuthCookies();
    return null;
  }

  try {
    const refreshed = await refreshUserToken(session.refreshToken);
    await saveSpotifySession({
      accessToken: refreshed.access_token,
      refreshToken: refreshed.refresh_token ?? session.refreshToken,
      expiresAt: Date.now() + refreshed.expires_in * 1000,
      tokenType: refreshed.token_type,
      scope: refreshed.scope ?? session.scope,
    });

    return refreshed.access_token;
  } catch {
    await clearSpotifyAuthCookies();
    return null;
  }
}


