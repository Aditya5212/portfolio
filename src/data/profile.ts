import type {
  ArchitecturePipeline,
  CapabilityPillar,
  CitationNote,
  EducationEntry,
  ExperienceRole,
  GroundedQAEntry,
  ProfileConfig,
  ProjectCaseStudy,
  SecondaryWorkItem,
  SkillGroup,
  WorkFilterTag,
} from "@/types/portfolio";

/**
 * Single source of truth for Aditya Shankar Dange's portfolio.
 * Update `linkedinUrl` below with your exact LinkedIn profile URL before deploying.
 */
export const PROFILE: ProfileConfig = {
  name: "Aditya Shankar Dange",
  firstName: "Aditya",
  lastName: "Dange",
  monogram: "AD",
  headline: "Applied AI systems built for evidence, not just demos.",
  roles: [
    "Full-Stack AI Engineer",
    "Applied AI",
    "Agentic Systems",
  ],
  summary:
    "Nearly two years engineering document-grounded AI platforms, multi-agent workflows, and full-stack GenAI backends across product teams and the United Nations. Currently owning end-to-end AI architecture for UN IFAD's Independent Office of Evaluation.",
  locationBase: "Pune, India",
  locationCurrent: "Rome, Italy",
  coordinatesBase: "18.5204° N, 73.8567° E",
  coordinatesCurrent: "41.8902° N, 12.4922° E",
  email: "adityadange135@gmail.com",
  phone: "+91-7972003505",
  linkedinUrl: "https://www.linkedin.com/in/aditya-dange-adi01",
  githubUrl: "https://github.com/Aditya5212",
  githubSecondaryUrl: "https://github.com/aditya-dange-m0",
  resumeUrl: "/resume.pdf",
  availability: "Open to Full-Stack AI & Agentic Systems roles",
  metrics: [
    {
      value: "4–5k",
      label: "Evaluation Documents",
      sublabel: "Indexed inside EvalLens at UN IFAD",
      citationId: 1,
    },
    {
      value: "7–10d → <1d",
      label: "Turnaround Reduction",
      sublabel: "Stakeholder mapping & evidence extraction",
      citationId: 2,
    },
    {
      value: "95%",
      label: "Evaluator Acceptance",
      sublabel: "Source-verified extracted evidence blocks",
      citationId: 2,
    },
    {
      value: "10,000+",
      label: "Users Served",
      sublabel: "DocXter document-intelligence platform",
      citationId: 3,
    },
  ],
  links: [
    {
      label: "Email",
      href: "mailto:adityadange135@gmail.com",
      handle: "adityadange135@gmail.com",
    },
    {
      label: "GitHub",
      href: "https://github.com/Aditya5212",
      handle: "@Aditya5212",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aditya-dange-adi01",
      handle: "in/aditya-dange-adi01",
      external: true,
    },
  ],
};

/**
 * Monograph citation footnotes backing inline [n] pins across the page.
 * Reflects the source-traceability philosophy behind EvalLens and IOE evaluation workflows.
 */
export const CITATIONS: Record<number, CitationNote> = {
  1: {
    id: 1,
    label: "EvalLens Platform Scope",
    org: "UN IFAD / IOE",
    source: "EvalLens Architecture · May 2026 – Present",
    detail:
      "Centralized AI platform serving 60–65 evaluation staff across 4,000–5,000 indexed evaluation documents with Microsoft Entra ID auth, PostgreSQL, Prisma, pgvector, and Azure OpenAI.",
  },
  2: {
    id: 2,
    label: "Workflow Turnaround & Quality",
    org: "UN IFAD / IOE",
    source: "Criteria Evidence Extractor & Stakeholder Mapping",
    detail:
      "Multi-agent RAG workflows compressed stakeholder mapping and criteria-based extraction from 7–10 days to under one day (including review iterations), with 95% of extracted evidence accepted by evaluators.",
  },
  3: {
    id: 3,
    label: "DocXter Production Scale",
    org: "CloudRedux",
    source: "DocXter Platform · Jan – Jun 2025",
    detail:
      "Document-intelligence and knowledge-management web application serving 10,000+ users; built Next.js workflows and helped migrate from static RAG to agentic page-level retrieval.",
  },
  4: {
    id: 4,
    label: "Base-Agent Platform",
    org: "Open Source",
    source: "github.com/Aditya5212/Base-Agent",
    detail:
      "Full-stack Agentic Workflow Builder with AI Workflow Creation (Copilot + HITL chips), Agentic Research (scoped Collections + parallel/doc_batch + tool-calling), and LLM Data Analytics (3-level Visual Schemas, Table/CSV/3-sheet .xlsx exports). Built on FastAPI, LangGraph (10 nodes), Next.js 16 + React Flow, PostgreSQL/pgvector, Taskiq, R2 (59 cited rows across SM1–SM3; 22 backend + 28 frontend tests).",
  },
  5: {
    id: 5,
    label: "Deep Research Engine",
    org: "Open Source",
    source: "github.com/Aditya5212/deep-research-engine",
    detail:
      "4-plane multi-agent reference stack separating FastAPI + LangGraph orchestration (:8000), A2A 1.0 sub-agent server (:8002), 7 read-only FastMCP 4 plugins (:8001), Kafka + DLQ + Schema v1.0 observability, PostgreSQL 17 durability, and 28 zero-credit unit tests.",
  },
};

/**
 * Interactive architecture pipelines featured in the Live System Inspector.
 */
