export interface BenchmarkMetric {
  label: string
  potato: number
  vscode: number
  cursor: number
  zed: number
  unit: string
  lowerIsBetter: boolean
}

export const benchmarks: BenchmarkMetric[] = [
  { label: 'Idle Memory', potato: 45, vscode: 650, cursor: 850, zed: 120, unit: 'MB', lowerIsBetter: true },
  { label: 'Cold Start', potato: 0.4, vscode: 2.5, cursor: 3.5, zed: 0.3, unit: 's', lowerIsBetter: true },
  { label: 'Native Agent Tools', potato: 9, vscode: 0, cursor: 5, zed: 2, unit: 'tools', lowerIsBetter: false },
  { label: 'Built-in Extensions', potato: 5, vscode: 0, cursor: 0, zed: 1, unit: 'tools', lowerIsBetter: false },
]

export const comparisonTable = [
  { metric: 'Engine Core', potato: 'Rust + Tauri 2 + Svelte 5', vscode: 'Electron + Node.js', cursor: 'Electron + Chromium', zed: 'Rust (GPUI)' },
  { metric: 'Idle Memory', potato: '~45 MB', vscode: '~650 MB – 1.2 GB', cursor: '~850 MB – 1.5 GB', zed: '~120 MB' },
  { metric: 'Cold Start', potato: '< 400 ms', vscode: '1.8s – 3.5s', cursor: '2.5s – 4.5s', zed: '< 300 ms' },
  { metric: 'Agent Tools', potato: '9 Native Tools', vscode: 'Via Plugins', cursor: 'Integrated Agent', zed: 'Limited' },
  { metric: 'Local RAG', potato: 'Built-in (.potato)', vscode: 'None', cursor: 'Cloud Vector Index', zed: 'Cloud Index' },
  { metric: 'Modal Editing', potato: 'Universal Vim', vscode: 'Via Extension', cursor: 'Via Extension', zed: 'Built-in' },
  { metric: 'Built-in Tools', potato: 'REST + SQLite + Web', vscode: '3+ Extensions', cursor: 'Extensions', zed: 'Minimal' },
]
