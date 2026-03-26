import { expect, test } from "@playwright/test";

const seededReceipt = {
  createdAt: "2026-03-21T09:30:00.000Z",
  language: "english",
  surprise: false,
  spotifyLinked: false,
  playlistEligible: false,
  mood: {
    mood: "chill",
    axes: { valence: 3.6, arousal: 2.4, stimulation: 2.1, social: 2.7, clarity: 3.2 },
    centroidDistances: { happy: 1.8, sad: 2.7, excited: 3.1, exhausted: 2.5, chill: 0.3 },
    explanation: "Steady pulse, warm corners, and enough groove to keep the room soft.",
  },
  tracks: [
    {
      id: "track-1",
      name: "Passionfruit",
      artists: ["Drake"],
      artistIds: ["artist-1"],
      album: "More Life",
      imageUrl: null,
      previewUrl: null,
      externalUrl: "https://open.spotify.com/track/1",
      uri: "curated:english:passionfruit",
      durationMs: 180000,
      releaseDate: "2017-01-01",
      seedWeight: 0.95,
      searchSeed: "Passionfruit Drake",
      source: "curated",
      languageHint: "english",
      scoreBreakdown: {
        total: 0.81,
        moodLanguage: 0.9,
        tasteAffinity: 0,
        freshnessRandomness: 0.5,
        artistDiversity: 1,
      },
    },
    ...Array.from({ length: 9 }, (_, index) => ({
      id: `track-${index + 2}`,
      name: `Receipt Song ${index + 2}`,
      artists: [`Artist ${index + 2}`],
      artistIds: [`artist-${index + 2}`],
      album: `Album ${index + 2}`,
      imageUrl: null,
      previewUrl: null,
      externalUrl: `https://open.spotify.com/track/${index + 2}`,
      uri: `curated:english:${index + 2}`,
      durationMs: 180000,
      releaseDate: "2024-01-01",
      seedWeight: 0.9,
      searchSeed: "test-seed",
      source: "curated",
      languageHint: "english",
      scoreBreakdown: {
        total: 0.81,
        moodLanguage: 0.9,
        tasteAffinity: 0,
        freshnessRandomness: 0.5,
        artistDiversity: 1,
      },
    })),
  ],
  printerCopy: {
    header: "Low-stakes magic added",
    subheader: "Steady pulse, warm corners, and enough groove to keep the room soft.",
    footer: "Keep this slip near candles, windows, or late-afternoon light.",
  },
  meta: {
    generatedWith: "curated-library",
  },
};

test("landing to full receipt flow works", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Ring Me Up" }).click();
  await expect(page).toHaveURL(/\/quiz/);

  const questionCards = page.locator("button[aria-pressed]");
  await questionCards.nth(4).click();
  await questionCards.nth(9).click();
  await questionCards.nth(14).click();
  await questionCards.nth(19).click();
  await questionCards.nth(24).click();

  await page.getByRole("button", { name: "Print My Receipt" }).click();
  await page.getByRole("button", { name: "Open Full Receipt" }).click();

  await expect(page).toHaveURL(/\/receipt/);
  await expect(page.getByTestId("expanded-receipt")).toBeVisible();
});

test("surprise flow prints a receipt", async ({ page }) => {
  await page.goto("/quiz?mode=surprise");
  await page.getByRole("button", { name: "Print 10 Random Songs" }).click();
  await page.getByRole("button", { name: "Open Full Receipt" }).click();

  await expect(page).toHaveURL(/\/receipt/);
  await expect(page.getByTestId("expanded-receipt")).toBeVisible();
});

test("theme toggle persists across reloads", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("receipt shows curated actions without spotify save controls", async ({ page }) => {
  await page.addInitScript((receipt) => {
    window.sessionStorage.setItem("ec-receipt-result", JSON.stringify(receipt));
  }, seededReceipt);

  await page.goto("/receipt");

  await expect(page.getByRole("button", { name: "Print another" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Run surprise mode" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Save to Spotify" })).toHaveCount(0);
});
