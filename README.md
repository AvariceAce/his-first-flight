# Aether — Web Design Agency Landing Page

## Project Overview
- **Name**: Aether (webapp)
- **Goal**: A single-page, dark, cinematic web design agency landing page showcasing "liquid glass" morphism UI with smooth blur/fade motion.
- **Features**:
  - Two full-viewport sections: **Hero** and **Capabilities**
  - Custom "liquid glass" CSS morphism (`.liquid-glass` / `.liquid-glass-strong`) with gradient-stroke borders via CSS masking
  - `FadingVideo` component: cinematic background videos that fade in on load, fade out near the end, and loop (or cycle through multiple sources)
  - `BlurText` component: word-by-word staggered blur-in text reveal triggered by IntersectionObserver
  - Framer Motion powered entrance animations (blur + fade + slide) across hero content
  - Fully custom inline SVG icon set (no icon library dependency)
  - Responsive layout: nav links collapse on mobile, capability cards stack to a single column

## Tech Stack
- React 18 + TypeScript
- Vite 6 (build tool)
- Tailwind CSS 3 (utility styling, custom `heading` / `body` font families)
- Framer Motion (animation)
- Deployed as a static site on Cloudflare Pages

## URLs
- **Local dev (sandbox)**: http://localhost:3000
- **Production**: _not yet deployed_

## Data Architecture
- Fully static frontend — no backend, database, or persistent storage is used.
- All content (nav links, stats, capabilities, trust logos) is defined as static data/constants inside the React components.

## Project Structure
```
src/
├── main.tsx                # React entry point
├── App.tsx                 # Renders Hero + Capabilities
├── index.css                # Tailwind directives + liquid-glass CSS
└── components/
    ├── Hero.tsx             # Section 1: full-screen hero w/ nav, headline, stats, trust bar
    ├── Capabilities.tsx     # Section 2: capabilities grid (Design / Engineering / Growth)
    ├── FadingVideo.tsx      # Reusable fading/looping background video component
    ├── BlurText.tsx         # Word-by-word blur-in animated text component
    └── icons.tsx            # Custom inline SVG icons
```

## User Guide
Simply scroll the page:
1. **Hero** — cinematic intro video, headline, CTA buttons, quick stats, and trust bar.
2. **Capabilities** — studio's three core service pillars (Design, Engineering, Growth) presented as glassmorphic cards over a second background video.

## Deployment
- **Platform**: Cloudflare Pages (static site, `dist/` output)
- **Status**: ❌ Not yet deployed (local dev only)
- **Build**: `npm run build` → outputs to `dist/`
- **Local dev (sandbox)**: `npm run build && pm2 start ecosystem.config.cjs`
- **Deploy**: `npm run deploy` (requires Cloudflare API token configured)
- **Last Updated**: 2026-07-08

## Not Yet Implemented / Next Steps
- Wire up real navigation/routing for "Work", "Studio", "Services", "Journal", "Contact"
- Real contact/project-inquiry form behind "Start a Project" CTA
- Showreel video modal for "Watch Showreel" button
- Production deployment to Cloudflare Pages
