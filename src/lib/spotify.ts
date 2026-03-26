import { getLanguageMarket } from "@/lib/utils";
import type { CandidateTrack, SupportedLanguage, TasteFingerprint } from "@/lib/types";

type SpotifyImage = {
  url: string;
};

type SpotifyArtist = {
  id: string;
  name: string;
  genres?: string[];
};

type SpotifyTrack = {
  id: string;
  name: string;
  uri: string;
  duration_ms: number;
  preview_url: string | null;
  external_urls: { spotify: string };
  artists: SpotifyArtist[];
  album: {
    name: string;
    images: SpotifyImage[];
    release_date?: string;
  };
};

type SpotifySearchResponse = {
  tracks: {
    items: SpotifyTrack[];
  };
};

type SpotifyTopArtistsResponse = {
  items: SpotifyArtist[];
};

type SpotifyTopTracksResponse = {
  items: SpotifyTrack[];
};

type SpotifyTokenResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string;
  scope?: string;
};

let appTokenCache:
  | {
      accessToken: string;
      expiresAt: number;
    }
  | null = null;

async function spotifyRequest<T>(
  url: string,
  options: RequestInit,
) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Spotify request failed (${response.status}): ${text}`);
  }

  return (await response.json()) as T;
}

export async function getClientCredentialsToken() {
  if (!process.env.SPOTIFY_CLIENT_ID || !process.env.SPOTIFY_CLIENT_SECRET) {
    return null;
  }

  if (appTokenCache && appTokenCache.expiresAt > Date.now() + 60_000) {
    return appTokenCache.accessToken;
  }

  const body = new URLSearchParams({
    grant_type: "client_credentials",
  });

  const basic = Buffer.from(
    `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`,
  ).toString("base64");

  const response = await spotifyRequest<SpotifyTokenResponse>(
    "https://accounts.spotify.com/api/token",
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    },
  );

  appTokenCache = {
    accessToken: response.access_token,
    expiresAt: Date.now() + response.expires_in * 1000,
  };

  return response.access_token;
}

export async function exchangeCodeForTokens(code: string, codeVerifier: string) {
  const clientId = process.env.SPOTIFY_CLIENT_ID;

  if (!clientId) {
    throw new Error("Spotify client ID is missing.");
  }

  const body = new URLSearchParams({
    client_id: clientId,
    grant_type: "authorization_code",
    code,
    redirect_uri:
      process.env.SPOTIFY_REDIRECT_URI ?? "http://127.0.0.1:3000/api/spotify/callback",
    code_verifier: codeVerifier,
  });

  return spotifyRequest<SpotifyTokenResponse>("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });
}

export async function refreshUserToken(refreshToken: string) {
  const clientId = process.env.SPOTIFY_CLIENT_ID;

  if (!clientId) {
    throw new Error("Spotify client ID is missing.");
  }

  const body = new URLSearchParams({
    client_id: clientId,
    grant_type: "refresh_token",
    refresh_token: refreshToken,
  });

  return spotifyRequest<SpotifyTokenResponse>("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });
}

export async function fetchUserTopItems(accessToken: string): Promise<TasteFingerprint> {
  const [artists, tracks] = await Promise.all([
    spotifyRequest<SpotifyTopArtistsResponse>(
      "https://api.spotify.com/v1/me/top/artists?time_range=medium_term&limit=20",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    ),
    spotifyRequest<SpotifyTopTracksResponse>(
      "https://api.spotify.com/v1/me/top/tracks?time_range=medium_term&limit=20",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    ),
  ]);

  const artistNames = new Set<string>();
  const artistIds = new Set<string>();
  const genres = new Set<string>();
  const trackIds = new Set<string>();

  artists.items.forEach((artist) => {
    artistNames.add(artist.name.toLowerCase());
    artistIds.add(artist.id);
    artist.genres?.forEach((genre) => genres.add(genre.toLowerCase()));
  });

  tracks.items.forEach((track) => {
    trackIds.add(track.id);
    track.artists.forEach((artist) => {
      artistNames.add(artist.name.toLowerCase());
      artistIds.add(artist.id);
    });
  });

  return {
    artistIds: [...artistIds],
    artistNames: [...artistNames],
    genres: [...genres],
    trackIds: [...trackIds],
  };
}

export async function searchTracks(
  query: string,
  language: SupportedLanguage,
  accessToken?: string | null,
) {
  const token = accessToken ?? (await getClientCredentialsToken());

  if (!token) {
    return [];
  }

  const url = new URL("https://api.spotify.com/v1/search");
  url.searchParams.set("q", query);
  url.searchParams.set("type", "track");
  url.searchParams.set("limit", "12");
  url.searchParams.set("market", getLanguageMarket(language));

  const response = await spotifyRequest<SpotifySearchResponse>(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.tracks.items;
}

export function toCandidateTrack(
  track: SpotifyTrack,
  language: SupportedLanguage,
  seedWeight: number,
  searchSeed: string,
): CandidateTrack {
  return {
    id: track.id,
    name: track.name,
    artists: track.artists.map((artist) => artist.name),
    artistIds: track.artists.map((artist) => artist.id),
    album: track.album.name,
    imageUrl: track.album.images[0]?.url ?? null,
    previewUrl: track.preview_url,
    externalUrl: track.external_urls.spotify,
    uri: track.uri,
    durationMs: track.duration_ms,
    releaseDate: track.album.release_date ?? null,
    seedWeight,
    searchSeed,
    source: "spotify",
    languageHint: language,
  };
}

export async function createPrivatePlaylist(
  accessToken: string,
  name: string,
  description: string,
) {
  return spotifyRequest<{ id: string; external_urls: { spotify: string } }>(
    "https://api.spotify.com/v1/me/playlists",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        public: false,
        description,
      }),
    },
  );
}

export async function addPlaylistItems(
  accessToken: string,
  playlistId: string,
  uris: string[],
) {
  return spotifyRequest<{ snapshot_id: string }>(
    `https://api.spotify.com/v1/playlists/${playlistId}/items`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ uris }),
    },
  );
}


