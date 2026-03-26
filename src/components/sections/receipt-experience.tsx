/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import { useReceiptStore } from "@/components/providers/receipt-store";
import { CashierShell } from "@/components/cashier/cashier-shell";
import { formatDuration, formatLanguage, formatMood } from "@/lib/utils";

export function ReceiptExperience() {
  const router = useRouter();
  const { hydrated, result, clearResult } = useReceiptStore();

  if (!hydrated) {
    return null;
  }

  if (!result) {
    return (
      <CashierShell
        screen={
          <div className="flex h-full flex-col justify-center gap-6 text-[var(--screen-ink)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--screen-muted)]">
              No receipt loaded
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.05em]">The printer tray is empty.</h1>
            <p className="max-w-xl text-base leading-8 text-[var(--screen-soft)]">
              Run through the quiz or hit surprise mode first, and the receipt will expand here when it is ready.
            </p>
            <div className="flex gap-3">
              <Link
                href="/quiz"
                className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)]"
              >
                Go to checkout
              </Link>
              <Link
                href="/"
                className="rounded-full border border-[var(--screen-border)] bg-[var(--screen-panel)] px-6 py-3 text-sm font-medium text-[var(--screen-ink)]"
              >
                Back home
              </Link>
            </div>
          </div>
        }
        receipt={
          <div className="rounded-[1.75rem] border border-black/10 bg-[var(--paper)] p-8 font-mono text-[var(--paper-ink)]">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--paper-muted)]">Waiting</p>
            <p className="mt-4 text-2xl tracking-tight">No items scanned.</p>
          </div>
        }
      />
    );
  }

  const sourceLabel =
    result.meta.generatedWith === "spotify-catalog" ? "Matched artwork" : "Curated shelf";

  return (
    <CashierShell
      screen={
        <div className="flex h-full flex-col gap-6 text-[var(--screen-ink)]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--screen-muted)]">
              Expanded receipt
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              {result.printerCopy.header}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-8 text-[var(--screen-soft)]">
              {result.printerCopy.subheader}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.4rem] border border-[var(--screen-border)] bg-[var(--screen-panel)] p-4 backdrop-blur">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--screen-muted)]">
                Mood
              </p>
              <p className="mt-3 text-2xl font-semibold">{formatMood(result.mood.mood)}</p>
            </div>
            <div className="rounded-[1.4rem] border border-[var(--screen-border)] bg-[var(--screen-panel)] p-4 backdrop-blur">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--screen-muted)]">
                Language
              </p>
              <p className="mt-3 text-2xl font-semibold">{formatLanguage(result.language)}</p>
            </div>
            <div className="rounded-[1.4rem] border border-[var(--screen-border)] bg-[var(--screen-panel)] p-4 backdrop-blur">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--screen-muted)]">
                Shelf
              </p>
              <p className="mt-3 text-2xl font-semibold">{sourceLabel}</p>
            </div>
          </div>

          <div className="rounded-[1.6rem] border border-[var(--screen-border)] bg-[var(--screen-panel)] p-5 backdrop-blur">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--screen-muted)]">
              Receipt notes
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--screen-soft)]">
              Each song card opens in Spotify. When catalog art is available we use it; otherwise the receipt prints a custom sleeve so the list still feels alive.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  clearResult();
                  router.push("/quiz");
                }}
                className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)]"
              >
                Print another
              </button>
              <Link
                href="/quiz?mode=surprise"
                className="rounded-full border border-[var(--screen-border)] bg-[var(--screen-panel)] px-6 py-3 text-sm font-medium text-[var(--screen-ink)] hover:bg-[var(--screen-panel-strong)]"
              >
                Run surprise mode
              </Link>
            </div>
          </div>
        </div>
      }
      receipt={
        <motion.article
          data-testid="expanded-receipt"
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[1.8rem] bg-[var(--paper)] p-5 text-[var(--paper-ink)] shadow-[0_30px_80px_rgba(0,0,0,0.14)] sm:p-6"
        >
          <div className="border-b border-dashed border-black/20 pb-5 font-mono uppercase tracking-[0.22em]">
            <p className="text-[10px] text-[var(--paper-muted)]">Emotional Checkout</p>
            <h2 className="mt-3 text-2xl normal-case tracking-tight text-[var(--paper-ink-strong)]">
              {result.printerCopy.header}
            </h2>
            <p className="mt-2 text-[11px] leading-5 text-[var(--paper-muted)]">
              {result.printerCopy.footer}
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {result.tracks.map((track, index) => (
              <a
                key={track.id}
                href={track.externalUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${track.name} in Spotify`}
                className="flex items-center gap-3 rounded-[1.35rem] border border-black/8 bg-white/70 px-3 py-3 transition hover:-translate-y-0.5"
              >
                <div className="h-14 w-14 overflow-hidden rounded-2xl border border-black/8 bg-[var(--paper-shell)]">
                  {track.imageUrl ? (
                    <img
                      src={track.imageUrl}
                      alt={`${track.album} cover art`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase text-[var(--paper-muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-medium text-[var(--paper-ink-strong)]">{track.name}</p>
                  <p className="truncate text-sm text-[var(--paper-muted)]">{track.artists.join(", ")}</p>
                  <p className="truncate pt-1 text-[11px] uppercase tracking-[0.18em] text-[var(--paper-muted)]">
                    {track.album}
                  </p>
                </div>
                <div className="text-right font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--paper-muted)]">
                  <p>{String(index + 1).padStart(2, "0")}</p>
                  <p className="mt-1">{formatDuration(track.durationMs)}</p>
                </div>
              </a>
            ))}
          </div>
        </motion.article>
      }
    />
  );
}

