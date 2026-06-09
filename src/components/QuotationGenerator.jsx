import { useState } from 'react'
import { COMPANY_INFO, formatRp } from '../data.js'

export default function QuotationGenerator({ cart, setCart }) {
  const [customerName, setCustomerName] = useState('')
  const [customerContact, setCustomerContact] = useState('')
  const [notes, setNotes] = useState('')
  const [validity, setValidity] = useState('14')

  const removeItem = (id) => setCart(prev => prev.filter(i => i.id !== id))
  const clearCart = () => setCart([])

  const allParts = cart.flatMap(item => item.parts.map(p => ({
    ...p,
    unit: item.unit,
    interval: item.interval
  })))

  const subtotal = allParts.reduce((s, p) => s + (p.hj || 0) * (p.qty || 1), 0)
  const ppn = Math.round(subtotal * 0.11)
  const total = subtotal + ppn

  const quoteNo = `SPTAAN-${new Date().getFullYear()}${String(new Date().getMonth()+1).padStart(2,'0')}-${String(Math.floor(Math.random()*9000)+1000)}`
  const today = new Date().toLocaleDateString('id-ID', { day:'2-digit', month:'long', year:'numeric' })

  const handlePrint = () => {
    window.print()
  }

  if (cart.length === 0) {
    return (
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>📋 Quotation Generator</h2>
        <p style={{ color: 'var(--muted)', marginBottom: 24, fontSize: 13 }}>Buat quotation dari parts yang dipilih di PM Calculator</p>
        <div style={{
          textAlign: 'center', padding: 60, color: 'var(--muted)',
          border: '2px dashed var(--border)', borderRadius: 'var(--radius)'
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
          <div>Belum ada parts yang ditambahkan ke quotation</div>
          <div style={{ marginTop: 8, fontSize: 12 }}>Pergi ke tab PM Calculator, pilih parts, lalu klik "Buat Quotation"</div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #quotation-print, #quotation-print * { visibility: visible; }
          #quotation-print { position: fixed; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>📋 Quotation Generator</h2>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>{allParts.length} parts dari {cart.length} PM schedule</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={clearCart} style={{ background: 'var(--red)', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
            🗑️ Clear
          </button>
          <button onClick={handlePrint} style={{ background: 'var(--accent)', color: '#0f172a', border: 'none', borderRadius: 8, padding: '10px 18px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
            🖨️ Print / Simpan PDF
          </button>
        </div>
      </div>

      {/* Customer form */}
      <div className="no-print" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 20, marginBottom: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: 'var(--accent)' }}>Info Customer</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Nama Customer / Perusahaan</label>
            <input value={customerName} onChange={e => setCustomerName(e.target.value)}
              placeholder="PT ..."
              style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Kontak / PIC</label>
            <input value={customerContact} onChange={e => setCustomerContact(e.target.value)}
              placeholder="+62 ..."
              style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Berlaku (hari)</label>
            <select value={validity} onChange={e => setValidity(e.target.value)} style={inputStyle}>
              <option value="7">7 hari</option>
              <option value="14">14 hari</option>
              <option value="30">30 hari</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Catatan / Notes</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)}
            placeholder="Catatan tambahan untuk quotation..."
            rows={2}
            style={{ ...inputStyle, resize: 'vertical' }} />
        </div>
      </div>

      {/* Quotation Document */}
      <div id="quotation-print" style={{
        background: '#fff',
        color: '#1e293b',
        borderRadius: 'var(--radius)',
        padding: '40px 48px',
        boxShadow: 'var(--shadow)',
        fontFamily: "'Segoe UI', Arial, sans-serif"
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, borderBottom: '3px solid #f59e0b', paddingBottom: 20 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 900, color: '#f59e0b', letterSpacing: 2 }}>SPARTAAN</div>
            <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>SANY Parts Automation & Analytics Network</div>
            <div style={{ marginTop: 12, fontSize: 12, color: '#334155', lineHeight: 1.8 }}>
              <strong>{COMPANY_INFO.name}</strong><br/>
              {COMPANY_INFO.address}<br/>
              {COMPANY_INFO.phone} | {COMPANY_INFO.email}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>QUOTATION</div>
            <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>No: {quoteNo}</div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>Tanggal: {today}</div>
            <div style={{ fontSize: 12, color: '#ef4444', marginTop: 2 }}>Berlaku: {validity} hari</div>
          </div>
        </div>

        {/* Customer */}
        <div style={{ marginBottom: 24, background: '#f8fafc', borderRadius: 8, padding: '12px 16px' }}>
          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>DITUJUKAN KEPADA:</div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{customerName || '___________________________'}</div>
          {customerContact && <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{customerContact}</div>}
        </div>

        {/* Cart Summary per PM */}
        {cart.map(item => (
          <div key={item.id} style={{ marginBottom: 8, padding: '6px 12px', background: '#fef3c7', borderRadius: 6, fontSize: 12, color: '#92400e' }}>
            <strong>PM {item.interval}</strong> — {item.unit} ({item.parts.length} parts)
            <button className="no-print" onClick={() => removeItem(item.id)}
              style={{ marginLeft: 12, background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: 11 }}>
              ✕ hapus
            </button>
          </div>
        ))}

        {/* Parts Table */}
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, marginTop: 16 }}>
          <thead>
            <tr style={{ background: '#1e293b', color: '#fff' }}>
              <th style={pth}>No</th>
              <th style={pth}>Part Number</th>
              <th style={pth}>Deskripsi</th>
              <th style={pth}>Unit / Interval</th>
              <th style={{ ...pth, textAlign: 'center' }}>Qty</th>
              <th style={{ ...pth, textAlign: 'right' }}>Harga Satuan</th>
              <th style={{ ...pth, textAlign: 'right' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {allParts.map((p, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                <td style={ptd}>{i + 1}</td>
                <td style={{ ...ptd, fontFamily: 'monospace', color: '#0369a1', fontWeight: 600 }}>{p.pn}</td>
                <td style={ptd}>{p.desc}{p.note ? <span style={{ color: '#94a3b8' }}> – {p.note}</span> : ''}</td>
                <td style={{ ...ptd, color: '#64748b', fontSize: 10 }}>{p.unit}<br/>{p.interval}</td>
                <td style={{ ...ptd, textAlign: 'center' }}>{p.qty}</td>
                <td style={{ ...ptd, textAlign: 'right' }}>{formatRp(p.hj)}</td>
                <td style={{ ...ptd, textAlign: 'right', fontWeight: 700 }}>{formatRp((p.hj || 0) * (p.qty || 1))}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
          <div style={{ minWidth: 300 }}>
            <div style={totalRow}>
              <span style={{ color: '#64748b' }}>Subtotal (excl PPN)</span>
              <span>{formatRp(subtotal)}</span>
            </div>
            <div style={totalRow}>
              <span style={{ color: '#64748b' }}>PPN 11%</span>
              <span>{formatRp(ppn)}</span>
            </div>
            <div style={{ ...totalRow, borderTop: '2px solid #1e293b', paddingTop: 10, fontWeight: 900, fontSize: 16, color: '#0f172a' }}>
              <span>TOTAL</span>
              <span style={{ color: '#16a34a' }}>{formatRp(total)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {notes && (
          <div style={{ marginTop: 20, padding: '12px 16px', background: '#fef9ee', borderRadius: 8, fontSize: 12, borderLeft: '3px solid #f59e0b' }}>
            <strong>Catatan:</strong> {notes}
          </div>
        )}

        {/* Terms */}
        <div style={{ marginTop: 24, fontSize: 10, color: '#94a3b8', lineHeight: 1.7, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
          <strong>Syarat & Ketentuan:</strong> Harga berlaku {validity} hari dari tanggal penerbitan. Pembayaran via transfer bank.
          Harga sudah termasuk PPN 11%. Ketersediaan stok dikonfirmasi saat order. Pengiriman ke lokasi site sesuai kesepakatan.
        </div>

        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#64748b', marginBottom: 60 }}>Disetujui oleh Customer,</div>
            <div style={{ borderTop: '1px solid #64748b', paddingTop: 8, fontSize: 11 }}>
              Nama & Tanda Tangan
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#64748b', marginBottom: 60 }}>Hormat kami,</div>
            <div style={{ borderTop: '1px solid #64748b', paddingTop: 8, fontSize: 11 }}>
              {COMPANY_INFO.name}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const inputStyle = {
  width: '100%',
  background: 'var(--surface2)',
  border: '1px solid var(--border)',
  borderRadius: 6,
  padding: '8px 12px',
  color: 'var(--text)',
  fontSize: 13,
  outline: 'none'
}

const pth = { padding: '8px 10px', textAlign: 'left', fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap' }
const ptd = { padding: '7px 10px', fontSize: 11, verticalAlign: 'top' }
const totalRow = { display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13 }
