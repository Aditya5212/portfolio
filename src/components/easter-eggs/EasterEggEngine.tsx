"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Coffee,
  Keyboard,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useToast } from "@/components/ui/ToastProvider";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

type ActiveModal = "memo" | "eval" | "shortcuts" | null;

const EVAL_LINES = [
  { text: "$ pytest tests/offline -q  # Base-Agent verified suites", muted: true },
  { text: "collecting ... targeted analytics & workflow suites", muted: true },
  { text: "✓ compiler::json_to_langgraph_10_nodes ........ PASSED", ok: true },
  { text: "✓ collections::strict_hybrid_rag_isolation .... PASSED", ok: true },
  { text: "✓ doc_batch::agentic_tools_59_cited_rows ...... PASSED", ok: true },
  { text: "✓ copilot::hitl_clarification_and_undo ........ PASSED", ok: true },
  { text: "✓ export::openpyxl_3_sheet_r2_cache ........... PASSED", ok: true },
  { text: "22 backend + 28 Vitest passed · hallucinations: 0 · coffee: needed", accent: true },
];

/**
 * Subtle, tasteful Applied-AI Easter eggs:
 * 1. Styled DevTools console greeting with discovery hints.
 * 2. Konami code (↑↑↓↓←→←→BA) toggles live Agent Telemetry HUD overlay.
 * 3. Triple-clicking the AD monogram opens a witty 20-second Recruiter Memo.
 * 4. Pressing `?` outside inputs opens the Keyboard & Secret Field Guide.
 * 5. Hidden ⌘K commands (`sudo`, `eval`, `coffee`) dispatch custom events here.
 */
