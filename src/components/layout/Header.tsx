"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Command, Printer } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onOpenPalette: () => void;
}

export function Header({ onOpenPalette }: HeaderProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(item.id);
          });
        },
        { rootMargin: "-30% 0px -55% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <header
      className={cn(
        "no-print sticky top-0 z-40 w-full transition-colors duration-200",
        scrolled
          ? "border-b border-border bg-bg/88 backdrop-blur-md"
          : "border-b border-transparent bg-bg/60 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-border-strong bg-surface font-serif text-[14px] italic tracking-tight text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            {PROFILE.monogram}
          </span>
          <span className="hidden font-sans text-[13px] font-semibold tracking-[-0.01em] sm:inline">
            {PROFILE.firstName}{" "}
            <span className="font-normal text-ink-secondary">
              {PROFILE.lastName}
            </span>
          </span>
        </a>

        {/* Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "rounded-sm px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors",
                  isActive
                    ? "bg-surface-muted text-ink"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                <span className="mr-1 text-[9px] text-cite">{item.index}</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex h-8 items-center gap-2 rounded-sm border border-border bg-surface px-2.5 font-mono text-[11px] text-ink-muted transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Command className="h-3 w-3" />
            <span className="hidden sm:inline">Index</span>
            <kbd className="rounded-[2px] border border-border bg-bg px-1 py-px text-[9px] text-ink-muted">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            title="Print dossier / Save PDF"
            aria-label="Print dossier"
            className="hidden h-8 w-8 items-center justify-center rounded-sm border border-border bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:text-ink sm:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>

          <ThemeToggle />
        </div>
      </div>

      {/* Hairline reading progress rail */}
      <motion.div
        style={{ scaleX }}
        className="h-[1.5px] w-full origin-left bg-accent/80"
        aria-hidden="true"
      />
    </header>
  );
}
