import React, { useState, useEffect } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { toast } from 'sonner'
import { productAPI } from '../utils/api'
import { mockProducts } from '../data/products'

const CATS = [
  { id: 'all', label: 'All', e: '🌿' },
  { id: 'vegetables', label: 'Vegetables', e: '🥬' },
  { id: 'fruits', label: 'Fruits', e: '🍎' },
  { id: 'spices', label: 'Spices', e: '🌶' },
  { id: 'drinks', label: 'Drinks', e: '🥥' },
  { id: 'supplements', label: 'Supplements', e: '💊' },
  { id: 'sweeteners', label: 'Sweeteners', e: '🍯' },
]

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  cart.push({ ...product, cartId: Date.now() + Math.random() })
  localStorage.setItem('cart', JSON.stringify(cart))
  window.dispatchEvent(new Event('cartUpdated'))
  toast.success(product.name + ' added to cart!')
}

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    productAPI.getAll()
      .then(data => setProducts(data.length ? data : mockProducts))
      .catch(() => setProducts(mockProducts))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let res = [...products]
    if (cat !== 'all') res = res.filter(p => (p.category || '').toLowerCase() === cat)
    if (search.trim()) {
      const q = search.toLowerCase()
      res = res.filter(p => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q) || p.vitamins?.some(v => v.toLowerCase().includes(q)))
    }
    if (sort === 'low') res = [...res].sort((a, b) => a.price - b.price)
    if (sort === 'high') res = [...res].sort((a, b) => b.price - a.price)
    setFiltered(res)
  }, [products, cat, search, sort])

  return (
    <div style={{ minHeight: '100vh', background: '#080808' }}>
      <section style={{ background: 'radial-gradient(ellipse at 50% 0%,#0a2010,#080808 70%)', borderBottom: '1px solid rgba(22,163,74,.2)', padding: '52px 24px 40px', textAlign: 'center' }}>
        <span style={{ background: 'rgba(22,163,74,.1)', border: '1px solid rgba(22,163,74,.3)', color: '#22c55e', fontSize: 11, padding: '4px 14px', borderRadius: 999, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', display: 'inline-block', marginBottom: 12 }}>Certified Organic</span>
        <h1 style={{ fontSize: 36, fontWeight: 900, color: '#fff', margin: '0 0 8px', letterSpacing: -.5 }}>Sri Lankan Organic Products</h1>
        <p style={{ color: '#4b5563', margin: 0, fontSize: 14 }}>Naturally sourced from local farms across the island</p>
      </section>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 22, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#374151' }} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products, vitamins…"
              style={{ width: '100%', paddingLeft: 42, paddingRight: search ? 38 : 14, paddingTop: 11, paddingBottom: 11, background: '#111', border: '1px solid #1f1f1f', borderRadius: 10, color: '#f5f5f5', fontSize: 13.5, outline: 'none', boxSizing: 'border-box' }}
              onFocus={e => e.target.style.borderColor = '#16a34a'} onBlur={e => e.target.style.borderColor = '#1f1f1f'} />
            {search && <button onClick={() => setSearch('')} style={{ position: 'absolute', right: 11, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#4b5563', padding: 2 }}><X size={14} /></button>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#111', border: '1px solid #1f1f1f', borderRadius: 10, padding: '0 12px' }}>
            <SlidersHorizontal size={14} style={{ color: '#4b5563' }} />
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ background: 'transparent', border: 'none', color: '#9ca3af', fontSize: 13, outline: 'none', cursor: 'pointer', padding: '11px 4px' }}>
              <option value="default">Default</option>
              <option value="low">Price: Low → High</option>
              <option value="high">Price: High → Low</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 22 }}>
          {CATS.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} style={{ padding: '6px 14px', borderRadius: 999, fontSize: 12.5, fontWeight: 500, cursor: 'pointer', border: `1px solid ${cat === c.id ? '#16a34a' : '#1f1f1f'}`, background: cat === c.id ? 'rgba(22,163,74,.15)' : '#111', color: cat === c.id ? '#22c55e' : '#6b7280' }}>
              {c.e} {c.label}
            </button>
          ))}
        </div>

        <p style={{ color: '#374151', fontSize: 13, marginBottom: 18 }}>
          Showing <strong style={{ color: '#22c55e' }}>{filtered.length}</strong> products
        </p>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(210px,1fr))', gap: 16 }}>
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid #1a1a1a' }}>
                <div className="skeleton" style={{ height: 185 }} />
                <div style={{ padding: '13px 14px', background: '#111' }}>
                  <div className="skeleton" style={{ height: 13, marginBottom: 8 }} />
                  <div className="skeleton" style={{ height: 11, width: '60%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '72px 0' }}>
            <div style={{ fontSize: 52, marginBottom: 14 }}>🔍</div>
            <p style={{ fontSize: 16, color: '#4b5563', marginBottom: 6 }}>No products found</p>
            <button onClick={() => { setSearch(''); setCat('all') }} style={{ color: '#22c55e', background: 'rgba(22,163,74,.1)', border: '1px solid rgba(22,163,74,.3)', padding: '8px 18px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600, marginTop: 14 }}>
              Clear filters
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(210px,1fr))', gap: 16 }}>
            {filtered.map(p => <ProductCard key={p._id || p.id} product={p} onAddToCart={addToCart} />)}
          </div>
        )}
      </div>
    </div>
  )
}
