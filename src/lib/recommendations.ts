import { MOOD_COPY } from "@/lib/constants";
import { getCuratedTrackSeeds } from "@/lib/catalog";
import { deriveMoodProfile } from "@/lib/mood";
import { getClientCredentialsToken, searchTracks, toCandidateTrack } from "@/lib/spotify";
import { hashToUnitInterval } from "@/lib/utils";
import type {
  CandidateTrack,
  RecommendationRequest,
  ReceiptResult,
  ReceiptTrack,
  SupportedLanguage,
} from "@/lib/types";

function buildSpotifySearchUrl(name: string, artist: string) {
  return `https://open.spotify.com/search/${encodeURIComponent(`${name} ${artist}`)}`;
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function createFallbackCover(title: string, artist: string, album: string) {
  const hue = Math.round(hashToUnitInterval(`${title}-${artist}`) * 360);
  const safeAlbum = escapeXml(album);
  const safeArtist = escapeXml(artist);
  const safeMonogram = escapeXml(title.slice(0, 2).toUpperCase());
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="hsl(${hue}, 78%, 68%)" />
          <stop offset="100%" stop-color="hsl(${(hue + 48) % 360}, 72%, 46%)" />
        </linearGradient>
      </defs>
      <rect width="160" height="160" rx="28" fill="url(#g)" />
      <rect x="16" y="16" width="128" height="128" rx="22" fill="rgba(15,15,15,0.14)" />
      <text x="18" y="36" font-family="Arial, sans-serif" font-size="11" fill="rgba(255,255,255,0.82)">${safeAlbum}</text>
      <text x="18" y="118" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="white">${safeMonogram}</text>
      <text x="18" y="138" font-family="Arial, sans-serif" font-size="12" fill="rgba(255,255,255,0.9)">${safeArtist}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function buildCuratedCandidate(
  seed: {
    key: string;
    name: string;
    artists: string[];
    album: string;
    year: string;
    weight: number;
  },
  language: SupportedLanguage,
): CandidateTrack {
  return {
    id: `curated-${language}-${seed.key}`,
    name: seed.name,
    artists: seed.artists,
    artistIds: seed.artists.map((artist) => `curated-${artist.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`),
    album: seed.album,
    imageUrl: createFallbackCover(seed.name, seed.artists[0] ?? "Various", seed.album),
    previewUrl: null,
    externalUrl: buildSpotifySearchUrl(seed.name, seed.artists[0] ?? seed.album),
    uri: `curated:${language}:${seed.key}`,
    durationMs: 180_000,
    releaseDate: `${seed.year}-01-01`,
    seedWeight: seed.weight,
    searchSeed: `${seed.name} ${seed.artists.join(" ")}`,
    source: "curated",
    languageHint: language,
  };
}

function parseReleaseYear(value: string | null) {
  if (!value) {
    return 2018;
  }

  const year = Number.parseInt(value.slice(0, 4), 10);
  return Number.isNaN(year) ? 2018 : year;
}

function normalizeFreshness(track: CandidateTrack) {
  const year = parseReleaseYear(track.releaseDate);
  const normalizedYear = Math.min(1, Math.max(0, (year - 2000) / 25));
  const randomLift = hashToUnitInterval(track.id);
  return normalizedYear * 0.45 + randomLift * 0.55;
}

function scoreCandidate(track: CandidateTrack, artistSeenCount: number) {
  const moodLanguage = Math.min(1, Math.max(0.2, track.seedWeight));
  const freshnessRandomness = normalizeFreshness(track);
  const artistDiversity = artistSeenCount === 0 ? 1 : artistSeenCount === 1 ? 0.45 : 0;
  const total = moodLanguage * 0.72 + freshnessRandomness * 0.16 + artistDiversity * 0.12;

  return {
    total,
    moodLanguage,
    tasteAffinity: 0,
    freshnessRandomness,
    artistDiversity,
  };
}

function dedupeAndSelect(candidates: CandidateTrack[]) {
  const unique = new Map<string, CandidateTrack>();

  candidates.forEach((candidate) => {
    if (!unique.has(candidate.id)) {
      unique.set(candidate.id, candidate);
    }
  });

  const artistCounts = new Map<string, number>();
  const selected: ReceiptTrack[] = [];
  const pool = [...unique.values()];

  while (pool.length > 0 && selected.length < 10) {
    const ranked = pool
      .map((candidate) => {
        const primaryArtist = candidate.artists[0]?.toLowerCase() ?? candidate.id;
        const artistSeenCount = artistCounts.get(primaryArtist) ?? 0;
        return {
          candidate,
          scoreBreakdown: scoreCandidate(candidate, artistSeenCount),
        };
      })
      .sort((left, right) => right.scoreBreakdown.total - left.scoreBreakdown.total);

    const next = ranked.find(({ candidate }) => {
      const primaryArtist = candidate.artists[0]?.toLowerCase() ?? candidate.id;
      return (artistCounts.get(primaryArtist) ?? 0) < 2;
    });

    if (!next) {
      break;
    }

    const primaryArtist = next.candidate.artists[0]?.toLowerCase() ?? next.candidate.id;
    artistCounts.set(primaryArtist, (artistCounts.get(primaryArtist) ?? 0) + 1);
    selected.push({
      ...next.candidate,
      scoreBreakdown: next.scoreBreakdown,
    });

    const index = pool.findIndex((candidate) => candidate.id === next.candidate.id);
    pool.splice(index, 1);
  }

  return selected;
}

async function enrichWithSpotifyCatalog(
  seed: {
    key: string;
    name: string;
    artists: string[];
    album: string;
    year: string;
    weight: number;
  },
  language: SupportedLanguage,
  appToken: string | null,
) {
  const fallback = buildCuratedCandidate(seed, language);

  if (!appToken) {
    return fallback;
  }

  try {
    const query = `track:"${seed.name}" artist:"${seed.artists[0]}"`;
    const results = await searchTracks(query, language, appToken);
    const match = results.find(
      (track) =>
        track.name.toLowerCase().includes(seed.name.toLowerCase()) &&
        track.artists.some((artist) =>
          seed.artists.some((seedArtist) =>
            artist.name.toLowerCase().includes(seedArtist.toLowerCase()),
          ),
        ),
    );

    if (!match) {
      return fallback;
    }

    return {
      ...toCandidateTrack(match, language, seed.weight, query),
      source: "spotify" as const,
    };
  } catch {
    return fallback;
  }
}

export async function buildReceiptResult(
  request: RecommendationRequest,
): Promise<ReceiptResult> {
  const mood = deriveMoodProfile(request.answers);
  const language = request.answers.language;
  const createdAt = new Date().toISOString();
  const seeds = getCuratedTrackSeeds(language, mood.mood, request.surprise);
  const appToken = await getClientCredentialsToken();
  const candidates = await Promise.all(
    seeds.map((seed) => enrichWithSpotifyCatalog(seed, language, appToken)),
  );
  const selected = dedupeAndSelect(candidates).slice(0, 10);
  const copy = MOOD_COPY[mood.mood];

  return {
    createdAt,
    language,
    surprise: request.surprise,
    spotifyLinked: false,
    playlistEligible: false,
    mood,
    tracks: selected,
    printerCopy: {
      header: copy.title,
      subheader: copy.kicker,
      footer: copy.footer,
    },
    meta: {
      generatedWith: appToken ? "spotify-catalog" : "curated-library",
    },
  };
}