export function EasterEggEngine() {
  const { showToast } = useToast();
  const [traceMode, setTraceMode] = useState(false);
  const [modal, setModal] = useState<ActiveModal>(null);

  // 1. Archival DevTools Console Greeting
  useEffect(() => {
    const titleStyle =
      "font-family: Georgia, serif; font-style: italic; font-size: 20px; color: #1b4965; padding: 4px 0;";
    const bodyStyle =
      "font-family: ui-monospace, monospace; font-size: 11px; color: #57554f; line-height: 1.6;";
    const hintStyle =
      "font-family: ui-monospace, monospace; font-size: 11px; color: #a65e2e;";

    // eslint-disable-next-line no-console
    console.log("%cAditya Shankar Dange — Applied AI Monograph", titleStyle);
    // eslint-disable-next-line no-console
    console.log(
      "%cChecking under the hood? Good engineering instinct.\nBuilt with Next.js 15, TypeScript, Tailwind v4 & Framer Motion.",
      bodyStyle
    );
    // eslint-disable-next-line no-console
    console.log(
      "%cSecrets: press ? · triple-click AD logo · try ↑↑↓↓←→←→BA · search 'sudo' or 'eval' in ⌘K",
      hintStyle
    );
  }, []);

  // 2. Global keyboard listeners (Konami + ? shortcut + Esc)
  useEffect(() => {
    let buffer: string[] = [];

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (event.key === "Escape") {
        if (modal) {
          setModal(null);
          return;
        }
        if (traceMode) {
          setTraceMode(false);
          showToast("Telemetry HUD closed");
          return;
        }
      }

      if (isTyping) return;

      if (event.key === "?" && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setModal((prev) => (prev === "shortcuts" ? null : "shortcuts"));
        return;
      }

      const normalized =
        event.key.length === 1 ? event.key.toLowerCase() : event.key;
      buffer = [...buffer, normalized].slice(-KONAMI.length);
      if (buffer.every((key, i) => key === KONAMI[i])) {
        buffer = [];
        setTraceMode((prev) => {
          const next = !prev;
          showToast(
            next
              ? "Konami unlocked: Agent Telemetry Mode ON"
              : "Agent Telemetry Mode OFF"
          );
          return next;
        });
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modal, showToast, traceMode]);

  // 3. Decoupled custom events fired by Header monogram & Command Palette
  useEffect(() => {
    const onMemo = () => setModal("memo");
    const onEval = () => setModal("eval");
    const onSudo = () =>
      showToast("sudo: Permission granted — strong engineering judgment found.");
    const onCoffee = () =>
      showToast("Espresso ready in Rome · Chai on standby in Pune.");

    window.addEventListener("ad:easter-memo", onMemo);
    window.addEventListener("ad:easter-eval", onEval);
    window.addEventListener("ad:easter-sudo", onSudo);
    window.addEventListener("ad:easter-coffee", onCoffee);
    return () => {
      window.removeEventListener("ad:easter-memo", onMemo);
      window.removeEventListener("ad:easter-eval", onEval);
      window.removeEventListener("ad:easter-sudo", onSudo);
      window.removeEventListener("ad:easter-coffee", onCoffee);
    };
  }, [showToast]);

  return (
    <>
      {/* Subtle Agent Telemetry HUD (unlocked via Konami code) */}
      <AnimatePresence>
        {traceMode ? (
          <motion.aside
            aria-label="Agent telemetry mode overlay"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="no-print fixed bottom-4 left-4 z-40 hidden max-w-xs rounded-sm border border-accent/40 bg-surface-elevated/95 p-3 font-mono text-[10px] shadow-xl backdrop-blur-md sm:block"
          >
            <div className="mb-1.5 flex items-center justify-between gap-4 border-b border-border pb-1.5">
              <span className="inline-flex items-center gap-1.5 text-accent">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-status-ok" />
                AGENT_TRACE: VERBOSE
              </span>
              <button
                type="button"
                onClick={() => setTraceMode(false)}
                aria-label="Close telemetry overlay"
                className="text-ink-muted hover:text-ink"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-ink-secondary">
              <dt className="text-ink-muted">RRF_K</dt>
              <dd className="text-right text-ink">60</dd>
              <dt className="text-ink-muted">GROUNDING</dt>
              <dd className="text-right text-status-ok">STRICT</dd>
              <dt className="text-ink-muted">NODE_TYPES</dt>
              <dd className="text-right text-ink">10 (LangGraph)</dd>
              <dt className="text-ink-muted">VERIFIED_TESTS</dt>
              <dd className="text-right text-ink">22 + 28 PASS</dd>
              <dt className="text-ink-muted">CORPUS</dt>
              <dd className="text-right text-cite">4–5k docs</dd>
            </dl>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      {/* Easter Egg Modals */}
      <AnimatePresence>
        {modal ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-sm border border-border-strong bg-surface-elevated shadow-2xl"
            >
              {/* 20-Second Executive Memo (triple-click AD monogram) */}
              {modal === "memo" ? (
                <div>
                  <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cite">
                      <Sparkles className="h-3.5 w-3.5" />
                      Secret Exhibit · 20s Recruiter Memo
                    </span>
                    <button
                      type="button"
                      onClick={() => setModal(null)}
                      aria-label="Close memo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-muted hover:bg-surface-muted hover:text-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-[28px] leading-tight text-ink">
                      Why teams keep Aditya on the{" "}
                      <em className="italic text-accent">hard AI problems.</em>
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-ink-secondary">
                      <li className="flex gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-status-ok" />
                        <span>
                          <strong className="text-ink">
                            Ships full vertical slices:
                          </strong>{" "}
                          Auth, Postgres/pgvector, hybrid RRF, agent loops, and
                          Next.js UI—not fragile notebooks.
                        </span>
                      </li>
                      <li className="flex gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-status-ok" />
                        <span>
                          <strong className="text-ink">
                            Obsessed with verification:
                          </strong>{" "}
                          95% evaluator acceptance at UN IFAD &amp; verified
                          offline + Vitest suites on Base-Agent.
                        </span>
                      </li>
                      <li className="flex gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-status-ok" />
                        <span>
                          <strong className="text-ink">
                            Found this Easter egg:
                          </strong>{" "}
                          Clearly you notice details too. Let&apos;s talk!
                        </span>
                      </li>
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                      <CopyEmailButton email={PROFILE.email} />
                      <span className="font-mono text-[10px] text-ink-muted">
                        Citation [∞] · Unlocked via AD ×3
                      </span>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Simulated Offline Eval Suite Modal (⌘K → eval) */}
              {modal === "eval" ? (
                <div>
                  <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                      <Terminal className="h-3.5 w-3.5" />
                      Playful Simulation · Offline Eval Suite
                    </span>
                    <button
                      type="button"
                      onClick={() => setModal(null)}
                      aria-label="Close terminal"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-muted hover:bg-surface-muted hover:text-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="bg-bg p-5 font-mono text-[11.5px] leading-relaxed">
                    {EVAL_LINES.map((line, i) => (
                      <motion.p
                        key={line.text}
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.16 }}
                        className={
                          line.ok
                            ? "text-status-ok"
                            : line.accent
                              ? "mt-2 border-t border-border pt-2 font-medium text-accent"
                              : "text-ink-muted"
                        }
                      >
                        {line.text}
                      </motion.p>
                    ))}
                    <p className="mt-3 text-[10px] text-ink-muted">
                      Note: Illustrative UI tribute to Base-Agent&apos;s verified
                      backend + Vitest suites (github.com/Aditya5212/Base-Agent).
                    </p>
                  </div>
                </div>
              ) : null}

              {/* Keyboard & Secret Index (? shortcut) */}
              {modal === "shortcuts" ? (
                <div>
                  <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
                      <Keyboard className="h-3.5 w-3.5 text-accent" />
                      Field Guide · Shortcuts &amp; Hidden Exhibits
                    </span>
                    <button
                      type="button"
                      onClick={() => setModal(null)}
                      aria-label="Close field guide"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-ink-muted hover:bg-surface-muted hover:text-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="space-y-3 p-6 font-mono text-[11.5px]">
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <span className="text-ink-secondary">Quick index</span>
                      <kbd className="rounded-[2px] border border-border bg-surface px-2 py-0.5 text-ink">
                        ⌘K / Ctrl+K
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <span className="text-ink-secondary">
                        Agent telemetry HUD
                      </span>
                      <kbd className="rounded-[2px] border border-border bg-surface px-2 py-0.5 text-cite">
                        ↑↑↓↓←→←→BA
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <span className="text-ink-secondary">
                        20s Recruiter Memo
                      </span>
                      <kbd className="rounded-[2px] border border-border bg-surface px-2 py-0.5 text-cite">
                        Click AD ×3
                      </kbd>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <span className="text-ink-secondary">
                        Hidden ⌘K commands
                      </span>
                      <span className="inline-flex items-center gap-1 text-accent">
                        sudo · eval · coffee
                        <Coffee className="h-3 w-3" />
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-secondary">
                        Close any overlay
                      </span>
                      <kbd className="rounded-[2px] border border-border bg-surface px-2 py-0.5 text-ink">
                        ESC
                      </kbd>
                    </div>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
