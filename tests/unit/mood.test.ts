import { describe, expect, it } from "vitest";

import { deriveMoodProfile } from "@/lib/mood";

describe("deriveMoodProfile", () => {
  it("forces exhausted when energy and clarity are both low", () => {
    const mood = deriveMoodProfile({
      brightness: 3,
      energy: 1,
      stimulation: 2,
      social: 2,
      clarity: 1,
      language: "english",
    });

    expect(mood.mood).toBe("exhausted");
  });

  it("biases sad when valence and energy stay low", () => {
    const mood = deriveMoodProfile({
      brightness: 1,
      energy: 3,
      stimulation: 2,
      social: 1,
      clarity: 3,
      language: "english",
    });

    expect(mood.mood).toBe("sad");
  });

  it("biases excited when valence and energy are high", () => {
    const mood = deriveMoodProfile({
      brightness: 5,
      energy: 5,
      stimulation: 5,
      social: 4,
      clarity: 4,
      language: "english",
    });

    expect(mood.mood).toBe("excited");
  });
});


