"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BlueprintCursorGridProps {
  children: ReactNode;
  className?: string;
  /** "ambient" fades gently behind hero content; "canvas" is crisp for drafting boards. */
  variant?: "ambient" | "canvas";
}

/**
 * Lightweight cursor-reactive blueprint grid spotlight.
 * Updates CSS custom properties inside requestAnimationFrame (zero React re-renders per pixel)
 * and disables automatically on touch devices or prefers-reduced-motion.
 */
export function BlueprintCursorGrid({
  children,
  className,
  variant = "canvas",
}: BlueprintCursorGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setEnabled(finePointer && !reduceMotion);
  }, []);

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!enabled || !containerRef.current) return;
      const el = containerRef.current;
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
        el.style.setProperty("--glow-opacity", "1");
      });
    },
    [enabled]
  );

  const handlePointerLeave = useCallback(() => {
    if (!containerRef.current) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    containerRef.current.style.setProperty("--glow-opacity", "0");
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("relative", className)}
    >
      {enabled ? (
        <>
          <div
            aria-hidden="true"
            className={cn(
              "cursor-grid-highlight pointer-events-none absolute inset-0 z-0 transition-opacity duration-300",
              variant === "ambient"
                ? "cursor-grid-ambient"
                : "cursor-grid-canvas"
            )}
          />
          <div
            aria-hidden="true"
            className={cn(
              "cursor-grid-glow pointer-events-none absolute inset-0 z-0 transition-opacity duration-300",
              variant === "ambient" && "cursor-grid-glow-soft"
            )}
          />
        </>
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
