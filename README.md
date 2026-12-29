# Parsa Heydari — Personal Portfolio

A single-page portfolio and resume for **Parsa Heydari**, AI Engineer / Data Scientist. The design follows an editorial, engineering-first direction: oversized condensed typography, numbered sections, generous whitespace, thin rules, and a single vermilion accent.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, and Lucide icons. The site is fully static and has no backend or database.

## Getting started

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the development server             |
| `npm run build`     | Create a production build                |
| `npm run start`     | Serve the production build               |
| `npm run typecheck` | Run TypeScript without emitting files    |
| `npm run lint`      | Run ESLint                               |

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Fonts, metadata, JSON-LD, header/footer
│   ├── page.tsx            # Section composition
│   ├── globals.css         # Tailwind theme, design tokens, custom utilities
│   ├── not-found.tsx
│   ├── icon.svg            # Favicon
│   ├── manifest.ts
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── layout/
│   │   ├── SiteHeader.tsx  # Sticky nav, scroll spy, mobile menu
│   │   └── SiteFooter.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── HowIWork.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Foundation.tsx  # Education and languages
│   │   └── Contact.tsx
│   └── ui/
│       ├── Asterisk.tsx
│       ├── CopyEmailButton.tsx
│       ├── FeaturedProject.tsx
│       ├── Marquee.tsx
│       ├── Portrait.tsx
│       ├── ProjectCard.tsx
│       ├── ProjectPlate.tsx # Abstract SVG project diagrams
│       ├── Reveal.tsx
│       └── SectionHeading.tsx
├── config/
│   └── site.ts             # Name, role, contact links, summary, photo
├── data/
│   ├── education.ts
│   ├── experience.ts
│   ├── how-i-work.ts
│   ├── navigation.ts
│   ├── projects.ts
│   └── skills.ts
└── types/
    └── index.ts
```

## Editing content

- **Personal details, links, summary:** `src/config/site.ts`
- **Projects and technologies:** `src/data/projects.ts`
- **Skills:** `src/data/skills.ts`
- **Experience:** `src/data/experience.ts`
- **Education and languages:** `src/data/education.ts`
- **Engineering principles:** `src/data/how-i-work.ts`
- **Navigation:** `src/data/navigation.ts`

Content is kept separate from presentation. Project cards, the skills grid, and the experience timeline are all generated from these data files.

## Replacing the portrait

The hero currently shows a typographic placeholder. To use a real photo:

1. Add a portrait image at `public/profile.jpg` (recommended: 4:5 ratio, at least 800 × 1000 px).
2. Set `profileImage: "/profile.jpg"` in `src/config/site.ts`.

The image is rendered with `next/image` and a fixed aspect ratio, so it will be cropped consistently. Update the `alt` text in `src/components/ui/Portrait.tsx` if needed.

## Deployment

The site can be deployed to Vercel, Netlify, Cloudflare Pages, or any static host that supports Next.js. Before deploying:

1. Set the real production domain in `siteConfig.url` (`src/config/site.ts`). This is used by the sitemap, robots file, canonical URL, and Open Graph metadata.
2. Verify the LinkedIn URL in `siteConfig.linkedin`. It was normalised from the LinkedIn badge in the GitHub profile README.
3. The Open Graph image is included at `public/og.png` (1200 × 630) and referenced in `src/app/layout.tsx`. Regenerate it if the name, role, or positioning changes.

## Accessibility and performance notes

- Semantic landmarks, a skip link, visible focus states, and labelled interactive elements.
- Scroll reveals are CSS-driven after hydration and stay visible when JavaScript is unavailable.
- The marquee includes a pause control and respects `prefers-reduced-motion`.
- The mobile menu locks background scroll, closes on Escape, and restores focus.
- No animation or UI libraries beyond Lucide icons; fonts are self-hosted by `next/font`.
- Static rendering, no client-side data fetching, and no third-party scripts.