export const ARCHITECTURE_PIPELINES: ArchitecturePipeline[] = [
  {
    id: "evallens",
    tabLabel: "EvalLens Hybrid RAG",
    title: "Exploration–Exploitation Retrieval Pipeline",
    orgTag: "UN IFAD / IOE",
    summary:
      "Balances broad discovery across 4,000–5,000 institutional reports with verifiable page-level reading before emitting schema-validated evidence.",
    stages: [
      {
        id: "ingest",
        index: "01",
        label: "Ingest & Parse",
        shortRole: "Shared KB pathway",
        tech: ["PDF.js", "PostgreSQL", "pgvector"],
        description:
          "Documents enter once through a shared Knowledge Base pathway. Page-level chunking preserves document IDs, physical page numbers, and ownership metadata for downstream access control.",
        decision:
          "Build ingestion once as a shared platform primitive instead of duplicating parsers across every evaluation module.",
        artifactSnippet: `{
  "docId": "ioe-pcrv-2026-042",
  "page": 17,
  "accessScope": "entra-user-scoped",
  "embedding": "indexed"
}`,
      },
      {
        id: "hybrid",
        index: "02",
        label: "BM25 + Semantic",
        shortRole: "Multi-query search",
        tech: ["BM25", "Embeddings", "pgvector"],
        description:
          "Executes multi-query lexical search (catching exact acronyms, project codes, and criteria labels) alongside semantic vector similarity inside document-bounded filters.",
        decision:
          "Institutional reports are dense with exact evaluation jargon where pure vector search misses recall; pairing BM25 closes that gap.",
        artifactSnippet: `queries = expand(criterion_prompt)
lexical  = bm25_search(queries, doc_filter)
semantic = vector_search(queries, doc_filter)`,
      },
      {
        id: "rrf",
        index: "03",
        label: "RRF Fusion",
        shortRole: "Rank reconciliation",
        tech: ["Reciprocal Rank Fusion", "Context Builder"],
        description:
          "Fuses lexical and semantic candidate lists via Reciprocal Rank Fusion, then switches adaptively between broad-context pass-through for small corpora and targeted retrieval for large ones.",
        decision:
          "Avoids fragile score-normalization weights between BM25 and cosine similarity while preserving diverse high-signal pages.",
        artifactSnippet: `rrf_score(d) = Σ 1 / (k + rank_i(d))
if total_pages <= threshold:
  mode = "broad_context"
else:
  mode = "targeted_hybrid"`,
      },
      {
        id: "agent",
        index: "04",
        label: "Page-Level Read",
        shortRole: "Criterion agents",
        tech: ["Azure OpenAI", "Mastra / AI SDK", "Tool Calling"],
        description:
          "Criterion-specific agents perform targeted retrieval and read full surrounding pages rather than isolated snippets, verifying quotes and reconciling conflicting statements.",
        decision:
          "Separating discovery from reading reduces hallucinated summaries and ensures nuance across multi-page findings isn't truncated.",
        artifactSnippet: `step: "read_source_page"
target: { doc: "ioe-pcrv-2026-042", pages: [16, 17, 18] }
verify: exact_quote_attribution`,
      },
      {
        id: "verify",
        index: "05",
        label: "Schema & Source",
        shortRole: "Auditable output",
        tech: ["Zod Schema", "Next.js", "Source Preview"],
        description:
          "Outputs structured evidence blocks tagged with criterion, sub-criterion, verbatim quote, and clickable page provenance so evaluators verify directly against the PDF.",
        decision:
          "For UN evaluation teams, traceability beats verbosity—every generated claim must open its exact supporting page.",
        artifactSnippet: `{
  "criterion": "Effectiveness",
  "subCriterion": "Innovation",
  "quoteVerified": true,
  "sourceRef": "p. 17 · Open PDF"
}`,
      },
    ],
  },
  {
    id: "base-agent",
    tabLabel: "Base-Agent Platform",
    title: "Agentic Workflow Builder & AI Automation Platform",
    orgTag: "Open Source · Full-Stack",
    summary:
      "A visual platform for designing, running, and monitoring multi-step AI workflows—bringing AI-assisted creation, agentic research, and structured data analytics together in one workspace.",
    stages: [
      {
        id: "spec",
        index: "01",
        label: "Visual Builder",
        shortRole: "10 node types + AI",
        tech: ["Next.js 16", "React Flow", "Draft 2020-12"],
        description:
          "Authors any multi-step agent DAG visually in React Flow or via the left-side multi-session AI Builder Copilot (with auto-apply, undo stack, and inline HITL clarification chips), plus optional zero-JSON 3-level Visual Schema Builder for structured outputs.",
        decision:
          "Lets teams design and iterate on agent workflows without hand-writing JSON while keeping strict bidirectional schema validation underneath.",
        artifactSnippet: `{
  "nodes": ["start","retrieve","chat","doc_batch",
            "parallel","tool_call","conditional",
            "human_approval","code","end"],
  "copilot": { "hitlChips": true, "undo": true }
}`,
      },
      {
        id: "compile",
        index: "02",
        label: "Graph Compiler",
        shortRole: "JSON → LangGraph",
        tech: ["LangGraph", "FastAPI", "Python 3.12"],
        description:
          "Compiles validated DAG specs into LangGraph StateGraphs supporting parallel fan-out branches (conflict-safe reducers), iterative doc_batch loops (concurrency 1–5), and strict Draft 2020-12 JSON output extraction with auto-repair retry.",
        decision:
          "Separating declarative topology from execution lets every run validate connectivity, cycles, and node contracts before spending tokens.",
        artifactSnippet: `graph = compile_workflow(spec)
# 10 executable nodes (subgraph reserved)
# parallel: continue_partial | fail_fast
# doc_batch: full_text | focused_rag`,
      },
      {
        id: "rag",
        index: "03",
        label: "Scoped Agentic RAG",
        shortRole: "Collections + Tools",
        tech: ["pgvector HNSW", "FTS + RRF", "LightRAG"],
        description:
          "Many-to-many Knowledge Collections (up to 500 docs) enforce strict collection_id isolation across Hybrid RAG and direct agentic chat tool-calling (hybrid_document_search, multi_query_search, read_document_chunks).",
        decision:
          "Attaching collections directly to LLM Chat lets agents explore documents iteratively—extracting 59 cited rows across SM1–SM3 vs 15 rows single-pass.",
        artifactSnippet: `tools: [
  "hybrid_document_search",
  "multi_query_search",
  "read_document_chunks"
]
scope: "strict collection_id (<= 500 docs)"`,
      },
      {
        id: "tools",
        index: "04",
        label: "Tools & HITL Gates",
        shortRole: "Fernet · Interrupts",
        tech: ["Fernet Crypto", "HTTP / SQL", "Approvals"],
        description:
          "Runs custom HTTP (idempotency-key safe retries), read-only parameterized SQL, and policy-checked child-process Python tools with Fernet secret encryption at rest—plus human_approval interrupts, pause, cancel, and resume.",
        decision:
          "Decrypted secrets never enter prompt context, and code nodes are documented honestly as trusted child-process execution rather than an OS sandbox.",
        artifactSnippet: `execute_tool(
  kind="api | code | database",
  secrets="fernet_encrypted_at_rest",
  controls=["pause", "approve", "resume"]
)`,
      },
      {
        id: "export",
        index: "05",
        label: "Preview & Export",
        shortRole: "Live DAG · .xlsx · PG",
        tech: ["PostgreSQL", "Taskiq", "openpyxl", "R2"],
        description:
          "Taskiq workers lease runs with heartbeats, stream redacted traces into an n8n-style live execution preview (WorkflowSnapshotGraph), and surface Table view, formula-safe CSV, and 3-sheet styled .xlsx exports cached in Cloudflare R2 for structured workflows.",
        decision:
          "Unifies live observability with built-in tabular exports—turning document-evaluation and research runs directly into shareable spreadsheets.",
        artifactSnippet: `GET /api/v1/workflows/runs/{id}/export.xlsx
sheets: ["Summary", "Extracted Data",
         "Evidence Citations"]
cache:  "workflow_exports/{user}/{run}/results.xlsx"`,
      },
    ],
  },
  {
    id: "deep-research",
    tabLabel: "Deep Research Engine",
    title: "4-Plane Multi-Agent Architecture (A2A 1.0 · MCP · Kafka · PG)",
    orgTag: "Open Source · Python",
    summary:
      "Separates orchestration, remote agent execution (A2A 1.0), read-only tool hosting (FastMCP 4), event streaming (Kafka), and durable state (PostgreSQL 17) across decoupled services.",
    stages: [
      {
        id: "orchestrator",
        index: "01",
        label: "UI + Orchestrator",
        shortRole: "FastAPI · LangGraph",
        tech: ["FastAPI", "LangGraph", "Streamlit", "SSE"],
        description:
          "Isolated HTTP/SSE Streamlit UI (:8501) talks only to the FastAPI + LangGraph orchestrator (:8000), which plans, enforces autonomy policies (supervised, balanced, autonomous), delegates tasks, and synthesizes cited reports.",
        decision:
          "External MCP tools never bind directly to the orchestrator—enforcing strict separation between planning/budget control and tool execution.",
        artifactSnippet: `POST /research/chat
{
  "thread_id": "t_019",
  "autonomy_level": "balanced",
  "max_tool_calls": 12
}`,
      },
      {
        id: "a2a",
        index: "02",
        label: "A2A 1.0 Server",
        shortRole: "Control & Task Plane",
        tech: ["A2A 1.0", "JSON-RPC", "SSE", "HITL"],
        description:
          "Remote domain sub-agent server (:8002/agent/) executes delegated sub-questions over A2A 1.0 JSON-RPC/SSE with context_id thread reuse and TASK_STATE_INPUT_REQUIRED pause/resume for two-tier HITL approvals.",
        decision:
          "Task dispatch and HITL resumes stay on synchronous/SSE A2A HTTP—never conflated with the async observability bus.",
        artifactSnippet: `GET /agent/.well-known/agent-card.json
state: "TASK_STATE_INPUT_REQUIRED"
resume: POST /research/session/{id}/resume`,
      },
      {
        id: "mcp",
        index: "03",
        label: "FastMCP 4 Plugins",
        shortRole: "7 Read-Only Servers",
        tech: ["FastMCP 4", "Streamable HTTP", "MCP"],
        description:
          "Mounts 7 independent read-only Streamable HTTP endpoints (/arxiv, /github, /sec, /packages, /hn, /osv, /tavily) exclusively to A2A sub-agents—hot-connectable live from the UI with zero restarts.",
        decision:
          "Filters out autonomous tavily_research on connect so every sub-agent stays bounded by step-by-step budget and HITL policy.",
        artifactSnippet: `plugins: [
  "/arxiv/mcp", "/github/mcp", "/sec/mcp",
  "/packages/mcp", "/hn/mcp", "/osv/mcp",
  "/tavily/mcp" // tavily_research filtered
]`,
      },
      {
        id: "kafka",
        index: "04",
        label: "Kafka + DLQ",
        shortRole: "Event & Observability",
        tech: ["Apache Kafka", "DLQ", "Schema v1.0"],
        description:
          "Streams structured progress, tool calls, HITL transitions, and errors via research.events (keyed by thread_id) to the UI over SSE—complete with Dead Letter Queue (research.events.dlq), embedded Schema Registry v1.0, and in-memory fallback.",
        decision:
          "Decouples real-time observability from task control so bursts or broker outages never drop research state or break delegation.",
        artifactSnippet: `topic: "research.events"
dlq:   "research.events.dlq"
schema_version: "1.0" // SHA-256 checked
fallback: "in-memory when offline"`,
      },
      {
        id: "postgres",
        index: "05",
        label: "PostgreSQL 17",
        shortRole: "Durability & Idempotency",
        tech: ["PostgreSQL 17", "psycopg", "Checkpoints"],
        description:
          "Persists LangGraph conversation checkpoints, LLM-generated session_titles, and processed_events for atomic idempotent Kafka consumption (INSERT ... ON CONFLICT DO NOTHING).",
        decision:
          "One relational durability plane guarantees resumable sessions and duplicate-safe event processing backed by 28 offline unit tests.",
        artifactSnippet: `tables: [
  "checkpoints",      // LangGraph state
  "session_titles",   // LLM titles
  "processed_events"  // idempotent Kafka
]`,
      },
    ],
  },
];

