import { MOOD_COPY } from "@/lib/constants";
import type { MoodKey, MoodProfile, QuizAnswers } from "@/lib/types";

const MOOD_CENTROIDS: Record<
  MoodKey,
  { valence: number; arousal: number; stimulation: number; social: number; clarity: number }
> = {
  happy: { valence: 4.4, arousal: 3.8, stimulation: 3.4, social: 3.9, clarity: 3.8 },
  sad: { valence: 1.6, arousal: 2.1, stimulation: 1.9, social: 1.7, clarity: 2.5 },
  excited: { valence: 4.5, arousal: 4.7, stimulation: 4.6, social: 4.2, clarity: 3.9 },
  exhausted: { valence: 2.3, arousal: 1.2, stimulation: 1.5, social: 1.8, clarity: 1.4 },
  chill: { valence: 3.6, arousal: 2.4, stimulation: 2.1, social: 2.7, clarity: 3.2 },
};

function distance(
  left: MoodProfile["axes"],
  right: typeof MOOD_CENTROIDS.happy,
) {
  return Math.sqrt(
    Object.keys(right).reduce((total, key) => {
      const axis = key as keyof typeof right;
      const delta = left[axis] - right[axis];
      return total + delta * delta;
    }, 0),
  );
}

export function deriveMoodProfile(answers: QuizAnswers): MoodProfile {
  const axes = {
    valence: answers.brightness,
    arousal: answers.energy,
    stimulation: answers.stimulation,
    social: answers.social,
    clarity: answers.clarity,
  };

  const centroidDistances = {
    happy: distance(axes, MOOD_CENTROIDS.happy),
    sad: distance(axes, MOOD_CENTROIDS.sad),
    excited: distance(axes, MOOD_CENTROIDS.excited),
    exhausted: distance(axes, MOOD_CENTROIDS.exhausted),
    chill: distance(axes, MOOD_CENTROIDS.chill),
  };

  let mood: MoodKey =
    (Object.entries(centroidDistances).sort((left, right) => left[1] - right[1])[0]?.[0] as MoodKey) ??
    "chill";

  if (answers.energy <= 2 && answers.clarity <= 2) {
    mood = "exhausted";
  } else if (axes.valence <= 2 && answers.energy <= 3) {
    mood = "sad";
  } else if (axes.valence >= 4 && answers.energy >= 4) {
    mood = "excited";
  }

  return {
    mood,
    axes,
    centroidDistances,
    explanation: MOOD_COPY[mood].kicker,
  };
}


