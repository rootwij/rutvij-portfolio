import { useState } from 'react'
import { Microscope, Eye, Boxes } from 'lucide-react'

const PROFILES = {
  researcher: {
    label: 'ML Researcher',
    icon: Microscope,
    accent: 'cyan',
    json: {
      focus: 'Algorithmic intuition & evaluation',
      domains: ['Reinforcement Learning', 'NLP / Language Modeling', 'Statistical ML'],
      methods: ['PPO (Clipped Surrogate)', 'DQN', 'N-Gram Perplexity', 'Ablation Studies'],
      tooling: ['PyTorch', 'NumPy', 'Gymnasium', 'Weights & Biases'],
      metric: { perplexity_trigram: 41.2, mean_reward: '+420' },
    },
  },
  vision: {
    label: 'Vision Engineer',
    icon: Eye,
    accent: 'cyan',
    json: {
      focus: 'Modular zero-shot perception pipelines',
      domains: ['Open-Vocabulary Detection', 'Segmentation', 'Generative Inpainting'],
      methods: ['OWL-ViT', 'CLIPSeg', 'Stable Diffusion Inpainting', 'Mask R-CNN'],
      tooling: ['PyTorch', 'OpenCV', 'Diffusers', 'ONNX Runtime'],
      metric: { erase_confidence: 0.984, latency_ms: 312 },
    },
  },
  fullstack: {
    label: 'Full-Stack AI',
    icon: Boxes,
    accent: 'emerald',
    json: {
      focus: 'Production LLM guardrails & mobile delivery',
      domains: ['AI Safety Gates', 'Edge Functions', 'React Native'],
      methods: ['Glass Box Inhibitor', 'Legal Compliance Scoring', 'RAG Guardrails'],
      tooling: ['React', 'Supabase', 'TypeScript', 'Vite', 'Tailwind'],
      metric: { safety_score: 0.99, liability_risk: 0.01 },
    },
  },
}

function syntaxColor(value) {
  if (typeof value === 'number') return 'text-emerald-400'
  if (typeof value === 'string') return 'text-cyan-300'
  return 'text-slate-200'
}

function JsonView({ data, depth = 0 }) {
  const pad = { paddingLeft: depth ? 16 : 0 }
  if (Array.isArray(data)) {
    return (
      <span>
        [
        <div style={{ paddingLeft: 16 }}>
          {data.map((v, i) => (
            <div key={i}>
              <span className="text-cyan-300">"{v}"</span>
              {i < data.length - 1 ? ',' : ''}
            </div>
          ))}
        </div>
        ]
      </span>
    )
  }
  if (data && typeof data === 'object') {
    const keys = Object.keys(data)
    return (
      <div style={pad}>
        {depth === 0 && <span className="text-slate-500">{'{'}</span>}
        {keys.map((k, i) => (
          <div key={k} style={{ paddingLeft: 16 }}>
            <span className="text-slate-400">"{k}"</span>
            <span className="text-slate-600">: </span>
            {typeof data[k] === 'object' ? (
              <JsonView data={data[k]} depth={depth + 1} />
            ) : (
              <span className={syntaxColor(data[k])}>
                {typeof data[k] === 'string' ? `"${data[k]}"` : String(data[k])}
              </span>
            )}
            {i < keys.length - 1 ? <span className="text-slate-600">,</span> : ''}
          </div>
        ))}
        {depth === 0 && <span className="text-slate-500">{'}'}</span>}
      </div>
    )
  }
  return <span className={syntaxColor(data)}>{String(data)}</span>
}

export default function ModelInspector() {
  const [active, setActive] = useState('researcher')
  const profile = PROFILES[active]

  return (
    <div className="w-full max-w-3xl rounded-xl border border-slate-800 bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="mb-4 flex flex-wrap gap-2">
        {Object.entries(PROFILES).map(([key, p]) => {
          const Icon = p.icon
          const on = key === active
          return (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-all ${
                on
                  ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-300 tensor-glow-cyan'
                  : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <Icon size={16} />
              View as {p.label}
            </button>
          )
        })}
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
        <div className="mb-3 flex items-center gap-2 border-b border-slate-800 pb-2">
          <span className="h-3 w-3 rounded-full bg-red-500/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
          <span className="ml-2 font-mono text-xs text-slate-500">
            stack.{active}.json
          </span>
        </div>
        <pre className="overflow-x-auto font-mono text-xs leading-relaxed sm:text-sm">
          <JsonView data={profile.json} />
        </pre>
      </div>
    </div>
  )
}
