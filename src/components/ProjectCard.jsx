export function Badge({ children }) {
  return (
    <span className="rounded-md border border-slate-800 bg-slate-950 px-2 py-1 font-mono text-[11px] text-slate-400">
      {children}
    </span>
  )
}

export default function ProjectCard({ icon: Icon, tag, title, children }) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition-colors hover:border-slate-700">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-cyan-400">
          <Icon size={18} />
        </div>
        <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
          {tag}
        </span>
      </div>
      <h3 className="mb-4 text-lg font-semibold text-slate-100">{title}</h3>
      <div className="flex-1">{children}</div>
    </div>
  )
}