/**
 * Flagship case studies rendered as featured cards + slide-over dossiers.
 */
export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: "evallens",
    index: "01",
    title: "EvalLens",
    subtitle: "Institutional AI Platform for UN Evaluation Workflows",
    organization: "UN IFAD · Independent Office of Evaluation",
    period: "May 2026 – Present",
    status: "Internal",
    featured: true,
    domain: "Document Intelligence · Multi-Agent RAG",
    tags: ["RAG / Retrieval", "Multi-Agent", "Full-Stack"],
    summary:
      "End-to-end AI platform serving 60–65 evaluation staff across 4,000–5,000 evaluation documents—housing Criteria Evidence Extractor, Stakeholder Mapping, IOE AI Assistant, and automated dashboards behind one Entra ID–secured foundation.",
    problem:
      "Evaluation specialists spent 7–10 days manually combing through dense multi-hundred-page project reports to extract criteria-mapped evidence and reconcile stakeholder roles—while needing strict institutional security, private ownership checks, and verifiable page-level provenance.",
    approach: [
      "Architected a modular shared platform so authentication (Microsoft Entra ID / MSAL), Knowledge Base ingestion, embeddings, retrieval, streaming, and UI primitives are built once and reused across every AI module.",
      "Implemented exploration–exploitation retrieval combining multi-query BM25 and semantic search with Reciprocal Rank Fusion (RRF), adaptive context construction, and targeted page-level reading.",
      "Built two multi-agent workflows: Criteria Evidence Extractor (criterion-specific agents emitting schema-validated, page-cited evidence blocks) and Stakeholder Mapping (reconciling planned vs. actual roles across documents).",
      "Coordinated full-stack delivery spanning Next.js App Router, TypeScript, PostgreSQL, Prisma, pgvector, Azure OpenAI, and CI/CD coordination with IFAD ICT.",
    ],
    decisions: [
      {
        title: "Shared Modular Platform Over Standalone Tools",
        rationale:
          "Eliminated duplicated parsing, auth, and RAG plumbing across modules while guaranteeing consistent citation UX and access controls.",
      },
      {
        title: "Hybrid RRF + Page-Level Reading",
        rationale:
          "Pure vector search misses exact evaluation codes and terminology; pairing BM25 with RRF and reading full source pages preserves recall and nuance.",
      },
      {
        title: "Traceability as a First-Class Contract",
        rationale:
          "Every extracted row links back to physical document/page coordinates and exact source text—reviewers audit evidence instead of trusting black-box prose.",
      },
    ],
    outcomes: [
      "Compressed stakeholder mapping and criteria-based evidence extraction turnaround from 7–10 days to under one day, including review iterations.",
      "Achieved 95% evaluator acceptance rate on extracted, source-verified evidence blocks.",
      "Unified Q&A, report/dashboard synthesis, and Excel export inside one secure workspace for 60–65 IOE staff.",
    ],
    metrics: [
      { label: "Corpus Size", value: "4,000–5,000 docs" },
      { label: "Active Staff", value: "60–65" },
      { label: "Turnaround", value: "7–10d → <1d" },
      { label: "Acceptance", value: "95%" },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "pgvector",
      "Azure OpenAI",
      "Entra ID",
      "BM25 + RRF",
      "Mastra",
    ],
    spec: {
      title: "Sample Evidence Block Schema",
      language: "json",
      code: `{
  "module": "criteria-evidence-extractor",
  "perspective": "IFAD_POP",
  "criterion": "Effectiveness",
  "subCriterion": "Target Group Reach",
  "documentId": "ioe-report-2026-108",
  "physicalPage": 34,
  "evidenceQuote": "Verbatim passage extracted from source PDF...",
  "provenance": { "verified": true, "openPage": 34 }
}`,
    },
  },
  {
    id: "base-agent",
    index: "02",
    title: "Base-Agent",
    subtitle: "Agentic Workflow Builder · AI Workflow Creation · Research · LLM Data Analytics",
    organization: "Open Source · Full-Stack Platform",
    period: "2026 · Active",
    status: "Open Source",
    featured: true,
    domain: "Agentic Workflow Builder · Platform",
    tags: ["Multi-Agent", "Full-Stack", "RAG / Retrieval", "Open Source"],
    summary:
      "A full-stack agentic workflow builder that lets teams design, run, and monitor AI automations—combining visual orchestration, AI-assisted workflow creation, agentic research, and LLM data analytics in one workspace.",
    problem:
      "Teams building real AI automation shouldn't stitch together separate tools for visual DAG authoring, AI-assisted workflow generation, multi-document agentic research, and structured LLM data analytics—nor sacrifice encrypted secrets, approvals, live execution visibility, or crash recovery.",
    approach: [
      "Agentic Workflow Builder: JSON-to-LangGraph compiler with 10 executable node types (start, end, chat, retrieve, tool_call, conditional, human_approval, code, parallel, doc_batch), React Flow canvas, conflict-safe parallel reducers, worker leases/heartbeats, and 15 async Alembic migrations on PostgreSQL + pgvector.",
      "AI Workflow Creation: Vertical multi-session AI Builder Copilot translating plain English directly onto the canvas with tenant-aware context (collections, schemas, tools), auto-apply change receipts, multi-step undo, and inline HITL clarification chips.",
      "Agentic Research: Reusable Knowledge Collections (up to 500 docs) with strict collection_id isolation across Hybrid RAG (pgvector HNSW + FTS + RRF), LightRAG, parallel fan-out branches, iterative doc_batch loops, and direct LLM Chat RAG tool-calling (59 verbatim cited rows across 3 supervision reports).",
      "LLM Data Analytics & Exports: Zero-JSON 3-level Visual Schema Builder (with Supporting evidence quote toggles & Draft 2020-12 sync), strict structured JSON extraction with auto-repair retry, smart Table view, formula-safe CSV, and styled 3-sheet openpyxl .xlsx exports cached in Cloudflare R2—plus Fernet-encrypted custom tools (HTTP, SQL, policy-checked child-process Python).",
    ],
    decisions: [
      {
        title: "Declarative Workflow Core, Pluggable Use Cases",
        rationale:
          "Keeping the compiler, state reducers, tool registry, and approval controls domain-agnostic lets the same engine power internal copilots, API automations, and deep document-evaluation pipelines.",
      },
      {
        title: "Direct Agentic Collection Tool-Calling Over Rigid Retrieve Steps",
        rationale:
          "Binding hybrid_document_search, multi_query_search, and read_document_chunks directly to ChatNode lets agents explore attached Knowledge Collections iteratively while enforcing strict tenant/collection isolation.",
      },
      {
        title: "Visual Authoring With Strict Runtime Boundaries",
        rationale:
          "Non-developers author DAGs and 3-level schemas visually with bidirectional Draft 2020-12 sync; dedicated short-lived AsyncSessionLocal() per parallel branch keeps concurrency safe, and code nodes are scoped honestly as trusted child-process execution rather than an OS sandbox.",
      },
    ],
    outcomes: [
      "Delivered full UI 0–UI 7 visual workflow workspace (agents, playground, knowledge/collections, schemas, tools, workflows, live run monitor, admin).",
      "Proven on a real evaluation use case across 3 supervision reports (SM1–SM3): 59 verbatim cited rows × 6 cols vs 15 rows from single-pass retrieve.",
      "Verified across 22/22 targeted backend offline suites and 28/28 frontend Vitest tests with 0 typecheck/lint errors.",
    ],
    metrics: [
      { label: "Node Types", value: "10" },
      { label: "Cited Rows", value: "59 (4×)" },
      { label: "Migrations", value: "15" },
      { label: "Verified Tests", value: "22 + 28" },
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "LangGraph",
      "Next.js 16",
      "React Flow",
      "PostgreSQL",
      "pgvector",
      "LightRAG",
      "Taskiq",
      "Cloudflare R2",
      "openpyxl",
    ],
    repoUrl: "https://github.com/Aditya5212/Base-Agent",
    spec: {
      title: "Platform Runtime Contract",
      language: "json",
      code: `{
  "engine": "Base-Agent",
  "workspace": "Next.js 16 + React Flow + AI Copilot",
  "nodeTypes": 10,
  "collections": { "maxDocs": 500, "strictIsolation": true },
  "agenticChat": "59 cited rows across SM1–SM3 (~4x single-pass)",
  "exports": ["Table View", "RFC 4180 CSV", "3-Sheet .xlsx (R2)"],
  "migrations": 15,
  "verifiedSuites": { "backendOffline": "22/22", "frontendVitest": "28/28" }
}`,
    },
  },
  {
    id: "deep-research-engine",
    index: "03",
    title: "Deep Research Engine",
    subtitle: "4-Plane Multi-Agent Reference Architecture (A2A 1.0 · FastMCP 4 · Kafka · PG 17)",
    organization: "Open Source · Personal Project",
    period: "2025 – 2026",
    status: "Open Source",
    featured: true,
    domain: "Multi-Agent Systems · Event Streaming",
    tags: ["Multi-Agent", "RAG / Retrieval", "Open Source"],
    summary:
      "Runnable multi-service reference architecture separating orchestration (FastAPI + LangGraph), remote agent execution (A2A 1.0), 7 hot-pluggable read-only MCP servers (FastMCP 4), Kafka event streaming with DLQ & schema registry, and PostgreSQL 17 durability—paired with an isolated HTTP/SSE Streamlit UI.",
    problem:
      "Monolithic research scripts mix orchestration, tool access, live observability, HITL pauses, and durable state inside one process—making it hard to enforce autonomy budgets, recover from stream failures, or swap external knowledge sources safely.",
    approach: [
      "Split the system into 4 explicit architectural planes across three Python servers (:8000 Orchestrator, :8002 A2A 1.0 sub-agent server, :8001 FastMCP 4 plugin server) plus an HTTP-only Streamlit UI (:8501) with zero backend imports.",
      "Wired 7 independent read-only Streamable HTTP MCP plugins (arXiv, GitHub, SEC EDGAR, PyPI/npm, Hacker News, OSV/CVE, Tavily) exclusively to A2A sub-agents, allowing live connect/disconnect/custom HTTP plugin registration with zero restarts.",
      "Implemented two-tier HITL autonomy policies (supervised, balanced, autonomous) using A2A 1.0 TASK_STATE_INPUT_REQUIRED pause/resume and context_id thread reuse.",
      "Built a resilient Apache Kafka observability pipeline (research.events, research.events.dlq), Postgres-backed idempotent deduplication (processed_events), embedded JSON Schema Registry v1.0 with SHA-256 fingerprints, and an in-memory SSE fallback.",
      "Added a zero-credit verification suite with 28 unit tests (DLQ, idempotency, schema drift, eval harness) plus an offline policy, citation, and cost evaluation runner (python -m evals.runner).",
    ],
    decisions: [
      {
        title: "Kafka Strictly for Observability, Not Task Dispatch",
        rationale:
          "Task delegation and HITL resumes travel over A2A 1.0 HTTP/JSON-RPC while Kafka carries decoupled progress/error events—preventing broker hiccups from corrupting agent control flow.",
      },
      {
        title: "Sub-Agent-Only, Read-Only MCP Plugins",
        rationale:
          "Keeps the orchestrator focused on planning, budgets, and cited synthesis while sub-agents access external knowledge safely—even filtering out tavily_research on connect to stay bounded.",
      },
      {
        title: "Atomic Idempotency & In-Memory Fallback",
        rationale:
          "Combines Postgres INSERT ... ON CONFLICT DO NOTHING deduplication with graceful SSE fallback so the UI stays live even if Kafka is offline.",
      },
    ],
    outcomes: [
      "Delivered a runnable single-command multi-service stack (start_all.py --with-docker) with live Source Cards and one-click .md report export.",
      "Ships 7 hot-pluggable read-only MCP knowledge providers plus custom HTTP MCP plugin support at runtime.",
      "Verified with 28 zero-credit unit tests and an offline policy/citation/cost/schema eval harness.",
    ],
    metrics: [
      { label: "Planes", value: "4 Decoupled" },
      { label: "MCP Plugins", value: "7 Read-Only" },
      { label: "Unit Tests", value: "28 Zero-Credit" },
      { label: "License", value: "MIT" },
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "LangGraph",
      "A2A 1.0",
      "FastMCP 4",
      "Apache Kafka",
      "PostgreSQL 17",
      "Streamlit",
      "Docker Compose",
    ],
    repoUrl: "https://github.com/Aditya5212/deep-research-engine",
    spec: {
      title: "4-Plane Service Topology",
      language: "text",
      code: `[Streamlit UI :8501] ── HTTP / SSE only (zero backend imports)
         │
         ▼
[Main Orchestrator :8000]  FastAPI + LangGraph (autonomy · budgets · synthesis)
    ├── Control Plane ───▶ [A2A 1.0 Server :8002]  JSON-RPC/SSE + HITL
    │                           └── Tool Plane ──▶ [FastMCP 4 :8001]
    │                                              arXiv · GitHub · SEC · PyPI/npm
    │                                              HN · OSV/CVE · Tavily (read-only)
    ├── Event Plane ─────▶ [Apache Kafka :9092]    research.events · DLQ · Schema v1.0
    └── Durability Plane ─▶ [PostgreSQL 17 :5432]  checkpoints · titles · processed_events`,
    },
  },
  {
    id: "simple-agent",
    index: "04",
    title: "Simple Agent",
    subtitle: "ChatGPT-Style Chatbot & Document-RAG Template",
    organization: "Independent Project",
    period: "2026",
    status: "Open Source",
    featured: true,
    domain: "Chatbot Template · Document RAG",
    tags: ["RAG / Retrieval", "Full-Stack", "Multi-Agent", "Open Source"],
    summary:
      "A production-ready, ChatGPT-style chatbot and document-RAG template featuring a clean monochrome workspace, streaming chat, side-by-side signed-URL PDF previews, clickable page citations, and approval-gated tool execution.",
    problem:
      "Most document chatbots bury sources inside detached snippets, skip upload progress visibility, and let agents trigger destructive actions without approval—making answers slow to verify and risky to trust.",
    approach: [
      "3-Column Split Workspace: Built a ChatGPT-style Sidebar | Chat | Signed-URL PDF Viewer layout with drag-to-resize divider, #page=N&zoom=page-width rendering, page stepper/zoom, clickable citation chips, live 5-phase ingestion stepper, and an editable Working Memory Inspector.",
      "Page-Aware Ingestion & RAG: Magic-byte MIME validation → Cloudflare R2 → BullMQ/Redis → LlamaParse → 1-page-per-chunk indexing in pgvector (text-embedding-3-small, 1536 dims) with session-scoped similaritySearchDocuments and direct readDocumentPages.",
      "Streaming Agent & HITL Tools: Powered by Mastra 1.91 + AI SDK 6 + OpenAI gpt-6-luna with concurrent session title generation, SSRF-safe fetchWebPage, and approval-gated deleteDocument (Allow/Deny continuation cards).",
      "Production Hardening: BullMQ deletion retry queue with DLQ, atomic Redis Lua rate limiting (per-scope, fail-open on Redis outage), Pino redacted logging with correlation IDs, NextAuth v5, and per-conversation token/cost tracking (/usage).",
    ],
    decisions: [
      {
        title: "1-Page-Per-Chunk Indexing Over Fixed Token Windows",
        rationale:
          "Storing pageNumber directly in pgvector metadata keeps every citation aligned to a real PDF page so clicking any chip jumps straight to #page=N side-by-side.",
      },
      {
        title: "Auth-Gated Pure Server Component Landing Page",
        rationale:
          "Unauthenticated visitors render / with zero chat JS bundle loaded, keeping initial load crisp while signed-in users jump straight to /chat/new.",
      },
      {
        title: "Queue-Backed Deletions & Fail-Open Rate Limits",
        rationale:
          "A BullMQ deletion worker with DLQ cleans up pgvector, R2, and DB rows reliably, while atomic Redis Lua rate limits protect cost without taking the app down on Redis blips.",
      },
    ],
    outcomes: [
      "End-to-end grounded citation loop from upload to exact clickable PDF page inside one monochrome workspace.",
      "Full production operational hygiene: DLQ deletion retries, per-scope Lua rate limits, redacted Pino logs, and /usage cost tracking.",
      "Clean warm-stone light/dark monochrome UI synced across landing and chat workspace.",
    ],
    metrics: [
      { label: "Chunking", value: "1 Page / Chunk" },
      { label: "Layout", value: "3-Col Split" },
      { label: "Ingest", value: "5-Phase Live" },
      { label: "Hardening", value: "HITL + DLQ" },
    ],
    stack: [
      "Next.js 16",
      "Mastra",
      "AI SDK 6",
      "Prisma 7",
      "pgvector",
      "BullMQ",
      "Redis",
      "Cloudflare R2",
      "LlamaParse",
      "NextAuth v5",
    ],
    spec: {
      title: "Page-Aware RAG & Deletion Pipeline",
      language: "text",
      code: `[Upload] Magic-byte check → Cloudflare R2 → BullMQ/Redis
   │
   ▼  (5-phase live stepper: upload → parse → chunk → embed → index)
[LlamaParse] → 1-page-per-chunk → pgvector (1536 dims, pageNumber index)
   │
   ▼
[Mastra + AI SDK 6 · gpt-6-luna]
   ├── similaritySearchDocuments / readDocumentPages → #page=N PDF Viewer
   ├── fetchWebPage (SSRF-safe)
   └── deleteDocument (HITL Allow/Deny) → BullMQ deletion queue + DLQ`,
    },
  },
];

