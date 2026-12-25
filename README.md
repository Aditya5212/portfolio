# Aditya Shankar Dange — Applied AI Portfolio

A personal portfolio website built as an editorial engineering monograph (**"The Grounded Monograph"**), designed around source traceability, interactive system architecture blueprints, and production multi-agent engineering.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

---

## Highlights

- **Dual Editorial Themes:** Light-first **Archival Vellum** (`#f6f4ee`, UN cobalt `#1b4965`, citation ochre `#a65e2e`) with a persistent toggle to **Dark Graphite** (`#0c0d10`), paired with subtle paper grain and fine hairline borders.
- **Typography:** `Instrument Serif` (display headings), `Plus Jakarta Sans` (body), and `JetBrains Mono` (indices, contracts, and metadata) via `next/font/google`.
- **Interactive Evidence Citations (`[1]`–`[4]`):** Hover on desktop or tap on mobile to inspect backing project evidence; clicking pins the popover open, and narrow mobile screens render a safe bottom card. Backed by a formal **`§ 06` Evidence & Source Ledger**.
- **Flagship Case Studies & Slide-Over Dossiers (`§ 01`):** Domain filter chips (`All`, `RAG / Retrieval`, `Multi-Agent`, `Full-Stack`, `Open Source`) across 4 flagship dossiers (**EvalLens**, **Base-Agent**, **Deep Research Engine**, **DocXter**) and 5 expandable archive systems. Each dossier includes inline monochrome/cobalt SVG architecture diagrams, trade-offs, sample contracts, and Previous/Next traversal.
- **Interactive Architecture Inspector (`§ 02`):** Stage-by-stage clickable blueprint canvas for **EvalLens Hybrid RAG**, **Base-Agent Compiler**, and **Deep Research (A2A + MCP)** with design rationale and contract sketches.
- **Grounded Q&A Index:** Client-side, zero-API-key recruiter Q&A with topic filtering, cited answers, and jump-to-dossier actions.
- **Keyboard-First Navigation:** `⌘K` / `Ctrl+K` command palette, print-friendly stylesheet, live `ROME · PUNE` dual-timezone clock, responsive mobile drawer, toast feedback, custom `§ 404` page, dynamic `32×32` favicon (`src/app/icon.tsx`), and dynamic `1200×630` OpenGraph card (`src/app/opengraph-image.tsx`).
- **Subtle Applied-AI Easter Eggs:** Press `?` for the Field Guide, open DevTools Console for a greeting, try the Konami code (`↑↑↓↓←→←→BA`) for the Agent Telemetry HUD, triple-click the `AD` monogram for a 20s Recruiter Memo, or run `sudo`, `eval`, or `coffee` inside `⌘K`.

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css           # Tailwind v4 tokens (Light Vellum & Dark Graphite), grain & grid utilities
│   ├── layout.tsx            # Fonts, metadata, theme flash-prevention script, providers
│   ├── page.tsx              # Entry point rendering PortfolioApp
│   ├── icon.tsx              # Dynamic 32x32 favicon
│   ├── opengraph-image.tsx   # Dynamic 1200x630 OpenGraph share card
│   └── not-found.tsx         # Custom § 404 monograph page
├── components/
│   ├── PortfolioApp.tsx      # Top-level client orchestrator
│   ├── dossier/              # Slide-over dossier drawer & inline SVG architecture plates
│   ├── easter-eggs/          # Console banner, Konami HUD, secret modals
│   ├── layout/               # Header, mobile drawer, Footer, CommandPalette, ThemeProvider
│   ├── sections/             # Hero, Work, Pipeline, Grounded Q&A, Experience, Stack, Contact, Ledger
│   └── ui/                   # CitationPin, StatusPill, SectionHeader, CopyEmailButton, DualClock, Toast
├── data/
│   └── profile.ts            # Single source of truth for all content, links, projects & Q&A
├── lib/
│   └── utils.ts              # cn() class-merging utility
└── types/
    └── portfolio.ts          # Strict TypeScript interfaces
```

---

## Local Development

Requires **Node.js 20+** and **pnpm**.

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Typecheck
pnpm exec tsc --noEmit

# Production build & start
pnpm run build
pnpm run start
```

By default, the dev/production server runs at `http://localhost:3000` (pass `-- -p 3005` if port 3000 is busy).

---

## Customization

All portfolio content lives in **`src/data/profile.ts`**:

1. **LinkedIn URL:** Replace `linkedinUrl` with your exact profile slug.
2. **Downloadable Resume PDF:** Place your PDF at `public/resume.pdf` and uncomment `resumeUrl: "/resume.pdf"` inside `PROFILE` to enable the direct **Download CV** buttons in the header and mobile menu.
3. **Projects, Experience & Q&A:** Edit `FEATURED_PROJECTS`, `SECONDARY_WORK`, `ARCHITECTURE_PIPELINES`, `EXPERIENCE`, `CITATIONS`, or `GROUNDED_QA`.
4. **Metadata Base:** Set `metadataBase` in `src/app/layout.tsx` to your production URL before deploying so OpenGraph/Twitter image URLs resolve cleanly.

---

## Deployment

Works out of the box on **Vercel** (zero extra config) or any Node.js host supporting Next.js 15 App Router:

1. Push the repository to GitHub (keep private career source files like `*.docx` untracked).
2. Import the repo in Vercel and deploy with default `pnpm` settings.
3. Add your production domain to `metadataBase` in `src/app/layout.tsx`.

---

## License

Personal portfolio source code — © Aditya Shankar Dange. Feel free to learn from the architecture and patterns, but please replace all personal data, project case studies, and branding before publishing your own version.
