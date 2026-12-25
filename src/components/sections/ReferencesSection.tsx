import { CITATIONS } from "@/data/profile";

/**
 * Formal academic-style Evidence & References ledger completing the monograph motif.
 */
export function ReferencesSection() {
  const entries = Object.values(CITATIONS);

  return (
    <section
      id="references"
      aria-label="Evidence and references ledger"
      className="mx-auto max-w-6xl px-5 pb-12 sm:px-8"
    >
      <div className="border-t border-border pt-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            <span className="text-cite">§ 06</span> — Evidence &amp; Source
            Ledger
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
            Backing inline [n] citations above
          </span>
        </div>

        <ol className="grid gap-4 md:grid-cols-2">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex gap-3 rounded-sm border border-border bg-surface/70 p-4"
            >
              <span className="mt-0.5 shrink-0 font-mono text-[11px] font-medium text-cite">
                [{entry.id}]
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="text-[13px] font-semibold text-ink">
                    {entry.label}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {entry.org}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-secondary">
                  {entry.detail}
                </p>
                <p className="mt-1.5 font-mono text-[10px] text-ink-muted">
                  {entry.source}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
