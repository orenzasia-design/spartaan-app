import { useState } from 'react'
import PMCalculator from './components/PMCalculator.jsx'
import QuotationGenerator from './components/QuotationGenerator.jsx'
import PartsSearch from './components/PartsSearch.jsx'
import Dashboard from './components/Dashboard.jsx'

const TABS = [
  { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
  { id: 'pm', label: '🔧 PM Calculator', icon: '🔧' },
  { id: 'quotation', label: '📋 Quotation', icon: '📋' },
  { id: 'parts', label: '🔍 Parts Search', icon: '🔍' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [quotationCart, setQuotationCart] = useState([])

  const addToQuotation = (parts, unit, interval) => {
    const id = Date.now()
    setQuotationCart(prev => [...prev, { id, unit, interval, parts }])
    setActiveTab('quotation')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)',
        borderBottom: '2px solid var(--accent)',
        padding: '16px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 2px 20px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            background: 'var(--accent)',
            color: '#0f172a',
            fontWeight: 900,
            fontSize: 20,
            padding: '6px 14px',
            borderRadius: 8,
            letterSpacing: 2
          }}>SPARTAAN</div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: 1 }}>
              SANY Parts Automation & Analytics Network
            </div>
            <div style={{ fontSize: 10, color: 'var(--accent)', marginTop: 1 }}>
              PT Orenzasia Design — Jakarta
            </div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'right' }}>
          <div>6 Unit • 445 Parts</div>
          <div style={{ color: 'var(--green)', marginTop: 2 }}>● Live</div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        padding: '0 24px',
        overflowX: 'auto'
      }}>
        {TABS.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            style={{
              background: 'none',
              border: 'none',
              color: activeTab === tab.id ? 'var(--accent)' : 'var(--muted)',
              borderBottom: activeTab === tab.id ? '2px solid var(--accent)' : '2px solid transparent',
              padding: '14px 20px',
              fontSize: 13,
              fontWeight: activeTab === tab.id ? 700 : 400,
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6
            }}>
            {tab.label}
            {tab.id === 'quotation' && quotationCart.length > 0 && (
              <span style={{
                background: 'var(--red)',
                color: '#fff',
                borderRadius: '50%',
                width: 18, height: 18,
                fontSize: 10, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>{quotationCart.length}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main style={{ flex: 1, padding: '24px', maxWidth: 1200, width: '100%', margin: '0 auto' }}>
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'pm' && <PMCalculator onAddToQuotation={addToQuotation} />}
        {activeTab === 'quotation' && (
          <QuotationGenerator
            cart={quotationCart}
            setCart={setQuotationCart}
          />
        )}
        {activeTab === 'parts' && <PartsSearch onAddToQuotation={addToQuotation} />}
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '12px',
        color: 'var(--muted)',
        fontSize: 11,
        borderTop: '1px solid var(--border)'
      }}>
        SPARTAAN v1.0 — PT Orenzasia Design © 2026
      </footer>
    </div>
  )
}
