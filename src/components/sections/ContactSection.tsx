"use client";

import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 md:pb-28 md:pt-20"
    >
      <div className="overflow-hidden rounded-sm border border-border-strong bg-surface">
        <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:items-end lg:p-14">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <span className="text-cite">§ 05</span>
              <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
              <span>Correspondence</span>
            </div>

            <h2 className="font-serif text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] tracking-[-0.025em] text-ink">
              Let&apos;s build AI systems people can{" "}
              <em className="italic text-accent">actually trust.</em>
            </h2>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-secondary">
              Interested in Full-Stack AI, Applied AI, or Agentic Systems
              engineering roles, collaborations, or architecture discussions.
              Fastest way to reach me is email.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton strength={0.16} maxOffset={4}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent-ink transition-opacity hover:opacity-90"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {PROFILE.email}
                </a>
              </MagneticButton>
              <CopyEmailButton email={PROFILE.email} />
              {PROFILE.resumeUrl ? (
                <a
                  href={PROFILE.resumeUrl}
                  download
                  className="inline-flex min-h-[36px] items-center gap-2 rounded-sm border border-accent/35 bg-accent-soft px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent transition-colors hover:bg-accent hover:text-accent-ink"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download CV
                </a>
              ) : null}
            </div>
          </div>

          <div className="space-y-4 border-t border-border pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cite" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  Location
                </p>
                <p className="text-[14px] text-ink">
                  {PROFILE.locationCurrent} (UN IFAD) · {PROFILE.locationBase}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cite" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  Phone
                </p>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="text-[14px] text-ink transition-colors hover:text-accent"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                Profiles
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-bg px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  GitHub (@Aditya5212)
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-bg px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