/**
 * Additional notable systems rendered in the compact Monograph Index.
 */
export const SECONDARY_WORK: SecondaryWorkItem[] = [
  {
    id: "ai-app-gen",
    index: "05",
    title: "AI Application-Generation Platform",
    org: "M0 Ventures",
    year: "2025–2026",
    status: "Production",
    tags: ["Multi-Agent", "Full-Stack"],
    summary:
      "Orchestrator–subagent platform using Next.js, NestJS, and Python with context isolation, summarization, offloading, concurrent sandbox lifecycle snapshots, and image/video generation.",
    stack: ["Next.js", "NestJS", "Python", "Sandboxes", "Multi-Agent"],
    details: [
      "Designed orchestrator–subagent execution with context isolation, summarization, offloading, and selective task delegation.",
      "Engineered sandbox lifecycle management: environment creation, snapshots, restoration of files/dependencies, and concurrent orchestration.",
      "Integrated image generation and video generation pipelines into the end-to-end build workflow.",
    ],
  },
  {
    id: "superagent",
    index: "06",
    title: "SuperAgent — MCP Productivity Assistant",
    org: "M0 Ventures",
    year: "2025–2026",
    status: "Internal",
    tags: ["Multi-Agent"],
    summary:
      "MCP-enabled AI assistant with automatic tool selection across Google and Microsoft ecosystems, custom MCP servers, and automated document/presentation generation.",
    stack: ["MCP", "Tool Selection", "Google Workspace", "Microsoft 365"],
    details: [
      "Automatic tool routing over custom MCP servers without brittle hardcoded intent trees.",
      "Cross-ecosystem integrations spanning Google and Microsoft productivity suites for document and slide generation.",
    ],
  },
  {
    id: "pcrv-audit",
    index: "07",
    title: "PCRV Audit Trail Intelligence",
    org: "UN IFAD / IOE",
    year: "2026",
    status: "Beta",
    tags: ["RAG / Retrieval", "Multi-Agent"],
    summary:
      "LLM-based structured extraction over 92 formal Management–IOE audit trails (2022–2026 YTD) preserving exact speaker attribution, quotation verification, and physical PDF pages.",
    stack: ["Structured Extraction", "Versioned Prompts", "Taxonomy", "QA Gates"],
    details: [
      "Structured hierarchy separating document → exchange → criterion / dimension → recurring issues array.",
      "Versioned extraction prompts (v4.2 / v4.6) with review gates flagging quote repair or uncertain speaker pairing.",
    ],
  },
  {
    id: "qualitative-collector",
    index: "08",
    title: "AI Qualitative Data Collector",
    org: "UN IFAD / IOE",
    year: "2026",
    status: "Internal",
    tags: ["Full-Stack", "RAG / Retrieval"],
    summary:
      "Standalone AI tool independently developed for IOE evaluation workflows alongside contributions to Grant Agreement Analysis and automated digest pipelines.",
    stack: ["Python", "Next.js", "LLM Extraction", "n8n"],
    details: [
      "Independently architected and built to support qualitative evidence collection across IOE evaluation assignments.",
      "Paired with scoping work on complex OCR/Docling-based Grant Agreement Analysis pipelines.",
    ],
  },
  {
    id: "healthcare-kb",
    index: "09",
    title: "Healthcare Knowledge-Base Chatbot",
    org: "M0 Ventures",
    year: "2025–2026",
    status: "Internal",
    tags: ["RAG / Retrieval", "Multi-Agent"],
    summary:
      "Document indexing, page-level retrieval tools, and agent-directed exploration backed by FastAPI microservices packaged in Docker for DevOps deployment.",
    stack: ["FastAPI", "Docker", "Page-Level RAG", "Python"],
    details: [
      "Built indexing pipelines and agent-directed page-level retrieval tools for dense healthcare knowledge corpora.",
      "Packaged FastAPI backend services into clean Docker containers ready for DevOps deployment.",
    ],
  },
  {
    id: "docxter",
    index: "10",
    title: "DocXter — Agentic Document Intelligence",
    org: "CloudRedux",
    year: "2025",
    status: "Production",
    tags: ["RAG / Retrieval", "Full-Stack"],
    summary:
      "Document-intelligence and knowledge-management platform serving 10,000+ users; built Next.js product workflows and helped migrate from static RAG to agentic page-level retrieval.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Vercel AI SDK", "Google ADK"],
    liveUrl: "https://docxter.app",
    details: [
      "Developed and maintained major portions of the Next.js frontend: user flows, document interaction, progress indicators, and session reliability fixes.",
      "Contributed to evolving static RAG and direct LLM calls into agent-driven, page-level retrieval with supporting metrics tools.",
    ],
  },
];

