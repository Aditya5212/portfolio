"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileCheck2 } from "lucide-react";
import { CITATIONS } from "@/data/profile";

interface CitationPinProps {
  id: number;
}

/**
 * Interactive superscript citation marker backed by the Monograph Evidence Ledger.
 * Mirrors the source-traceability pattern central to EvalLens and IOE workflows.
 */
export function CitationPin({ id }: CitationPinProps) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const note = CITATIONS[id];
  const open = hovered || pinned;

  useEffect(() => {
    if (!pinned) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setPinned(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPinned(false);
        setHovered(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [pinned]);

  if (!note) return null;

  return (
    <span
      ref={wrapperRef}
      className="relative inline-flex align-super"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={() => setPinned((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Source citation ${id}: ${note.label}`}
        className="ml-0.5 inline-flex items-center rounded-[2px] bg-cite-soft px-1 py-px font-mono text-[9px] font-medium leading-none text-cite transition-colors hover:bg-cite hover:text-accent-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cite"
      >
        [{id}]
      </button>

      <AnimatePresence>
        {open ? (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-72 -translate-x-1/2 rounded-sm border border-border-strong bg-surface-elevated p-3.5 text-left shadow-lg shadow-ink/5 sm:w-80"
          >
            <span className="mb-1.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-cite">
                <FileCheck2 className="h-3 w-3" />
                Evidence [{note.id}]
              </span>
              <span className="font-mono text-[10px] text-ink-muted">
                {note.org}
              </span>
            </span>
            <span className="block font-sans text-[12px] font-semibold text-ink">
              {note.label}
            </span>
            <span className="mt-1 block font-sans text-[12px] leading-relaxed text-ink-secondary">
              {note.detail}
            </span>
            <span className="mt-2 block border-t border-border pt-1.5 font-mono text-[10px] text-ink-muted">
              {note.source}
            </span>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
