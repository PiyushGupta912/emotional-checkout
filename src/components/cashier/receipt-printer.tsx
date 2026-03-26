"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cx } from "@/lib/utils";
import type { ReceiptLine } from "@/lib/types";

export function ReceiptPrinter({
  title,
  subtitle,
  lines,
  status = "idle",
  hint,
  onOpen,
}: {
  title: string;
  subtitle: string;
  lines: ReceiptLine[];
  status?: "idle" | "printing" | "complete";
  hint?: string;
  onOpen?: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const isInteractive = Boolean(onOpen && status === "complete");
  const paperHeight = status === "idle" ? 250 : status === "printing" ? 340 : 420;

  return (
    <div className="space-y-4">
      <div className="rounded-[1.75rem] border border-black/10 bg-[var(--machine-accent)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="mx-auto mb-4 h-3 w-32 rounded-full bg-black/20" />
        <motion.button
          type="button"
          onClick={onOpen}
          disabled={!isInteractive}
          className={cx(
            "mx-auto flex w-full max-w-sm flex-col rounded-[1.5rem] border border-black/8 bg-[var(--paper-shell)] p-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]",
            isInteractive && "cursor-pointer",
          )}
          whileHover={isInteractive && !reduceMotion ? { y: -4 } : undefined}
        >
          <div className="mx-auto mb-3 h-3 w-20 rounded-full bg-black/15" />
          <motion.div
            data-state={status}
            className="overflow-hidden rounded-[1.25rem] bg-[var(--paper)] px-5 py-6 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--paper-ink)] shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
            animate={{ height: paperHeight }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 140, damping: 22 }
            }
          >
            <p className="text-[9px] text-[var(--paper-muted)]">Emotional Checkout</p>
            <h2 className="mt-3 text-lg normal-case tracking-tight text-[var(--paper-ink-strong)]">
              {title}
            </h2>
            <p className="mt-2 text-[10px] leading-5 text-[var(--paper-muted)]">{subtitle}</p>

            <div className="my-5 border-t border-dashed border-black/20" />

            <div className="space-y-2">
              {lines.map((line) => (
                <div
                  key={`${line.label}-${line.value}`}
                  className="flex items-start justify-between gap-4"
                >
                  <span className={cx(line.accent && "text-[var(--paper-ink-strong)]")}>{line.label}</span>
                  {line.value ? (
                    <span className="max-w-[9rem] text-right normal-case tracking-normal text-[var(--paper-ink-strong)]">
                      {line.value}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="my-5 border-t border-dashed border-black/20" />

            <p className="text-[10px] leading-5 text-[var(--paper-muted)]">
              {hint ??
                (status === "printing"
                  ? "Printing..."
                  : status === "complete"
                    ? "Tap receipt to expand."
                    : "Mood totals pending.")}
            </p>
          </motion.div>
        </motion.button>
      </div>
    </div>
  );
}