/**
 * Four architectural pillars — replaces noisy buzzword walls.
 */
export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    index: "01",
    title: "Grounded Retrieval & RAG",
    tagline: "High-recall discovery with verifiable source provenance.",
    points: [
      "Hybrid search combining BM25 lexical matching with semantic vectors via Reciprocal Rank Fusion (RRF).",
      "Adaptive context construction shifting between broad pass-through and targeted page-level reading.",
      "Document, Web, DB, and GraphRAG patterns with strict citation traceability.",
    ],
    anchorTools: ["pgvector", "BM25 + RRF", "Pinecone", "Weaviate"],
  },
  {
    index: "02",
    title: "Agentic Systems & Protocols",
    tagline: "Controllable multi-agent workflows built for production.",
    points: [
      "Orchestrator–subagent delegation with context isolation, summarization, and selective offloading.",
      "Declarative graph compilation, human approval gates, checkpointing, and runtime budgets.",
      "Clean interoperability across MCP tool servers and A2A multi-agent communication.",
    ],
    anchorTools: ["LangGraph", "Mastra", "MCP", "A2A", "Google ADK"],
  },
  {
    index: "03",
    title: "Full-Stack AI Delivery",
    tagline: "From database schema to responsive streaming UI.",
    points: [
      "End-to-end product architecture across Next.js App Router, React, TypeScript, NestJS, and FastAPI.",
      "Relational & vector persistence with PostgreSQL, Prisma, pgvector, MongoDB, and MySQL.",
      "Streaming UX, transparent agent progress states, and structured output validation.",
    ],
    anchorTools: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Prisma"],
  },
  {
    index: "04",
    title: "Cloud, Security & Evaluation",
    tagline: "Institutional-grade access control and quality discipline.",
    points: [
      "Microsoft Entra ID authentication, server-side ownership checks, and encrypted tool credentials.",
      "Cloud deployments across Azure OpenAI, AWS (Bedrock, S3, EC2), Cloudflare R2, and Docker.",
      "Retrieval diagnostics isolating recall, schema, and classification errors plus automated offline & Vitest suites.",
    ],
    anchorTools: ["Azure OpenAI", "AWS Bedrock", "Docker", "Entra ID", "Pytest"],
  },
];

