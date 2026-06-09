import { useState, useMemo } from 'react'
import { PARTS_DATA } from '../partsData.js'
import { UNITS, PM_INTERVALS, formatRp, getTierColor } from '../data.js'

export default function PMCalculator({ onAddToQuotation }) {
  const [unit, setUnit] = useState('')
  const [interval, setInterval] = useState('')
  const [selected, setSelected] = useState({})

  const availableIntervals = useMemo(() => {
    if (!unit) return []
    return PM_INTERVALS.filter(i => PARTS_DATA[`${unit}||${i}`])
  }, [unit])

  const parts = useMemo(() => {
    if (!unit || !interval) return []
    return PARTS_DATA[`${unit}||${interval}`] || []
  }, [unit, interval])

  const toggleSelect = (pn) => {
    setSelected(prev => ({ ...prev, [pn]: !prev[pn] }))
  }

  const selectAll = () => {
    const all = {}
    parts.forEach(p => { all[p.pn] = true })
    setSelected(all)
  }

  const clearAll = () => setSelected({})

  const selectedParts = parts.filter(p => selected[p.pn])
  const totalHPP = selectedParts.reduce((s, p) => s + (p.hpp || 0) * (p.qty || 1), 0)
  const totalHJ = selectedParts.reduce((s, p) => s + (p.hj || 0) * (p.qty || 1), 0)
  const totalHJP = selectedParts.reduce((s, p) => s + (p.hjp || 0) * (p.qty || 1), 0)

  const handleUnitChange = (v) => {
    setUnit(v)
    setInterval('')
    setSelected({})
  }

  const handleIntervalChange = (v) => {
    setInterval(v)
    setSelected({})
  }

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>🔧 PM Calculator</h2>
      <p style={{ color: 'var(--muted)', marginBottom: 24, fontSize: 13 }}>
        Pilih unit dan interval PM untuk melihat daftar parts yang dibutuhkan
      </p>

      {/* Selectors */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>Unit SANY</label>
          <select value={unit} onChange={e => handleUnitChange(e.target.value)}
            style={selectStyle}>
            <option value="">— Pilih Unit —</option>
            {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>Interval PM</label>
          <select value={interval} onChange={e => handleIntervalChange(e.target.value)}
            style={selectStyle} disabled={!unit}>
            <option value="">— Pilih Interval —</option>
            {availableIntervals.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
      </div>

      {/* Parts Table */}
      {parts.length > 0 && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>
              {parts.length} Parts — {unit} | {interval}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={selectAll} style={btnSmall('#0ea5e9')}>Pilih Semua</button>
              <button onClick={clearAll} style={btnSmall('#6b7280')}>Hapus Pilihan</button>
            </div>
          </div>

          <div style={{ overflowX: 'auto', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ background: 'var(--surface2)' }}>
                  <th style={th}>✓</th>
                  <th style={th}>Part Number</th>
                  <th style={th}>Deskripsi</th>
                  <th style={th}>Note</th>
                  <th style={th}>Qty</th>
                  <th style={th}>HPP</th>
                  <th style={th}>HJ (excl PPN)</th>
                  <th style={th}>HJ (incl PPN)</th>
                  <th style={th}>Tier</th>
                  <th style={th}>Stok JKT</th>
                </tr>
              </thead>
              <tbody>
                {parts.map((p, i) => (
                  <tr key={p.pn + i}
                    onClick={() => toggleSelect(p.pn)}
                    style={{
                      background: selected[p.pn] ? 'rgba(245,158,11,0.08)' : i % 2 === 0 ? 'var(--surface)' : 'var(--surface2)',
                      cursor: 'pointer',
                      borderBottom: '1px solid var(--border)',
                      transition: 'background 0.15s'
                    }}>
                    <td style={{ ...td, textAlign: 'center' }}>
                      <input type="checkbox" checked={!!selected[p.pn]} onChange={() => {}} 
                        style={{ accentColor: 'var(--accent)' }}/>
                    </td>
                    <td style={{ ...td, fontFamily: 'monospace', color: 'var(--accent2)' }}>{p.pn}</td>
                    <td style={{ ...td, fontWeight: 600 }}>{p.desc}</td>
                    <td style={{ ...td, color: 'var(--muted)' }}>{p.note}</td>
                    <td style={{ ...td, textAlign: 'center' }}>{p.qty}</td>
                    <td style={{ ...td, textAlign: 'right' }}>{formatRp(p.hpp)}</td>
                    <td style={{ ...td, textAlign: 'right', fontWeight: 600 }}>{formatRp(p.hj)}</td>
                    <td style={{ ...td, textAlign: 'right', color: 'var(--green)' }}>{formatRp(p.hjp)}</td>
                    <td style={{ ...td, textAlign: 'center' }}>
                      <span style={{
                        background: getTierColor(p.tier) + '22',
                        color: getTierColor(p.tier),
                        borderRadius: 4,
                        padding: '2px 6px',
                        fontSize: 10,
                        fontWeight: 700,
                        whiteSpace: 'nowrap'
                      }}>{(p.tier || 'N/A').replace('–', '').replace('  ', ' ')}</span>
                    </td>
                    <td style={{ ...td, textAlign: 'center' }}>
                      <span style={{ color: p.stok > 0 ? 'var(--green)' : 'var(--muted)' }}>
                        {p.stok > 0 ? `✅ ${p.stok}` : '–'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          {selectedParts.length > 0 && (
            <div style={{
              marginTop: 20,
              background: 'var(--surface)',
              border: '1px solid var(--accent)',
              borderRadius: 'var(--radius)',
              padding: 20,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16
            }}>
              <div>
                <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 4 }}>
                  {selectedParts.length} parts dipilih
                </div>
                <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>Total HPP</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)' }}>{formatRp(totalHPP)}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>Total HJ (excl PPN)</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{formatRp(totalHJ)}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>Total HJ (incl PPN)</div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--green)' }}>{formatRp(totalHJP)}</div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onAddToQuotation(selectedParts, unit, interval)}
                style={{
                  background: 'var(--accent)',
                  color: '#0f172a',
                  border: 'none',
                  borderRadius: 8,
                  padding: '12px 24px',
                  fontWeight: 800,
                  fontSize: 14,
                  cursor: 'pointer'
                }}>
                📋 Buat Quotation →
              </button>
            </div>
          )}
        </>
      )}

      {unit && interval && parts.length === 0 && (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
          Tidak ada data parts untuk kombinasi ini
        </div>
      )}

      {!unit && (
        <div style={{
          textAlign: 'center', padding: 60, color: 'var(--muted)',
          border: '2px dashed var(--border)', borderRadius: 'var(--radius)'
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔧</div>
          <div>Pilih unit dan interval PM di atas untuk memulai</div>
        </div>
      )}
    </div>
  )
}

const selectStyle = {
  width: '100%',
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  padding: '10px 14px',
  color: 'var(--text)',
  fontSize: 14,
  outline: 'none'
}

const th = {
  padding: '10px 12px',
  textAlign: 'left',
  fontSize: 11,
  fontWeight: 700,
  color: 'var(--muted)',
  whiteSpace: 'nowrap',
  borderBottom: '1px solid var(--border)'
}

const td = {
  padding: '9px 12px',
  fontSize: 12,
  verticalAlign: 'middle'
}

const btnSmall = (color) => ({
  background: color,
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  padding: '6px 14px',
  fontSize: 12,
  fontWeight: 600,
  cursor: 'pointer'
})
