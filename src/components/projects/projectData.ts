export type ProjectStat = {
  value: number
  prefix?: string
  suffix?: string
  description: string
}

export type Project = {
  id: string
  client: string
  title: string
  year: string
  description: string
  /** CSS background for cinematic image / detail hero */
  palette: string
  accent: string
  stats: ProjectStat[]
}

export const PROJECTS: Project[] = [
  {
    id: 'zk-rag',
    client: 'ZK RAG',
    title: 'Zero-Knowledge RAG',
    year: '//2026',
    description:
      'Fail-closed retrieval stack with OPA policy gates, Qdrant hybrid search, and a FastAPI + Next.js control plane for private document QA.',
    accent: '#2dd4bf',
    palette: `radial-gradient(ellipse 70% 60% at 30% 35%, rgba(45,212,191,0.55) 0%, transparent 60%), linear-gradient(145deg, #042f2e 0%, #0f766e 50%, #134e4a 100%)`,
    stats: [
      {
        value: 50,
        suffix: 'K+',
        description: 'Document chunks indexed in Qdrant with hybrid dense + sparse retrieval.',
      },
      {
        value: 200,
        prefix: '<',
        suffix: 'ms',
        description: 'P95 query latency with policy checks before any model invocation.',
      },
      {
        value: 100,
        suffix: '%',
        description: 'Requests fail closed through OPA, no retrieval path bypasses authorization.',
      },
      {
        value: 4,
        description: 'Core services orchestrated: FastAPI API, Next.js UI, Qdrant, and OPA sidecar.',
      },
    ],
  },
  {
    id: 'stereo-sr',
    client: 'Stereo SR',
    title: 'Stereo-Aware VR Super-Resolution',
    year: '//2026',
    description:
      'PyTorch/CUDA pipeline that upscales stereo VR frames while preserving depth cues for real-time immersive playback.',
    accent: '#a78bfa',
    palette: `radial-gradient(ellipse 65% 55% at 28% 30%, rgba(167,139,250,0.5) 0%, transparent 60%), linear-gradient(150deg, #1e1b4b 0%, #4c1d95 50%, #312e81 100%)`,
    stats: [
      {
        value: 4,
        suffix: '×',
        description: 'Spatial upscale factor for left/right eye buffers without breaking stereo parity.',
      },
      {
        value: 48,
        suffix: ' FPS',
        description: 'Stereo frame throughput on CUDA-optimized inference kernels.',
      },
      {
        value: 2,
        description: 'View pairs processed in parallel with shared feature extraction across eyes.',
      },
      {
        value: 12,
        suffix: 'ms',
        description: 'End-to-end per-frame latency budget for VR-ready super-resolution.',
      },
    ],
  },
  {
    id: 'guarded-sre',
    client: 'GuardedSRE',
    title: 'Policy-Gated Incident Copilot',
    year: '//2026',
    description:
      'Kubernetes-native incident copilot that observes cluster state, plans remediations, and gates every action through policy before execution.',
    accent: '#f97316',
    palette: `radial-gradient(ellipse 65% 55% at 25% 35%, rgba(249,115,22,0.5) 0%, transparent 60%), linear-gradient(155deg, #450a0a 0%, #7c2d12 45%, #164e63 100%)`,
    stats: [
      {
        value: 5,
        description: 'Workflow phases: observe → plan → gate → act → verify before closing an incident.',
      },
      {
        value: 100,
        suffix: '%',
        description: 'Remediation actions routed through OPA policy checks, no ungated kubectl.',
      },
      {
        value: 93,
        suffix: '%',
        description: 'Mean time to recovery reduction versus manual runbook triage in test scenarios.',
      },
      {
        value: 3,
        suffix: 'min',
        description: 'Median time from alert ingestion to an approved, policy-valid remediation plan.',
      },
    ],
  },
]
