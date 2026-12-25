"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, MessageSquareText, Search } from "lucide-react";
import { FEATURED_PROJECTS, GROUNDED_QA } from "@/data/profile";
import type { ProjectCaseStudy } from "@/types/portfolio";
import { CitationPin } from "@/components/ui/CitationPin";
import { cn } from "@/lib/utils";

interface GroundedQASectionProps {
  onOpenDossier: (project: ProjectCaseStudy) => void;
}

/**
 * Deterministic, zero-API-key interactive Q&A strip mirroring how EvalLens
 * answers engineering questions with inline source-backed citations.
 */
export function GroundedQASection({ onOpenDossier }: GroundedQASectionProps) {
  const [selectedId, setSelectedId] = useState(GROUNDED_QA[0].id);
  const [query, setQuery] = useState("");

  const matchingItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GROUNDED_QA;
    return GROUNDED_QA.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.includes(q))
    );
  }, [query]);

  const activeEntry =
    matchingItems.find((item) => item.id === selectedId) ??
    matchingItems[0] ??
    GROUNDED_QA[0];

  const relatedProject = activeEntry.relatedProjectId
    ? FEATURED_PROJECTS.find((p) => p.id === activeEntry.relatedProjectId)
    : undefined;

  return (
    <section
      aria-label="Grounded engineering Q&A"
      className="mx-auto max-w-6xl px-5 py-8 sm:px-8 md:py-12"
    >
      <div className="overflow-hidden rounded-sm border border-border-strong bg-surface">
        {/* Top bar */}
        <div className="flex flex-col justify-between gap-3 border-b border-border bg-surface-muted/60 px-5 py-3.5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2.5">
            <MessageSquareText className="h-3.5 w-3.5 text-accent" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
              Grounded Q&amp;A Index
            </span>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter topics (e.g. RRF, MCP)..."
              aria-label="Filter Q&A topics"
              className="min-h-[38px] w-full rounded-sm border border-border bg-bg py-1.5 pl-8 pr-3 font-mono text-[11px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Question list */}
          <div className="divide-y divide-border border-b border-border lg:col-span-5 lg:border-b-0 lg:border-r">
            {matchingItems.length === 0 ? (
              <p className="px-5 py-8 font-mono text-[12px] text-ink-muted">
                No indexed question matches &ldquo;{query}&rdquo;.
              </p>
            ) : (
              matchingItems.map((entry) => {
                const isSelected = entry.id === activeEntry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedId(entry.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex w-full flex-col gap-1 px-5 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                      isSelected
                        ? "bg-accent-soft/70 text-ink"
                        : "hover:bg-surface-elevated text-ink-secondary"
                    )}
                  >
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-cite">
                      {entry.category}
                    </span>
                    <span className="text-[13.5px] font-medium leading-snug text-ink">
                      {entry.question}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {/* Grounded answer pane */}
          <div className="flex flex-col justify-between bg-surface-elevated p-6 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEntry.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  Cited Answer · {activeEntry.category}
                </p>
                <h3 className="mt-2 font-serif text-[26px] leading-tight text-ink">
                  {activeEntry.question}
                </h3>
                <p className="mt-4 text-[14.5px] leading-[1.72] text-ink-secondary">
                  {activeEntry.answer}{" "}
                  {activeEntry.citationIds.map((cid) => (
                    <CitationPin key={cid} id={cid} />
                  ))}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                Source-grounded locally · zero API latency
              </span>
              {relatedProject ? (
                <button
                  type="button"
                  onClick={() => onOpenDossier(relatedProject)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent transition-opacity hover:opacity-80"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Inspect {relatedProject.title} Dossier
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
