import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  addPlaylistItems,
  createPrivatePlaylist,
  exchangeCodeForTokens,
  fetchUserTopItems,
  searchTracks,
} from "@/lib/spotify";

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockReset();
  process.env.SPOTIFY_CLIENT_ID = "client-id";
  process.env.SPOTIFY_CLIENT_SECRET = "client-secret";
});

describe("spotify wrappers", () => {
  it("exchanges PKCE codes for tokens", async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        access_token: "token",
        token_type: "Bearer",
        expires_in: 3600,
      }),
    });

    const token = await exchangeCodeForTokens("code-123", "verifier-abc");
    const [, options] = fetchMock.mock.calls[0] ?? [];

    expect(token.access_token).toBe("token");
    expect(String(options.body)).toContain("code=code-123");
    expect(String(options.body)).toContain("code_verifier=verifier-abc");
  });

  it("maps top items into a taste fingerprint", async () => {
    fetchMock
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          items: [{ id: "artist-1", name: "Artist One", genres: ["alt-pop"] }],
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          items: [{ id: "track-1", artists: [{ id: "artist-2", name: "Artist Two" }] }],
        }),
      });

    const fingerprint = await fetchUserTopItems("user-token");
    expect(fingerprint.artistNames).toEqual(expect.arrayContaining(["artist one", "artist two"]));
    expect(fingerprint.genres).toContain("alt-pop");
  });

  it("searches tracks with the right market", async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        tracks: { items: [] },
      }),
    });

    await searchTracks("late night", "hindi", "app-token");
    const [url] = fetchMock.mock.calls[0] ?? [];

    expect(String(url)).toContain("market=IN");
    expect(String(url)).toContain("type=track");
  });

  it("creates playlists and appends items", async () => {
    fetchMock
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: "playlist-1", external_urls: { spotify: "https://open.spotify.com/playlist/1" } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ snapshot_id: "snapshot-1" }),
      });

    const playlist = await createPrivatePlaylist("user-token", "Name", "Description");
    const snapshot = await addPlaylistItems("user-token", playlist.id, ["spotify:track:1"]);

    expect(playlist.id).toBe("playlist-1");
    expect(snapshot.snapshot_id).toBe("snapshot-1");
  });
});


