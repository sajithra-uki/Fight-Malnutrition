import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Heart, ArrowRight, Leaf, Shield, Truck, Star } from 'lucide-react'
import { mockProducts } from '../data/products'
import ProductCard from '../components/ProductCard'
import { toast } from 'sonner'
import { productAPI } from '../utils/api'

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  cart.push({ ...product, cartId: Date.now() + Math.random() })
  localStorage.setItem('cart', JSON.stringify(cart))
  window.dispatchEvent(new Event('cartUpdated'))
  toast.success(product.name + ' added to cart!')
}

export default function HomePage() {
  const [featured, setFeatured] = useState([])
  useEffect(() => {
    productAPI.getAll()
      .then(data => setFeatured(data.length ? data.slice(0,4) : mockProducts.slice(0,4)))
      .catch(() => setFeatured(mockProducts.slice(0,4)))
  }, [])

  return (
    <div style={{ background:'#080808' }}>
      <section style={{ position:'relative', overflow:'hidden', background:'radial-gradient(ellipse at 50% 0%,#0a2010,#080808 60%)', borderBottom:'1px solid rgba(22,163,74,.2)', padding:'90px 24px 72px', textAlign:'center' }}>
        <div style={{ position:'absolute', top:40, left:'8%', width:160, height:160, background:'radial-gradient(circle,#16a34a18,transparent)', borderRadius:'50%', animation:'float 4s ease-in-out infinite' }} />
        <div style={{ position:'absolute', bottom:20, right:'10%', width:220, height:220, background:'radial-gradient(circle,#22c55e0d,transparent)', borderRadius:'50%', animation:'float 5s ease-in-out infinite' }} />
        <h1 className="hero-title fade-up delay-1" style={{ fontSize:54, fontWeight:900, color:'#fff', margin:'0 0 16px', lineHeight:1.1, letterSpacing:-1 }}>
          Fight Malnutrition<br /><span className="gradient-text">Naturally</span>
        </h1>
        <p className="fade-up delay-2" style={{ fontSize:16, color:'#6b7280', margin:'0 auto 36px', maxWidth:500, lineHeight:1.8 }}>
          Organic food products and personalised nutrition plans — sourced from certified Sri Lankan farms.
        </p>
        <div className="fade-up delay-3" style={{ display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center', marginBottom:52 }}>
          <Link to="/products" style={{ background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'13px 28px', borderRadius:10, fontWeight:700, textDecoration:'none', display:'flex', alignItems:'center', gap:8, fontSize:14, boxShadow:'0 4px 18px #16a34a44' }}>
            <ShoppingBag size={17}/> Shop Products
          </Link>
          <Link to="/body-care" style={{ border:'1px solid rgba(22,163,74,.5)', color:'#22c55e', padding:'13px 28px', borderRadius:10, fontWeight:600, textDecoration:'none', display:'flex', alignItems:'center', gap:8, fontSize:14, background:'rgba(22,163,74,.06)' }}>
            <Heart size={17}/> Body Care Plans
          </Link>
        </div>
        <div className="fade-up delay-4" style={{ display:'flex', justifyContent:'center', gap:24, flexWrap:'wrap' }}>
          {['🚫 No Chemicals','🌱 100% Natural','🚚 Island Delivery','⭐ 4.9 Rating'].map(t => (
            <span key={t} style={{ color:'#4b5563', fontSize:13 }}>{t}</span>
          ))}
        </div>
      </section>

      <section style={{ background:'#000', borderBottom:'1px solid #111' }}>
        <div style={{ maxWidth:900, margin:'0 auto', padding:'4px 24px' }}>
          <div className="stats-grid" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:0 }}>
            {[{v:'500+',l:'Happy Families',i:'👨‍👩‍👧'},{v:'100%',l:'Organic Certified',i:'🌿'},{v:'50+',l:'Local Products',i:'🛒'},{v:'4.9★',l:'Average Rating',i:'⭐'}].map((s,i,a) => (
              <div key={s.l} style={{ borderRight:i<a.length-1?'1px solid #111':'none' }}>
                <div className="fade-up" style={{ textAlign:'center', padding:'22px 14px' }}>
                  <div style={{ fontSize:28, marginBottom:5 }}>{s.i}</div>
                  <div style={{ fontSize:30, fontWeight:900, color:'#22c55e', lineHeight:1 }}>{s.v}</div>
                  <div style={{ fontSize:12, color:'#4b5563', marginTop:5 }}>{s.l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding:'72px 24px', maxWidth:1280, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:44 }}>
          <h2 style={{ fontSize:30, fontWeight:800, color:'#f5f5f5', margin:0 }}>Built for Your Health</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))', gap:18 }}>
          {[
            { Icon:Leaf,   title:'100% Sri Lankan', text:'Every product sourced from certified organic farms across the island.',   delay:'delay-1' },
            { Icon:Shield, title:'Trusted Quality',  text:'Lab-tested. No chemicals, no GMO, no preservatives. Pure nature.',      delay:'delay-2' },
            { Icon:Truck,  title:'Island Delivery',  text:'COD and online payment. Fast delivery to all Sri Lankan districts.',    delay:'delay-3' },
            { Icon:Star,   title:'Expert Nutrition', text:'Personalised body care plans backed by Ayurvedic and modern science.',  delay:'delay-4' },
          ].map(({ Icon, title, text, delay }) => (
            <div key={title} className={`card-hover fade-up ${delay}`} style={{ background:'linear-gradient(145deg,#111,#0d0d0d)', border:'1px solid #1a1a1a', borderRadius:14, padding:'26px 22px', textAlign:'center' }}>
              <div style={{ width:54, height:54, background:'linear-gradient(135deg,#0a2010,#0f2f18)', borderRadius:13, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', border:'1px solid #14532d44' }}>
                <Icon size={24} style={{ color:'#22c55e' }} />
              </div>
              <h3 style={{ fontSize:15.5, fontWeight:700, color:'#f5f5f5', marginBottom:7 }}>{title}</h3>
              <p style={{ color:'#4b5563', fontSize:13, lineHeight:1.7, margin:0 }}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding:'64px 24px', maxWidth:1280, margin:'0 auto' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:36, flexWrap:'wrap', gap:10 }}>
          <div>
            <span style={{ background:'rgba(22,163,74,.1)', border:'1px solid rgba(22,163,74,.25)', color:'#22c55e', fontSize:11, padding:'4px 13px', borderRadius:999, fontWeight:600, letterSpacing:1, textTransform:'uppercase', display:'inline-block', marginBottom:9 }}>Fresh Picks</span>
            <h2 style={{ fontSize:28, fontWeight:800, color:'#f5f5f5', margin:0 }}>Featured Products</h2>
          </div>
          <Link to="/products" style={{ display:'flex', alignItems:'center', gap:6, color:'#22c55e', textDecoration:'none', fontWeight:600, fontSize:13.5, border:'1px solid rgba(22,163,74,.3)', padding:'8px 14px', borderRadius:8, background:'rgba(22,163,74,.06)' }}>
            View All <ArrowRight size={14}/>
          </Link>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))', gap:16 }}>
          {featured.map(p => <ProductCard key={p._id||p.id} product={p} onAddToCart={addToCart} />)}
        </div>
      </section>

      <section style={{ background:'linear-gradient(135deg,#0a1f0a,#000,#0a1f0a)', borderTop:'1px solid rgba(22,163,74,.2)', borderBottom:'1px solid rgba(22,163,74,.2)', padding:'72px 24px', textAlign:'center' }}>
        <h2 style={{ fontSize:32, fontWeight:900, color:'#fff', marginBottom:12 }}>Start Your Health Journey</h2>
        <p style={{ color:'#4b5563', marginBottom:30, maxWidth:440, margin:'0 auto 30px', lineHeight:1.8, fontSize:14 }}>
          Create a free account and access personalised nutrition plans and organic products.
        </p>
        <Link to="/register" style={{ background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'13px 32px', borderRadius:10, fontWeight:700, textDecoration:'none', display:'inline-flex', alignItems:'center', gap:8, fontSize:14, boxShadow:'0 4px 20px #16a34a44' }}>
          Get Started Free <ArrowRight size={16}/>
        </Link>
      </section>
    </div>
  )
}
