import VisionPipelineCard from './projects/VisionPipelineCard.jsx'
import SpaceInvadersCard from './projects/SpaceInvadersCard.jsx'
import NGramAnalyzerCard from './projects/NGramAnalyzerCard.jsx'
import GuardrailCard from './projects/GuardrailCard.jsx'

export default function ProjectsGrid() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-2 text-2xl font-bold text-slate-100">Interactive Case Studies</h2>
      <p className="mb-8 text-sm text-slate-400">
        Live micro-simulations. Toggle, slide, and run each pipeline below.
      </p>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <VisionPipelineCard />
        <SpaceInvadersCard />
        <NGramAnalyzerCard />
        <GuardrailCard />
      </div>
    </section>
  )
}
