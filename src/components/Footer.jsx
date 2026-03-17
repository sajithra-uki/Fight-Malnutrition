import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import logo from '../assets/sajislogo.png'

export default function Footer() {
  return (
    <footer style={{ background:'#000', borderTop:'1px solid rgba(22,163,74,.2)', paddingTop:48 }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))', gap:32, paddingBottom:32 }}>
          <div>
            <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none', marginBottom:14 }}>
              <img src={logo} alt="SAJIS" style={{ width:38, height:38, borderRadius:'50%', objectFit:'cover', border:'2px solid #16a34a' }} />
              <div>
                <div style={{ fontSize:17, fontWeight:800, color:'#fff' }}>SAJIS</div>
                <div style={{ fontSize:9, color:'#16a34a', letterSpacing:2, textTransform:'uppercase', fontWeight:600 }}>Organic Sri Lanka</div>
              </div>
            </Link>
            <p style={{ color:'#4b5563', fontSize:13, lineHeight:1.8 }}>Organic Sri Lankan food for healthy living. Farm-fresh, chemical-free.</p>
          </div>

          <div>
            <h4 style={{ color:'#f5f5f5', fontWeight:700, marginBottom:14, fontSize:13.5 }}>Quick Links</h4>
            {[['/', 'Home'],['/products','Products'],['/body-care','Body Care'],['/login','Login'],['/register','Register']].map(([to, label]) => (
              <Link key={to} to={to} style={{ display:'block', color:'#4b5563', textDecoration:'none', fontSize:13, marginBottom:8 }}
                onMouseEnter={e => e.target.style.color='#22c55e'}
                onMouseLeave={e => e.target.style.color='#4b5563'}>▸ {label}</Link>
            ))}
          </div>

          <div>
            <h4 style={{ color:'#f5f5f5', fontWeight:700, marginBottom:14, fontSize:13.5 }}>Popular</h4>
            {['Ceylon Cinnamon','Moringa Powder','Buffalo Curd','King Coconut Water','Country Eggs'].map(p => (
              <Link key={p} to="/products" style={{ display:'block', color:'#4b5563', textDecoration:'none', fontSize:13, marginBottom:8 }}
                onMouseEnter={e => e.target.style.color='#22c55e'}
                onMouseLeave={e => e.target.style.color='#4b5563'}>▸ {p}</Link>
            ))}
          </div>

          <div>
            <h4 style={{ color:'#f5f5f5', fontWeight:700, marginBottom:14, fontSize:13.5 }}>Contact</h4>
            {[[<MapPin size={13}/>,'Hatton, Central Province, Sri Lanka'],[<Phone size={13}/>,'+ 94 77 098 6548'],[<Mail size={13}/>,'info@sajis.lk']].map(([icon, text], i) => (
              <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:8, color:'#4b5563', fontSize:13, marginBottom:11 }}>
                <span style={{ color:'#16a34a', flexShrink:0, marginTop:1 }}>{icon}</span>{text}
              </div>
            ))}
          </div>
        </div>

        <div className="divider" />
        <div style={{ padding:'15px 0', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:8 }}>
          <p style={{ color:'#374151', fontSize:12 }}>© {new Date().getFullYear()} SAJIS. All rights reserved.</p>
          <div style={{ width:6, height:6, background:'#22c55e', borderRadius:'50%' }} className="glow-pulse"/>
        </div>
      </div>
    </footer>
  )
}
