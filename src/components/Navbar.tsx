import { Link, useLocation } from 'react-router-dom'
import { Download, Search } from 'lucide-react'
import { GithubIcon } from './ui/BrandIcons'

const navLinks = [
  { to: '/', label: 'Home', icon: '🥔' },
  { to: '/downloads', label: 'Downloads', icon: '📦' },
  { to: '/docs', label: 'Docs', icon: '📖' },
  { to: '/github', label: 'GitHub', icon: '🐙' },
  { to: '/contact', label: 'About', icon: '💬' },
]

export default function Navbar({ onSearchOpen }: { onSearchOpen: () => void }) {
  const location = useLocation()

  return (
    <nav className="sticky top-0 z-50 bg-canvas border-b-3 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline shrink-0">
            <img src="./logo.png" alt="Potato IDE" className="w-9 h-9 neo-border-2 rounded-lg p-0.5" />
            <span className="font-bold text-xl text-ink tracking-tight hidden sm:block" style={{ fontFamily: 'var(--font-display)' }}>
              Potato<span className="text-potato-gold-deep"> IDE</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-1.5 text-sm font-semibold rounded-lg neo-border-2 no-underline transition-all duration-100 ${
                  location.pathname === link.to
                    ? 'bg-potato-gold text-black shadow-[3px_3px_0px_0px_#000]'
                    : 'bg-white text-ink hover:bg-canvas-alt hover:translate-x-[1px] hover:translate-y-[1px]'
                }`}
              >
                <span className="md:mr-1">{link.icon}</span>
                <span className="hidden md:inline">{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={onSearchOpen}
              className="neo-btn p-2 lg:px-3 lg:py-1.5 text-sm bg-white rounded-lg flex items-center justify-center"
              title="Search (Ctrl+K)"
            >
              <Search size={16} />
              <span className="text-gray-400 text-xs hidden lg:inline ml-2">Ctrl+K</span>
            </button>

            <a
              href="https://github.com/Donuts-procodes/Potato"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn p-2 lg:px-3 lg:py-1.5 text-sm bg-ink text-white rounded-lg no-underline flex items-center justify-center"
              title="Star on GitHub"
            >
              <GithubIcon size={16} />
              <span className="hidden lg:inline ml-2">Star</span>
            </a>

            <Link
              to="/downloads"
              className="neo-btn p-2 lg:px-3 lg:py-1.5 text-sm bg-potato-gold text-black rounded-lg no-underline flex items-center justify-center"
              title="Download"
            >
              <Download size={16} />
              <span className="hidden lg:inline ml-2">Download</span>
            </Link>
          </div>

        </div>
      </div>
    </nav>
  )
}
