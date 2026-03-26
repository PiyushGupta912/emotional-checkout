import { Suspense } from "react";

import { QuizExperience } from "@/components/sections/quiz-experience";

export default function QuizPage() {
  return (
    <Suspense fallback={null}>
      <QuizExperience />
    </Suspense>
  );
}
