# CLAUDE.md — AI Engineering Portfolio Standards

## Project Overview
You are working on a production-grade, highly interactive Developer Portfolio for an AI & Machine Learning Engineer. The goal is to showcase algorithmic intuition, full-stack mobile capabilities (React Native/Supabase), and modular ML pipelines (CV/RL/NLP) through interactive web components rather than static text.

## Tech Stack & UI Libraries
- Frontend Framework: React (JSX) + Vite
- Styling: Tailwind CSS
- Iconography: Lucide React (`lucide-react`)
- State Management: Standard React Hooks (`useState`, `useEffect`, `useMemo`)

## Strict Design System: "Neural Dark"
- Backgrounds: Primary app background is strictly `bg-slate-950`. Card wrappers use `bg-slate-900/50` with subtle borders (`border-slate-800`).
- Text Primary: `text-slate-100` for main headings, `text-slate-400` for body prose.
- Accents (Tensor Glows): Use high-contrast Cyan (`cyan-400`, `cyan-500`) for data/NLP metrics and Emerald (`emerald-400`, `emerald-500`) for success states, legal gates, and primary action buttons.
- Typography: Use clean sans-serif for standard UI elements. STRICTLY force monospace (`font-mono`) for all JSON inspectors, training loop counters, perplexity scores, and latency metrics.

## Coding Standards & Component Architecture
1. Modular Interactive Case Studies: Do not generate static blocks of prose. Every project card must encapsulate an interactive micro-simulation (e.g., interactive sliders, live training chart mockups, or toggle switches).
2. Explicit Image Containers: For every visual asset placeholder, provide a fully styled, aspect-ratio locked wrapper containing a clearly commented standard `<img>` tag:
```jsx
   <div className="aspect-video bg-slate-950 rounded-lg overflow-hidden border border-slate-800 relative">
     
     <img src="/placeholder.png" alt="Pipeline Execution" className="w-full h-full object-cover" />
   </div>