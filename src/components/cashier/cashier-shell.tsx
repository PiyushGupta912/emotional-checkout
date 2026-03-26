import { ThemeToggle } from "@/components/theme/theme-toggle";

export function CashierShell({
  screen,
  receipt,
}: {
  screen: React.ReactNode;
  receipt: React.ReactNode;
}) {
  const stamp = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-5 sm:px-6 sm:py-6 lg:px-10 lg:py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--wash),transparent_35%),radial-gradient(circle_at_bottom_right,var(--wash-strong),transparent_28%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--muted)]">
              Emotional Checkout
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Register open. Printed on {stamp}.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr] lg:items-start">
          <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--monitor-shell)] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.15)] sm:p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_35%)]" />
            <div className="relative min-h-[28rem] rounded-[1.6rem] border border-[var(--screen-border)] bg-[var(--screen)] p-6 shadow-[inset_0_0_0_1px_var(--screen-panel-muted),inset_0_-12px_35px_var(--screen-shadow)] sm:p-8">
              <div className="absolute inset-x-4 top-3 h-px bg-[var(--screen-panel-muted)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_18%,transparent_80%,rgba(255,255,255,0.05))]" />
              <div className="relative h-full">{screen}</div>
            </div>
          </section>

          <aside className="relative rounded-[2rem] border border-[var(--border)] bg-[var(--machine)] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.12)] sm:p-5">
            <div className="absolute inset-x-8 top-4 h-2 rounded-full bg-black/15" />
            <div className="relative">{receipt}</div>
          </aside>
        </div>
      </div>
    </div>
  );
}
