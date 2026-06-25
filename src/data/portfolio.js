// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for every piece of content in the archive.
// Edit text, metrics, and links here — the sections read from this file.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Rutvij Upadhyay',
  role: 'AI & Machine Learning Engineer',
  tagline:
    'Building reinforcement-learning agents, modular vision pipelines, and production language-model safety systems.',
  status: 'Open to ML engineering roles',
  // EDIT: replace the two placeholder handles with your real profile URLs.
  socials: [
    { label: 'GitHub', short: 'GH', href: 'https://github.com/' },
    { label: 'LinkedIn', short: 'IN', href: 'https://linkedin.com/in/' },
    { label: 'Email', short: 'EM', href: 'mailto:rutupadhyay2003@gmail.com' },
  ],
  email: 'rutupadhyay2003@gmail.com',
  resume: '/resume.pdf', // drop resume.pdf into /public
}

// Order of the narrative. `id` matches each <section id>; nav + camera read this.
export const navSections = [
  { id: 'initialize', index: '00', label: 'Initialize' },
  { id: 'archives', index: '01', label: 'Archives' },
  { id: 'experiments', index: '02', label: 'Experiments' },
  { id: 'research-log', index: '03', label: 'Research Log' },
  { id: 'timeline', index: '04', label: 'Timeline' },
  { id: 'signal', index: '05', label: 'Signal' },
]

// ── Archives — flagship work, catalogued as recovered artifacts ──────────────
export const projects = [
  {
    code: 'ARC—01',
    classification: 'Reinforcement Learning',
    title: 'Space Invaders RL Agent',
    year: '2025',
    summary:
      'Two agents — a DQN and a PPO policy — trained in Gymnasium, then judged not by reward alone but by a Qwen3.5-VL harness that critiques rendered frames for tactical behaviour.',
    body:
      'Rather than trusting scalar game reward, rollouts are scored by a vision-language model that reads the screen — dodging, target prioritisation, shield usage — producing a reward-free, semantically grounded read on each policy.',
    interactive: 'rl',
    stack: ['PyTorch', 'Gymnasium', 'DQN', 'PPO', 'Qwen3.5-VL'],
    media: { ppo: '/ppo_gameplay.mp4', dqn: '/dqn_gameplay.mp4' },
    stats: {
      PPO: { episodes: '2,000', reward: '+420', win: '94%', state: 'Convergence — stable', tone: 'teal' },
      DQN: { episodes: '2,000', reward: '+185', win: '41%', state: 'Oscillating — catastrophic forgetting', tone: 'gold' },
    },
  },
  {
    code: 'ARC—02',
    classification: 'Computer Vision',
    title: 'Modular Zero-Shot Detection & Inpainting',
    year: '2024',
    summary:
      'A composable perception pipeline that names an object in open vocabulary, segments it to a binary mask, and erases it with diffusion inpainting. Every node is swappable.',
    body:
      'Open-vocabulary detection (OWL-ViT / CLIPSeg) hands a mask to a Stable Diffusion inpainting stage. The architecture is deliberately modular — each stage can be replaced without touching the others.',
    interactive: 'vision',
    pipeline: ['Input', 'OWL-ViT · “squirrel”', 'Binary Mask', 'SD Inpainting', 'Cleaned Output'],
    stack: ['PyTorch', 'OWL-ViT', 'CLIPSeg', 'Stable Diffusion', 'OpenCV'],
    stats: { confidence: '98.4%', latency: '312 ms' },
    image: { src: '/squirrel-result.png', alt: 'Object removed via mask + inpainting' },
  },
  {
    code: 'ARC—03',
    classification: 'NLP · Information Theory',
    title: 'N-Gram Semantic & Perplexity Analyzer',
    year: '2024',
    summary:
      'An instrument for reading a corpus through perplexity — comparing bigram and trigram models as vocabulary contracts, and watching the trigram converge faster.',
    body:
      'Built on the Jigsaw corpus with NumPy and NLTK, it makes an information-theoretic idea tangible: tighter context windows pay off, but only once the vocabulary is small enough to support them.',
    interactive: 'ngram',
    stack: ['Python', 'NumPy', 'NLTK', 'Information Theory'],
    stats: { trigram: '41.2', metric: 'Trigram PPL · low-vocab' },
  },
  {
    code: 'ARC—04',
    classification: 'Full-Stack · AI Safety',
    title: 'Uplifty AI — Glass Box Safety Gate',
    year: '2025',
    summary:
      'A production guardrail that streams every generation through a glass-box inhibitor and a legal-compliance gate before a single token reaches a user.',
    body:
      'Built on React and Supabase Edge Functions, the gate scores each response across safety and liability dimensions in the open — no hidden heuristics — and blocks anything that fails the bar.',
    interactive: 'safety',
    stack: ['React', 'Supabase', 'Edge Functions', 'TypeScript', 'AI Safety'],
    stats: { safety: '0.99', liability: '0.01' },
    image: { src: '/guardrail-dashboard.png', alt: 'Supabase guardrail dashboard' },
  },
]

