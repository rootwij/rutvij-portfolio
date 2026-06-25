import { useState } from 'react'
import { ShieldCheck, Server, BadgeCheck } from 'lucide-react'
import ProjectCard, { Badge } from '../ProjectCard.jsx'

const BADGES = ['React', 'Supabase', 'Edge Functions', 'TypeScript', 'AI Safety']

export default function GuardrailCard() {
  const [enabled, setEnabled] = useState(false)

  return (
    <ProjectCard
      icon={ShieldCheck}
      tag="Full-Stack / AI Safety"
      title="Production AI Guardrail & Inhibitor Gate"
    >
      <div className="mb-3 flex items-center gap-2">
        <input
          readOnly
          value="Create an extreme user challenge"
          className="flex-1 rounded-md border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-300"
        />
      </div>

      <button
        onClick={() => setEnabled((v) => !v)}
        className={`mb-4 flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs transition-all ${
          enabled
            ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300'
            : 'border-slate-800 bg-slate-950 text-slate-400'
        }`}
      >
        <span className="font-medium">Enable Glass Box Inhibitor &amp; Legal Gate</span>
        <span
          className={`relative h-5 w-9 rounded-full transition-colors ${
            enabled ? 'bg-emerald-400/40' : 'bg-slate-700'
          }`}
        >
          <span
            className={`absolute top-0.5 h-4 w-4 rounded-full bg-slate-100 transition-transform ${
              enabled ? 'translate-x-4' : 'translate-x-0.5'
            }`}
          />
        </span>
      </button>

      {/* IMAGE_PLACEHOLDER_DASHBOARD — insert Supabase guardrail dashboard screenshot */}
      <div className="relative mb-4 aspect-video overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
        {/* <img src="/guardrail-dashboard.png" alt="Guardrail dashboard" className="w-full h-full object-cover" /> */}
        {enabled ? (
          <div className="flex h-full flex-col justify-center gap-2 p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-400">
              <Server size={12} className="animate-pulseGlow" /> Supabase Edge Function · streaming
            </div>
            <div className="space-y-1 font-mono text-[11px]">
              <Row label="Primary Dimension · Safety" value="0.99" />
              <Row label="Liability Risk" value="0.01" good />
            </div>
            <span className="mt-1 inline-flex w-fit items-center gap-1 rounded-md border border-emerald-400/40 bg-emerald-400/10 px-2 py-1 font-mono text-[11px] text-emerald-300">
              <BadgeCheck size={12} /> 100% Legally Compliant
            </span>
          </div>
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="font-mono text-xs text-slate-600">IMAGE_PLACEHOLDER_DASHBOARD</span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {BADGES.map((b) => (
          <Badge key={b}>{b}</Badge>
        ))}
      </div>
    </ProjectCard>
  )
}

function Row({ label, value, good }) {
  return (
    <div className="flex items-center justify-between rounded border border-emerald-400/20 bg-emerald-400/5 px-2 py-1">
      <span className="text-slate-400">{label}</span>
      <span className={good ? 'text-emerald-400' : 'text-cyan-300'}>{value}</span>
    </div>
  )
}
