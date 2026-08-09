import { useState } from 'react'
import { faqItems } from '@/data/faqData'
import { ChevronDown, ChevronUp, Send, Check } from 'lucide-react'
import { GithubIcon } from './ui/BrandIcons'

export default function ContactAbout() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [formState, setFormState] = useState({ name: '', email: '', category: 'general', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!formState.name.trim()) errs.name = 'Name is required'
    if (!formState.email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) errs.email = 'Invalid email'
    if (!formState.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      const subject = encodeURIComponent(`Potato IDE - ${formState.category}`)
      const body = encodeURIComponent(`From: ${formState.name} (${formState.email})\n\n${formState.message}`)
      window.location.href = `mailto:donuts.program1010@gmail.com?subject=${subject}&body=${body}`
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 5000)
      setFormState({ name: '', email: '', category: 'general', message: '' })
    }
  }

  return (
    <section className="py-16 md:py-24 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 text-sm font-bold bg-coral neo-border-2 rounded-full shadow-neo-sm mb-4" style={{ transform: 'rotate(1deg)' }}>
            💬 About & Contact
          </span>
          <h1 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            The Potato Philosophy
          </h1>
        </div>

        {/* Mission */}
        <div className="neo-card rounded-2xl overflow-hidden mb-10" style={{ boxShadow: '8px 8px 0px 0px #000' }}>
          <div className="bg-potato-gold px-6 py-4 border-b-3 border-black">
            <h2 className="text-lg font-bold">🥔 Why Potato IDE?</h2>
          </div>
          <div className="p-6 bg-white space-y-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <strong>I built Potato IDE because I was tired of watching our editors eat 1.2GB of RAM just to show a blinking cursor.</strong>
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Hi, I'm <strong>Donuts-procodes</strong>. Electron-based editors bundle an entire Chromium browser — that's 100MB+ of rendering engine before a single line of code appears. I replaced it with <strong>Tauri v2</strong>, which uses your OS's native webview (WebView2 on Windows, WebKit on macOS/Linux), cutting memory by <strong>93%</strong>.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              The backend is pure <strong>Rust</strong> — zero-cost abstractions, no garbage collector, no runtime overhead. The frontend uses <strong>Svelte 5 Runes</strong> — the most efficient reactive framework, with no virtual DOM diffing overhead.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              The result? An IDE that boots in <strong>&lt; 400ms</strong>, idles at <strong>~45MB RAM</strong>, and ships with everything you need: AI agent, Vim modal editing, REST client, SQLite explorer, terminal, debugger, and marketplace — <strong>all built-in, zero extensions required</strong>.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {['Anti-Bloat', 'Privacy-First', 'Local RAG', 'Rust Performance', 'Open Source'].map((tag) => (
                <span key={tag} className="px-3 py-1 text-xs font-bold bg-canvas-alt neo-border-2 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Get in Touch</h3>
            {submitted ? (
              <div className="neo-card rounded-xl bg-lime p-8 text-center">
                <Check size={48} className="mx-auto mb-3" />
                <h4 className="text-lg font-bold">Message Sent!</h4>
                <p className="text-sm mt-1">We'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="neo-card rounded-xl overflow-hidden">
                <div className="bg-teal px-5 py-3 border-b-3 border-black">
                  <span className="text-sm font-bold">✉️ Contact & Support</span>
                </div>
                <div className="p-5 bg-white space-y-4">
                  {/* Name */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">Name</label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className={`w-full px-3 py-2 text-sm border-2 rounded-lg font-medium outline-none ${errors.name ? 'border-coral bg-coral/5' : 'border-black focus:border-teal'}`}
                      placeholder="Your name"
                    />
                    {errors.name && <span className="text-xs text-coral font-bold mt-1 block">{errors.name}</span>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">Email</label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className={`w-full px-3 py-2 text-sm border-2 rounded-lg font-medium outline-none ${errors.email ? 'border-coral bg-coral/5' : 'border-black focus:border-teal'}`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <span className="text-xs text-coral font-bold mt-1 block">{errors.email}</span>}
                  </div>

                  {/* Category */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">Category</label>
                    <select
                      value={formState.category}
                      onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                      className="w-full px-3 py-2 text-sm border-2 border-black rounded-lg font-medium outline-none bg-white cursor-pointer"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="bug">Bug Report</option>
                      <option value="feature">Feature Request</option>
                      <option value="sponsor">Sponsorship</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">Message</label>
                    <textarea
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      rows={4}
                      className={`w-full px-3 py-2 text-sm border-2 rounded-lg font-medium outline-none resize-none ${errors.message ? 'border-coral bg-coral/5' : 'border-black focus:border-teal'}`}
                      placeholder="Tell us what's on your mind..."
                    />
                    {errors.message && <span className="text-xs text-coral font-bold mt-1 block">{errors.message}</span>}
                  </div>

                  <button type="submit" className="neo-btn w-full justify-center px-5 py-2.5 text-sm bg-potato-gold text-black rounded-xl cursor-pointer">
                    <Send size={14} />
                    Send Message
                  </button>
                </div>
              </form>
            )}

            {/* Community */}
            <div className="mt-6 space-y-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400">Community Channels</h4>
              {[
                { Icon: GithubIcon, label: 'GitHub Discussions', href: 'https://github.com/Donuts-procodes/Potato/discussions', color: 'bg-ink text-white' },
              ].map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`neo-btn w-full justify-start px-4 py-2.5 text-sm ${ch.color} rounded-xl no-underline`}
                >
                  <ch.Icon size={16} />
                  {ch.label}
                </a>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Frequently Asked Questions</h3>
            <div className="space-y-3">
              {faqItems.map((faq, i) => {
                const isExpanded = expandedFaq === i
                return (
                  <div key={i} className="neo-card rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedFaq(isExpanded ? null : i)}
                      className="w-full flex items-start gap-3 px-4 py-3 bg-white hover:bg-canvas-alt transition-colors text-left cursor-pointer"
                    >
                      <span className="mt-0.5 w-6 h-6 flex items-center justify-center bg-potato-gold neo-border-2 rounded-lg text-xs font-bold shrink-0">
                        ?
                      </span>
                      <span className="flex-1 text-sm font-bold leading-snug">{faq.question}</span>
                      {isExpanded ? <ChevronUp size={16} className="shrink-0 mt-0.5" /> : <ChevronDown size={16} className="shrink-0 mt-0.5" />}
                    </button>
                    <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <div className="px-5 pb-4 pt-2 border-t-2 border-black/10 bg-white">
                          <p className="text-sm text-gray-700 leading-relaxed">{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
