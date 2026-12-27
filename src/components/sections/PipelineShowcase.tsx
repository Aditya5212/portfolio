"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Layers } from "lucide-react";
import { ARCHITECTURE_PIPELINES } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BlueprintCursorGrid } from "@/components/ui/BlueprintCursorGrid";
import { cn } from "@/lib/utils";

/**
 * Interactive Blueprint Canvas allowing visitors to inspect real multi-agent
 * and hybrid retrieval architectures stage-by-stage.
 */
export function PipelineShowcase() {
  const [pipelineId, setPipelineId] = useState(ARCHITECTURE_PIPELINES[0].id);
  const [stageIndex, setStageIndex] = useState(0);

  const activePipeline =
    ARCHITECTURE_PIPELINES.find((p) => p.id === pipelineId) ??
    ARCHITECTURE_PIPELINES[0];
  const activeStage =
    activePipeline.stages[stageIndex] ?? activePipeline.stages[0];

  const handlePipelineChange = (id: string) => {
    setPipelineId(id);
    setStageIndex(0);
  };

  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeader
        index="02"
        eyebrow="Interactive Architecture"
        title="How my systems"
        italicWord="actually run"
        description="Switch between three production and open-source blueprints below. Select any pipeline stage to inspect its design decision, tooling, and contract."
        rightMeta="Click any node to inspect"
      />

      {/* Pipeline Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Architecture blueprints"
        className="mb-6 flex flex-wrap gap-2"
      >
        {ARCHITECTURE_PIPELINES.map((pipeline) => {
          const isSelected = pipeline.id === activePipeline.id;
          return (
            <button
              key={pipeline.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handlePipelineChange(pipeline.id)}
              className={cn(
                "relative min-h-[36px] rounded-sm border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isSelected
                  ? "border-accent text-accent-ink"
                  : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
              )}
            >
              {isSelected ? (
                <motion.span
                  layoutId="pipeline-tab-active"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-0 rounded-[3px] bg-accent"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10">{pipeline.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Main Blueprint Frame */}
      <div className="overflow-hidden rounded-sm border border-border-strong bg-surface">
        {/* Top bar */}
        <div className="flex flex-col justify-between gap-2 border-b border-border bg-surface-muted/60 px-5 py-3.5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2.5">
            <Layers className="h-3.5 w-3.5 text-accent" />
            <span className="font-sans text-[13px] font-semibold text-ink">
              {activePipeline.title}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-cite">
            {activePipeline.orgTag}
          </span>
        </div>

        {/* Interactive Node Flow Canvas with cursor-reactive blueprint grid */}
        <BlueprintCursorGrid className="blueprint-grid border-b border-border px-5 py-8 sm:px-6">
          <p className="mb-6 max-w-2xl text-[13px] leading-relaxed text-ink-secondary">
            {activePipeline.summary}
          </p>

          <motion.div
            key={activePipeline.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.055 },
              },
            }}
            className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-2"
          >
            {activePipeline.stages.map((stage, idx) => {
              const isActive = idx === stageIndex;
              return (
                <motion.div
                  key={stage.id}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.28, ease: "easeOut" },
                    },
                  }}
                  className="flex flex-1 items-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => setStageIndex(idx)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative flex h-full w-full flex-col justify-between rounded-sm border p-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      isActive
                        ? "border-accent bg-surface-elevated shadow-sm ring-1 ring-accent/25"
                        : "border-border bg-surface/90 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-elevated"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-[10px] tracking-[0.1em]",
                          isActive ? "text-cite" : "text-ink-muted"
                        )}
                      >
                        {stage.index}
                      </span>
                      <span
                        className="relative flex h-2 w-2 items-center justify-center"
                        aria-hidden="true"
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="stage-active-dot"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                            }}
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-border-strong transition-colors group-hover:bg-ink-muted" />
                        )}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="font-sans text-[13px] font-semibold leading-snug text-ink">
                        {stage.label}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-ink-muted">
                        {stage.shortRole}
                      </p>
                    </div>
                  </button>

                  {idx < activePipeline.stages.length - 1 ? (
                    <ChevronRight
                      className="hidden h-4 w-4 shrink-0 text-border-strong md:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </motion.div>
              );
            })}
          </motion.div>
        </BlueprintCursorGrid>

        {/* Live Stage Inspection Readout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activePipeline.id}-${activeStage.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="grid min-w-0 gap-6 bg-surface-elevated p-5 sm:p-7 lg:grid-cols-12"
          >
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-cite">
                  Stage {activeStage.index} of 0{activePipeline.stages.length}
                </span>
                <span className="text-border-strong">·</span>
                <span className="font-mono text-[11px] font-medium text-ink">
                  {activeStage.label}
                </span>
              </div>

              <p className="text-[14px] leading-[1.7] text-ink-secondary">
                {activeStage.description}
              </p>

              <div className="rounded-sm border-l-2 border-accent bg-accent-soft/60 px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                  Why this design
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink">
                  {activeStage.decision}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeStage.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-sm border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {activeStage.artifactSnippet ? (
              <div className="flex min-w-0 flex-col lg:col-span-5">
                <div className="flex items-center justify-between rounded-t-sm border border-b-0 border-border bg-surface-muted px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                  <span>Contract / Sketch</span>
                  <span>Stage {activeStage.index}</span>
                </div>
                <pre className="w-full max-w-full flex-1 overflow-x-auto rounded-b-sm border border-border bg-bg p-4 font-mono text-[11.5px] leading-relaxed text-ink">
                  <code>{activeStage.artifactSnippet}</code>
                </pre>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
