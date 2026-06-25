import { useState } from 'react'
import { ScanEye, ArrowRight, Play, Loader2 } from 'lucide-react'
import ProjectCard, { Badge } from '../ProjectCard.jsx'

const NODES = [
  'Input Image',
  "CLIPSeg / OWL-ViT · 'squirrel'",
  'Binary Mask',
  'Stable Diffusion Inpainting',
  'Cleaned Output',
]
const BADGES = ['PyTorch', 'Python', 'OWL-ViT', 'Stable Diffusion', 'OpenCV']

export default function VisionPipelineCard() {
  const [state, setState] = useState('idle') // idle | running | done

  function run() {
    setState('running')
    setTimeout(() => setState('done'), 2200)
  }

  return (
    <ProjectCard
      icon={ScanEye}
      tag="Computer Vision"
      title="Modular Zero-Shot Object Detection & Inpainting Pipeline"
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {NODES.map((node, i) => (
          <div key={node} className="flex items-center gap-2">
            <span className="rounded-md border border-slate-800 bg-slate-950 px-2 py-1 font-mono text-[10px] text-slate-300">
              {node}
            </span>
            {i < NODES.length - 1 && (
              <ArrowRight size={12} className="text-cyan-500/70" />
            )}
          </div>
        ))}
      </div>

      {/* IMAGE_PLACEHOLDER_SQUIRREL — insert mask/inpaint result screenshot */}
      <div className="relative mb-4 aspect-video overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
        {/* <img src="/squirrel-result.png" alt="Object erased output" className="w-full h-full object-cover" /> */}
        {state === 'running' && (
          <div className="absolute inset-x-0 top-0 h-1/4 animate-scan bg-gradient-to-b from-cyan-400/40 to-transparent" />
        )}
        <div className="flex h-full items-center justify-center">
          {state === 'idle' && (
            <span className="font-mono text-xs text-slate-600">IMAGE_PLACEHOLDER_SQUIRREL</span>
          )}
          {state === 'running' && (
            <span className="flex items-center gap-2 font-mono text-xs text-cyan-400">
              <Loader2 size={14} className="animate-spin" /> generating mask…
            </span>
          )}
          {state === 'done' && (
            <span className="rounded-md border border-emerald-400/40 bg-emerald-400/10 px-3 py-1.5 font-mono text-xs text-emerald-300">
              Object Erased (Confidence: 98.4%)
            </span>
          )}
        </div>
      </div>

      <button
        onClick={run}
        disabled={state === 'running'}
        className="mb-4 flex items-center gap-2 rounded-lg border border-cyan-400/50 bg-cyan-400/10 px-3 py-2 font-mono text-xs text-cyan-300 transition-all hover:bg-cyan-400/20 disabled:opacity-50"
      >
        <Play size={13} /> Run segmentSquirrels.py
      </button>

      <div className="flex flex-wrap gap-1.5">
        {BADGES.map((b) => (
          <Badge key={b}>{b}</Badge>
        ))}
      </div>
    </ProjectCard>
  )
}
