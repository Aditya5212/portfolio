import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { DualClock } from "@/components/ui/DualClock";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Colophon · Applied AI Monograph
            </p>
            <p className="mt-1.5 font-serif text-[20px] leading-snug text-ink">
              {PROFILE.name}{" "}
              <span className="text-ink-muted">—</span>{" "}
              <em className="italic text-accent">Evidence over hype.</em>
            </p>
            <p className="mt-2 font-mono text-[11px] text-ink-muted">
              {PROFILE.locationBase} ({PROFILE.coordinatesBase}) ⇄{" "}
              {PROFILE.locationCurrent} ({PROFILE.coordinatesCurrent})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
            {PROFILE.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer noopener" : undefined}
                className="inline-flex items-center gap-1 transition-colors hover:text-accent"
              >
                {link.label}
                {link.external ? (
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                ) : null}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} {PROFILE.name}. Built with Next.js & TypeScript.</span>
          <div className="flex flex-wrap items-center gap-4">
            <DualClock className="text-ink-secondary" />
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Press ⌘K or ? for index</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
