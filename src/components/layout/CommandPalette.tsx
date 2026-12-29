"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Coffee,
  Copy,
  FileCode2,
  FolderGit2,
  Moon,
  Printer,
  Search,
  Sparkles,
  Sun,
  Terminal,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  NAV_ITEMS,
  PROFILE,
  SECONDARY_WORK,
} from "@/data/profile";
import { useTheme } from "./ThemeProvider";
import { useToast } from "@/components/ui/ToastProvider";
import type { ProjectCaseStudy } from "@/types/portfolio";

interface CommandItem {
  id: string;
  group: "Sections" | "Case Studies" | "Actions";
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const items = useMemo<CommandItem[]>(() => {
    const sections: CommandItem[] = NAV_ITEMS.map((nav) => ({
      id: `nav-${nav.id}`,
      group: "Sections",
      title: `${nav.index} · ${nav.label}`,
      subtitle: `Jump to #${nav.id}`,
      icon: <ArrowRight className="h-3.5 w-3.5" />,
      onSelect: () => {
        const el = document.getElementById(nav.id);
        el?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    }));

    const studies: CommandItem[] = FEATURED_PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: "Case Studies",
      title: project.title,
      subtitle: `${project.organization} · ${project.status}`,
      icon: <FileCode2 className="h-3.5 w-3.5" />,
      onSelect: () => {
        onSelectProject(project);
        onClose();
      },
    }));

    const secondary: CommandItem[] = SECONDARY_WORK.slice(0, 2).map((item) => ({
      id: `sec-${item.id}`,
      group: "Case Studies",
      title: item.title,
      subtitle: `${item.org} · ${item.year}`,
      icon: <FolderGit2 className="h-3.5 w-3.5" />,
      onSelect: () => {
        document
          .getElementById("archive-index")
          ?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    }));

    const actions: CommandItem[] = [
      {
        id: "action-theme",
        group: "Actions",
        title: theme === "dark" ? "Switch to Light Vellum" : "Switch to Dark Graphite",
        subtitle: "Toggle editorial surface theme",
        icon:
          theme === "dark" ? (
            <Sun className="h-3.5 w-3.5" />
          ) : (
            <Moon className="h-3.5 w-3.5" />
          ),
        onSelect: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "action-email",
        group: "Actions",
        title: "Copy email address",
        subtitle: PROFILE.email,
        icon: <Copy className="h-3.5 w-3.5" />,
        onSelect: () => {
          navigator.clipboard
            ?.writeText(PROFILE.email)
            .then(() => showToast(`Copied ${PROFILE.email}`))
            .catch(() => {});
          onClose();
        },
      },
      {
        id: "action-print",
        group: "Actions",
        title: "Print / Save as PDF",
        subtitle: "Generate clean archival print layout",
        icon: <Printer className="h-3.5 w-3.5" />,
        onSelect: () => {
          onClose();
          window.setTimeout(() => window.print(), 150);
        },
      },
    ];

    return [...studies, ...secondary, ...sections, ...actions];
  }, [onClose, onSelectProject, showToast, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;

    const base = items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );

    const secrets: CommandItem[] = [];
    if ("sudo".includes(q) || q.includes("sudo") || q.includes("hire")) {
      secrets.push({
        id: "secret-sudo",
        group: "Actions",
        title: "sudo hire aditya",
        subtitle: "Hidden exhibit · elevated engineering privileges",
        icon: <Sparkles className="h-3.5 w-3.5" />,
        onSelect: () => {
          window.dispatchEvent(new CustomEvent("ad:easter-sudo"));
          onClose();
        },
      });
    }
    if ("eval".includes(q) || q.includes("test") || q.includes("pytest")) {
      secrets.push({
        id: "secret-eval",
        group: "Actions",
        title: "Run offline evaluation suite (Base-Agent)",
        subtitle: "Hidden exhibit · Base-Agent terminal tribute",
        icon: <Terminal className="h-3.5 w-3.5" />,
        onSelect: () => {
          window.dispatchEvent(new CustomEvent("ad:easter-eval"));
          onClose();
        },
      });
    }
    if ("coffee".includes(q) || "chai".includes(q) || q.includes("espresso")) {
      secrets.push({
        id: "secret-coffee",
        group: "Actions",
        title: "Brew espresso (Rome edition)",
        subtitle: "Hidden exhibit · Rome ⇄ Pune fuel status",
        icon: <Coffee className="h-3.5 w-3.5" />,
        onSelect: () => {
          window.dispatchEvent(new CustomEvent("ad:easter-coffee"));
          onClose();
        },
      });
    }

    return [...secrets, ...base];
  }, [items, onClose, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === "Enter" && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, filtered, onClose, open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation index"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-start justify-center bg-ink/35 px-4 pt-[14vh] backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-sm border border-border-strong bg-surface-elevated shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-ink-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to case studies, sections, or actions..."
                className="w-full bg-transparent text-[14px] text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <kbd className="rounded-[2px] border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center font-mono text-[12px] text-ink-muted">
                  No matching entries for &ldquo;{query}&rdquo;
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.onSelect}
                      className={`flex w-full items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-accent-soft text-accent"
                          : "text-ink hover:bg-surface-muted"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={
                            isActive ? "text-accent" : "text-ink-muted"
                          }
                        >
                          {item.icon}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-medium">
                            {item.title}
                          </span>
                          <span className="block truncate font-mono text-[11px] text-ink-muted">
                            {item.subtitle}
                          </span>
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
