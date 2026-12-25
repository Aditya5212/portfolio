import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
  rightMeta?: string;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  italicWord,
  description,
  rightMeta,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4 border-b border-border pb-6 md:mb-12 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="max-w-2xl">
        <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          <span className="text-cite">§ {index}</span>
          <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.04] tracking-[-0.02em] text-ink">
          {title}
          {italicWord ? (
            <>
              {" "}
              <em className="font-serif italic text-accent">{italicWord}</em>
            </>
          ) : null}
        </h2>
        {description ? (
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-secondary">
            {description}
          </p>
        ) : null}
      </div>
      {rightMeta ? (
        <div className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
          {rightMeta}
        </div>
      ) : null}
    </div>
  );
}
