"use client";

interface ArchitectureDiagramProps {
  projectId: string;
}

interface DiagramNode {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  accent?: boolean;
}

interface DiagramEdge {
  from: [number, number];
  to: [number, number];
}

const DIAGRAMS: Record<
  string,
  { caption: string; nodes: DiagramNode[]; edges: DiagramEdge[] }
> = {
  evallens: {
    caption: "Fig. 01 — EvalLens Modular Retrieval & Verification Topology",
    nodes: [
      { x: 14, y: 20, w: 120, h: 48, title: "Next.js + Entra ID", sub: "MSAL / User Scope" },
      { x: 168, y: 20, w: 124, h: 48, title: "Hybrid Search", sub: "BM25 + pgvector" },
      { x: 326, y: 20, w: 112, h: 48, title: "RRF Fusion", sub: "Adaptive Context", accent: true },
      { x: 472, y: 20, w: 114, h: 48, title: "Criterion Agents", sub: "Page-Level Read" },
      { x: 168, y: 108, w: 124, h: 48, title: "Shared KB Ingest", sub: "PDF.js / Chunks" },
      { x: 326, y: 108, w: 260, h: 48, title: "Schema-Validated Evidence + PDF Page Ref", sub: "Zod · 95% Evaluator Acceptance", accent: true },
    ],
    edges: [
      { from: [134, 44], to: [168, 44] },
      { from: [292, 44], to: [326, 44] },
      { from: [438, 44], to: [472, 44] },
      { from: [230, 108], to: [230, 68] },
      { from: [529, 68], to: [529, 108] },
    ],
  },
  "base-agent": {
    caption: "Fig. 02 — Base-Agent Agentic Workflow Builder & Execution Platform",
    nodes: [
      { x: 14, y: 20, w: 126, h: 48, title: "Next.js 16 + Flow", sub: "10 Nodes · AI Copilot" },
      { x: 174, y: 20, w: 132, h: 48, title: "LangGraph Engine", sub: "parallel · doc_batch", accent: true },
      { x: 340, y: 20, w: 124, h: 48, title: "Scoped Collections", sub: "HNSW · FTS · RRF" },
      { x: 496, y: 20, w: 90, h: 48, title: "Live Preview", sub: "HITL · Traces" },
      { x: 174, y: 108, w: 192, h: 48, title: "Fernet Tools & Approvals", sub: "HTTP · SQL · Python Process" },
      { x: 396, y: 108, w: 190, h: 48, title: "PG + Taskiq + R2 .xlsx", sub: "15 Migrations · 3-Sheet Export", accent: true },
    ],
    edges: [
      { from: [140, 44], to: [174, 44] },
      { from: [306, 44], to: [340, 44] },
      { from: [464, 44], to: [496, 44] },
      { from: [240, 68], to: [240, 108] },
      { from: [402, 68], to: [402, 108] },
      { from: [366, 132], to: [396, 132] },
    ],
  },
  "deep-research-engine": {
    caption: "Fig. 03 — Deep Research Engine 4-Plane Reference Architecture",
    nodes: [
      { x: 14, y: 20, w: 112, h: 48, title: "Streamlit UI", sub: ":8501 · HTTP/SSE" },
      { x: 158, y: 20, w: 130, h: 48, title: "Orchestrator", sub: ":8000 · LangGraph", accent: true },
      { x: 320, y: 20, w: 122, h: 48, title: "A2A 1.0 Server", sub: ":8002 · JSON-RPC" },
      { x: 474, y: 20, w: 112, h: 48, title: "FastMCP 4", sub: ":8001 · 7 Plugins", accent: true },
      { x: 158, y: 108, w: 194, h: 48, title: "Apache Kafka :9092", sub: "events · DLQ · Schema v1.0" },
      { x: 382, y: 108, w: 204, h: 48, title: "PostgreSQL 17 :5432", sub: "checkpoints · titles · idempotency", accent: true },
    ],
    edges: [
      { from: [126, 44], to: [158, 44] },
      { from: [288, 44], to: [320, 44] },
      { from: [442, 44], to: [474, 44] },
      { from: [223, 68], to: [223, 108] },
      { from: [336, 68], to: [336, 108] },
      { from: [404, 68], to: [404, 108] },
      { from: [352, 132], to: [382, 132] },
    ],
  },
  "simple-agent": {
    caption: "Fig. 04 — Simple Agent Page-Aware Document RAG & HITL Workspace",
    nodes: [
      { x: 14, y: 20, w: 126, h: 48, title: "Next.js 16 3-Col", sub: "Chat · PDF Viewer" },
      { x: 174, y: 20, w: 132, h: 48, title: "Mastra + AI SDK 6", sub: "gpt-6-luna · Tools", accent: true },
      { x: 340, y: 20, w: 122, h: 48, title: "pgvector (1p/chunk)", sub: "pageNumber Index" },
      { x: 494, y: 20, w: 92, h: 48, title: "PDF #page=N", sub: "Signed R2 URL", accent: true },
      { x: 174, y: 108, w: 194, h: 48, title: "R2 + BullMQ + LlamaParse", sub: "5-Phase Live Ingest" },
      { x: 398, y: 108, w: 188, h: 48, title: "Redis Lua · HITL · DLQ", sub: "Rate Limit & Safe Delete", accent: true },
    ],
    edges: [
      { from: [140, 44], to: [174, 44] },
      { from: [306, 44], to: [340, 44] },
      { from: [462, 44], to: [494, 44] },
      { from: [240, 108], to: [240, 68] },
      { from: [401, 108], to: [401, 68] },
      { from: [368, 132], to: [398, 132] },
    ],
  },
};

