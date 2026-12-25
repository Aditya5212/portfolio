"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  X,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";
import { FEATURED_PROJECTS } from "@/data/profile";
import { StatusPill } from "@/components/ui/StatusPill";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

interface ProjectDossierDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

/**
 * Slide-over engineering monograph drawer displaying system diagram,
 * architectural trade-offs, outcomes, spec contract, and Prev/Next traversal.
 */
export function ProjectDossierDrawer({
  project,
  onClose,
  onSelectProject,
}: ProjectDossierDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, project]);

  const currentIdx = project
    ? FEATURED_PROJECTS.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIdx >= 0
      ? FEATURED_PROJECTS[
          (currentIdx - 1 + FEATURED_PROJECTS.length) %
            FEATURED_PROJECTS.length
        ]
      : null;
  const nextProject =
    currentIdx >= 0
      ? FEATURED_PROJECTS[(currentIdx + 1) % FEATURED_PROJECTS.length]
      : null;

  return (
    <AnimatePresence>
      {project ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} engineering dossier`}
          className="no-print fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
          />

          {/* Sheet */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-border-strong bg-bg shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border bg-surface px-6 py-5 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cite">
                    Dossier {project.index}
                  </span>
                  <StatusPill status={project.status} />
                </div>
                <h2 className="mt-2 font-serif text-[32px] leading-[1.05] text-ink">
                  {project.title}
                </h2>
                <p className="mt-1 text-[13px] text-ink-secondary">
                  {project.organization} · {project.period}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dossier"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border bg-bg text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              key={project.id}
              className="flex-1 space-y-8 overflow-y-auto px-6 py-7 sm:px-8"
            >
              {/* Metrics strip */}
              <div className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="bg-surface p-3.5">
                    <p className="font-serif text-[22px] leading-none text-ink">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Inline SVG Architecture Plate */}
              <ArchitectureDiagram projectId={project.id} />

              {/* Overview & Problem */}
              <section>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-cite">
                  01 / Problem Statement
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                  {project.problem}
                </p>
              </section>

              {/* Architecture & Execution */}
              <section>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-cite">
                  02 / Architecture & Execution
                </h3>
                <ul className="mt-3 space-y-3">
                  {project.approach.map((step, i) => (
                    <li
                      key={step}
                      className="flex gap-3 text-[14px] leading-relaxed text-ink-secondary"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] text-ink-muted">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Key Decisions */}
              <section>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-cite">
                  03 / Key Engineering Trade-offs
                </h3>
                <div className="mt-3 space-y-3">
                  {project.decisions.map((decision) => (
                    <div
                      key={decision.title}
                      className="rounded-sm border border-border bg-surface p-4"
                    >
                      <p className="text-[13px] font-semibold text-ink">
                        {decision.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
                        {decision.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Sample Spec / Topology */}
              {project.spec ? (
                <section>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-cite">
                      04 / {project.spec.title}
                    </h3>
                    <span className="font-mono text-[10px] uppercase text-ink-muted">
                      {project.spec.language}
                    </span>
                  </div>
                  <pre className="overflow-x-auto rounded-sm border border-border bg-surface-elevated p-4 font-mono text-[12px] leading-relaxed text-ink">
                    <code>{project.spec.code}</code>
                  </pre>
                </section>
              ) : null}

              {/* Outcomes */}
              <section>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-cite">
                  {project.spec ? "05" : "04"} / Outcomes & Proof
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-status-ok" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Stack & External links */}
              <section className="border-t border-border pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Technologies Used
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.repoUrl || project.liveUrl) ? (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-sm border border-border-strong bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        View Repository
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-sm bg-accent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent-ink transition-opacity hover:opacity-90"
                      >
                        Visit Product
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </section>
            </div>

            {/* Footer Prev / Next Dossier Navigation */}
            {prevProject && nextProject ? (
              <div className="flex items-center justify-between gap-3 border-t border-border bg-surface px-6 py-3.5 sm:px-8">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="inline-flex items-center gap-2 text-left font-mono text-[11px] text-ink-secondary transition-colors hover:text-accent"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                      Previous
                    </span>
                    {prevProject.title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="inline-flex items-center gap-2 text-right font-mono text-[11px] text-ink-secondary transition-colors hover:text-accent"
                >
                  <span>
                    <span className="block text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                      Next
                    </span>
                    {nextProject.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