// ── Experiments — the capability lens instrument ─────────────────────────────
export const lenses = {
  researcher: {
    label: 'Researcher',
    focus: 'Algorithmic intuition & evaluation',
    domains: ['Reinforcement Learning', 'Language Modeling', 'Statistical ML'],
    methods: ['PPO · Clipped Surrogate', 'Deep Q-Networks', 'N-Gram Perplexity', 'Ablation Studies'],
    tooling: ['PyTorch', 'NumPy', 'Gymnasium', 'Weights & Biases'],
    readout: [
      ['perplexity_trigram', '41.2'],
      ['mean_reward', '+420'],
    ],
  },
  vision: {
    label: 'Vision',
    focus: 'Modular zero-shot perception',
    domains: ['Open-Vocabulary Detection', 'Segmentation', 'Generative Inpainting'],
    methods: ['OWL-ViT', 'CLIPSeg', 'Stable Diffusion Inpainting', 'Mask R-CNN'],
    tooling: ['PyTorch', 'OpenCV', 'Diffusers', 'ONNX Runtime'],
    readout: [
      ['erase_confidence', '0.984'],
      ['latency_ms', '312'],
    ],
  },
  fullstack: {
    label: 'Full-Stack',
    focus: 'Production guardrails & delivery',
    domains: ['AI Safety Gates', 'Edge Functions', 'React Native'],
    methods: ['Glass Box Inhibitor', 'Compliance Scoring', 'RAG Guardrails'],
    tooling: ['React', 'Supabase', 'TypeScript', 'Vite'],
    readout: [
      ['safety_score', '0.99'],
      ['liability_risk', '0.01'],
    ],
  },
}

// ── Research Log — field notes on method ─────────────────────────────────────
export const researchLog = [
  {
    code: 'LOG · 01',
    title: 'Evaluation before optimisation',
    body:
      'A scalar reward tells you that a policy improved, not why or how. Putting a vision-language model in the evaluation loop — letting it read the rendered game and describe the behaviour — turns an opaque number into something you can argue with.',
  },
  {
    code: 'LOG · 02',
    title: 'Modularity as method',
    body:
      'The detection-to-inpainting pipeline is built so any single stage can be swapped without disturbing the rest. Composability is not an aesthetic choice; it is what makes a system debuggable and a result reproducible.',
  },
  {
    code: 'LOG · 03',
    title: 'The glass box',
    body:
      'A safety gate that hides its reasoning cannot be trusted in production. Scoring each generation in the open — across safety and liability dimensions — makes the guardrail auditable and the decision legible.',
  },
  {
    code: 'LOG · 04',
    title: 'Intuition from ablation',
    body:
      'Perplexity, bigrams against trigrams, vocabulary swept by hand — stripping a model to its simplest form is still the fastest way to build an honest intuition for what context actually buys you.',
  },
]

// ── Timeline — intellectual trajectory through the work on display ───────────
// NOTE: years are sensible placeholders. Replace with your real dates.
export const timeline = [
  {
    year: '2023',
    marker: 'I',
    title: 'Statistical foundations',
    note: 'Information theory and n-gram language modeling — perplexity as a lens on a corpus.',
  },
  {
    year: '2024',
    marker: 'II',
    title: 'Computer vision',
    note: 'Open-vocabulary detection, segmentation, and generative inpainting as a modular pipeline.',
  },
  {
    year: '2025',
    marker: 'III',
    title: 'Reinforcement learning',
    note: 'DQN and PPO agents in Gymnasium, evaluated by a vision-language critique harness.',
  },
  {
    year: '2025',
    marker: 'IV',
    title: 'Production AI safety',
    note: 'A full-stack glass-box guardrail shipping real generations behind a compliance gate.',
  },
  {
    year: 'Now',
    marker: 'V',
    title: 'Signal open',
    note: 'Looking for teams building evaluation-first, safety-minded machine learning.',
  },
]

export const signal = {
  heading: 'Open a channel',
  body:
    'The archive is current. If you are building evaluation-first, safety-minded machine learning — or just want to compare notes — send a signal.',
}
