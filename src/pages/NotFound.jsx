import React from 'react'
import { Link } from 'react-router-dom'
import { Home, ShoppingBag } from 'lucide-react'

export default function NotFound() {
  return (
    <div style={{ minHeight:'100vh', background:'#080808', display:'flex', alignItems:'center', justifyContent:'center', textAlign:'center', padding:20 }}>
      <div>
        <div style={{ fontSize:88, fontWeight:900, background:'linear-gradient(135deg,#16a34a,#22c55e,#4ade80)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', lineHeight:1, marginBottom:6 }}>404</div>
        <h1 style={{ fontSize:22, fontWeight:700, color:'#fff', margin:'0 0 10px' }}>Page Not Found</h1>
        <p style={{ color:'#4b5563', marginBottom:28, maxWidth:320, margin:'0 auto 28px', lineHeight:1.7, fontSize:13.5 }}>The page you're looking for doesn't exist.</p>
        <div style={{ display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/" style={{ display:'flex', alignItems:'center', gap:6, background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'10px 20px', borderRadius:9, textDecoration:'none', fontWeight:700, fontSize:13.5 }}>
            <Home size={15}/> Go Home
          </Link>
          <Link to="/products" style={{ display:'flex', alignItems:'center', gap:6, border:'1px solid rgba(22,163,74,.4)', color:'#22c55e', padding:'10px 20px', borderRadius:9, textDecoration:'none', fontWeight:600, fontSize:13.5 }}>
            <ShoppingBag size={15}/> Browse Products
          </Link>
        </div>
      </div>
    </div>
  )
}
