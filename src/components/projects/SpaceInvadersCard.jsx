import { useState } from 'react'
import { Gamepad2, Bot, Sparkles } from 'lucide-react'
import ProjectCard, { Badge } from '../ProjectCard.jsx'

const BADGES = ['PyTorch', 'Gymnasium', 'DQN', 'PPO', 'Qwen3.5-VL']

const STATS = {
  PPO: {
    episodes: '2,000',
    reward: '+420',
    winRate: '94%',
    status: 'Convergence: Stable',
    tone: 'emerald',
  },
  DQN: {
    episodes: '2,000',
    reward: '+185',
    winRate: '41%',
    status: 'Convergence: Oscillating / Catastrophic Forgetting',
    tone: 'yellow',
  },
}

function Stat({ label, value, accent }) {
  return (
    <div className="rounded-md border border-slate-800 bg-slate-950 p-2 font-mono text-[11px]">
      <div className="text-slate-500">{label}</div>
      <div className={accent}>{value}</div>
    </div>
  )
}

export default function SpaceInvadersCard() {
  const [agent, setAgent] = useState('PPO')
  const s = STATS[agent]
  const statusCls =
    s.tone === 'emerald'
      ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300 tensor-glow-emerald'
      : 'border-yellow-400/50 bg-yellow-400/10 text-yellow-300'

  return (
    <ProjectCard
      icon={Gamepad2}
      tag="Reinforcement Learning"
      title="Space Invaders RL Agent"
    >
      <div className="flex flex-col gap-4">
        {/* Top: Live Agent Gameplay (full width) */}
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-slate-800 bg-black">
          <span className="absolute left-2 top-2 z-10 rounded-md border border-cyan-400/40 bg-slate-950/80 px-2 py-1 font-mono text-[10px] text-cyan-300 backdrop-blur-sm">
            {agent === 'PPO'
              ? 'PPO Policy (Clipped Surrogate)'
              : 'DQN Policy (ε-Greedy Replay)'}
          </span>
          {/* Clips live in /public: ppo_gameplay.mp4 and dqn_gameplay.mp4 */}
          <video
            key={agent}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain"
            src={agent === 'PPO' ? '/ppo_gameplay.mp4' : '/dqn_gameplay.mp4'}
          />
        </div>

        {/* Below: Interactive Training Console */}
        <div className="flex flex-col">
          <div className="mb-3 inline-flex w-fit rounded-lg border border-slate-800 bg-slate-950 p-1">
            {['DQN', 'PPO'].map((a) => (
              <button
                key={a}
                onClick={() => setAgent(a)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs transition-all ${
                  agent === a
                    ? 'bg-emerald-400/15 text-emerald-300'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <Bot size={12} className="mr-1 inline" />
                {a}
              </button>
            ))}
          </div>

          <div className="mb-3 grid grid-cols-3 gap-2">
            <Stat label="Episodes" value={s.episodes} accent="text-slate-200" />
            <Stat label="Mean Reward" value={s.reward} accent="text-emerald-400" />
            <Stat label="Win Rate" value={s.winRate} accent="text-cyan-300" />
          </div>

          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] ${statusCls}`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                s.tone === 'emerald'
                  ? 'animate-pulseGlow bg-emerald-400'
                  : 'animate-pulseGlow bg-yellow-400'
              }`}
            />
            {s.status}
          </span>
        </div>
      </div>

      {/* Qwen3.5-VL automated evaluation architecture */}
      <div className="my-4 flex items-start gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-3">
        <Sparkles size={14} className="mt-0.5 shrink-0 text-cyan-400" />
        <p className="text-xs text-slate-400">
          Rollouts are scored by an automated evaluation harness built on{' '}
          <span className="font-mono text-cyan-300">Qwen3.5</span> Vision-Language
          Models. Rather than relying solely on scalar game reward, the VLM critiques
          rendered frames for tactical behavior — dodging, target prioritization, and
          shield usage — yielding a reward-free, semantically grounded assessment of
          each policy.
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