/**
 * Clean monochrome/cobalt inline SVG plate diagram for flagship dossiers.
 * Uses CSS variables so it adapts automatically between Light Vellum & Dark Graphite.
 */
export function ArchitectureDiagram({ projectId }: ArchitectureDiagramProps) {
  const diagram = DIAGRAMS[projectId];
  if (!diagram) return null;

  return (
    <figure className="overflow-hidden rounded-sm border border-border bg-bg">
      <div className="blueprint-grid overflow-x-auto p-3 sm:p-4">
        <svg
          viewBox="0 0 600 176"
          className="h-auto w-full min-w-[480px] sm:min-w-0"
          role="img"
          aria-label={diagram.caption}
        >
          <defs>
            <marker
              id={`arrow-${projectId}`}
              markerWidth="7"
              markerHeight="7"
              refX="6"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 7 3.5, 0 7"
                style={{ fill: "var(--accent)" }}
              />
            </marker>
          </defs>

          {/* Connectors */}
          {diagram.edges.map((edge, i) => (
            <line
              key={i}
              x1={edge.from[0]}
              y1={edge.from[1]}
              x2={edge.to[0]}
              y2={edge.to[1]}
              strokeWidth="1.25"
              markerEnd={`url(#arrow-${projectId})`}
              style={{ stroke: "var(--border-strong)" }}
            />
          ))}

          {/* Nodes */}
          {diagram.nodes.map((node) => (
            <g key={node.title}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="3"
                strokeWidth="1"
                style={{
                  fill: node.accent
                    ? "var(--accent-soft)"
                    : "var(--surface-elevated)",
                  stroke: node.accent
                    ? "var(--accent)"
                    : "var(--border-strong)",
                }}
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + node.h / 2 - 4}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                style={{
                  fill: node.accent ? "var(--accent)" : "var(--ink)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                {node.title}
              </text>
              <text
                x={node.x + node.w / 2}
                y={node.y + node.h / 2 + 12}
                textAnchor="middle"
                fontSize="8.8"
                style={{
                  fill: "var(--ink-muted)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {node.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
        <span>{diagram.caption}</span>
        <span className="text-cite sm:hidden">Swipe →</span>
      </figcaption>
    </figure>
  );
}
