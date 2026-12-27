"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CitationPin } from "@/components/ui/CitationPin";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-24"
    >
      <SectionHeader
        index="03"
        eyebrow="Career Ledger"
        title="Professional"
        italicWord="experience"
        description="Nearly two years building applied AI across an international UN evaluation office, an agentic systems startup, and a production document-intelligence team."
        rightMeta="2025 — Present"
      />

      <div className="divide-y divide-border border-t border-b border-border">
        {EXPERIENCE.map((role, idx) => (
          <motion.article
            key={role.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.28, delay: idx * 0.04, ease: "easeOut" }}
            className="grid gap-6 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10"
          >
            {/* Left metadata column */}
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-cite">
                {role.period}
              </p>
              <h3 className="mt-2 font-serif text-[28px] leading-[1.1] text-ink">
                {role.companyUrl ? (
                  <a
                    href={role.companyUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group/org inline-flex items-baseline gap-1.5 transition-colors hover:text-accent"
                  >
                    <span>{role.orgShort}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover/org:text-accent" />
                  </a>
                ) : (
                  role.orgShort
                )}
              </h3>
              <p className="mt-1 text-[13.5px] font-medium text-ink-secondary">
                {role.role}
              </p>
              <p className="mt-1 font-mono text-[11px] text-ink-muted">
                {role.location} · {role.type}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {role.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right narrative column */}
            <div className="lg:col-span-8">
              <p className="text-[12.5px] font-mono uppercase tracking-[0.08em] text-ink-muted">
                {role.organization}
              </p>
              <p className="mt-2 text-[15px] leading-[1.68] text-ink">
                {role.summary}
              </p>

              <ul className="mt-5 space-y-3.5">
                {role.highlights.map((item) => (
                  <li
                    key={item.lead}
                    className="grid gap-1 border-l border-border-strong pl-4 text-[14px] leading-relaxed text-ink-secondary sm:grid-cols-12 sm:gap-3"
                  >
                    <span className="font-semibold text-ink sm:col-span-4">
                      {item.lead}
                    </span>
                    <span className="sm:col-span-8">
                      {item.detail}
                      {item.citationId ? (
                        <CitationPin id={item.citationId} />
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