/**
 * Chronological career timeline directly aligned with resume.
 */
export const EXPERIENCE: ExperienceRole[] = [
  {
    id: "ifad",
    index: "01",
    organization: "United Nations — IFAD (Independent Office of Evaluation)",
    orgShort: "UN IFAD / IOE",
    companyUrl: "https://www.ifad.org/",
    role: "AI & Data Intern",
    location: "Rome, Italy",
    period: "May 2026 – Present",
    type: "Full-Time · International Organization",
    summary:
      "Own end-to-end architecture and development of EvalLens—IOE's centralized AI platform—spanning requirements, frontend, backend, database, authentication, AI orchestration, and production readiness.",
    highlights: [
      {
        lead: "EvalLens platform ownership",
        detail:
          "Serves 60–65 evaluation staff across 4,000–5,000 evaluation documents with Next.js, TypeScript, PostgreSQL, Prisma, pgvector, Azure OpenAI, and Microsoft Entra ID, coordinating CI/CD with ICT.",
        citationId: 1,
      },
      {
        lead: "Measured turnaround reduction",
        detail:
          "Reduced stakeholder mapping and criteria-based evidence extraction from 7–10 days to under one day (including review iterations), with 95% of extracted evidence accepted by evaluators.",
        citationId: 2,
      },
      {
        lead: "Multi-agent RAG workflows",
        detail:
          "Built Criteria Evidence Extractor (criterion-specific agents with source-verified, page-level mapping) and Stakeholder Mapping (reconciling stakeholder involvement across project design and implementation).",
      },
      {
        lead: "Exploration–exploitation retrieval",
        detail:
          "Implemented multi-query hybrid search (BM25 + semantic) with Reciprocal Rank Fusion (RRF) for discovery, followed by targeted page-level reading inside the IOE AI Assistant.",
      },
      {
        lead: "Additional evaluation AI tools",
        detail:
          "Independently developed the standalone AI Qualitative Data Collector; contribute to Grant Agreement Analysis and PCRV Audit Trail Intelligence.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "pgvector",
      "Azure OpenAI",
      "Entra ID",
      "BM25 / RRF",
      "n8n",
    ],
  },
  {
    id: "m0",
    index: "02",
    organization: "M0 Ventures",
    orgShort: "M0 Ventures",
    companyUrl: "https://www.linkedin.com/company/m0ventures/",
    role: "Full-Stack GenAI Engineer (Agentic Systems)",
    location: "Hyderabad, India",
    period: "Jun 2025 – May 2026",
    type: "Full-Time · Applied AI",
    summary:
      "Backend-heavy agentic engineering across multi-agent orchestration, sandbox lifecycles, MCP assistants, context engineering, and cloud-deployed RAG services.",
    highlights: [
      {
        lead: "AI application-generation platform",
        detail:
          "Built with Next.js, NestJS, and Python using an orchestrator–subagent architecture featuring context isolation, summarization, offloading, and selective task delegation.",
      },
      {
        lead: "Sandbox lifecycle management",
        detail:
          "Engineered environment creation, snapshots, file/dependency restoration, and concurrent sandbox orchestration; integrated image and video generation.",
      },
      {
        lead: "SuperAgent (MCP assistant)",
        detail:
          "Created an MCP-enabled assistant with automatic tool selection, custom MCP servers, and Google/Microsoft ecosystem integrations for document and slide generation.",
      },
      {
        lead: "Healthcare KB chatbot & AWS delivery",
        detail:
          "Implemented document indexing, page-level retrieval tools, FastAPI services, Docker packaging, and RAG/GraphRAG workloads using AWS Bedrock, S3, and EC2.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "NestJS",
      "LangChain",
      "Mastra",
      "MCP / A2A",
      "AWS Bedrock",
      "Docker",
    ],
  },
  {
    id: "cloudredux",
    index: "03",
    organization: "CloudRedux",
    orgShort: "CloudRedux",
    companyUrl: "https://www.linkedin.com/company/cloudredux/",
    role: "GenAI Developer Intern",
    location: "Pune, India",
    period: "Jan 2025 – Jun 2025",
    type: "Internship · Full-Stack AI",
    summary:
      "Shipped core product UI and agentic document-retrieval upgrades for DocXter, a production document-intelligence and knowledge-management platform.",
    highlights: [
      {
        lead: "DocXter frontend ownership",
        detail:
          "Built and maintained major portions of the Next.js frontend serving 10,000+ users, covering user flows, document interaction, progress indicators, and application workflows.",
        citationId: 3,
      },
      {
        lead: "Static → Agentic RAG migration",
        detail:
          "Contributed to evolving from static RAG and direct LLM calls to agent-driven, page-level retrieval with supporting retrieval and metrics tools.",
      },
      {
        lead: "AI SDK & REST delivery",
        detail:
          "Integrated Vercel AI SDK and Google ADK workflows, built REST APIs, and resolved production issues affecting UX and session reliability.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "MERN",
      "Vercel AI SDK",
      "Google ADK",
      "Agentic RAG",
      "REST APIs",
    ],
  },
];

/**
 * Focused, structured skill groups matching the resume exactly.
 */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C++ (DSA)"],
  },
  {
    index: "02",
    category: "Frontend & Backend",
    items: ["React", "Next.js", "Node.js", "NestJS", "FastAPI", "REST APIs"],
  },
  {
    index: "03",
    category: "AI & LLM Engineering",
    items: [
      "RAG",
      "Agentic RAG",
      "Hybrid Retrieval (BM25)",
      "Semantic Search",
      "Reciprocal Rank Fusion",
      "Embeddings",
      "Context Engineering",
      "Structured Extraction",
      "LLM Evaluation",
    ],
  },
  {
    index: "04",
    category: "Agentic Systems & Frameworks",
    items: [
      "Multi-Agent Orchestration",
      "LangChain",
      "LangGraph",
      "Mastra",
      "Vercel AI SDK",
      "Google ADK",
      "MCP",
      "A2A",
    ],
  },
  {
    index: "05",
    category: "Databases & Vector Search",
    items: [
      "PostgreSQL",
      "pgvector",
      "MongoDB",
      "MySQL",
      "Prisma",
      "Pinecone",
      "Weaviate",
    ],
  },
  {
    index: "06",
    category: "Cloud & Engineering",
    items: [
      "AWS (S3, Bedrock, EC2)",
      "Azure OpenAI",
      "Microsoft Entra ID",
      "Cloudflare R2",
      "Docker",
      "Taskiq",
      "n8n",
      "Pytest",
    ],
  },
];

export const EDUCATION: EducationEntry = {
  degree: "B.E. in Artificial Intelligence and Data Science",
  institution: "P.E.S. Modern College of Engineering, Pune",
  period: "2021 – 2025",
  score: "CGPA 8.24 / 10",
  certifications: [
    { title: "Web Development", issuer: "CodeHelp", year: "2024" },
    { title: "Data Analysis with Python", issuer: "NPTEL", year: "2024" },
  ],
  languages: ["English", "Hindi", "Marathi"],
};

export const NAV_ITEMS = [
  { id: "work", label: "Work", index: "01" },
  { id: "architecture", label: "Systems", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "capabilities", label: "Stack", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
] as const;

export const WORK_FILTERS: WorkFilterTag[] = [
  "All",
  "RAG / Retrieval",
  "Multi-Agent",
  "Full-Stack",
  "Open Source",
];

/**
 * Curated deterministic Q&A index backing the interactive Grounded Q&A strip.
 * Zero external API keys required; every answer links back to monograph citations.
 */
export const GROUNDED_QA: GroundedQAEntry[] = [
  {
    id: "hybrid-rag",
    question: "How did you design hybrid RAG in EvalLens?",
    category: "Retrieval",
    answer:
      "EvalLens runs multi-query BM25 lexical search alongside semantic vector search inside pgvector, merges ranked candidates with Reciprocal Rank Fusion (RRF), and switches adaptively between broad-context pass-through and targeted page-level reading—so criterion agents cite exact source pages instead of isolated snippets.",
    citationIds: [1, 2],
    relatedProjectId: "evallens",
    keywords: ["rag", "hybrid", "bm25", "rrf", "retrieval", "evallens", "vector", "search", "pgvector"],
  },
  {
    id: "un-ifad-ownership",
    question: "What do you actually own at UN IFAD?",
    category: "Experience",
    answer:
      "I own end-to-end architecture and development of EvalLens—from Next.js frontend and Microsoft Entra ID auth to PostgreSQL/Prisma/pgvector, Azure OpenAI orchestration, and CI/CD coordination with ICT. I also built the Criteria Evidence Extractor, Stakeholder Mapping workflow, IOE AI Assistant retrieval, and the standalone AI Qualitative Data Collector.",
    citationIds: [1, 2],
    relatedProjectId: "evallens",
    keywords: ["ifad", "un", "united nations", "ioe", "own", "role", "responsibility", "entra"],
  },
  {
    id: "langgraph-compiler",
    question: "Why compile JSON to LangGraph in Base-Agent?",
    category: "Agent Infra",
    answer:
      "Hardcoding chains makes dynamic agent workflows fragile to edit and inspect. Compiling declarative JSON specs into LangGraph topologies across 10 executable node types (including parallel fan-out and doc_batch) lets teams configure Fernet-encrypted tools, HITL approval gates, strict Draft 2020-12 extraction, Knowledge Collections, and styled multi-sheet Excel exports in one Next.js 16 + React Flow workspace.",
    citationIds: [4],
    relatedProjectId: "base-agent",
    keywords: ["base-agent", "langgraph", "json", "compiler", "checkpoint", "tests", "approval", "sandbox"],
  },
  {
    id: "a2a-mcp",
    question: "How do you combine A2A, MCP, and Kafka in practice?",
    category: "Protocols",
    answer:
      "In Deep Research Engine, the FastAPI + LangGraph orchestrator delegates over A2A 1.0 (JSON-RPC/SSE with HITL pause/resume), while 7 read-only FastMCP 4 plugins attach exclusively to A2A sub-agents. Kafka handles decoupled event streaming, DLQ, and Schema v1.0 observability—never task dispatch—backed by PostgreSQL 17 checkpoints and idempotency.",
    citationIds: [5],
    relatedProjectId: "deep-research-engine",
    keywords: ["a2a", "mcp", "kafka", "dlq", "protocol", "superagent", "deep research", "tool", "fastmcp", "postgres"],
  },
  {
    id: "docxter-impact",
    question: "How did DocXter evolve from static to agentic RAG?",
    category: "Product",
    answer:
      "At CloudRedux (serving 10,000+ users), we moved away from single-pass static RAG and direct LLM calls toward agent-directed, page-level retrieval with metrics tools—paired with clearer Next.js document interaction flows and streaming progress states so users trust multi-step responses.",
    citationIds: [3],
    keywords: ["docxter", "cloudredux", "users", "frontend", "nextjs", "static", "agentic"],
  },
  {
    id: "simple-agent-citations",
    question: "How does Simple Agent map citations straight to PDF pages?",
    category: "Document RAG",
    answer:
      "Documents run through a 5-phase BullMQ/Redis pipeline using LlamaParse to index 1 page per chunk inside pgvector with pageNumber metadata. Clicking any citation chip opens the exact #page=N view in a side-by-side signed-URL PDF viewer, while destructive actions like deleteDocument pause behind HITL Allow/Deny cards.",
    citationIds: [1],
    relatedProjectId: "simple-agent",
    keywords: ["simple agent", "mastra", "bullmq", "redis", "llamaparse", "pdf", "page", "citation", "prisma"],
  },
];
