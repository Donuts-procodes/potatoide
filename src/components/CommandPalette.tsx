import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ArrowRight, FileText, Download, Code, MessageCircle } from 'lucide-react'

interface SearchItem {
  label: string
  category: string
  path: string
  icon: typeof Search
}

const searchItems: SearchItem[] = [
  { label: 'Home — Feature Overview', category: 'Pages', path: '/', icon: Code },
  { label: 'Downloads — Get Potato IDE', category: 'Pages', path: '/downloads', icon: Download },
  { label: 'Documentation Hub', category: 'Pages', path: '/docs', icon: FileText },
  { label: 'GitHub & Source Code', category: 'Pages', path: '/github', icon: Code },
  { label: 'About & Contact', category: 'Pages', path: '/contact', icon: MessageCircle },
  { label: 'Getting Started Guide', category: 'Docs', path: '/docs#getting-started', icon: FileText },
  { label: 'Configuration & Settings', category: 'Docs', path: '/docs#configuration', icon: FileText },
  { label: 'Potato Agent & RAG Setup', category: 'Docs', path: '/docs#potato-agent', icon: FileText },
  { label: 'Vim Modal Editing Reference', category: 'Docs', path: '/docs#vim-engine', icon: FileText },
  { label: 'Thunder REST Client', category: 'Docs', path: '/docs#rest-client', icon: FileText },
  { label: 'SQLite Table Explorer', category: 'Docs', path: '/docs#sqlite-explorer', icon: FileText },
  { label: 'Extensions & Marketplace', category: 'Docs', path: '/docs#extensions', icon: FileText },
  { label: 'Download for Windows', category: 'Downloads', path: '/downloads', icon: Download },
  { label: 'Download for macOS', category: 'Downloads', path: '/downloads', icon: Download },
  { label: 'Download for Linux', category: 'Downloads', path: '/downloads', icon: Download },
]

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const filtered = query.trim()
    ? searchItems.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      )
    : searchItems

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        if (open) onClose()
        else onClose() // parent toggles
      }
      if (e.key === 'Escape' && open) onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  const handleSelect = (path: string) => {
    navigate(path)
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-4 sm:pt-[15vh] animate-fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="relative w-full max-w-xl mx-4 bg-white neo-border rounded-xl shadow-neo-lg overflow-hidden animate-zoom-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b-3 border-black">
          <Search size={18} className="text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search docs, features, downloads..."
            className="flex-1 bg-transparent outline-none text-sm font-medium placeholder:text-gray-400"
            style={{ fontFamily: 'var(--font-display)' }}
          />
          <kbd className="px-2 py-0.5 text-xs font-bold bg-canvas border-2 border-black rounded-md">Esc</kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-gray-400">No results found</div>
          ) : (
            filtered.map((item, i) => (
              <button
                key={i}
                onClick={() => handleSelect(item.path)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-potato-gold/20 transition-colors group"
              >
                <item.icon size={16} className="text-gray-400 group-hover:text-black shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-semibold text-ink block truncate">{item.label}</span>
                </div>
                <span className="text-xs font-bold text-gray-400 px-1.5 py-0.5 bg-canvas-alt border border-black/10 rounded">
                  {item.category}
                </span>
                <ArrowRight size={14} className="text-gray-300 group-hover:text-black shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
