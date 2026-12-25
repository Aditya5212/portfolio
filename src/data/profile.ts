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
  // Replace with your exact profile slug, e.g. https://www.linkedin.com/in/your-handle
  linkedinUrl: "https://www.linkedin.com/",
  githubUrl: "https://github.com/Aditya5212",
  githubSecondaryUrl: "https://github.com/aditya-dange-m0",
  // Drop your PDF at public/resume.pdf and uncomment below to enable Download CV buttons:
  // resumeUrl: "/resume.pdf",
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
      href: "https://www.linkedin.com/",
      handle: "Connect on LinkedIn",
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
    label: "Base-Agent Runtime",
    org: "Open Source",
    source: "github.com/Aditya5212/Base-Agent",
    detail:
      "JSON-to-LangGraph compiler supporting 8 workflow node types, encrypted tool credentials, sandboxed Python/SQL/HTTP execution, PostgreSQL checkpointing, approval gates, and 194 offline tests.",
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
    tabLabel: "Base-Agent Compiler",
    title: "Declarative JSON-to-LangGraph Execution Engine",
    orgTag: "Open Source · Python",
    summary:
      "Compiles user-defined workflow specs into persistent, resumable LangGraph state machines with sandboxed tool execution and approval gates.",
    stages: [
      {
        id: "spec",
        index: "01",
        label: "Declarative Spec",
        shortRole: "8 node types",
        tech: ["JSON Schema", "FastAPI", "Pydantic"],
        description:
          "Workflows and dynamic agents are defined declaratively with typed inputs, routing conditions, runtime budgets, and encrypted tool credentials.",
        decision:
          "Declarative definitions make agent graphs versionable, inspectable, and safely configurable without shipping new code per workflow.",
        artifactSnippet: `{
  "workflow": "research-triage",
  "budget": { "maxSteps": 20, "timeoutSec": 180 },
  "nodes": ["agent", "tool", "router", "approval"]
}`,
      },
      {
        id: "compile",
        index: "02",
        label: "Graph Compiler",
        shortRole: "JSON → LangGraph",
        tech: ["LangGraph", "Python"],
        description:
          "Translates JSON graphs into runnable LangGraph topologies supporting eight distinct node types, conditional edges, and bounded retry transitions.",
        decision:
          "Decouples authoring UX from orchestration runtime so workflows remain deterministic to validate before execution begins.",
        artifactSnippet: `graph = compile_workflow(spec)
# Node registry: 8 validated types
# Validates edge reachability & cycles`,
      },
      {
        id: "tools",
        index: "03",
        label: "Sandboxed Tools",
        shortRole: "HTTP · Python · SQL",
        tech: ["Sandboxed Python", "SQL", "HTTP"],
        description:
          "Executes configured HTTP requests, isolated Python scripts, and parameterized SQL queries using encrypted per-agent credentials resolved only at runtime.",
        decision:
          "Never expose raw credentials to prompt context; inject decrypted secrets strictly inside the execution boundary.",
        artifactSnippet: `execute_tool(
  kind="python_sandbox",
  credentials="vault_ref://enc_key_09",
  timeout=30
)`,
      },
      {
        id: "gate",
        index: "04",
        label: "Approval Gates",
        shortRole: "Human-in-the-loop",
        tech: ["Interrupts", "State Control"],
        description:
          "Supports pause, resume, cancellation, and explicit human approval gates before sensitive or high-impact tool calls proceed.",
        decision:
          "Production agent systems need operator control planes—not just autonomous loops that run blind.",
        artifactSnippet: `{
  "status": "AWAITING_APPROVAL",
  "action": "sql_write_summary",
  "controls": ["approve", "edit", "cancel"]
}`,
      },
      {
        id: "persist",
        index: "05",
        label: "PG Checkpoint",
        shortRole: "Tracing & recovery",
        tech: ["PostgreSQL", "pgvector", "194 Tests"],
        description:
          "Persists execution checkpoints, traces, and worker state to PostgreSQL so interrupted runs recover cleanly without losing prior steps.",
        decision:
          "Backstopping agent state with a relational database enables full audit logs and deterministic offline testing (194 passing tests).",
        artifactSnippet: `checkpoint_id: "chk_88f21a"
state: "COMMITTED"
recovery: "idempotent_resume"
suite: "194 offline tests"`,
      },
    ],
  },
  {
    id: "deep-research",
    tabLabel: "Deep Research (A2A + MCP)",
    title: "Decoupled Multi-Service Research Architecture",
    orgTag: "Independent · Python",
    summary:
      "Separates client interaction, agent reasoning (A2A), and external research tooling (MCP) into clean authenticated services.",
    stages: [
      {
        id: "client",
        index: "01",
        label: "Client Gateway",
        shortRole: "Request & state",
        tech: ["Python", "Token Auth"],
        description:
          "Issues scoped research tasks with token-based authentication, tracks conversation state, and handles asynchronous result callbacks.",
        decision:
          "Keeping the client thin lets multiple interfaces drive the same research engine without coupling to agent internals.",
        artifactSnippet: `POST /tasks/research
Authorization: Bearer <scoped-token>
payload: { "query": "...", "kb_scope": "local" }`,
      },
      {
        id: "a2a",
        index: "02",
        label: "A2A Agent Server",
        shortRole: "Planning & delegation",
        tech: ["A2A Protocol", "Task Planner"],
        description:
          "Decomposes broad prompts into targeted sub-questions, manages multi-step research state, and coordinates parallel discovery paths.",
        decision:
          "Standardizing agent-to-agent boundaries via A2A makes the research planner composable across other multi-agent systems.",
        artifactSnippet: `plan: [
  "subquery_1: local_kb_evidence",
  "subquery_2: recent_web_sources",
  "synthesize: cross_verify_claims"
]`,
      },
      {
        id: "mcp",
        index: "03",
        label: "MCP Tool Server",
        shortRole: "Isolated capabilities",
        tech: ["MCP", "Async IO"],
        description:
          "Exposes web search, content extraction, and local knowledge-base retrieval through clean Model Context Protocol tool contracts.",
        decision:
          "MCP decouples tool lifecycle and rate limits from agent reasoning—tools can evolve independently of the planner.",
        artifactSnippet: `tools: [
  "kb.retrieve_chunks",
  "web.async_search",
  "web.fetch_extract"
]`,
      },
      {
        id: "merge",
        index: "04",
        label: "Async Synthesis",
        shortRole: "Grounded response",
        tech: ["Local RAG", "Web RAG"],
        description:
          "Runs asynchronous web research alongside private corpus retrieval, reconciles findings, and returns a grounded synthesis to the caller.",
        decision:
          "Returning verified async results prevents request timeouts on deep multi-source queries.",
        artifactSnippet: `{
  "status": "completed",
  "sources": { "local": 6, "web": 9 },
  "grounded": true
}`,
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
    subtitle: "Agent Builder & Dynamic Workflow Engine",
    organization: "Open Source · Personal Project",
    period: "2026 · In Development",
    status: "Open Source",
    featured: true,
    domain: "Agent Infrastructure · Workflow Compiler",
    tags: ["Multi-Agent", "Open Source"],
    summary:
      "A persistent FastAPI + LangGraph orchestration backend for dynamic agent creation, encrypted tool credentials, sandboxed HTTP/Python/SQL execution, and declarative JSON-to-LangGraph workflows with human approval gates.",
    problem:
      "Most agent frameworks excel at quick Python notebooks but break down when teams need dynamic workflow editing, encrypted per-tool secrets, pause/resume approvals, crash recovery, and hard runtime budgets.",
    approach: [
      "Engineered a JSON-to-LangGraph compiler supporting eight distinct workflow node types, conditional routing, and runtime graph validation.",
      "Built isolated tool execution pathways for HTTP APIs, sandboxed Python, and SQL queries backed by encrypted credential storage.",
      "Implemented PostgreSQL checkpointing, full execution tracing, pause/resume/cancellation controls, runtime budgets, and worker recovery.",
      "Backed orchestration invariants with 194 offline tests to catch compiler and state-transition regressions early.",
    ],
    decisions: [
      {
        title: "Declarative JSON Graphs Over Hardcoded Chains",
        rationale:
          "Separates workflow authoring from runtime deployment so complex multi-step topologies can be validated, stored, and resumed safely.",
      },
      {
        title: "PostgreSQL Checkpointing First",
        rationale:
          "Gives human-in-the-loop approvals and worker crash recovery durable transactional semantics without introducing unnecessary broker complexity.",
      },
    ],
    outcomes: [
      "Ships 8 composable workflow node types with human-in-the-loop approval gates and deterministic execution traces.",
      "Verified locally with 194 offline automated tests.",
      "Maintained publicly as an active open-source backend blueprint.",
    ],
    metrics: [
      { label: "Node Types", value: "8" },
      { label: "Test Suite", value: "194 offline" },
      { label: "Persistence", value: "PostgreSQL" },
      { label: "License", value: "Open Source" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "PostgreSQL",
      "pgvector",
      "Sandboxed Execution",
      "Pytest",
    ],
    repoUrl: "https://github.com/Aditya5212/Base-Agent",
    spec: {
      title: "Workflow Runtime Contract",
      language: "json",
      code: `{
  "engine": "Base-Agent",
  "compiler": "json-to-langgraph",
  "nodeTypes": 8,
  "tools": ["http", "python_sandbox", "sql"],
  "controls": {
    "humanApproval": true,
    "pauseResumeCancel": true,
    "checkpointStore": "postgresql",
    "workerRecovery": true
  },
  "offlineTests": 194
}`,
    },
  },
  {
    id: "deep-research-engine",
    index: "03",
    title: "Deep Research Engine",
    subtitle: "Multi-Service Grounded Research via A2A & MCP",
    organization: "Independent Project",
    period: "2025 – 2026",
    status: "Open Source",
    featured: true,
    domain: "Multi-Agent Systems · Protocols",
    tags: ["Multi-Agent", "RAG / Retrieval", "Open Source"],
    summary:
      "Decoupled multi-agent research engine separating the client, A2A agent server, and MCP research-tool server—combining local knowledge-base retrieval with asynchronous web research over token-authenticated calls.",
    problem:
      "Monolithic research scripts tangle prompt orchestration, web scraping, auth, and user session state together—making it hard to swap retrieval tools or scale slow asynchronous web research.",
    approach: [
      "Split the system into three clear services: a thin client, an A2A agent server handling planning and iterative synthesis, and an MCP tool server exposing web and local KB tools.",
      "Implemented token-based authentication between services to isolate tool access boundaries.",
      "Engineered asynchronous web research dispatch so multi-source queries execute concurrently and return grounded outputs back to the requesting client.",
    ],
    decisions: [
      {
        title: "Clean A2A / MCP Separation of Concerns",
        rationale:
          "A2A standardizes agent delegation while MCP standardizes tool discovery and execution—each layer scales and evolves independently.",
      },
      {
        title: "Local KB + Live Web Synthesis",
        rationale:
          "Combines private contextual grounding with fresh external research in one iterative workflow.",
      },
    ],
    outcomes: [
      "Demonstrates production-minded multi-service agent topology using open interoperability protocols.",
      "Published as a clean proof-of-concept architecture repository.",
    ],
    metrics: [
      { label: "Topology", value: "3 Services" },
      { label: "Protocols", value: "A2A + MCP" },
      { label: "Auth", value: "Token-Based" },
      { label: "Execution", value: "Async" },
    ],
    stack: ["Python", "A2A", "MCP", "Async Web Research", "RAG", "Token Auth"],
    repoUrl: "https://github.com/aditya-dange-m0/deep-research-poc",
    spec: {
      title: "Service Boundary Topology",
      language: "text",
      code: `[Client]
   │  Token Auth + Task Payload
   ▼
[A2A Agent Server] ── Iterative Planning & State
   │  MCP Tool Contracts
   ▼
[MCP Research Server]
   ├── Local Knowledge Base (RAG)
   └── Async Web Search & Extraction`,
    },
  },
  {
    id: "docxter",
    index: "04",
    title: "DocXter",
    subtitle: "Agentic Document Intelligence at 10,000+ User Scale",
    organization: "CloudRedux",
    period: "Jan 2025 – Jun 2025",
    status: "Production",
    featured: true,
    domain: "Full-Stack Product · Agentic RAG",
    tags: ["RAG / Retrieval", "Full-Stack"],
    summary:
      "Owned major portions of the Next.js frontend and helped evolve document intelligence from static RAG and direct LLM calls into agent-directed, page-level retrieval for a platform serving 10,000+ users.",
    problem:
      "Static top-k retrieval struggled on complex user documents where answers required navigating multiple sections, while rough loading and progress states hurt trust during multi-step AI responses.",
    approach: [
      "Built responsive Next.js user flows, document interaction views, streaming progress indicators, and workflow states in close collaboration with designers and backend engineers.",
      "Contributed to migrating static RAG and direct LLM calls toward agentic RAG equipped with page-level retrieval and supporting metrics tools.",
      "Resolved production UX/session reliability bugs and integrated Vercel AI SDK and Google ADK workflows.",
    ],
    decisions: [
      {
        title: "Agent-Directed Page-Level Retrieval",
        rationale:
          "Lets the model actively inspect relevant pages instead of relying on a single static retrieval pass.",
      },
      {
        title: "Transparent Progress States",
        rationale:
          "Clear intermediate UI states reduce perceived latency and keep users confident while retrieval steps execute.",
      },
    ],
    outcomes: [
      "Delivered core product experiences used by 10,000+ users.",
      "Improved document exploration quality by moving from static RAG to agentic retrieval workflows.",
    ],
    metrics: [
      { label: "User Reach", value: "10,000+" },
      { label: "Frontend", value: "Next.js" },
      { label: "Shift", value: "Static → Agentic" },
      { label: "Status", value: "Production" },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Vercel AI SDK",
      "Google ADK",
      "Agentic RAG",
    ],
    liveUrl: "https://docxter.app",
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
      "Retrieval diagnostics isolating recall, schema, and classification errors plus 194-test offline suites.",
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
      "Hardcoding chains makes dynamic agent workflows fragile to edit and inspect. Compiling declarative JSON specs into LangGraph topologies across 8 validated node types lets operators configure encrypted tools, conditional routing, human approval gates, runtime budgets, and PostgreSQL checkpoint recovery—all backed by 194 offline tests.",
    citationIds: [4],
    relatedProjectId: "base-agent",
    keywords: ["base-agent", "langgraph", "json", "compiler", "checkpoint", "tests", "approval", "sandbox"],
  },
  {
    id: "a2a-mcp",
    question: "How do you combine A2A and MCP in practice?",
    category: "Protocols",
    answer:
      "In Deep Research Engine, A2A handles agent-to-agent planning and delegation while MCP isolates external tool contracts (local KB retrieval and async web research) behind token-authenticated boundaries. I applied the same MCP tool separation in SuperAgent at M0 Ventures across Google and Microsoft ecosystems.",
    citationIds: [4],
    relatedProjectId: "deep-research-engine",
    keywords: ["a2a", "mcp", "protocol", "superagent", "deep research", "tool", "async"],
  },
  {
    id: "docxter-impact",
    question: "How did DocXter evolve from static to agentic RAG?",
    category: "Product",
    answer:
      "At CloudRedux (serving 10,000+ users), we moved away from single-pass static RAG and direct LLM calls toward agent-directed, page-level retrieval with metrics tools—paired with clearer Next.js document interaction flows and streaming progress states so users trust multi-step responses.",
    citationIds: [3],
    relatedProjectId: "docxter",
    keywords: ["docxter", "cloudredux", "users", "frontend", "nextjs", "static", "agentic"],
  },
];
