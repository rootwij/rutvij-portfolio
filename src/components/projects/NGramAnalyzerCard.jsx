import { useState } from 'react'
import { LineChart } from 'lucide-react'
import ProjectCard, { Badge } from '../ProjectCard.jsx'

const BADGES = ['Python', 'NumPy', 'NLTK', 'Information Theory']

// Trigram drops at a steeper rate than Bigram as vocab shrinks.
function perplexity(vocab) {
  const bigram = Math.round(120 + (vocab / 1000) * 180)
  const trigram = Math.round(38 + (vocab / 1000) * 230)
  return { bigram, trigram }
}

export default function NGramAnalyzerCard() {
  const [vocab, setVocab] = useState(1000)
  const { bigram, trigram } = perplexity(vocab)

  return (
    <ProjectCard
      icon={LineChart}
      tag="NLP / Data Science"
      title="N-Gram Semantic & Perplexity Analyzer"
    >
      <div className="mb-4 rounded-lg border border-slate-800 bg-slate-950 p-4">
        <div className="mb-2 flex items-center justify-between">
          <label className="font-mono text-[11px] text-slate-500">
            Jigsaw Vocabulary Size
          </label>
          <span className="font-mono text-xs text-cyan-300">
            {vocab.toLocaleString()} tokens
          </span>
        </div>
        <input
          type="range"
          min="100"
          max="2000"
          step="50"
          value={vocab}
          onChange={(e) => setVocab(Number(e.target.value))}
          className="w-full accent-cyan-400"
        />

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-md border border-slate-800 bg-slate-900/60 p-3 text-center">
            <div className="font-mono text-[11px] text-slate-500">Bigram PPL</div>
            <div className="font-mono text-2xl text-slate-200 tabular-nums">{bigram}</div>
          </div>
          <div className="rounded-md border border-cyan-400/30 bg-cyan-400/5 p-3 text-center tensor-glow-cyan">
            <div className="font-mono text-[11px] text-slate-500">Trigram PPL</div>
            <div className="font-mono text-2xl text-cyan-300 tabular-nums">{trigram}</div>
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[11px] text-emerald-400">
          Δ = {bigram - trigram} · trigram converges faster
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {BADGES.map((b) => (
          <Badge key={b}>{b}</Badge>
        ))}
      </div>
    </ProjectCard>
  )
}
