import { PARTS_DATA } from '../partsData.js'
import { UNITS, formatRp } from '../data.js'

export default function Dashboard() {
  // Aggregate stats
  const allParts = Object.values(PARTS_DATA).flat()
  const totalParts = allParts.length
  const totalHPP = allParts.reduce((s, p) => s + (p.hpp || 0), 0)
  const totalHJ = allParts.reduce((s, p) => s + (p.hj || 0), 0)
  const inStock = allParts.filter(p => p.stok > 0).length

  // Per unit stats
  const unitStats = UNITS.map(unit => {
    const keys = Object.keys(PARTS_DATA).filter(k => k.startsWith(unit + '||'))
    const parts = keys.flatMap(k => PARTS_DATA[k])
    const intervals = [...new Set(keys.map(k => k.split('||')[1]))]
    const totalHj = parts.reduce((s,p) => s + (p.hj||0), 0)
    return { unit, count: parts.length, intervals, totalHj }
  })

  // Tier breakdown
  const tierMap = {}
  allParts.forEach(p => {
    const t = (p.tier || 'Unknown').split('–')[0].trim()
    if (!tierMap[t]) tierMap[t] = { count: 0, value: 0 }
    tierMap[t].count++
    tierMap[t].value += p.hj || 0
  })

  const cards = [
    { label: 'Total Parts', value: totalParts, color: '#0ea5e9', icon: '🔩' },
    { label: 'Parts In-Stock JKT', value: inStock, color: '#22c55e', icon: '📦' },
    { label: 'Total HPP (excl PPN)', value: formatRp(totalHPP), color: '#f59e0b', icon: '💰' },
    { label: 'Total HJ (excl PPN)', value: formatRp(totalHJ), color: '#a855f7', icon: '🏷️' },
  ]

  const tierColors = {
    'Tier 1': '#22c55e',
    'Tier 2': '#eab308',
    'Tier 3': '#f97316',
    'Tier 4': '#ef4444',
    'N/A': '#6b7280',
    'Unknown': '#6b7280',
  }

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>📊 Dashboard</h2>
      <p style={{ color: 'var(--muted)', marginBottom: 24, fontSize: 13 }}>
        Overview database parts SANY — PT Orenzasia Design
      </p>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 32 }}>
        {cards.map(c => (
          <div key={c.label} style={{
            background: 'var(--surface)',
            border: `1px solid var(--border)`,
            borderLeft: `4px solid ${c.color}`,
            borderRadius: 'var(--radius)',
            padding: '20px 24px',
          }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Per Unit */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', padding: 20, border: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: 'var(--accent)' }}>
            🚛 Parts per Unit
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {unitStats.map(u => (
              <div key={u.unit}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13 }}>
                  <span style={{ fontWeight: 600 }}>{u.unit}</span>
                  <span style={{ color: 'var(--muted)' }}>{u.count} parts</span>
                </div>
                <div style={{ background: 'var(--surface2)', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                  <div style={{
                    background: 'linear-gradient(90deg, var(--accent2), var(--accent))',
                    width: `${(u.count / Math.max(...unitStats.map(x=>x.count))) * 100}%`,
                    height: '100%', borderRadius: 4
                  }}/>
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                  Interval: {u.intervals.join(' • ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tier Breakdown */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', padding: 20, border: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: 'var(--accent)' }}>
            🏷️ Tier Pricing Breakdown
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {Object.entries(tierMap).sort((a,b)=>a[0].localeCompare(b[0])).map(([tier, data]) => (
              <div key={tier} style={{
                background: 'var(--surface2)',
                borderRadius: 8,
                padding: '12px 16px',
                borderLeft: `4px solid ${tierColors[tier] || '#6b7280'}`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: tierColors[tier] || 'var(--text)', fontSize: 13 }}>{tier}</span>
                  <span style={{ fontSize: 20, fontWeight: 800 }}>{data.count}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
                  Total HJ: {formatRp(data.value)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <div style={{
        marginTop: 24,
        background: 'var(--surface)',
        borderRadius: 'var(--radius)',
        padding: 16,
        border: '1px solid var(--border)',
        fontSize: 12,
        color: 'var(--muted)',
        lineHeight: 1.6
      }}>
        <strong style={{ color: 'var(--text)' }}>ℹ️ Info Sistem</strong><br/>
        Data berbasis PRICE LIST 2026 — Harga exclude PPN. Basis: Harga Principal DDP Jakarta (incl. PPN) ÷ 1.11 + Margin.<br/>
        Tier 1 (Consumable &lt;500rb): Markup 45% | Tier 2 (500rb–5jt): Markup 30% | Tier 3 (5jt–50jt): Markup 22% | Tier 4 (&gt;50jt): Markup 15%
      </div>
    </div>
  )
}
