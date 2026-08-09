import { useState, useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { docSections } from '@/data/docsData'
import { ChevronRight, Copy, Check, BookOpen } from 'lucide-react'

export default function DocsViewer() {
  const location = useLocation()
  const [activeSection, setActiveSection] = useState(0)
  const [copiedBlock, setCopiedBlock] = useState<number | null>(null)

  useEffect(() => {
    if (location.hash) {
      const hashId = location.hash.replace('#', '')
      const idx = docSections.findIndex(s => s.id === hashId)
      if (idx !== -1) {
        setActiveSection(idx)
      }
    }
  }, [location.hash])

  const section = docSections[activeSection]

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code)
    setCopiedBlock(idx)
    setTimeout(() => setCopiedBlock(null), 2000)
  }

  // Simple markdown-to-JSX renderer for docs content
  const renderContent = (content: string) => {
    const blocks = content.split('\n')
    const elements: ReactNode[] = []
    let codeBlock: string[] = []
    let inCode = false
    let codeIdx = 0

    blocks.forEach((line, i) => {
      if (line.startsWith('```') && !inCode) {
        inCode = true
        codeBlock = []
        return
      }
      if (line.startsWith('```') && inCode) {
        inCode = false
        const code = codeBlock.join('\n')
        const idx = codeIdx++
        elements.push(
          <div key={`code-${i}`} className="relative my-4 neo-card rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-3 py-1.5 bg-ink/5 border-b-2 border-black/10">
              <span className="text-xs font-mono text-gray-400">Code</span>
              <button
                onClick={() => handleCopyCode(code, idx)}
                className="p-1 hover:bg-black/5 rounded cursor-pointer"
              >
                {copiedBlock === idx ? <Check size={12} className="text-green-600" /> : <Copy size={12} className="text-gray-400" />}
              </button>
            </div>
            <pre className="p-4 bg-[#1E1E2E] text-gray-300 text-sm font-mono overflow-x-auto leading-relaxed whitespace-pre m-0">
              {code}
            </pre>
          </div>
        )
        return
      }
      if (inCode) {
        codeBlock.push(line)
        return
      }

      // Headings
      if (line.startsWith('## ')) {
        elements.push(<h2 key={i} className="text-xl font-bold mt-8 mb-3 pb-2 border-b-2 border-black/10">{line.slice(3)}</h2>)
        return
      }
      if (line.startsWith('### ')) {
        elements.push(<h3 key={i} className="text-lg font-bold mt-6 mb-2">{line.slice(4)}</h3>)
        return
      }

      // Table detection
      if (line.startsWith('|') && line.endsWith('|')) {
        // Table rows rendered inline
        elements.push(
          <div key={i} className="my-2 overflow-x-auto">
            <div className="text-sm font-mono bg-canvas-alt border-2 border-black/10 rounded-lg px-3 py-1.5">
              {line}
            </div>
          </div>
        )
        return
      }

      // Empty lines
      if (line.trim() === '') {
        return
      }

      // List items
      if (line.startsWith('- ')) {
        const text = line.slice(2)
        elements.push(
          <div key={i} className="flex items-start gap-2 ml-1 my-1">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-potato-gold-deep border border-black shrink-0" />
            <span className="text-sm text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: formatInline(text) }} />
          </div>
        )
        return
      }

      // Numbered list
      if (/^\d+\.\s/.test(line)) {
        const num = line.match(/^(\d+)\.\s/)![1]
        const text = line.replace(/^\d+\.\s/, '')
        elements.push(
          <div key={i} className="flex items-start gap-2 ml-1 my-1">
            <span className="mt-0.5 w-5 h-5 rounded-md bg-potato-gold text-xs font-bold flex items-center justify-center border border-black shrink-0">{num}</span>
            <span className="text-sm text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: formatInline(text) }} />
          </div>
        )
        return
      }

      // Regular paragraph
      elements.push(
        <p key={i} className="text-sm text-gray-700 leading-relaxed my-2" dangerouslySetInnerHTML={{ __html: formatInline(line) }} />
      )
    })

    return elements
  }

  return (
    <section className="py-16 md:py-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 text-sm font-bold bg-sky neo-border-2 rounded-full shadow-neo-sm mb-4" style={{ transform: 'rotate(1deg)' }}>
            📖 Documentation
          </span>
          <h1 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            User Manual & Guides
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <div className="neo-card rounded-xl overflow-hidden sticky top-20">
              {/* Mobile Dropdown */}
              <div className="lg:hidden bg-sky px-4 py-3 border-b-3 border-black">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen size={16} />
                  <span className="text-sm font-bold">Chapters</span>
                </div>
                <select
                  className="w-full bg-white border-2 border-black rounded-lg px-3 py-2 text-sm font-bold outline-none cursor-pointer"
                  value={activeSection}
                  onChange={(e) => {
                    const idx = Number(e.target.value)
                    setActiveSection(idx)
                    window.location.hash = docSections[idx].id
                  }}
                >
                  {docSections.map((sec, i) => (
                    <option key={sec.id} value={i}>
                      {sec.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Desktop Sidebar */}
              <div className="hidden lg:flex bg-sky px-4 py-2.5 border-b-3 border-black items-center gap-2">
                <BookOpen size={16} />
                <span className="text-sm font-bold">Chapters</span>
              </div>
              <nav className="hidden lg:block bg-white">
                {docSections.map((sec, i) => (
                  <button
                    key={sec.id}
                    onClick={() => {
                      setActiveSection(i)
                      window.location.hash = sec.id
                    }}
                    className={`w-full flex items-center gap-2 px-4 py-2.5 text-left text-sm font-medium transition-colors border-b border-black/5 cursor-pointer ${
                      activeSection === i
                        ? 'bg-potato-gold/20 font-bold text-black'
                        : 'hover:bg-canvas-alt text-gray-600'
                    }`}
                  >
                    <span>{sec.icon}</span>
                    <span className="flex-1 truncate">{sec.title}</span>
                    {activeSection === i && <ChevronRight size={14} />}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0">
            <div className="neo-card rounded-2xl overflow-hidden" style={{ boxShadow: '8px 8px 0px 0px #000' }}>
              <div className="bg-canvas-alt px-6 py-4 border-b-3 border-black flex items-center gap-3">
                <span className="text-2xl">{section.icon}</span>
                <h2 className="text-xl font-bold">{section.title}</h2>
              </div>
              <div className="p-6 bg-white">
                {renderContent(section.content)}
              </div>
            </div>

            {/* Prev / Next */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={() => setActiveSection(Math.max(0, activeSection - 1))}
                disabled={activeSection === 0}
                className="neo-btn px-4 py-2 text-sm bg-white rounded-xl disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                ← Previous
              </button>
              <span className="text-xs text-gray-400 font-mono">
                {activeSection + 1} / {docSections.length}
              </span>
              <button
                onClick={() => setActiveSection(Math.min(docSections.length - 1, activeSection + 1))}
                disabled={activeSection === docSections.length - 1}
                className="neo-btn px-4 py-2 text-sm bg-potato-gold rounded-xl disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                Next →
              </button>
            </div>
          </main>
        </div>
      </div>
    </section>
  )
}

function formatInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code class="px-1.5 py-0.5 bg-canvas-alt border border-black/10 rounded text-xs font-mono font-bold">$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-blue-600 underline font-semibold hover:text-blue-800" target="_blank" rel="noopener noreferrer">$1</a>')
}
