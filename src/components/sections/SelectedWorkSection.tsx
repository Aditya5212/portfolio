"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import {
  FEATURED_PROJECTS,
  SECONDARY_WORK,
  WORK_FILTERS,
} from "@/data/profile";
import type { ProjectCaseStudy, WorkFilterTag } from "@/types/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { cn } from "@/lib/utils";

interface SelectedWorkSectionProps {
  onOpenDossier: (project: ProjectCaseStudy) => void;
}

export function SelectedWorkSection({
  onOpenDossier,
}: SelectedWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<WorkFilterTag>("All");
  const [expandedArchiveId, setExpandedArchiveId] = useState<string | null>(
    null
  );

  const filteredFlagship = useMemo(() => {
    if (activeFilter === "All") return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  const filteredArchive = useMemo(() => {
    if (activeFilter === "All") return SECONDARY_WORK;
    return SECONDARY_WORK.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  const getCount = (tag: WorkFilterTag) => {
    if (tag === "All") return FEATURED_PROJECTS.length + SECONDARY_WORK.length;
    return (
      FEATURED_PROJECTS.filter((p) => p.tags.includes(tag)).length +
      SECONDARY_WORK.filter((p) => p.tags.includes(tag)).length
    );
  };

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeader
        index="01"
        eyebrow="Selected Systems"
        title="Flagship"
        italicWord="case studies"
        description="End-to-end platforms, compilers, and retrieval engines shipped across UN evaluation workflows, startups, and open source. Open any dossier for SVG diagrams and trade-offs."
        rightMeta={`${String(FEATURED_PROJECTS.length).padStart(2, "0")} Flagship · ${String(SECONDARY_WORK.length).padStart(2, "0")} Archive`}
      />

      {/* Domain Filter Chips */}
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="mb-6 flex flex-wrap gap-2"
      >
        {WORK_FILTERS.map((tag) => {
          const isActive = activeFilter === tag;
          return (
            <button
              key={tag}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveFilter(tag);
                setExpandedArchiveId(null);
              }}
              className={cn(
                "inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.07em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isActive
                  ? "border-ink bg-ink text-bg"
                  : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
              )}
            >
              <span>{tag}</span>
              <span
                className={cn(
                  "text-[10px]",
                  isActive ? "text-bg/70" : "text-ink-muted"
                )}
              >
                {getCount(tag)}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2x2 Architectural Case Study Grid */}
      {filteredFlagship.length > 0 ? (
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          {filteredFlagship.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.28,
                delay: idx * 0.04,
                ease: "easeOut",
              }}
              className="group flex flex-col justify-between bg-surface p-6 transition-colors hover:bg-surface-elevated sm:p-8"
            >
              <div>
                {/* Card top meta */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cite">
                    {project.index} / {project.domain}
                  </span>
                  <StatusPill status={project.status} />
                </div>

                {/* Title */}
                <h3 className="mt-5 font-serif text-[32px] leading-[1.06] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent sm:text-[36px]">
                  <button
                    type="button"
                    onClick={() => onOpenDossier(project)}
                    className="text-left focus-visible:outline-none focus-visible:underline"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="mt-1 font-mono text-[11px] text-ink-muted">
                  {project.organization} · {project.period}
                </p>

                {/* Summary */}
                <p className="mt-4 text-[14.5px] leading-[1.68] text-ink-secondary">
                  {project.summary}
                </p>

                {/* Key metrics row */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-4 sm:grid-cols-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-mono text-[12px] font-medium text-ink">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-ink-muted">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom actions */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => onOpenDossier(project)}
                  className="inline-flex min-h-[36px] items-center gap-2 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Open Engineering Dossier
                </button>

                <div className="flex items-center gap-3 font-mono text-[11px] text-ink-muted">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 transition-colors hover:text-ink"
                    >
                      GitHub
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 transition-colors hover:text-ink"
                    >
                      Live
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      ) : null}

      {/* Secondary Archive Index — expandable monograph ledger rows */}
      {filteredArchive.length > 0 ? (
        <div id="archive-index" className="mt-14 scroll-mt-24">
          <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <span className="text-cite">§ 01.B</span> — Additional Shipped &
              Active Systems
            </p>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted sm:inline">
              Click row to expand
            </span>
          </div>

          <div className="divide-y divide-border border-b border-border">
            {filteredArchive.map((item) => {
              const isOpen = expandedArchiveId === item.id;
              return (
                <div key={item.id} className="bg-transparent">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedArchiveId(isOpen ? null : item.id)
                    }
                    aria-expanded={isOpen}
                    className="grid w-full grid-cols-12 items-center gap-3 py-4 text-left transition-colors hover:bg-surface/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-2"
                  >
                    <span className="col-span-2 font-mono text-[11px] text-cite sm:col-span-1">
                      {item.index}
                    </span>
                    <span className="col-span-8 font-sans text-[14.5px] font-semibold text-ink sm:col-span-5">
                      {item.title}
                    </span>
                    <span className="hidden font-mono text-[11px] text-ink-muted sm:col-span-3 sm:inline">
                      {item.org}
                    </span>
                    <span className="hidden sm:col-span-2 sm:inline-flex">
                      <StatusPill status={item.status} />
                    </span>
                    <span className="col-span-2 flex justify-end text-ink-muted sm:col-span-1">
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isOpen && "rotate-180 text-accent"
                        )}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-4 border-t border-border/70 bg-surface px-4 py-5 sm:grid-cols-12 sm:px-10">
                          <div className="sm:col-span-8">
                            <p className="text-[14px] leading-relaxed text-ink-secondary">
                              {item.summary}
                            </p>
                            <ul className="mt-3 space-y-1.5">
                              {item.details.map((detail) => (
                                <li
                                  key={detail}
                                  className="flex gap-2.5 text-[13px] leading-relaxed text-ink-secondary"
                                >
                                  <span className="text-cite">–</span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex flex-col justify-between gap-3 sm:col-span-4">
                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                                {item.org} · {item.year}
                              </p>
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {item.stack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-sm border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                            {(item.liveUrl || item.repoUrl) ? (
                              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-accent">
                                {item.repoUrl ? (
                                  <a
                                    href={item.repoUrl}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
                                  >
                                    GitHub
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                ) : null}
                                {item.liveUrl ? (
                                  <a
                                    href={item.liveUrl}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
                                  >
                                    Live
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}
