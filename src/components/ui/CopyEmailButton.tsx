"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "./ToastProvider";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
  label?: string;
}

export function CopyEmailButton({
  email,
  className,
  label = "Copy email",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      showToast(`Copied ${email}`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex min-h-[36px] items-center gap-2 rounded-sm border border-border bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        copied && "border-status-ok/40 bg-status-ok-bg text-status-ok",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          {label}
        </>
      )}
    </button>
  );
}
