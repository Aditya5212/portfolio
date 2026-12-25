import type { ProjectStatus } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Production: "bg-status-ok-bg text-status-ok border-status-ok/20",
  "Open Source": "bg-accent-soft text-accent border-accent/20",
  Internal: "bg-surface-muted text-ink-secondary border-border",
  Beta: "bg-cite-soft text-cite border-cite/25",
  "In Development": "bg-cite-soft text-cite border-cite/25",
};

interface StatusPillProps {
  status: ProjectStatus;
  className?: string;
}

export function StatusPill({ status, className }: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em]",
        STATUS_STYLES[status],
        className
      )}
    >
      <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
