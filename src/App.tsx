import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import HeroSection from './components/HeroSection'
import FeatureGrid from './components/FeatureGrid'
import BenchmarkSection from './components/BenchmarkSection'
import DownloadCenter from './components/DownloadCenter'
import DocsViewer from './components/DocsViewer'
import GitHubHub from './components/GitHubHub'
import ContactAbout from './components/ContactAbout'
import NotFound from './components/NotFound'

function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureGrid />
      <BenchmarkSection />

      {/* CTA Banner */}
      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="neo-card rounded-2xl p-8 bg-potato-gold" style={{ boxShadow: '8px 8px 0px 0px #000', transform: 'rotate(-0.5deg)' }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              Ready to Ditch the Bloat?
            </h2>
            <p className="text-sm text-black/70 mb-6 max-w-md mx-auto">
              Join thousands of developers who switched to a faster, lighter, smarter editor.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="/downloads" className="neo-btn px-6 py-3 text-sm bg-black text-white rounded-xl no-underline">
                📦 Download Now
              </a>
              <a href="/docs" className="neo-btn px-6 py-3 text-sm bg-white text-black rounded-xl no-underline">
                📖 Read the Docs
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  // Global Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onSearchOpen={() => setSearchOpen(true)} />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main className="flex-1">
        <div key={location.pathname} className="animate-fade-in">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/downloads" element={<DownloadCenter />} />
            <Route path="/docs" element={<DocsViewer />} />
            <Route path="/github" element={<GitHubHub />} />
            <Route path="/contact" element={<ContactAbout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  )
}
