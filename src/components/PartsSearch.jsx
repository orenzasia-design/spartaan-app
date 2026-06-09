import { useState, useMemo } from 'react'
import { PARTS_DATA } from '../partsData.js'
import { UNITS, formatRp, getTierColor } from '../data.js'

export default function PartsSearch({ onAddToQuotation }) {
  const [query, setQuery] = useState('')
  const [filterUnit, setFilterUnit] = useState('')
  const [filterTier, setFilterTier] = useState('')
  const [filterStok, setFilterStok] = useState(false)
  const [selected, setSelected] = useState({})

  const allParts = useMemo(() => {
    return Object.entries(PARTS_DATA).flatMap(([key, parts]) => {
      const [unit, interval] = key.split('||')
      return parts.map(p => ({ ...p, unit, interval }))
    })
  }, [])

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return allParts.filter(p => {
      if (filterUnit && p.unit !== filterUnit) return false
      if (filterTier && !(p.tier || '').includes(filterTier)) return false
      if (filterStok && !(p.stok > 0)) return false
      if (!q) return true
      return (
        p.pn.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        (p.note || '').toLowerCase().includes(q)
      )
    })
  }, [allParts, query, filterUnit, filterTier, filterStok])

  const toggle = (key) => setSelected(prev => ({ ...prev, [key]: !prev[key] }))
  const selParts = filtered.filter(p => selected[`${p.pn}||${p.unit}||${p.interval}`])

  const totalHJ = selParts.reduce((s, p) => s + (p.hj || 0) * (p.qty || 1), 0)

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>🔍 Parts Search</h2>
      <p style={{ color: 'var(--muted)', marginBottom: 20, fontSize: 13 }}>
        Cari part berdasarkan nomor, deskripsi, atau filter unit/tier
      </p>

      {/* Search & Filters */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="🔍  Cari part number atau deskripsi..."
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--accent)',
            borderRadius: 8,
            padding: '10px 16px',
            color: 'var(--text)',
            fontSize: 14,
            outline: 'none'
          }}
        />
        <select value={filterUnit} onChange={e => setFilterUnit(e.target.value)}
          style={selStyle}>
          <option value="">Semua Unit</option>
          {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
        </select>
        <select value={filterTier} onChange={e => setFilterTier(e.target.value)}
          style={selStyle}>
          <option value="">Semua Tier</option>
          <option value="Tier 1">Tier 1 – Consumable</option>
          <option value="Tier 2">Tier 2 – Mid-range</option>
          <option value="Tier 3">Tier 3 – Assembly</option>
          <option value="Tier 4">Tier 4 – Major</option>
        </select>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 13 }}>
          <input type="checkbox" checked={filterStok} onChange={e => setFilterStok(e.target.checked)}
            style={{ accentColor: 'var(--accent)' }}/>
          <span style={{ color: 'var(--muted)' }}>Stok tersedia JKT</span>
        </label>
        <span style={{ color: 'var(--muted)', fontSize: 13 }}>
          Menampilkan {filtered.length} dari {allParts.length} parts
        </span>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ background: 'var(--surface2)' }}>
              <th style={th}>✓</th>
              <th style={th}>Part Number</th>
              <th style={th}>Deskripsi</th>
              <th style={th}>Unit</th>
              <th style={th}>Interval</th>
              <th style={th}>Qty</th>
              <th style={th}>HJ (excl PPN)</th>
              <th style={th}>HJ (incl PPN)</th>
              <th style={th}>Tier</th>
              <th style={th}>Stok JKT</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 200).map((p, i) => {
              const key = `${p.pn}||${p.unit}||${p.interval}`
              return (
                <tr key={key + i}
                  onClick={() => toggle(key)}
                  style={{
                    background: selected[key] ? 'rgba(245,158,11,0.08)' : i % 2 === 0 ? 'var(--surface)' : 'var(--surface2)',
                    cursor: 'pointer',
                    borderBottom: '1px solid var(--border)'
                  }}>
                  <td style={{ ...td, textAlign: 'center' }}>
                    <input type="checkbox" checked={!!selected[key]} onChange={() => {}}
                      style={{ accentColor: 'var(--accent)' }}/>
                  </td>
                  <td style={{ ...td, fontFamily: 'monospace', color: 'var(--accent2)', fontWeight: 600 }}>{p.pn}</td>
                  <td style={td}>{p.desc}{p.note ? <span style={{ color: 'var(--muted)', fontSize: 11 }}> – {p.note}</span> : ''}</td>
                  <td style={{ ...td, color: 'var(--muted)', whiteSpace: 'nowrap' }}>{p.unit}</td>
                  <td style={{ ...td, color: 'var(--muted)', whiteSpace: 'nowrap' }}>{p.interval}</td>
                  <td style={{ ...td, textAlign: 'center' }}>{p.qty}</td>
                  <td style={{ ...td, textAlign: 'right' }}>{formatRp(p.hj)}</td>
                  <td style={{ ...td, textAlign: 'right', color: 'var(--green)' }}>{formatRp(p.hjp)}</td>
                  <td style={{ ...td }}>
                    <span style={{
                      background: getTierColor(p.tier) + '22',
                      color: getTierColor(p.tier),
                      borderRadius: 4, padding: '2px 5px',
                      fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap'
                    }}>{(p.tier||'N/A').split('–')[0].trim()}</span>
                  </td>
                  <td style={{ ...td, textAlign: 'center' }}>
                    <span style={{ color: p.stok > 0 ? 'var(--green)' : 'var(--muted)' }}>
                      {p.stok > 0 ? `✅ ${p.stok}` : '–'}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {filtered.length > 200 && (
        <div style={{ textAlign: 'center', marginTop: 8, color: 'var(--muted)', fontSize: 12 }}>
          Menampilkan 200 pertama dari {filtered.length} hasil. Perluas filter untuk hasil lebih spesifik.
        </div>
      )}

      {/* Selection summary */}
      {selParts.length > 0 && (
        <div style={{
          marginTop: 20,
          background: 'var(--surface)',
          border: '1px solid var(--accent)',
          borderRadius: 'var(--radius)',
          padding: 20,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16
        }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 4 }}>{selParts.length} parts dipilih</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--green)' }}>Total HJ: {formatRp(totalHJ)}</div>
          </div>
          <button
            onClick={() => onAddToQuotation(selParts, 'Multi-Unit', 'Custom Search')}
            style={{ background: 'var(--accent)', color: '#0f172a', border: 'none', borderRadius: 8, padding: '12px 24px', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>
            📋 Buat Quotation →
          </button>
        </div>
      )}
    </div>
  )
}

const selStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  padding: '10px 12px',
  color: 'var(--text)',
  fontSize: 13,
  outline: 'none'
}

const th = { padding: '10px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: 'var(--muted)', whiteSpace: 'nowrap', borderBottom: '1px solid var(--border)' }
const td = { padding: '9px 12px', fontSize: 12, verticalAlign: 'middle' }
