import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, ShoppingCart, Package, LogOut, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import { orderAPI } from '../utils/api'

const STATUS = {
  pending:   { color:'#fbbf24', bg:'rgba(251,191,36,.1)',  border:'rgba(251,191,36,.2)' },
  confirmed: { color:'#60a5fa', bg:'rgba(96,165,250,.1)',  border:'rgba(96,165,250,.2)' },
  delivered: { color:'#22c55e', bg:'rgba(34,197,94,.1)',   border:'rgba(34,197,94,.2)'  },
  cancelled: { color:'#f87171', bg:'rgba(248,113,113,.1)', border:'rgba(248,113,113,.2)' },
}

export default function UserDashboard() {
  const navigate              = useNavigate()
  const [user, setUser]       = useState(null)
  const [cart, setCart]       = useState([])
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const saved = localStorage.getItem('user')
    if (!token || !saved) { toast.error('Please login first.'); navigate('/login'); return }
    setUser(JSON.parse(saved))
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'))
    orderAPI.myOrders()
      .then(setOrders)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [navigate])

  const removeFromCart = id => {
    const u = cart.filter(i => i.cartId !== id)
    setCart(u); localStorage.setItem('cart', JSON.stringify(u))
    window.dispatchEvent(new Event('cartUpdated'))
    toast.success('Removed.')
  }

  const logout = () => {
    localStorage.removeItem('token'); localStorage.removeItem('user')
    window.dispatchEvent(new Event('storage'))
    toast.success('Logged out!'); navigate('/')
  }

  const cartTotal = cart.reduce((s,i) => s + (i.price||0), 0)
  if (!user) return null

  return (
    <div style={{ minHeight:'100vh', background:'#080808', padding:'28px 20px' }}>
      <div style={{ maxWidth:1000, margin:'0 auto' }}>

        <div style={{ background:'linear-gradient(135deg,#0a1f0a,#000)', border:'1px solid rgba(22,163,74,.25)', borderRadius:16, padding:'22px 24px', marginBottom:18, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:14 }}>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:52, height:52, background:'linear-gradient(135deg,#16a34a,#22c55e)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <User size={24} style={{ color:'#fff' }} />
            </div>
            <div>
              <h1 style={{ fontSize:18, fontWeight:800, color:'#fff', margin:'0 0 2px' }}>Welcome, {user.name}!</h1>
              <p style={{ color:'#374151', margin:0, fontSize:12.5 }}>{user.email}</p>
            </div>
          </div>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            <Link to="/products" style={{ display:'flex', alignItems:'center', gap:5, padding:'8px 14px', background:'rgba(22,163,74,.1)', border:'1px solid rgba(22,163,74,.25)', color:'#22c55e', borderRadius:8, textDecoration:'none', fontSize:13, fontWeight:600 }}>
              <ShoppingCart size={14}/> Shop More
            </Link>
            <button onClick={logout} style={{ display:'flex', alignItems:'center', gap:5, padding:'8px 14px', background:'none', border:'1px solid rgba(127,29,29,.4)', color:'#f87171', borderRadius:8, cursor:'pointer', fontSize:13 }}>
              <LogOut size={14}/> Logout
            </button>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginBottom:18 }}>
          {[
            { label:'Cart Items', value:cart.length, icon:'🛒', color:'#22c55e' },
            { label:'My Orders',  value:orders.length, icon:'📦', color:'#60a5fa' },
            { label:'Cart Value', value:`RS ${cartTotal.toLocaleString()}`, icon:'💰', color:'#fbbf24' },
          ].map(({ label, value, icon, color }) => (
            <div key={label} style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:12, padding:'16px 14px', textAlign:'center' }}>
              <div style={{ fontSize:24, marginBottom:5 }}>{icon}</div>
              <div style={{ fontSize:20, fontWeight:800, color }}>{value}</div>
              <div style={{ fontSize:11.5, color:'#374151', marginTop:3 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:16 }}>

          <div style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:14, padding:'20px 18px' }}>
            <h2 style={{ fontSize:15, fontWeight:700, color:'#f5f5f5', marginBottom:16, display:'flex', alignItems:'center', gap:7 }}>
              <ShoppingCart size={15} style={{ color:'#22c55e' }}/> My Cart ({cart.length})
            </h2>
            {cart.length === 0 ? (
              <div style={{ textAlign:'center', padding:'28px 0' }}>
                <div style={{ fontSize:40, opacity:.3, marginBottom:10 }}>🛒</div>
                <p style={{ color:'#374151', fontSize:13, marginBottom:12 }}>Cart is empty</p>
                <Link to="/products" style={{ color:'#22c55e', fontSize:13, textDecoration:'none', fontWeight:600, border:'1px solid rgba(22,163,74,.3)', padding:'6px 14px', borderRadius:7 }}>Browse Products →</Link>
              </div>
            ) : (
              <>
                <div style={{ display:'flex', flexDirection:'column', gap:8, maxHeight:260, overflowY:'auto', marginBottom:14 }}>
                  {cart.map((item,i) => (
                    <div key={item.cartId||i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'9px 11px', background:'#0a0a0a', borderRadius:8, border:'1px solid #111' }}>
                      <div style={{ flex:1, minWidth:0, marginRight:8 }}>
                        <p style={{ fontWeight:600, color:'#f0f0f0', fontSize:13, margin:'0 0 1px', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{item.name}</p>
                        <p style={{ color:'#22c55e', fontWeight:700, margin:0, fontSize:12.5 }}>RS {item.price?.toLocaleString()}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.cartId)} style={{ color:'#f87171', fontSize:12, padding:'3px 9px', border:'1px solid rgba(127,29,29,.35)', borderRadius:6, background:'none', cursor:'pointer', flexShrink:0 }}>✕</button>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop:'1px solid #1a1a1a', paddingTop:12, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <div>
                    <p style={{ color:'#374151', fontSize:11.5, margin:'0 0 1px' }}>Total</p>
                    <p style={{ fontWeight:800, color:'#22c55e', fontSize:17, margin:0 }}>RS {cartTotal.toLocaleString()}</p>
                  </div>
                  <Link to="/checkout" style={{ background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'9px 16px', borderRadius:8, textDecoration:'none', fontSize:13, fontWeight:700, display:'flex', alignItems:'center', gap:5 }}>
                    Checkout <ArrowRight size={13}/>
                  </Link>
                </div>
              </>
            )}
          </div>

          <div style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:14, padding:'20px 18px' }}>
            <h2 style={{ fontSize:15, fontWeight:700, color:'#f5f5f5', marginBottom:16, display:'flex', alignItems:'center', gap:7 }}>
              <Package size={15} style={{ color:'#60a5fa' }}/> My Orders
            </h2>
            {loading ? (
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {[...Array(3)].map((_,i) => <div key={i} className="skeleton" style={{ height:68, borderRadius:9 }} />)}
              </div>
            ) : orders.length === 0 ? (
              <div style={{ textAlign:'center', padding:'28px 0' }}>
                <div style={{ fontSize:40, opacity:.3, marginBottom:10 }}>📦</div>
                <p style={{ color:'#374151', fontSize:13 }}>No orders yet</p>
              </div>
            ) : (
              <div style={{ display:'flex', flexDirection:'column', gap:8, maxHeight:320, overflowY:'auto' }}>
                {orders.map(order => {
                  const s = STATUS[order.status] || STATUS.pending
                  return (
                    <div key={order._id} style={{ background:'#0a0a0a', border:'1px solid #111', borderRadius:9, padding:'11px 13px' }}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:5 }}>
                        <span style={{ fontSize:11, color:'#374151', fontFamily:'monospace' }}>#{order._id.slice(-8).toUpperCase()}</span>
                        <span style={{ padding:'2px 9px', borderRadius:999, fontSize:10.5, fontWeight:700, background:s.bg, color:s.color, border:`1px solid ${s.border}` }}>{order.status}</span>
                      </div>
                      <p style={{ fontWeight:700, color:'#22c55e', margin:'0 0 2px', fontSize:14 }}>RS {order.totalAmount?.toLocaleString()}</p>
                      <p style={{ fontSize:11.5, color:'#374151', margin:0 }}>{new Date(order.createdAt).toLocaleDateString('en-LK', { year:'numeric', month:'short', day:'numeric' })}</p>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
