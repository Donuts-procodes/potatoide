import { useState, useEffect } from 'react'
import { platforms, releases, systemRequirements } from '@/data/releasesData'
import { Download, Copy, Check, ChevronDown, ChevronUp, Shield, Monitor, HardDrive, Cpu } from 'lucide-react'

export default function DownloadCenter() {
  const [activeOs, setActiveOs] = useState(0)
  const [copied, setCopied] = useState(false)
  const [expandedRelease, setExpandedRelease] = useState<string | null>(null)

  useEffect(() => {
    const ua = navigator.userAgent
    if (ua.includes('Mac')) setActiveOs(1)
    else if (ua.includes('Linux')) setActiveOs(2)
  }, [])

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const platform = platforms[activeOs]

  return (
    <section className="py-16 md:py-24 dot-grid min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 text-sm font-bold bg-lime neo-border-2 rounded-full shadow-neo-sm mb-4" style={{ transform: 'rotate(-1deg)' }}>
            📦 Downloads
          </span>
          <h1 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Get Potato IDE
          </h1>
          <p className="text-gray-600 mt-2">Free, open source, and lightning fast.</p>
        </div>

        {/* OS Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {platforms.map((p, i) => (
            <button
              key={p.os}
              onClick={() => setActiveOs(i)}
              className={`neo-btn px-5 py-2.5 text-sm rounded-xl ${
                activeOs === i
                  ? 'bg-potato-gold text-black'
                  : 'bg-white text-ink'
              }`}
            >
              <span className="text-lg mr-1">{p.icon}</span>
              {p.os}
            </button>
          ))}
        </div>

        {/* Primary Download Card */}
        <div className="neo-card rounded-2xl overflow-hidden mb-6" style={{ boxShadow: '8px 8px 0px 0px #000' }}>
          <div className="bg-potato-gold px-6 py-4 border-b-3 border-black flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">{platform.primary.label}</h3>
              <p className="text-sm opacity-70">{platform.primary.filename} — v0.1.0 Latest Stable</p>
            </div>
            <a
              href={platform.primary.url}
              className="neo-btn px-5 py-2.5 text-sm bg-black text-white rounded-xl no-underline"
            >
              <Download size={16} />
              Download
            </a>
          </div>

          {/* Alternatives */}
          <div className="p-6 bg-white space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Alternative Formats</h4>
            {platform.alternatives.map((alt) => (
              <div key={alt.filename} className="flex items-center justify-between py-2 px-3 bg-canvas rounded-lg border-2 border-black/10">
                <div>
                  <span className="text-sm font-semibold">{alt.label}</span>
                  <span className="text-xs text-gray-400 ml-2 font-mono">{alt.filename}</span>
                </div>
                <a href={alt.url} className="px-3 py-1 text-xs font-bold bg-canvas-alt border-2 border-black rounded-md hover:bg-potato-gold transition-colors no-underline text-ink">
                  Download
                </a>
              </div>
            ))}

            {/* Package Manager */}
            {platform.packageManager && (
              <div className="mt-4 p-3 bg-ink text-white rounded-xl border-3 border-black">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-400 block mb-1">Install via {platform.packageManager.label}</span>
                    <code className="text-sm font-mono text-potato-gold">{platform.packageManager.command}</code>
                  </div>
                  <button
                    onClick={() => handleCopy(platform.packageManager!.command)}
                    className="p-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    {copied ? <Check size={14} className="text-lime" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
            )}

            {/* Checksum */}
            <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
              <Shield size={12} />
              <span className="font-mono truncate">{platform.checksum}</span>
            </div>
          </div>
        </div>

        {/* System Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {[
            { title: 'Minimum', data: systemRequirements.minimum, color: 'bg-canvas-alt' },
            { title: 'Recommended', data: systemRequirements.recommended, color: 'bg-potato-gold' },
          ].map((req) => (
            <div key={req.title} className={`neo-card rounded-xl overflow-hidden`}>
              <div className={`${req.color} px-4 py-2.5 border-b-3 border-black`}>
                <h4 className="text-sm font-bold">{req.title} Requirements</h4>
              </div>
              <div className="p-4 bg-white space-y-2">
                {[
                  { icon: Monitor, label: 'OS', value: req.data.os },
                  { icon: Cpu, label: 'CPU', value: req.data.cpu },
                  { icon: HardDrive, label: 'RAM', value: req.data.ram },
                  { icon: HardDrive, label: 'Disk', value: req.data.disk },
                ].map((spec) => (
                  <div key={spec.label} className="flex items-center gap-2 text-sm">
                    <spec.icon size={14} className="text-gray-400 shrink-0" />
                    <span className="font-semibold w-10">{spec.label}</span>
                    <span className="text-gray-600">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Version History */}
        <div>
          <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Version History</h3>
          <div className="space-y-3">
            {releases.map((rel) => {
              const isExpanded = expandedRelease === rel.version
              return (
                <div key={rel.version} className="neo-card rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedRelease(isExpanded ? null : rel.version)}
                    className="w-full flex items-center justify-between px-5 py-3 bg-white hover:bg-canvas-alt transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 text-xs font-bold rounded-md border-2 border-black ${
                        rel.label === 'Latest Stable' ? 'bg-lime' : rel.label === 'LTS' ? 'bg-sky' : 'bg-canvas-alt'
                      }`}>
                        {rel.label}
                      </span>
                      <span className="font-bold font-mono text-sm">{rel.version}</span>
                      <span className="text-xs text-gray-400">{rel.date}</span>
                    </div>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <div className="px-5 pb-4 pt-2 border-t-2 border-black/10 bg-white">
                        <ul className="space-y-1.5 list-none p-0 m-0">
                          {rel.notes.map((note, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-potato-gold border border-black shrink-0" />
                              {note}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
