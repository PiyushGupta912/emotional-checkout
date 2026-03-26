import type {
  MoodKey,
  QuizAxisKey,
  ReceiptLine,
  SupportedLanguage,
} from "@/lib/types";

export const APP_NAME = "Emotional Checkout";
export const THEME_STORAGE_KEY = "ec-theme";
export const RECEIPT_STORAGE_KEY = "ec-receipt-result";
export const SPOTIFY_SESSION_COOKIE = "ec-spotify-session";
export const SPOTIFY_LOGIN_COOKIE = "ec-spotify-login";

export const LANGUAGE_OPTIONS: Array<{
  value: SupportedLanguage;
  label: string;
  locale: string;
  market: string;
}> = [
  { value: "english", label: "English", locale: "en-US", market: "US" },
  { value: "hindi", label: "Hindi", locale: "hi-IN", market: "IN" },
];

export const QUIZ_QUESTIONS: Array<{
  key: QuizAxisKey;
  prompt: string;
  lowLabel: string;
  highLabel: string;
}> = [
  {
    key: "brightness",
    prompt: "How bright does the day feel right now?",
    lowLabel: "Heavy",
    highLabel: "Bright",
  },
  {
    key: "energy",
    prompt: "What's your energy level?",
    lowLabel: "Drained",
    highLabel: "Wired",
  },
  {
    key: "stimulation",
    prompt: "How much stimulation sounds right?",
    lowLabel: "Cocoon",
    highLabel: "Fireworks",
  },
  {
    key: "social",
    prompt: "How people-facing are you?",
    lowLabel: "Keep to myself",
    highLabel: "Text everyone",
  },
  {
    key: "clarity",
    prompt: "How sharp does your brain feel?",
    lowLabel: "Foggy",
    highLabel: "Locked in",
  },
];

export const MOOD_LABELS: Record<MoodKey, string> = {
  happy: "Happy",
  sad: "Sad",
  excited: "Excited",
  exhausted: "Exhausted",
  chill: "Chill",
};

export const MOOD_COPY: Record<
  MoodKey,
  { title: string; kicker: string; footer: string }
> = {
  happy: {
    title: "Smiles scanned successfully",
    kicker: "Your basket leans buoyant, bright, and a little sparkly.",
    footer: "Please take your joy and exit through the dance floor.",
  },
  sad: {
    title: "Tender items detected",
    kicker: "This one is softer, slower, and made for feeling things properly.",
    footer: "No rush. The receipt can sit with you a while.",
  },
  excited: {
    title: "Impulse aisle engaged",
    kicker: "The meter says momentum, movement, and maybe a dramatic hair flip.",
    footer: "Handle with rhythm. Contents may cause spontaneous pacing.",
  },
  exhausted: {
    title: "Recovery mode approved",
    kicker: "You need less fireworks, more exhale, and something kind in the speakers.",
    footer: "Please hydrate before attempting any encores.",
  },
  chill: {
    title: "Low-stakes magic added",
    kicker: "Steady pulse, warm corners, and enough groove to keep the room soft.",
    footer: "Keep this slip near candles, windows, or late-afternoon light.",
  },
};

export const DEFAULT_QUIZ_ANSWERS = {
  brightness: 3,
  energy: 3,
  stimulation: 3,
  social: 3,
  clarity: 3,
  language: "english",
} as const;

export const RECEIPT_IDLE_LINES: ReceiptLine[] = [
  { label: "lane", value: "EM-01" },
  { label: "register", value: "open" },
  { label: "subtotal", value: "curated" },
  { label: "note", value: "mainstream only, no filler", accent: true },
];
