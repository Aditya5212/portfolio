"use client";

import { useEffect, useState } from "react";

interface TimeReadout {
  rome: string;
  pune: string;
}

function formatZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  }).format(date);
}

/**
 * Hydration-safe dual-timezone live clock reflecting Rome (UN IFAD) and Pune (Base).
 */
export function DualClock({ className }: { className?: string }) {
  const [times, setTimes] = useState<TimeReadout | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimes({
        rome: formatZone(now, "Europe/Rome"),
        pune: formatZone(now, "Asia/Kolkata"),
      });
    };
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  if (!times) {
    return (
      <span className={className} aria-hidden="true">
        ROME --:-- · PUNE --:--
      </span>
    );
  }

  return (
    <span className={className} title="Live local times">
      ROME {times.rome} · PUNE {times.pune}
    </span>
  );
}
