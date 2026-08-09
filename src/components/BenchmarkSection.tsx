import { benchmarks, comparisonTable } from '@/data/benchmarksData'
import { Trophy, TrendingDown, TrendingUp } from 'lucide-react'

export default function BenchmarkSection() {
  return (
    <section className="py-16 md:py-24 bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span
            className="inline-block px-4 py-1.5 text-sm font-bold bg-potato-gold text-black border-3 border-black rounded-full shadow-neo-sm mb-4"
            style={{ transform: 'rotate(1deg)' }}
          >
            📊 Benchmarks
          </span>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Performance That Speaks for Itself
          </h2>
        </div>

        {/* Bar Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {benchmarks.map((b) => {
            const maxVal = Math.max(b.potato, b.vscode, b.cursor, b.zed)
            const entries = [
              { name: 'Potato IDE', value: b.potato, color: 'bg-[#FFE169]', isWinner: b.lowerIsBetter ? b.potato <= Math.min(b.vscode, b.cursor, b.zed) : b.potato >= Math.max(b.vscode, b.cursor, b.zed) },
              { name: 'VS Code', value: b.vscode, color: 'bg-[#007ACC]' },
              { name: 'Cursor', value: b.cursor, color: 'bg-[#8B5CF6]' },
              { name: 'Zed', value: b.zed, color: 'bg-[#4ECDC4]' },
            ]

            return (
              <div key={b.label} className="bg-white/5 border-3 border-white/20 rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-sm">{b.label}</h3>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    {b.lowerIsBetter ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
                    {b.lowerIsBetter ? 'Lower is better' : 'Higher is better'}
                  </span>
                </div>
                <div className="space-y-3">
                  {entries.map((e) => (
                    <div key={e.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5">
                          {e.name}
                          {'isWinner' in e && e.isWinner && <Trophy size={10} className="text-yellow-400" />}
                        </span>
                        <span className="font-bold font-mono">{e.value} {b.unit}</span>
                      </div>
                      <div className="h-3 bg-white/10 rounded-md border border-white/10 overflow-hidden">
                        <div
                          className={`h-full ${e.color} rounded-md transition-all duration-700`}
                          style={{ width: `${Math.max((e.value / maxVal) * 100, 4)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Comparison Table */}
        <div className="bg-white/5 border-3 border-white/20 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-3 border-white/20">
                  <th className="px-4 py-3 text-left font-bold text-potato-gold">Metric</th>
                  <th className="px-4 py-3 text-left font-bold">🥔 Potato IDE</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-400">VS Code</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-400">Cursor</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-400">Zed</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-4 py-2.5 font-semibold">{row.metric}</td>
                    <td className="px-4 py-2.5 font-bold text-potato-gold font-mono text-xs">{row.potato}</td>
                    <td className="px-4 py-2.5 text-gray-400 font-mono text-xs">{row.vscode}</td>
                    <td className="px-4 py-2.5 text-gray-400 font-mono text-xs">{row.cursor}</td>
                    <td className="px-4 py-2.5 text-gray-400 font-mono text-xs">{row.zed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
