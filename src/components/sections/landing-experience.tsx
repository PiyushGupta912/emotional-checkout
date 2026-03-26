import Link from "next/link";

import { CashierShell } from "@/components/cashier/cashier-shell";
import { ReceiptPrinter } from "@/components/cashier/receipt-printer";
import { RECEIPT_IDLE_LINES } from "@/lib/constants";

export function LandingExperience() {
  return (
    <CashierShell
      screen={
        <div className="flex h-full flex-col justify-between gap-10">
          <div className="space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--screen-muted)]">
              Welcome to Emotional Checkout
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-[var(--screen-ink)] sm:text-5xl lg:text-6xl">
              Exact change not required.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-[var(--screen-soft)] sm:text-lg">
              We ring up your mood and print a ten-song receipt from a shelf of English and Hindi favorites that already feel lived-in.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-[auto_auto] sm:items-end sm:gap-4">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Ring Me Up
            </Link>
            <Link
              href="/quiz?mode=surprise"
              className="inline-flex items-center justify-center rounded-full border border-[var(--screen-border)] bg-[var(--screen-panel)] px-6 py-3 text-sm font-medium text-[var(--screen-ink)] backdrop-blur transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[var(--screen-panel-strong)]"
            >
              Skip the Small Talk
            </Link>
          </div>

          <div className="grid gap-3 rounded-[1.5rem] border border-[var(--screen-border)] bg-[var(--screen-panel)] p-4 text-sm text-[var(--screen-soft)] backdrop-blur sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--screen-muted)]">
                5 Questions
              </p>
              <p className="mt-2">Built around mood axes, not horoscope chaos.</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--screen-muted)]">
                English + Hindi
              </p>
              <p className="mt-2">Mainline songs, familiar artists, and no filler placeholders.</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--screen-muted)]">
                Printed Finale
              </p>
              <p className="mt-2">Your playlist lands as a click-open receipt with cover art, not another generic list.</p>
            </div>
          </div>
        </div>
      }
      receipt={
        <ReceiptPrinter
          title="Register Warmup"
          subtitle="Today's emotional subtotal is unreadable until you answer a few suspiciously charming questions."
          lines={RECEIPT_IDLE_LINES}
          status="idle"
          hint="No pressure. The machine is merely curious."
        />
      }
    />
  );
}
