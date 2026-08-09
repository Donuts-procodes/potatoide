import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Download, Zap, Cpu, Bot, Keyboard } from 'lucide-react'
import { GithubIcon } from './ui/BrandIcons'

const metrics = [
  { icon: Zap, value: '< 400ms', label: 'Cold Boot', color: 'bg-potato-gold', rotation: '-2deg' },
  { icon: Cpu, value: '~45 MB', label: 'Idle RAM', color: 'bg-teal', rotation: '1deg' },
  { icon: Bot, value: '9 Tools', label: 'Native Agent', color: 'bg-lavender', rotation: '-1deg' },
  { icon: Keyboard, value: 'Vim', label: 'Modal Editing', color: 'bg-lime', rotation: '2deg' },
]

const stickers = [
  { text: 'Tauri v2', color: 'bg-teal', x: 'left-4 md:left-8', y: 'top-20', rot: '-6deg' },
  { text: 'Rust 2024', color: 'bg-coral', x: 'right-4 md:right-8', y: 'top-32', rot: '4deg' },
  { text: 'Svelte 5', color: 'bg-potato-gold', x: 'left-6 md:left-12', y: 'bottom-24', rot: '3deg' },
  { text: '0 Electron', color: 'bg-lime', x: 'right-6 md:right-12', y: 'bottom-16', rot: '-3deg' },
]

export default function HeroSection() {
  const [os, setOs] = useState<'Windows' | 'macOS' | 'Linux'>('Windows')

  useEffect(() => {
    const ua = navigator.userAgent
    if (ua.includes('Mac')) setOs('macOS')
    else if (ua.includes('Linux')) setOs('Linux')
  }, [])

  const installCmd = os === 'Windows' ? 'winget install potato-ide' : os === 'macOS' ? 'brew install --cask potato-ide' : 'curl -fsSL https://potato.sh/install.sh | bash'

  return (
    <section className="relative overflow-hidden dot-grid">
      {/* Floating Stickers (desktop only) */}
      <div className="hidden lg:block">
        {stickers.map((s) => (
          <div
            key={s.text}
            className={`absolute ${s.x} ${s.y} ${s.color} neo-border-2 rounded-lg px-3 py-1.5 text-xs font-bold shadow-neo-sm animate-float z-10`}
            style={{ transform: `rotate(${s.rot})`, '--rotation': s.rot } as React.CSSProperties}
          >
            {s.text}
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {['Tauri v2', 'Rust', 'Svelte 5'].map((tag) => (
                <span key={tag} className="px-3 py-1 text-xs font-bold bg-white neo-border-2 rounded-full shadow-neo-sm">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              The{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Ultra-Lightweight</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-potato-gold -z-0 -rotate-1" />
              </span>
              <br />
              AI-Native Code Editor
            </h1>

            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Boots in <strong>under 400ms</strong>, idles at <strong>~45MB RAM</strong>.
              Ships with autonomous AI agent, Vim modal editing, built-in REST client,
              SQLite explorer, and live browser preview. Zero Electron bloat.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link
                to="/downloads"
                className="neo-btn px-6 py-3 text-base bg-potato-gold text-black rounded-xl no-underline"
              >
                <Download size={18} />
                Download for {os}
              </Link>
              <a
                href="https://github.com/Donuts-procodes/Potato"
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn px-6 py-3 text-base bg-white text-black rounded-xl no-underline"
              >
                <GithubIcon size={18} />
                View on GitHub
              </a>
            </div>

            {/* Quick Install */}
            <div className="neo-card rounded-xl p-3 max-w-md">
              <div className="flex items-center justify-between gap-2">
                <code className="text-sm font-mono text-gray-700 truncate">{installCmd}</code>
                <button
                  onClick={() => navigator.clipboard.writeText(installCmd)}
                  className="shrink-0 px-2 py-1 text-xs font-bold bg-canvas-alt border-2 border-black rounded-md hover:bg-potato-gold transition-colors cursor-pointer"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>

          {/* Right: IDE Preview Mock */}
          <div className="relative">
            <div className="neo-card rounded-2xl overflow-hidden" style={{ boxShadow: '12px 12px 0px 0px #000' }}>
              {/* Title Bar */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-ink border-b-3 border-black">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-coral border border-black/20" />
                  <span className="w-3 h-3 rounded-full bg-potato-gold border border-black/20" />
                  <span className="w-3 h-3 rounded-full bg-lime border border-black/20" />
                </div>
                <span className="text-xs text-gray-400 font-mono ml-2">Potato IDE — main.rs</span>
              </div>

              {/* Editor Body */}
              <div className="bg-[#1E1E2E] p-4 font-mono text-sm leading-relaxed overflow-x-auto">
                <div className="space-y-0.5">
                  <p><span className="code-keyword">use</span> <span className="code-type">tauri</span>::<span className="code-type">Manager</span>;</p>
                  <p><span className="code-keyword">use</span> <span className="code-type">crate</span>::core::<span className="code-type">rag_indexer</span>;</p>
                  <p className="code-comment">// 🥔 Initialize Potato IDE subsystems</p>
                  <p><span className="code-keyword">fn</span> <span className="code-function">main</span>() {'{'}</p>
                  <p className="pl-4"><span className="code-type">tauri</span>::<span className="code-type">Builder</span>::<span className="code-function">default</span>()</p>
                  <p className="pl-8">.<span className="code-function">setup</span>(|<span className="code-type">app</span>| {'{'}</p>
                  <p className="pl-12"><span className="code-type">rag_indexer</span>::<span className="code-function">init</span>(<span className="code-type">app</span>.<span className="code-function">handle</span>());</p>
                  <p className="pl-12"><span className="code-function">Ok</span>(())</p>
                  <p className="pl-8">{'}'})</p>
                  <p className="pl-8">.<span className="code-function">run</span>(<span className="code-function">generate_context!</span>())</p>
                  <p className="pl-8">.<span className="code-function">expect</span>(<span className="code-string">"failed to run"</span>);</p>
                  <p>{'}'}</p>
                </div>
              </div>

              {/* Status Bar */}
              <div className="flex items-center justify-between px-4 py-1.5 bg-teal text-black text-xs font-bold border-t-3 border-black">
                <span>-- NORMAL --</span>
                <div className="flex items-center gap-3">
                  <span>Ln 7, Col 42</span>
                  <span>Rust</span>
                  <span>UTF-8</span>
                </div>
              </div>
            </div>

            {/* Floating Agent Card */}
            <div
              className="absolute -bottom-4 -left-4 bg-lavender neo-border-2 rounded-xl px-3 py-2 shadow-neo-sm animate-bounce-subtle z-20"
              style={{ transform: 'rotate(-3deg)' }}
            >
              <div className="flex items-center gap-2">
                <Bot size={16} />
                <span className="text-xs font-bold">Agent: 9 tools ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {metrics.map((m) => (
            <div
              key={m.label}
              className={`neo-card rounded-xl p-4 text-center ${m.color}`}
              style={{ transform: `rotate(${m.rotation})` }}
            >
              <m.icon size={24} className="mx-auto mb-2" />
              <div className="text-2xl font-bold">{m.value}</div>
              <div className="text-sm font-semibold opacity-80">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
