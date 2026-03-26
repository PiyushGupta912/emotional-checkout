import { LANGUAGE_OPTIONS, MOOD_LABELS } from "@/lib/constants";
import type { ReceiptLine, ReceiptResult, SupportedLanguage } from "@/lib/types";

export function formatMood(mood: keyof typeof MOOD_LABELS) {
  return MOOD_LABELS[mood];
}

export function formatLanguage(language: SupportedLanguage) {
  return LANGUAGE_OPTIONS.find((option) => option.value === language)?.label ?? "Any";
}

export function hashToUnitInterval(seed: string) {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(index);
    hash |= 0;
  }

  return Math.abs(hash % 1000) / 1000;
}

export function toTitleCase(value: string) {
  return value
    .split(/[\s-]+/)
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(" ");
}

export function buildReceiptPreviewLines(result: ReceiptResult): ReceiptLine[] {
  return [
    { label: "mood", value: formatMood(result.mood.mood) },
    { label: "language", value: formatLanguage(result.language) },
    ...result.tracks.slice(0, 6).map((track, index) => ({
      label: `${String(index + 1).padStart(2, "0")}. ${track.name}`,
      value: track.artists[0],
      accent: index === 0,
    })),
  ];
}

export function formatDuration(durationMs: number | null) {
  if (!durationMs) {
    return "--:--";
  }

  const minutes = Math.floor(durationMs / 60_000);
  const seconds = Math.floor((durationMs % 60_000) / 1000);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function getLanguageMarket(language: SupportedLanguage) {
  return LANGUAGE_OPTIONS.find((option) => option.value === language)?.market ?? "US";
}

export function getLanguageLocale(language: SupportedLanguage) {
  return LANGUAGE_OPTIONS.find((option) => option.value === language)?.locale ?? "en-US";
}

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}


