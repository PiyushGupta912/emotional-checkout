import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/spotify", () => ({
  getClientCredentialsToken: vi.fn().mockResolvedValue(null),
  searchTracks: vi.fn().mockResolvedValue([]),
  toCandidateTrack: vi.fn(),
}));

import { buildReceiptResult } from "@/lib/recommendations";
import { searchTracks } from "@/lib/spotify";

const mockSearchTracks = vi.mocked(searchTracks);

describe("buildReceiptResult", () => {
  beforeEach(() => {
    mockSearchTracks.mockClear();
  });

  it("returns ten unique tracks and caps selections at two per artist", async () => {
    const result = await buildReceiptResult({
      answers: {
        brightness: 4,
        energy: 3,
        stimulation: 3,
        social: 3,
        clarity: 4,
        language: "english",
      },
      surprise: false,
    });

    expect(result.tracks).toHaveLength(10);
    expect(new Set(result.tracks.map((track) => track.id)).size).toBe(10);

    const artistCounts = result.tracks.reduce<Record<string, number>>((accumulator, track) => {
      const artist = track.artists[0];
      accumulator[artist] = (accumulator[artist] ?? 0) + 1;
      return accumulator;
    }, {});

    expect(Math.max(...Object.values(artistCounts))).toBeLessThanOrEqual(2);
    expect(result.spotifyLinked).toBe(false);
    expect(result.playlistEligible).toBe(false);
    expect(result.meta.generatedWith).toBe("curated-library");
  });
});
