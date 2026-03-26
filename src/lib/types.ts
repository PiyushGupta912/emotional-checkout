export type MoodKey = "happy" | "sad" | "excited" | "exhausted" | "chill";

export type SupportedLanguage = "english" | "hindi";

export type QuizAxisKey =
  | "brightness"
  | "energy"
  | "stimulation"
  | "social"
  | "clarity";

export type QuizAnswers = Record<QuizAxisKey, number> & {
  language: SupportedLanguage;
};

export type MoodProfile = {
  mood: MoodKey;
  axes: {
    valence: number;
    arousal: number;
    stimulation: number;
    social: number;
    clarity: number;
  };
  centroidDistances: Record<MoodKey, number>;
  explanation: string;
};

export type TasteFingerprint = {
  artistIds: string[];
  artistNames: string[];
  genres: string[];
  trackIds: string[];
};

export type RecommendationRequest = {
  answers: QuizAnswers;
  surprise: boolean;
};

export type CandidateTrack = {
  id: string;
  name: string;
  artists: string[];
  artistIds: string[];
  album: string;
  imageUrl: string | null;
  previewUrl: string | null;
  externalUrl: string;
  uri: string;
  durationMs: number | null;
  releaseDate: string | null;
  seedWeight: number;
  searchSeed: string;
  source: "spotify" | "curated";
  languageHint: SupportedLanguage;
};

export type ReceiptTrack = CandidateTrack & {
  scoreBreakdown: {
    total: number;
    moodLanguage: number;
    tasteAffinity: number;
    freshnessRandomness: number;
    artistDiversity: number;
  };
};

export type ReceiptResult = {
  createdAt: string;
  language: SupportedLanguage;
  surprise: boolean;
  spotifyLinked: boolean;
  playlistEligible: boolean;
  mood: MoodProfile;
  tracks: ReceiptTrack[];
  printerCopy: {
    header: string;
    subheader: string;
    footer: string;
  };
  meta: {
    generatedWith: "spotify-catalog" | "curated-library";
  };
};

export type SpotifyTokenPayload = {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
  tokenType: string;
  scope: string;
};

export type SpotifyLoginPayload = {
  codeVerifier: string;
  state: string;
  returnTo: string;
};

export type ReceiptLine = {
  label: string;
  value?: string;
  accent?: boolean;
};
