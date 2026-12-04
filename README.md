# Arjun S — AI Engineer Portfolio (`arjun.dev`)

Neo-Brutalist portfolio for **Arjun S**, built with React 19, TypeScript, Tailwind CSS v4, Motion (`LazyMotion`), and Vite 6.

## Architecture & Key Features

- **Pages & Routing:** `/` (Home), `/projects`, `/experience`, `/resume` (read-only view + DOCX/PDF download), `/contact`, and custom `/404` (`public/404.html` + SPA fallback), with per-route `<title>`, `<meta name="description">`, canonical links, breadcrumbs, and JSON-LD (`Person`, `WebSite`, `LocalBusiness`, `BreadcrumbList`).
- **Single Source of Truth Content Model:** `src/data/portfolio.ts` centralizes profile metadata, skills, internships, projects, education, certifications, achievements, and `/resume` entries so editing once updates every section automatically.
- **Interactive Theme Switcher:** Pullable/clickable 3D hanging light bulb (`LightPullThemeSwitcher`) switching between Light Mode (`#00B4D8` blue accents, lit bulb) and Dark Mode (`#FF6B2B` orange accents, unlit bulb), persisted in `localStorage`.
- **Smooth Scroll-Spy Header:** Active section underline smoothly tracks `#about`, `#projects`, `#skills`, and `#contact` on scroll and handles mobile drawer navigation cleanly.
- **Live GitHub Contributions via GitHub Actions:** `.github/workflows/update-contributions.yml` runs every 6 hours (and on manual dispatch) via `scripts/update-contributions.mjs` to sync `public/data/contributions.json` for `@ARJUN-AIML`.
- **Counter-REA Bundle Shield (BLA):** `vite.config.ts` integrates `blaVitePlugin` (`bla-agents/bundler`) on the application bundle (`honeySourceMap: false`, `sourcemap: false`) alongside CSP/security headers in `vercel.json` and `public/_headers`.
  > **Security note:** Client-side obfuscation and BLA shielding raise the cost of automated static AST recovery, while any public static frontend remains observable at runtime in a browser. Never place private secrets or API keys in client code.

## Scripts

```bash
npm run dev                 # Start local dev server
npm run typecheck           # Run TypeScript compiler check
npm run build               # Production build with BLA shield & static route HTMLs
npm run preview             # Preview production dist/ locally
npm run sync:contributions  # Manually refresh public/data/contributions.json
npm run audit:bla           # Inspect production dist/ release exposure with BLA
npm run verify              # Run typecheck + production build
```

## How to Add, Edit, or Remove Content

Edit **`content.json`** right in the project root (with built-in IDE schema hints from `content.schema.json`), or run the interactive CLI helper:

```bash
npm run manage         # Interactive menu to add/remove skills, internships, projects, certs, or resume .docx
npm run check:content  # Validate content.json structure & resume file path
```

- **Skills (`skillGroups`, `marqueeTools`):** Add/edit/remove strings in `content.json` -> updates both the Skills marquee and `/resume` automatically. Place new SVG tiles inside `public/icons/`.
- **Internships (`internships`):** Add/edit/remove entries -> updates both Experience and `/resume`.
- **Projects (`featuredProject`, `projects`):** Add/edit/remove items (`colSpan`, `rowSpan`, optional `liveUrl`, `resumeBullets`).
- **Education, Certifications & Achievements (`education`, `certifications`, `achievements`):** Edit once to update both Education and `/resume`.
- **Resume `.docx` File:** Replace `public/Arjun-S-Resume.docx` directly or via `npm run manage` (option 8). Visitors view it read-only at `/resume` and can download `.docx` or save PDF without editing access.

## Custom Domain & Deployment

1. Update `public/CNAME`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `index.html`, `src/lib/seo.ts`, and `vite.config.ts` if deploying to a domain other than `arjun.dev`.
2. Deploy `dist/` to **Vercel** (`vercel.json` preconfigured), **Cloudflare Pages / Netlify** (`public/_headers` preconfigured), or **GitHub Pages** (`public/CNAME` & `public/404.html` preconfigured).
3. Push to `main` — `.github/workflows/ci.yml` verifies TypeScript, build output, zero source maps, and BLA release status, while `.github/workflows/update-contributions.yml` keeps contributions fresh automatically.
