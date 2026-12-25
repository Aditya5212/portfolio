# AGENTS.md — Contributor & AI Agent Guide

Guidance for coding agents and contributors working in this repository.

## Project Overview

- **Purpose:** Personal Applied AI & Full-Stack Engineer portfolio for Aditya Shankar Dange ("The Grounded Monograph").
- **Stack:** Next.js 15 (App Router), React 19, TypeScript (`strict: true`), Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion, Lucide React.
- **Package Manager:** `pnpm` (do not mix `npm`/`yarn` lockfiles; keep `pnpm-lock.yaml` in sync).

## Essential Commands

```bash
pnpm install              # Install dependencies
pnpm run dev              # Local dev server (pass -- -p <port> to override 3000)
pnpm exec tsc --noEmit    # Strict TypeScript check
pnpm run build            # Production build (fetches Google Fonts via next/font on first run)
pnpm run start            # Serve production build
```

> Note: On Windows PowerShell 5.1, chain commands with `;` and check `$LASTEXITCODE` (do not use `&&`).

## Architecture & Conventions

### 1. Single Source of Truth for Content
- All personal metadata, metrics, citations, pipelines, projects, archive items, experience entries, skills, education, and Q&A items live in **`src/data/profile.ts`**.
- Strict interfaces live in **`src/types/portfolio.ts`**. Always update types before adding fields to `profile.ts`.
- Do **not** hardcode duplicate profile copy, emails, URLs, or metrics directly inside components.
- Never fabricate metrics, credentials, or URLs (e.g. `linkedinUrl` is intentionally left for the owner to populate).

### 2. Design System & Aesthetic ("The Grounded Monograph")
- **Stay true to the editorial-engineering aesthetic:** warm alabaster light theme (**Archival Vellum** `#f6f4ee`) and matte dark toggle (**Graphite Spec** `#0c0d10`), UN cobalt accent (`--accent`), citation ochre (`--cite`), fine 1px borders, serif/sans/mono pairing (`Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono`).
- Avoid cliché neon gradients, heavy 3D blobs, or cluttered badge walls.
- **Always use semantic CSS variables/Tailwind theme tokens** (`bg-bg`, `bg-surface`, `bg-surface-elevated`, `text-ink`, `text-ink-secondary`, `text-ink-muted`, `border-border`, `text-accent`, `text-cite`, `text-status-ok`) so both light and dark modes stay balanced and accessible.

### 3. Modularity & Boundaries
- `src/components/layout/` — masthead (`Header`), mobile nav drawer, `Footer`, `ThemeProvider`, `ThemeToggle`, `CommandPalette`.
- `src/components/ui/` — reusable primitives (`CitationPin`, `StatusPill`, `SectionHeader`, `CopyEmailButton`, `DualClock`, `ToastProvider`).
- `src/components/dossier/` — `ProjectDossierDrawer` and `ArchitectureDiagram` (inline SVG plates using CSS variables).
- `src/components/sections/` — page bands (`HeroSection`, `SelectedWorkSection`, `PipelineShowcase`, `GroundedQASection`, `ExperienceSection`, `CapabilitiesSection`, `ContactSection`, `ReferencesSection`).
- `src/components/easter-eggs/` — `EasterEggEngine` (listens to custom `window` events `ad:easter-memo`, `ad:easter-eval`, `ad:easter-sudo`, `ad:easter-coffee`, Konami code, and `?`).

### 4. Responsive & Accessibility Rules
- Test changes at desktop (`1440×900`), iPhone (`390×844`), and compact Android (`360×780`).
- **Grid/flex overflow safety:** Put `min-w-0` on grid/flex columns that wrap `<pre>` code blocks and `max-w-full overflow-x-auto` on `<pre>` elements so `overflow-hidden` cards never clip text silently on mobile.
- **Inline SVGs:** Wrap wide architectural SVGs in `overflow-x-auto` with `min-w-[480px] sm:min-w-0` so node labels remain legible on narrow viewports.
- **Touch targets:** Keep mobile interactive icon buttons at least `36×36px` (`h-9 min-w-[36px]`), chips/inputs at `36–38px+`, and provide clear close/dismiss targets on floating cards.
- **Hydration safety:** Guard client-only values (`localStorage` theme, live `Intl.DateTimeFormat` clock) behind mount effects so SSR and client markup never mismatch.
- Respect `prefers-reduced-motion` (configured globally in `globals.css`). Use `viewport={{ once: true, amount: "some" }}` on below-the-fold Framer Motion reveals so fast scrolls do not leave sections faded.

### 5. Privacy & Security
- Do **not** commit `.env*`, secrets, API keys, or private career working docs (e.g., keep `Aditya_Dange_Master_Experience_Technical_Portfolio.docx` untracked).
- Do not add external analytics, trackers, or backend keys unless explicitly requested.

### 6. Git Workflow
- Use concise conventional commit messages (`feat:`, `fix:`, `chore:`, `docs:`).
- Always verify `pnpm exec tsc --noEmit` and `pnpm run build` pass before committing code changes.
- Verify UI changes visually in the browser (light + dark mode, mobile + desktop) and check for zero console errors and zero horizontal overflow.

### 7. Docker & Render Deployment
- **Standalone output:** Keep `output: "standalone"` in `next.config.ts` so `Dockerfile` produces a minimal non-root (`nextjs:nodejs`) runtime image running `node server.js`.
- **Network binding & dynamic `PORT`:** Always keep `HOSTNAME="0.0.0.0"` and respect `process.env.PORT` (Render injects `PORT` dynamically, typically `10000`). Do not hardcode `PORT` inside `render.yaml`.
- **Package manager parity:** Keep `pnpm@10.2.0` (activated via Corepack in `Dockerfile`) aligned with `pnpm-lock.yaml`, and always install with `--frozen-lockfile`.
- **Optional `public/` assets:** Keep `RUN mkdir -p public && pnpm run build` in the `builder` stage so builds succeed whether or not `public/resume.pdf` exists. Keep `!public/*.pdf` and `*.docx` rules in `.dockerignore` so private career docs are never baked into container images.
- **Health checks:** Keep `/` fast and returning HTTP `200` (used by both Docker `HEALTHCHECK` and Render `healthCheckPath: /`).
- **Local container check:** Before major deployment changes, run `docker build -t aditya-dange-portfolio .` and test with `docker run --rm -p 3005:10000 -e PORT=10000 aditya-dange-portfolio`.
- **Pre-deploy checklist:** Confirm `linkedinUrl` in `src/data/profile.ts` is populated, `metadataBase` in `src/app/layout.tsx` matches the live domain, and `pnpm exec tsc --noEmit` + `pnpm run build` pass.
