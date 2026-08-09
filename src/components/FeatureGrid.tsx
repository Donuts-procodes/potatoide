import { useState } from 'react'
import { features } from '@/data/featuresData'
import { ChevronDown, ChevronUp } from 'lucide-react'

const tagColors: Record<string, string> = {
  'bg-lavender': 'bg-[#C084FC]',
  'bg-teal': 'bg-[#4ECDC4]',
  'bg-potato-gold': 'bg-[#FFE169]',
  'bg-coral': 'bg-[#FF6B6B]',
  'bg-sky': 'bg-[#7DD3FC]',
  'bg-lime': 'bg-[#86EFAC]',
  'bg-coral-light': 'bg-[#FDA4AF]',
  'bg-lavender-light': 'bg-[#DDD6FE]',
  'bg-teal-light': 'bg-[#99F6E4]',
  'bg-sky-deep': 'bg-[#38BDF8]',
}

export default function FeatureGrid() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 text-sm font-bold bg-coral neo-border-2 rounded-full shadow-neo-sm mb-4" style={{ transform: 'rotate(-1deg)' }}>
            ✨ Feature Suite
          </span>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Everything You Need, Built In
          </h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            No extension hunting. No plugin hell. Every tool a developer needs, shipped natively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, i) => {
            const isExpanded = expandedId === feat.id
            const bgColor = tagColors[feat.tagColor] || 'bg-white'
            const rotations = ['-0.5deg', '0.5deg', '-0.3deg', '0.4deg', '-0.2deg', '0.3deg', '-0.4deg', '0.2deg', '0.5deg', '-0.3deg']

            return (
              <div
                key={feat.id}
                className="neo-card rounded-xl overflow-hidden cursor-pointer"
                style={{ transform: `rotate(${rotations[i % rotations.length]})` }}
                onClick={() => setExpandedId(isExpanded ? null : feat.id)}
              >
                {/* Header Strip */}
                <div className={`${bgColor} px-4 py-3 border-b-3 border-black flex items-center gap-3`}>
                  <feat.icon size={20} className="shrink-0" />
                  <h3 className="text-sm font-bold flex-1 leading-tight">{feat.title}</h3>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>

                {/* Body */}
                <div className="p-4 bg-white">
                  <p className="text-sm text-gray-600 leading-relaxed">{feat.description}</p>

                  <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <ul className="space-y-1.5 list-none p-0 m-0">
                        {feat.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-2 text-xs">
                            <span className={`mt-0.5 w-2 h-2 rounded-full ${bgColor} border border-black shrink-0`} />
                            <span className="text-gray-700 font-mono">{h}</span>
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
    </section>
  )
}
