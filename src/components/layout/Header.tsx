"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Command, Download, Menu, Printer, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onOpenPalette: () => void;
}

export function Header({ onOpenPalette }: HeaderProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const logoClicksRef = useRef<{ count: number; timer: number | null }>({
    count: 0,
    timer: null,
  });

  const handleLogoClick = () => {
    const state = logoClicksRef.current;
    state.count += 1;
    if (state.timer) window.clearTimeout(state.timer);
    if (state.count >= 3) {
      state.count = 0;
      window.dispatchEvent(new CustomEvent("ad:easter-memo"));
      return;
    }
    state.timer = window.setTimeout(() => {
      state.count = 0;
    }, 600);
  };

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

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        "no-print sticky top-0 z-40 w-full transition-colors duration-200",
        scrolled || mobileMenuOpen
          ? "border-b border-border bg-bg/92 backdrop-blur-md"
          : "border-b border-transparent bg-bg/65 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Wordmark */}
        <MagneticButton strength={0.2} maxOffset={3}>
          <a
            href="#top"
            onClick={handleLogoClick}
            className="group flex items-center gap-2.5 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-border-strong bg-surface font-serif text-[14px] italic tracking-tight text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
              {PROFILE.monogram}
            </span>
            <span className="font-sans text-[13px] font-semibold tracking-[-0.01em]">
              {PROFILE.firstName}{" "}
              <span className="hidden font-normal text-ink-secondary sm:inline">
                {PROFILE.lastName}
              </span>
            </span>
          </a>
        </MagneticButton>

        {/* Primary Navigation (Desktop) */}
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
          {PROFILE.resumeUrl ? (
            <MagneticButton strength={0.2} maxOffset={3} className="hidden sm:inline-flex">
              <a
                href={PROFILE.resumeUrl}
                download
                className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-accent/30 bg-accent-soft px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-accent transition-colors hover:bg-accent hover:text-accent-ink"
              >
                <Download className="h-3 w-3" />
                CV
              </a>
            </MagneticButton>
          ) : null}

          <MagneticButton strength={0.18} maxOffset={3}>
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="inline-flex h-9 min-w-[36px] items-center justify-center gap-2 rounded-sm border border-border bg-surface px-2.5 font-mono text-[11px] text-ink-muted transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:h-8"
            >
              <Command className="h-3 w-3" />
              <span className="hidden sm:inline">Index</span>
              <kbd className="hidden rounded-[2px] border border-border bg-bg px-1 py-px text-[9px] text-ink-muted sm:inline">
                ⌘K
              </kbd>
            </button>
          </MagneticButton>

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

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:text-ink md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-surface md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col divide-y divide-border px-5 py-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between py-3 font-mono text-[12px] uppercase tracking-[0.1em]",
                    activeId === item.id ? "text-accent" : "text-ink"
                  )}
                >
                  <span>
                    <span className="mr-2.5 text-[10px] text-cite">
                      § {item.index}
                    </span>
                    {item.label}
                  </span>
                  <span className="text-[11px] text-ink-muted">→</span>
                </a>
              ))}
              <div className="flex items-center gap-2 py-3">
                {PROFILE.resumeUrl ? (
                  <a
                    href={PROFILE.resumeUrl}
                    download
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-accent px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent-ink"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download CV
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.print();
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-border bg-bg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / PDF
                </button>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      {/* Hairline reading progress rail */}
      <motion.div
        style={{ scaleX }}
        className="h-[1.5px] w-full origin-left bg-accent/80"
        aria-hidden="true"
      />
    </header>
  );
}
