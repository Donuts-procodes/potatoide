import { Star, GitFork, AlertCircle, Scale, ExternalLink, Copy, Check } from 'lucide-react'
import { useState, useEffect } from 'react'

const architecture = [
  {
    layer: 'Rust Backend (src-tauri/)',
    color: 'bg-[#DEA584]',
    modules: [
      { file: 'diagnostics.rs', desc: 'Async Cargo & LSP Diagnostics' },
      { file: 'extensions.rs', desc: 'Open VSX / VSIX Extension Engine' },
      { file: 'lsp.rs', desc: 'Language Server Protocol JSON-RPC Bridge' },
      { file: 'pty.rs', desc: 'Cross-Platform PTY Terminal System' },
      { file: 'rag_indexer.rs', desc: 'Semantic Chunk & Vector Search Engine' },
      { file: 'settings.rs', desc: 'Configuration & Keymap State' },
      { file: 'watcher.rs', desc: 'Non-blocking FS Notify Watcher' },
      { file: 'agent.rs', desc: '9-Tool Autonomous Execution Handler' },
    ],
  },
  {
    layer: 'Svelte 5 Frontend (src/)',
    color: 'bg-[#FF3E00]',
    modules: [
      { file: 'Editor.svelte', desc: 'CodeMirror 6 Editor & Gutters' },
      { file: 'Terminal.svelte', desc: 'Multi-tab xterm.js Terminal' },
      { file: 'RestClientTab.svelte', desc: 'Thunder Client / REST Tester' },
      { file: 'DatabaseViewerTab.svelte', desc: 'SQLite Table Grid Explorer' },
      { file: 'BrowserPreviewTab.svelte', desc: 'Live Web Browser Preview' },
      { file: 'VimStatusBar.svelte', desc: 'Neovim Modal Status & Ex Prompt' },
      { file: 'store.ts', desc: 'Global Reactive Stores & Actions' },
      { file: 'vimEngine.ts', desc: 'Vim State Machine & Commands' },
    ],
  },
]

const buildSteps = [
  { num: '1', cmd: 'git clone https://github.com/Donuts-procodes/Potato.git && cd Potato', label: 'Clone Repository' },
  { num: '2', cmd: 'npm install', label: 'Install Dependencies' },
  { num: '3', cmd: 'npm run tauri dev', label: 'Run Dev Mode' },
  { num: '4', cmd: 'npm run tauri build', label: 'Build Production' },
]

export default function GitHubHub() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)
  const [stats, setStats] = useState({
    stars: '4.8k',
    forks: '320',
    issues: '42',
    license: 'MIT',
  })

  useEffect(() => {
    fetch('https://api.github.com/repos/Donuts-procodes/Potato')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.stargazers_count !== undefined) {
          setStats({
            stars: data.stargazers_count >= 1000 ? (data.stargazers_count / 1000).toFixed(1) + 'k' : data.stargazers_count.toString(),
            forks: data.forks_count.toString(),
            issues: data.open_issues_count.toString(),
            license: data.license?.spdx_id || 'MIT',
          })
        }
      })
      .catch((err) => console.error('Failed to fetch repo stats:', err))
  }, [])

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text)
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 2000)
  }

  return (
    <section className="py-16 md:py-24 dot-grid min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 text-sm font-bold bg-lavender neo-border-2 rounded-full shadow-neo-sm mb-4" style={{ transform: 'rotate(-1deg)' }}>
            🐙 Open Source
          </span>
          <h1 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            GitHub & Source Code
          </h1>
          <p className="text-gray-600 mt-2">Fully open source under the MIT License</p>
        </div>

        {/* Repo Card */}
        <div className="neo-card rounded-2xl overflow-hidden mb-10" style={{ boxShadow: '8px 8px 0px 0px #000' }}>
          <div className="bg-ink text-white px-6 py-5 border-b-3 border-black">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  🥔 Donuts-procodes/Potato
                </h2>
                <p className="text-sm text-gray-400 mt-1">The ultra-lightweight, AI-native, modal code editor</p>
              </div>
              <a
                href="https://github.com/Donuts-procodes/Potato"
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn px-5 py-2.5 text-sm bg-white text-black rounded-xl no-underline shrink-0"
              >
                <ExternalLink size={14} />
                View Repository
              </a>
            </div>
          </div>

          <div className="p-6 bg-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { icon: Star, label: 'Stars', value: stats.stars, color: 'bg-potato-gold' },
                { icon: GitFork, label: 'Forks', value: stats.forks, color: 'bg-teal' },
                { icon: AlertCircle, label: 'Issues', value: stats.issues, color: 'bg-coral' },
                { icon: Scale, label: 'License', value: stats.license, color: 'bg-lime' },
              ].map((stat) => (
                <div key={stat.label} className={`${stat.color} neo-border-2 rounded-xl p-3 text-center`}>
                  <stat.icon size={18} className="mx-auto mb-1" />
                  <div className="text-lg font-bold">{stat.value}</div>
                  <div className="text-xs font-semibold opacity-70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Architecture */}
        <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Architecture Deep Dive</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {architecture.map((layer) => (
            <div key={layer.layer} className="neo-card rounded-xl overflow-hidden">
              <div className={`${layer.color} px-4 py-2.5 border-b-3 border-black`}>
                <h4 className="text-sm font-bold text-black">{layer.layer}</h4>
              </div>
              <div className="bg-white p-4 space-y-2">
                {layer.modules.map((mod) => (
                  <div key={mod.file} className="flex items-start gap-2 text-sm">
                    <code className="text-xs font-mono font-bold bg-canvas-alt px-1.5 py-0.5 rounded border border-black/10 shrink-0">{mod.file}</code>
                    <span className="text-gray-600 text-xs">{mod.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Build from Source */}
        <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Build from Source</h3>
        <div className="space-y-3">
          {buildSteps.map((step, i) => (
            <div key={i} className="neo-card rounded-xl overflow-hidden">
              <div className="flex items-center gap-4 px-5 py-3 bg-white">
                <span className="w-8 h-8 flex items-center justify-center bg-potato-gold neo-border-2 rounded-lg text-sm font-bold shrink-0">
                  {step.num}
                </span>
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-bold block">{step.label}</span>
                  <code className="text-xs font-mono text-gray-500 block truncate">{step.cmd}</code>
                </div>
                <button
                  onClick={() => handleCopy(step.cmd, i)}
                  className="p-2 bg-canvas-alt border-2 border-black rounded-lg hover:bg-potato-gold transition-colors cursor-pointer shrink-0"
                >
                  {copiedIdx === i ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
