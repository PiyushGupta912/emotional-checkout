"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { useReceiptStore } from "@/components/providers/receipt-store";
import { CashierShell } from "@/components/cashier/cashier-shell";
import { ReceiptPrinter } from "@/components/cashier/receipt-printer";
import {
  DEFAULT_QUIZ_ANSWERS,
  LANGUAGE_OPTIONS,
  QUIZ_QUESTIONS,
  RECEIPT_IDLE_LINES,
} from "@/lib/constants";
import { buildReceiptPreviewLines } from "@/lib/utils";
import type { QuizAnswers, ReceiptResult } from "@/lib/types";

export function QuizExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setResult } = useReceiptStore();
  const [answers, setAnswers] = useState<QuizAnswers>({
    ...DEFAULT_QUIZ_ANSWERS,
  });
  const [printerState, setPrinterState] = useState<"idle" | "printing" | "complete">("idle");
  const [generatedResult, setGeneratedResult] = useState<ReceiptResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isSurpriseMode = searchParams.get("mode") === "surprise";

  const printerLines = useMemo(
    () => (generatedResult ? buildReceiptPreviewLines(generatedResult) : RECEIPT_IDLE_LINES),
    [generatedResult],
  );

  async function handleGenerate(forceSurprise = isSurpriseMode) {
    setSubmitting(true);
    setError(null);
    setPrinterState("printing");

    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          answers,
          surprise: forceSurprise,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        throw new Error(payload.error ?? "Unable to print your receipt.");
      }

      const result = (await response.json()) as ReceiptResult;
      setGeneratedResult(result);
      setResult(result);
      window.setTimeout(() => setPrinterState("complete"), 400);
    } catch (generationError) {
      setPrinterState("idle");
      setError(
        generationError instanceof Error
          ? generationError.message
          : "Unable to print your receipt.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <CashierShell
      screen={
        <div className="flex h-full flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--screen-muted)]">
                {isSurpriseMode ? "Quick Ring" : "Questionnaire"}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[var(--screen-ink)] sm:text-4xl">
                {isSurpriseMode
                  ? "Skip the quiz, keep the main character energy."
                  : "Five questions. One suspiciously accurate receipt."}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--screen-soft)] sm:text-base">
                {isSurpriseMode
                  ? "Choose English or Hindi and the register will pull ten organic picks from the house shelves."
                  : "Answer on instinct. The machine will match your mood with a more mainstream English or Hindi lane, then print the mix."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={isSurpriseMode ? "/quiz" : "/quiz?mode=surprise"}
                className="rounded-full border border-[var(--screen-border)] bg-[var(--screen-panel)] px-4 py-2 text-sm text-[var(--screen-ink)] backdrop-blur hover:bg-[var(--screen-panel-strong)]"
              >
                {isSurpriseMode ? "Use the full questionnaire" : "Surprise Me Instead"}
              </Link>
            </div>
          </div>

          <div className="rounded-[1.6rem] border border-[var(--screen-border)] bg-[var(--screen-panel)] px-4 py-4 text-sm text-[var(--screen-soft)] backdrop-blur">
            No login, no account linking. This version stays mood-first and pulls from curated shelves of recognizable artists.
          </div>

          <div className="rounded-[1.6rem] border border-[var(--screen-border)] bg-[var(--screen-panel)] p-5 backdrop-blur sm:p-6">
            <label className="mb-4 block font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--screen-muted)]">
              Preferred language
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              {LANGUAGE_OPTIONS.map((language) => {
                const isActive = answers.language === language.value;
                return (
                  <button
                    key={language.value}
                    type="button"
                    onClick={() => setAnswers((current) => ({ ...current, language: language.value }))}
                    className={`rounded-2xl border px-4 py-3 text-left transition ${
                      isActive
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--screen-border)] bg-[var(--screen-panel)] text-[var(--screen-ink)] hover:bg-[var(--screen-panel-strong)]"
                    }`}
                  >
                    <span className="block text-sm font-medium">{language.label}</span>
                    <span className="mt-1 block text-xs opacity-70">{language.locale}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {!isSurpriseMode ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {QUIZ_QUESTIONS.map((question) => (
                <section
                  key={question.key}
                  className="rounded-[1.6rem] border border-[var(--screen-border)] bg-[var(--screen-panel)] p-5 backdrop-blur"
                >
                  <p className="text-base font-medium text-[var(--screen-ink)]">{question.prompt}</p>
                  <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-[var(--screen-muted)]">
                    <span>{question.lowLabel}</span>
                    <span>{question.highLabel}</span>
                  </div>
                  <div className="mt-4 grid grid-cols-5 gap-2">
                    {Array.from({ length: 5 }, (_, index) => {
                      const value = index + 1;
                      const selected = answers[question.key] === value;

                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            setAnswers((current) => ({
                              ...current,
                              [question.key]: value,
                            }))
                          }
                          className={`rounded-2xl border px-0 py-3 text-sm font-medium transition ${
                            selected
                              ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                              : "border-[var(--screen-border)] bg-[var(--screen-panel)] text-[var(--screen-ink)] hover:bg-[var(--screen-panel-strong)]"
                          }`}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          ) : null}

          {error ? (
            <div className="rounded-2xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-[var(--screen-ink)]">
              {error}
            </div>
          ) : null}

          <div className="mt-auto flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleGenerate()}
              className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? "Printing..."
                : isSurpriseMode
                  ? "Print 10 Random Songs"
                  : "Print My Receipt"}
            </button>
            {generatedResult ? (
              <button
                type="button"
                onClick={() => router.push("/receipt")}
                className="rounded-full border border-[var(--screen-border)] bg-[var(--screen-panel)] px-6 py-3 text-sm font-medium text-[var(--screen-ink)] hover:bg-[var(--screen-panel-strong)]"
              >
                Open Full Receipt
              </button>
            ) : null}
          </div>
        </div>
      }
      receipt={
        <ReceiptPrinter
          title={generatedResult?.printerCopy.header ?? "Receipt Queue"}
          subtitle={
            generatedResult?.printerCopy.subheader ??
            "Five questions in, ten familiar songs out."
          }
          lines={printerLines}
          status={printerState}
          hint={
            generatedResult
              ? "Tap the receipt to fan it open."
              : isSurpriseMode
                ? "English and Hindi are stocked today."
                : "Mood is mandatory. Overthinking is optional."
          }
          onOpen={generatedResult ? () => router.push("/receipt") : undefined}
        />
      }
    />
  );
}
