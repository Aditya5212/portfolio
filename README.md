# Aditya Shankar Dange — Applied AI Portfolio

A personal portfolio website built as an editorial engineering monograph (**"The Grounded Monograph"**), designed around source traceability, interactive system architecture blueprints, and production multi-agent engineering.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

---

## Highlights

- **Dual Editorial Themes:** Light-first **Archival Vellum** (`#f6f4ee`, UN cobalt `#1b4965`, citation ochre `#a65e2e`) with a persistent toggle to **Dark Graphite** (`#0c0d10`), paired with subtle paper grain and fine hairline borders.
- **Typography:** `Instrument Serif` (display headings), `Plus Jakarta Sans` (body), and `JetBrains Mono` (indices, contracts, and metadata) via `next/font/google`.
- **Interactive Evidence Citations (`[1]`–`[4]`):** Hover on desktop or tap on mobile to inspect backing project evidence; clicking pins the popover open, and narrow mobile screens render a safe bottom card. Backed by a formal **`§ 06` Evidence & Source Ledger**.
- **Flagship Case Studies & Slide-Over Dossiers (`§ 01`):** Domain filter chips (`All`, `RAG / Retrieval`, `Multi-Agent`, `Full-Stack`, `Open Source`) across 4 flagship dossiers (**EvalLens**, **Base-Agent**, **Deep Research Engine**, **DocXter**) and 6 expandable archive systems (including **Simple Agent**). Each dossier includes inline monochrome/cobalt SVG architecture diagrams, trade-offs, sample contracts, and Previous/Next traversal.
- **Interactive Architecture Inspector (`§ 02`):** Stage-by-stage clickable blueprint canvas for **EvalLens Hybrid RAG**, **Base-Agent Platform**, and **Deep Research Engine** with design rationale and contract sketches.
- **Grounded Q&A Index:** Client-side, zero-API-key recruiter Q&A with topic filtering, cited answers, and jump-to-dossier actions.
- **Keyboard-First Navigation:** `⌘K` / `Ctrl+K` command palette, print-friendly stylesheet, live `ROME · PUNE` dual-timezone clock, responsive mobile drawer, toast feedback, custom `§ 404` page, dynamic `32×32` favicon (`src/app/icon.tsx`), and dynamic `1200×630` OpenGraph card (`src/app/opengraph-image.tsx`).
- **Subtle Applied-AI Easter Eggs:** Press `?` for the Field Guide, open DevTools Console for a greeting, try the Konami code (`↑↑↓↓←→←→BA`) for the Agent Telemetry HUD, triple-click the `AD` monogram for a 20s Recruiter Memo, or run `sudo`, `eval`, or `coffee` inside `⌘K`.

---

## Project Structure

```text
next.config.ts            # Next.js config (standalone output for Docker)
Dockerfile                # Multi-stage production container (Render-ready)
.dockerignore             # Excludes local artifacts, secrets, and private docs
render.yaml               # Optional one-click Render Blueprint manifest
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

### Option A — Deploy on Render (Docker)

This repo ships with a multi-stage `Dockerfile` (`output: "standalone"` in `next.config.ts`), a `.dockerignore`, and an optional `render.yaml` Blueprint.

#### Using the Render Dashboard (Manual Web Service)
1. Push the repository to GitHub (keep private career source files like `*.docx` untracked).
2. In the [Render Dashboard](https://dashboard.render.com/), click **New → Web Service** and connect your GitHub repo.
3. Configure the service:
   - **Runtime:** `Docker`
   - **Dockerfile Path:** `./Dockerfile`
   - **Docker Context:** `.`
   - **Health Check Path:** `/`
4. Click **Create Web Service**. Render injects `PORT` automatically (typically `10000`); the container binds to `0.0.0.0` and starts Next.js standalone `server.js`.
5. Once live, set `metadataBase` in `src/app/layout.tsx` to your Render or custom domain URL so OpenGraph/Twitter image links resolve cleanly, then redeploy.

> **Using Render's `Node` runtime instead of `Docker`?**
> Because `next.config.ts` uses `output: "standalone"` for the Docker image, **don't** run plain `pnpm run start` directly on Render's Node runtime (Next.js warns against `next start` with standalone output). Either switch **Language / Runtime → `Docker`** (recommended—Render hides Build/Start Command and uses `Dockerfile`), **or** if you stay on `Node`, use:
> - **Build Command:** `pnpm install --frozen-lockfile && pnpm run build && mkdir -p public .next/standalone/public && cp -r public/. .next/standalone/public && cp -r .next/static .next/standalone/.next/static`
> - **Start Command:** `HOSTNAME=0.0.0.0 node .next/standalone/server.js`

> **Free-tier note:** Render free web services spin down after inactivity, so the first request after idle may take a few seconds to wake up.

#### Using the Render Blueprint (`render.yaml`)
1. Push the repo to GitHub.
2. In Render, click **New → Blueprint**, select your repo, and Render will auto-configure the Docker web service from [render.yaml](render.yaml).

#### Test the Docker Image Locally
```bash
# Build the image
docker build -t aditya-dange-portfolio .

# Run locally on http://localhost:3005 (simulating Render's custom PORT)
docker run --rm -p 3005:10000 -e PORT=10000 aditya-dange-portfolio
```

#### Adding a Downloadable Resume PDF
Place your resume at `public/resume.pdf` and uncomment `resumeUrl: "/resume.pdf"` in `src/data/profile.ts`. The `.dockerignore` explicitly keeps `public/*.pdf` while excluding private `*.docx` and root-level `*.pdf` files from the container image.

---

### Option B — Deploy on Cloudflare (Workers Static Assets)

This repo includes [wrangler.jsonc](wrangler.jsonc) configured to serve the static Next.js export (`./out`) directly from Cloudflare's edge—no OpenNext adapter or `pnpm-workspace.yaml` needed.

1. Push the repository to GitHub.
2. In Cloudflare (**Workers & Pages → Build configuration**), set:
   - **Build command:** `NEXT_EXPORT=true pnpm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** `/`
3. Deploy. Your custom `§ 404` page, `/resume.pdf`, static favicon, and OpenGraph image are all served directly from `./out`.

---

### Option C — Deploy on Vercel

1. Push the repository to GitHub.
2. Import the repo in Vercel and deploy with default `pnpm` settings (no extra config required).
3. Add your production domain to `metadataBase` in `src/app/layout.tsx`.

---

## License

Personal portfolio source code — © Aditya Shankar Dange. Feel free to learn from the architecture and patterns, but please replace all personal data, project case studies, and branding before publishing your own version.
