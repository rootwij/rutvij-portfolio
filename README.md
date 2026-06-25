# Rutvij Upadhyay — Portfolio

A cinematic "deep-space archive" portfolio for an AI & Machine Learning Engineer.
Built as a single-page scroll narrative: Initialize → Archives → Experiments →
Research Log → Timeline → Signal.

## Stack
- React 18 + Vite
- Tailwind CSS (custom "Deep-Space Archive" design system)
- Three.js + @react-three/fiber (scroll-driven WebGL atmosphere)
- Framer Motion + Lenis (cinematic motion & smooth scroll)
- Lucide React (icons)

## Develop
```bash
npm install
npm run dev
```

## Build
```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deploy (Vercel)
Vercel auto-detects Vite. Import the repo at vercel.com → New Project.
Build command `npm run build`, output directory `dist`. No extra config needed.

## Customize
Most content lives in `src/data/portfolio.js` (projects, lenses, timeline,
links). Add `public/resume.pdf` and the project images referenced in the
Archives section.
