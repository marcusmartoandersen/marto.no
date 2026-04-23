# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server at http://localhost:3000
npm run build     # Production build (also validates TypeScript)
npm run lint      # ESLint
```

Run a targeted type-check without a full build:
```bash
npx tsc --noEmit
```

There are no tests configured. Add with Jest + React Testing Library or Playwright if needed.

## Architecture

**Stack**: Next.js 16 (App Router), TypeScript, Tailwind CSS v4.

**Routing**:
- `src/app/page.tsx` — single-page home with three sections: Hero, Projects grid, Contact form
- `src/app/projects/[slug]/page.tsx` — statically generated individual project pages (`generateStaticParams` pulls slugs from the data file)
- `src/app/api/contact/route.ts` — POST endpoint for the contact form; currently logs to console and returns `{ ok: true }`. Wire up a real email service (Resend, SendGrid, etc.) here.

**Data layer**: All project content lives in `src/lib/projects.ts` as a plain TypeScript array of `Project` objects. Adding a new project means adding an entry to that array — no CMS or database involved. The `getProject(slug)` helper is used by the dynamic route.

**Components**:
- `Nav` — fixed top bar, client component (uses `usePathname`)
- `Footer` — static, contains contact links (email, LinkedIn, Instagram)
- `ProjectCard` — used in the homepage grid, links to `/projects/[slug]`
- `ContactForm` — client component, posts to `/api/contact`, manages `idle | loading | success | error` form state locally

**Images**: Project images are served from `public/images/projects/`. The `Project` type has `coverImage` (used in the card and hero of the detail page) and `images[]` (additional images shown below the description on the detail page). Add real images here and update the paths in `src/lib/projects.ts`.

**Styling**: Tailwind CSS v4 with `@import "tailwindcss"` in `globals.css` (no `tailwind.config.js` needed). The palette is intentionally minimal — off-white `#fafafa` background, near-black `#111111` text, `border-black/10` for dividers. Keep new UI consistent with this.

## Key conventions

- All new pages go under `src/app/`. Shared UI goes in `src/components/`.
- Client components (`"use client"`) only where interactivity is required (forms, hooks). Everything else is a Server Component by default.
- The contact email (`hello@marto.no`), social links, and "available for freelance" copy appear in both `Footer.tsx` and `page.tsx` — update both if they change.
- The `/api/contact` route must be deployed to a Node.js environment (Vercel, Railway, etc.) since it is a server function (`ƒ` in build output). The rest of the site is fully static.
