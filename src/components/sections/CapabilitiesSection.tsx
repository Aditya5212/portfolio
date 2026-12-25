"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Languages } from "lucide-react";
import { CAPABILITY_PILLARS, EDUCATION, SKILL_GROUPS } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeader
        index="04"
        eyebrow="Engineering Foundation"
        title="Capabilities &"
        italicWord="stack"
        description="Structured around the architectural problems I solve—not a wall of uncontextualized badges."
        rightMeta="04 Pillars · 06 Groups"
      />

      {/* 4 Architectural Pillars */}
      <div className="grid gap-px border border-border bg-border md:grid-cols-2">
        {CAPABILITY_PILLARS.map((pillar, idx) => (
          <motion.div
            key={pillar.index}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.26, delay: idx * 0.03, ease: "easeOut" }}
            className="flex flex-col justify-between bg-surface p-6 sm:p-7"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cite">
                Pillar {pillar.index}
              </span>
              <h3 className="mt-2 font-serif text-[26px] leading-tight text-ink">
                {pillar.title}
              </h3>
              <p className="mt-1 text-[13.5px] font-medium text-ink-secondary">
                {pillar.tagline}
              </p>

              <ul className="mt-4 space-y-2">
                {pillar.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-0.5 text-accent" aria-hidden="true">
                      →
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
              {pillar.anchorTools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-sm bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Technical Stack Matrix */}
      <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div key={group.index} className="bg-bg p-5 sm:p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              <span className="mr-1.5 text-cite">{group.index}</span>
              {group.category}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-sm border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education, Certifications & Languages */}
      <div className="mt-10 grid gap-px border border-border bg-border md:grid-cols-3">
        <div className="bg-surface p-5 sm:p-6">
          <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cite">
            <GraduationCap className="h-3.5 w-3.5" />
            Education
          </p>
          <p className="mt-3 font-sans text-[14px] font-semibold text-ink">
            {EDUCATION.degree}
          </p>
          <p className="mt-1 text-[13px] text-ink-secondary">
            {EDUCATION.institution}
          </p>
          <p className="mt-2 font-mono text-[11px] text-ink-muted">
            {EDUCATION.period} · {EDUCATION.score}
          </p>
        </div>

        <div className="bg-surface p-5 sm:p-6">
          <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cite">
            <Award className="h-3.5 w-3.5" />
            Certifications
          </p>
          <ul className="mt-3 space-y-2.5">
            {EDUCATION.certifications.map((cert) => (
              <li key={cert.title}>
                <p className="text-[13.5px] font-semibold text-ink">
                  {cert.title}
                </p>
                <p className="font-mono text-[11px] text-ink-muted">
                  {cert.issuer} · {cert.year}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface p-5 sm:p-6">
          <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cite">
            <Languages className="h-3.5 w-3.5" />
            Languages
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {EDUCATION.languages.map((lang) => (
              <span
                key={lang}
                className="rounded-sm border border-border bg-bg px-3 py-1 font-mono text-[11px] text-ink"
              >
                {lang}
              </span>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] text-ink-muted">
            Working comfortably across international evaluation teams and
            fast-paced engineering startups.
          </p>
        </div>
      </div>
    </section>
  );
}
