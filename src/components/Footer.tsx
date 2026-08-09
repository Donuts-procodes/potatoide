import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { GithubIcon } from './ui/BrandIcons'

export default function Footer() {
  return (
    <footer className="bg-ink text-white border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src="./logo.png" alt="Potato IDE" className="w-8 h-8 rounded-lg border-2 border-white/30 p-0.5" />
              <span className="font-bold text-lg">Potato IDE</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              The ultra-lightweight, AI-native, modal code editor. Built with Rust, Tauri v2, and Svelte 5.
            </p>
            <div className="flex gap-2 mt-4">
              {[
                { href: 'https://github.com/Donuts-procodes/Potato', Icon: GithubIcon, label: 'GitHub' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 border-2 border-white/20 rounded-lg hover:bg-potato-gold hover:text-black hover:border-potato-gold transition-colors no-underline text-white"
                  aria-label={s.label}
                >
                  <s.Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-potato-gold mb-4">Product</h3>
            <ul className="space-y-2 list-none p-0 m-0">
              {[
                { to: '/', label: 'Features' },
                { to: '/downloads', label: 'Downloads' },
                { to: '/docs', label: 'Documentation' },
                { to: '/github', label: 'Source Code' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-gray-400 hover:text-white no-underline transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Docs */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-teal mb-4">Documentation</h3>
            <ul className="space-y-2 list-none p-0 m-0">
              {[
                { label: 'Getting Started', hash: 'getting-started' },
                { label: 'Configuration', hash: 'configuration' },
                { label: 'Potato Agent & RAG', hash: 'potato-agent' },
                { label: 'Vim Reference', hash: 'vim-engine' },
                { label: 'REST Client', hash: 'rest-client' },
                { label: 'SQLite Explorer', hash: 'sqlite-explorer' },
                { label: 'Extensions', hash: 'extensions' },
              ].map((d) => (
                <li key={d.hash}>
                  <Link to={`/docs#${d.hash}`} className="text-sm text-gray-400 hover:text-white no-underline transition-colors">
                    {d.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-coral mb-4">Community</h3>
            <ul className="space-y-2 list-none p-0 m-0">
              {[
                { to: '/contact', label: 'About Us' },
                { to: '/contact', label: 'Contact & Support' },
                { to: '/github', label: 'Contributing' },
                { to: '/github', label: 'Issue Tracker' },
              ].map((l, i) => (
                <li key={i}>
                  <Link to={l.to} className="text-sm text-gray-400 hover:text-white no-underline transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Potato IDE. MIT License. Made by Donuts-procodes with <Heart size={12} className="inline text-coral" /> and Rust.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500">v2.4.0</span>
            <span className="px-2 py-0.5 text-xs font-bold bg-lime text-black border-2 border-black rounded-md">
              STABLE
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
