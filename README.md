# defne.dev

Personal portfolio. A scroll-driven walk through a low-poly process flowsheet.

**Live**: https://defne.dev

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS** with a dark-only design system
- **react-three-fiber + drei + three** for the flowsheet diorama
- **Lenis** smooth scroll, driving a single camera rig
- **Framer Motion** for section reveals & micro-interactions
- **MDX** (`next-mdx-remote/rsc`) for the writing section
- **Outfit** via `next/font/google`

## Layout

| Path | Purpose |
| --- | --- |
| `content/site.ts` | **Single source of truth** for all editable content (name, tagline, projects, research, contacts) |
| `content/posts/*.mdx` | Writing posts. Frontmatter: `title`, `date`, `excerpt` |
| `src/app/page.tsx` | Long-scroll homepage with all 6 sections |
| `src/app/writing/[slug]/page.tsx` | Per-post pages |
| `src/components/flowsheet/` | R3F scene, units, camera rig |
| `src/components/sections/` | Home / About / Research / Projects / Writing / Contact |
| `src/components/HUD.tsx` | Stream temperature + section tick rail |
| `src/components/MobileFlowsheet.tsx` | SVG fallback for narrow viewports |
| `src/lib/scroll.ts` | Scroll → section / temperature mapping |
| `src/lib/posts.ts` | MDX file loader (gray-matter) |

## Editing content

Almost everything you'd want to change is in **[content/site.ts](content/site.ts)**:

- `SITE` — name, tagline, OG copy, email, social URLs, portrait, CV path
- `ABOUT` — paragraphs in the About section
- `RESEARCH` — array of research cards
- `PROJECTS` — array of project cards (set `demoUrl` to enable the lightbox)
- `CONTACTS` — floating circular buttons in Contact

Drop new posts into `content/posts/*.mdx`. They're picked up at build time
and the latest 5 appear in the Writing section.

Replace `public/portrait.svg` with a real portrait and `public/cv.pdf` with
a real CV.

## Local dev

```bash
npm install
npm run dev   # http://localhost:3000
npm run build # production build
npm run typecheck
```

## Deploy

Pushes to `main` deploy to Vercel automatically once the project is linked.
The apex `defne.dev` is configured in the Vercel dashboard.

```bash
vercel link
vercel --prod
```

## Performance notes

- 3D scene is `dynamic(() => ..., { ssr: false })` so it never blocks initial paint.
- All hero copy is plain HTML/text — Lighthouse LCP lands on the H1.
- The R3F canvas is hidden on mobile (`md:` breakpoint) and replaced with a
  static SVG flowsheet to keep mobile scores high.
- `prefers-reduced-motion` disables Lenis smoothing and hides Framer animations.

Targets: Lighthouse Performance ≥ 98 on desktop, ≥ 95 on mobile.
