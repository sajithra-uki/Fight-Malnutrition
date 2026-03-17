import React, { useState } from 'react'
import { ShoppingCart, Flame, Dumbbell } from 'lucide-react'
import { productAPI } from '../utils/api'

export default function ProductCard({ product, onAddToCart }) {
  const [adding, setAdding] = useState(false)
  if (!product) return null

  const imgSrc = product._id && product.image?.filename
    ? productAPI.imageUrl(product._id)
    : typeof product.image === 'string'
      ? product.image
      : 'https://placehold.co/400x300/0a1a0a/22c55e?text=Product'

  const handleAdd = () => {
    setAdding(true)
    onAddToCart?.(product)
    setTimeout(() => setAdding(false), 800)
  }

  return (
    <div style={{ background:'#0f0f0f', border:'1px solid #1a1a1a', borderRadius:14, overflow:'hidden', display:'flex', flexDirection:'column', transition:'border-color .2s,box-shadow .2s' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor='#16a34a44'; e.currentTarget.style.boxShadow='0 4px 24px rgba(22,163,74,.1)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor='#1a1a1a'; e.currentTarget.style.boxShadow='none' }}>

      <div style={{ position:'relative', height:185, overflow:'hidden', flexShrink:0 }}>
        <img src={imgSrc} alt={product.name}
          style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform .4s' }}
          onMouseEnter={e => e.target.style.transform='scale(1.06)'}
          onMouseLeave={e => e.target.style.transform='scale(1)'}
          onError={e => { e.target.src='https://placehold.co/400x300/0a1a0a/22c55e?text=Product' }} />
        <div style={{ position:'absolute', bottom:0, left:0, right:0, height:50, background:'linear-gradient(transparent,rgba(0,0,0,.7))' }} />
        {product.badge && (
          <span style={{ position:'absolute', top:10, left:10, background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', fontSize:10, padding:'3px 9px', borderRadius:999, fontWeight:700 }}>
            {product.badge}
          </span>
        )}
      </div>

      <div style={{ padding:'13px 14px 15px', display:'flex', flexDirection:'column', flex:1 }}>
        <h3 style={{ fontWeight:700, color:'#f0f0f0', fontSize:14, margin:'0 0 5px', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
          {product.name}
        </h3>
        <p style={{ fontSize:12, color:'#555', margin:'0 0 10px', lineHeight:1.5, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden', flex:1 }}>
          {product.description}
        </p>

        <div style={{ display:'flex', gap:12, fontSize:11, marginBottom:10, padding:'6px 10px', background:'#080808', borderRadius:7, border:'1px solid #111' }}>
          <span style={{ display:'flex', alignItems:'center', gap:3 }}>
            <Flame size={11} style={{ color:'#f97316' }} />
            <span style={{ color:'#9ca3af' }}>{product.calories} cal</span>
          </span>
          <span style={{ display:'flex', alignItems:'center', gap:3 }}>
            <Dumbbell size={11} style={{ color:'#60a5fa' }} />
            <span style={{ color:'#9ca3af' }}>{product.protein}g protein</span>
          </span>
        </div>

        {product.vitamins?.length > 0 && (
          <div style={{ display:'flex', flexWrap:'wrap', gap:3, marginBottom:11 }}>
            {product.vitamins.slice(0,3).map((v,i) => (
              <span key={i} style={{ background:'#0a1f10', color:'#4ade80', fontSize:10, padding:'2px 7px', borderRadius:999, border:'1px solid #14532d44' }}>
                {v}
              </span>
            ))}
          </div>
        )}

        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:'auto' }}>
          <span style={{ fontSize:18, fontWeight:800, color:'#22c55e' }}>
            RS {product.price?.toLocaleString()}
          </span>
          <button onClick={handleAdd} style={{ display:'flex', alignItems:'center', gap:5, background:adding?'linear-gradient(135deg,#22c55e,#16a34a)':'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'8px 13px', borderRadius:8, border:'none', cursor:'pointer', fontSize:12, fontWeight:700, transform:adding?'scale(.96)':'scale(1)', transition:'all .2s' }}>
            <ShoppingCart size={12}/>
            {adding ? 'Added!' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  )
}
