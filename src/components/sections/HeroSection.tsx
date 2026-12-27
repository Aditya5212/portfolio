"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CitationPin } from "@/components/ui/CitationPin";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { BlueprintCursorGrid } from "@/components/ui/BlueprintCursorGrid";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  return (
    <section id="top" className="relative">
      <BlueprintCursorGrid variant="ambient">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-20">
      {/* Top archival metadata ribbon */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-2 text-ink">
            <span
              className="relative flex h-2 w-2 items-center justify-center"
              aria-hidden="true"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-ok opacity-40" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-status-ok" />
            </span>
            {PROFILE.availability}
          </span>
          <span className="hidden text-border-strong sm:inline">/</span>
          <span>
            {PROFILE.locationCurrent} · {PROFILE.locationBase}
          </span>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <span>Monograph</span>
          <span className="text-cite">Vol. 2026</span>
        </div>
      </motion.div>

      {/* Main editorial hero grid */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: "easeOut" }}
          className="lg:col-span-8"
        >
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            {PROFILE.name} — {PROFILE.roles.join(" · ")}
          </p>

          <h1 className="font-serif text-[clamp(2.9rem,6.4vw,5.4rem)] leading-[0.98] tracking-[-0.025em] text-ink">
            Applied AI systems
            <br />
            built for <em className="italic text-accent">evidence,</em>
            <br />
            not just demos.
          </h1>
        </motion.div>

        {/* Right narrative + evidence pins */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: "easeOut" }}
          className="flex flex-col gap-6 lg:col-span-4 lg:border-l lg:border-border lg:pl-8"
        >
          <p className="text-[15px] leading-[1.68] text-ink-secondary">
            Full-Stack AI Engineer with nearly two years designing
            document-grounded RAG pipelines, multi-agent backends, and
            production interfaces—from{" "}
            <span className="font-medium text-ink">UN IFAD&apos;s EvalLens</span>
            <CitationPin id={1} /> to multi-agent orchestration engines
            <CitationPin id={4} /> and{" "}
            <span className="font-medium text-ink">10,000+ user</span> product
            systems
            <CitationPin id={3} />.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <MagneticButton strength={0.18} maxOffset={4}>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-bg transition-colors hover:bg-accent hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Selected Work
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </MagneticButton>
            <MagneticButton strength={0.18} maxOffset={4}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-sm border border-border-strong bg-surface px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5" />
                Get in Touch
              </a>
            </MagneticButton>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-[11px] text-ink-muted">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <CopyEmailButton
              email={PROFILE.email}
              label="Copy email"
              className="min-h-[34px] border-transparent bg-transparent px-0 py-1.5 text-[11px] normal-case tracking-normal hover:border-transparent"
            />
            {PROFILE.resumeUrl ? (
              <a
                href={PROFILE.resumeUrl}
                download
                className="inline-flex min-h-[34px] items-center gap-1 py-1.5 text-accent transition-opacity hover:opacity-80"
              >
                <Download className="h-3 w-3" />
                Download CV
              </a>
            ) : null}
          </div>
        </motion.div>
      </div>

      {/* Archival Proof Strip — single crisp hairline grid */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
        className="mt-14 grid grid-cols-2 gap-px border border-border bg-border md:mt-20 md:grid-cols-4"
      >
        {PROFILE.metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col justify-between bg-surface p-5 transition-colors hover:bg-surface-elevated sm:p-6"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="whitespace-nowrap font-serif text-[clamp(1.35rem,3vw,2.45rem)] leading-none tracking-[-0.02em] text-ink">
                {metric.value}
              </p>
              {metric.citationId ? (
                <CitationPin id={metric.citationId} />
              ) : null}
            </div>
            <div className="mt-4">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent">
                {metric.label}
              </p>
              <p className="mt-1 text-[12px] leading-snug text-ink-muted">
                {metric.sublabel}
              </p>
            </div>
          </div>
        ))}
      </motion.div>

      <p className="mt-3 font-mono text-[10px] text-ink-muted">
        Hover or click any <span className="text-cite">[n]</span> citation pin
        above to inspect its backing project evidence—mirroring the traceability
        model behind EvalLens.
      </p>
        </div>
      </BlueprintCursorGrid>
    </section>
  );
}
