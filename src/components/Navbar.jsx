import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Home, ShoppingBag, Heart, User, LogOut, Shield, Menu, X, ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'
import logo from '../assets/sajislogo.png'

export default function Navbar() {
  const { pathname }              = useLocation()
  const navigate                  = useNavigate()
  const [user, setUser]           = useState(null)
  const [cartCount, setCartCount] = useState(0)
  const [open, setOpen]           = useState(false)
  const [scrolled, setScrolled]   = useState(false)

  const sync = () => {
    const u = localStorage.getItem('user')
    setUser(u ? JSON.parse(u) : null)
    setCartCount(JSON.parse(localStorage.getItem('cart') || '[]').length)
  }

  useEffect(() => {
    sync()
    window.addEventListener('storage',     sync)
    window.addEventListener('cartUpdated', sync)
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => {
      window.removeEventListener('storage',     sync)
      window.removeEventListener('cartUpdated', sync)
      window.removeEventListener('scroll',      onScroll)
    }
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    window.dispatchEvent(new Event('storage'))
    toast.success('Logged out!')
    navigate('/')
  }

  const active = p => pathname === p

  const NL = ({ to, icon, label }) => (
    <Link to={to} style={{ display:'flex', alignItems:'center', gap:5, padding:'7px 12px', borderRadius:8, textDecoration:'none', fontSize:13.5, fontWeight:active(to)?600:400, color:active(to)?'#22c55e':'#9ca3af', background:active(to)?'rgba(22,163,74,.12)':'transparent', border:`1px solid ${active(to)?'#16a34a44':'transparent'}`, transition:'all .2s' }}>
      {icon}{label}
    </Link>
  )

  return (
    <nav style={{ background:scrolled?'rgba(8,8,8,.95)':'#080808', backdropFilter:scrolled?'blur(20px)':'none', borderBottom:'1px solid rgba(22,163,74,.2)', position:'sticky', top:0, zIndex:200, boxShadow:scrolled?'0 4px 30px rgba(0,0,0,.6)':'none', transition:'all .3s' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px', height:64, display:'flex', alignItems:'center', justifyContent:'space-between' }}>

        <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none' }}>
          <div style={{ position:'relative' }}>
            <img src={logo} alt="SAJIS" style={{ width:40, height:40, borderRadius:'50%', objectFit:'cover', border:'2px solid #16a34a', boxShadow:'0 0 12px #16a34a55' }} />
            <span style={{ position:'absolute', bottom:0, right:0, width:10, height:10, background:'#22c55e', borderRadius:'50%', border:'2px solid #080808' }} />
          </div>
          <span style={{ fontSize:19, fontWeight:800, color:'#fff', letterSpacing:.5 }}>SAJIS</span>
        </Link>

        <div className="desktop-nav" style={{ alignItems:'center', gap:2 }}>
          <NL to="/"          icon={<Home size={14}/>}        label="Home" />
          <NL to="/products"  icon={<ShoppingBag size={14}/>} label="Products" />
          <NL to="/body-care" icon={<Heart size={14}/>}       label="Body Care" />

          <Link to="/checkout" style={{ position:'relative', display:'flex', alignItems:'center', justifyContent:'center', width:36, height:36, borderRadius:8, margin:'0 4px', background:cartCount>0?'rgba(22,163,74,.12)':'transparent', border:`1px solid ${cartCount>0?'#16a34a44':'transparent'}`, color:cartCount>0?'#22c55e':'#6b7280', textDecoration:'none' }}>
            <ShoppingCart size={16}/>
            {cartCount > 0 && (
              <span style={{ position:'absolute', top:-5, right:-5, background:'linear-gradient(135deg,#16a34a,#22c55e)', color:'#fff', borderRadius:'50%', width:17, height:17, fontSize:10, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, border:'2px solid #080808' }}>
                {cartCount}
              </span>
            )}
          </Link>

          <div style={{ width:1, height:20, background:'#222', margin:'0 6px' }} />

          {user ? (
            <div style={{ display:'flex', alignItems:'center', gap:2 }}>
              {user.role === 'admin' && <NL to="/admin"     icon={<Shield size={14}/>} label="Admin" />}
              <NL to="/dashboard" icon={<User size={14}/>} label={user.name.split(' ')[0]} />
              <button onClick={logout} style={{ display:'flex', alignItems:'center', gap:5, padding:'7px 12px', background:'none', border:'1px solid #7f1d1d55', color:'#f87171', borderRadius:8, cursor:'pointer', fontSize:13.5 }}>
                <LogOut size={14}/>Logout
              </button>
            </div>
          ) : (
            <div style={{ display:'flex', gap:8 }}>
              <Link to="/login"    style={{ padding:'7px 15px', border:'1px solid #16a34a44', color:'#22c55e', borderRadius:8, textDecoration:'none', fontSize:14 }}>Login</Link>
              <Link to="/register" style={{ padding:'7px 16px', background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', borderRadius:8, textDecoration:'none', fontSize:14, fontWeight:700 }}>Register</Link>
            </div>
          )}
        </div>

        <button className="mobile-btn" onClick={() => setOpen(!open)} style={{ background:'none', border:'1px solid #1f1f1f', color:'#22c55e', cursor:'pointer', borderRadius:8, padding:'6px 8px' }}>
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>

      {open && (
        <div style={{ background:'#0a0a0a', borderTop:'1px solid #111', paddingBottom:8 }}>
          {[['/', '🏠 Home'],['/products','🛒 Products'],['/body-care','💚 Body Care'],['/checkout',`🛍 Cart (${cartCount})`]].map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} style={{ display:'block', padding:'12px 20px', color:'#d4d4d4', textDecoration:'none', fontSize:14, borderBottom:'1px solid #111' }}>{label}</Link>
          ))}
          {user ? (
            <>
              {user.role==='admin' && <Link to="/admin" onClick={() => setOpen(false)} style={{ display:'block', padding:'12px 20px', color:'#d4d4d4', textDecoration:'none', fontSize:14, borderBottom:'1px solid #111' }}>🛡 Admin Panel</Link>}
              <Link to="/dashboard" onClick={() => setOpen(false)} style={{ display:'block', padding:'12px 20px', color:'#d4d4d4', textDecoration:'none', fontSize:14, borderBottom:'1px solid #111' }}>👤 My Account</Link>
              <button onClick={logout} style={{ display:'block', width:'100%', textAlign:'left', padding:'12px 20px', color:'#f87171', background:'none', border:'none', borderBottom:'1px solid #111', cursor:'pointer', fontSize:14 }}>🚪 Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"    onClick={() => setOpen(false)} style={{ display:'block', padding:'12px 20px', color:'#d4d4d4', textDecoration:'none', fontSize:14, borderBottom:'1px solid #111' }}>🔑 Login</Link>
              <Link to="/register" onClick={() => setOpen(false)} style={{ display:'block', padding:'12px 20px', color:'#d4d4d4', textDecoration:'none', fontSize:14, borderBottom:'1px solid #111' }}>✨ Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
