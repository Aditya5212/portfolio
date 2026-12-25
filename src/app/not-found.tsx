import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-6 py-20">
      <div className="mb-4 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
        <span className="text-cite">§ 404</span>
        <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
        <span>Record Not Found</span>
      </div>

      <h1 className="font-serif text-[clamp(2.8rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-ink">
        No matching <em className="italic text-accent">citation</em> at this
        path.
      </h1>

      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-secondary">
        The page you requested isn&apos;t indexed in this monograph. Return to
        the main portfolio to inspect case studies, architecture blueprints, and
        experience.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-bg transition-colors hover:bg-accent hover:text-accent-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Portfolio
      </Link>
    </main>
  );
}
