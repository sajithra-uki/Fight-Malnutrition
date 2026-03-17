import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Trash2, CreditCard, CheckCircle, ArrowLeft, Lock, MapPin } from 'lucide-react'
import { toast } from 'sonner'
import { orderAPI } from '../utils/api'

export default function CheckoutPage() {
  const navigate              = useNavigate()
  const [cart, setCart]       = useState([])
  const [payment, setPayment] = useState('cod')
  const [addr, setAddr]       = useState({ name:'', phone:'', city:'', address:'' })
  const [card, setCard]       = useState({ number:'', expiry:'', cvv:'' })
  const [loading, setLoad]    = useState(false)
  const [done, setDone]       = useState(false)

  useEffect(() => { setCart(JSON.parse(localStorage.getItem('cart') || '[]')) }, [])

  const total  = cart.reduce((s, i) => s + (i.price || 0), 0)
  const remove = id => {
    const u = cart.filter(i => i.cartId !== id)
    setCart(u); localStorage.setItem('cart', JSON.stringify(u))
    window.dispatchEvent(new Event('cartUpdated'))
    toast.success('Removed')
  }

  async function submit(e) {
    e.preventDefault()
    if (!addr.name || !addr.phone || !addr.city || !addr.address) { toast.error('Fill in all delivery details.'); return }
    if (payment === 'online' && (!card.number || !card.expiry || !card.cvv)) { toast.error('Fill in card details.'); return }
    if (!localStorage.getItem('token')) { toast.error('Please login first.'); navigate('/login'); return }
    setLoad(true)
    try {
      await orderAPI.create({ products: cart.map(i => ({ product: i._id||null, name: i.name, price: i.price, quantity: 1 })), totalAmount: total, paymentMethod: payment, deliveryAddress: addr })
      localStorage.setItem('cart', '[]')
      window.dispatchEvent(new Event('cartUpdated'))
      setDone(true)
    } catch (err) { toast.error(err.message) }
    setLoad(false)
  }

  const inp = { width:'100%', padding:'10px 12px', background:'#0d0d0d', border:'1px solid #1f1f1f', borderRadius:9, color:'#f5f5f5', fontSize:13.5, outline:'none', boxSizing:'border-box' }
  const lbl = { display:'block', color:'#6b7280', fontSize:12.5, marginBottom:5, fontWeight:500 }
  const onF  = e => e.target.style.borderColor='#16a34a'
  const onB  = e => e.target.style.borderColor='#1f1f1f'

  if (done) return (
    <div style={{ minHeight:'100vh', background:'#080808', display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ width:86, height:86, background:'rgba(34,197,94,.12)', border:'2px solid rgba(34,197,94,.3)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 22px' }}>
          <CheckCircle size={44} style={{ color:'#22c55e' }} />
        </div>
        <h1 style={{ color:'#fff', fontSize:28, fontWeight:900, marginBottom:8 }}>Order Placed! 🎉</h1>
        <p style={{ color:'#4b5563', fontSize:14, marginBottom:4 }}>{payment==='cod'?'📦 Pay when your order arrives.':'💳 Payment received. Thank you!'}</p>
        <p style={{ color:'#22c55e', fontWeight:700, fontSize:18, marginBottom:28 }}>Total: RS {total.toLocaleString()}</p>
        <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
          <Link to="/dashboard" style={{ background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'11px 22px', borderRadius:9, textDecoration:'none', fontWeight:700 }}>View Orders</Link>
          <Link to="/products"  style={{ border:'1px solid rgba(22,163,74,.4)', color:'#22c55e', padding:'11px 22px', borderRadius:9, textDecoration:'none', fontWeight:600 }}>Shop More</Link>
        </div>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight:'100vh', background:'#080808', padding:'32px 20px' }}>
      <div style={{ maxWidth:960, margin:'0 auto' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:28 }}>
          <Link to="/products" style={{ display:'flex', alignItems:'center', gap:6, color:'#22c55e', textDecoration:'none', fontSize:13, border:'1px solid rgba(22,163,74,.3)', padding:'7px 12px', borderRadius:8 }}>
            <ArrowLeft size={14}/> Back
          </Link>
          <h1 style={{ color:'#fff', fontSize:22, fontWeight:800, margin:0 }}>Checkout</h1>
        </div>

        {cart.length === 0 ? (
          <div style={{ textAlign:'center', padding:'80px 0' }}>
            <div style={{ fontSize:56, marginBottom:16, opacity:.4 }}>🛒</div>
            <p style={{ color:'#374151', fontSize:16, marginBottom:20 }}>Your cart is empty</p>
            <Link to="/products" style={{ background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'11px 24px', borderRadius:9, textDecoration:'none', fontWeight:700 }}>Browse Products</Link>
          </div>
        ) : (
          <form onSubmit={submit}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:20, alignItems:'start' }}>
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

                <section style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:14, padding:'20px 18px' }}>
                  <h2 style={{ color:'#f5f5f5', fontSize:15, fontWeight:700, marginBottom:16, display:'flex', alignItems:'center', gap:7 }}>
                    <ShoppingCart size={16} style={{ color:'#22c55e' }}/> Cart ({cart.length})
                  </h2>
                  <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
                    {cart.map((item, i) => (
                      <div key={item.cartId||i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 12px', background:'#0a0a0a', borderRadius:9, border:'1px solid #111' }}>
                        <div style={{ flex:1, minWidth:0, marginRight:10 }}>
                          <p style={{ color:'#f0f0f0', fontWeight:600, margin:'0 0 2px', fontSize:13.5, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{item.name}</p>
                          <p style={{ color:'#22c55e', fontWeight:700, margin:0, fontSize:13 }}>RS {item.price?.toLocaleString()}</p>
                        </div>
                        <button type="button" onClick={() => remove(item.cartId)} style={{ background:'rgba(127,29,29,.15)', border:'1px solid rgba(127,29,29,.3)', color:'#f87171', borderRadius:7, padding:'5px 8px', cursor:'pointer' }}>
                          <Trash2 size={12}/>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <section style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:14, padding:'20px 18px' }}>
                  <h2 style={{ color:'#f5f5f5', fontSize:15, fontWeight:700, marginBottom:16, display:'flex', alignItems:'center', gap:7 }}>
                    <MapPin size={16} style={{ color:'#22c55e' }}/> Delivery Details
                  </h2>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:11 }}>
                    {[['Full Name','name','text','Kasun Perera'],['Phone','phone','text','077 123 4567'],['City','city','text','Kandy'],['Address','address','text','123 Main Street']].map(([label,key,type,ph]) => (
                      <div key={key}>
                        <label style={lbl}>{label}</label>
                        <input type={type} value={addr[key]} onChange={e => setAddr({...addr,[key]:e.target.value})} placeholder={ph} style={inp} onFocus={onF} onBlur={onB}/>
                      </div>
                    ))}
                  </div>
                </section>

                <section style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:14, padding:'20px 18px' }}>
                  <h2 style={{ color:'#f5f5f5', fontSize:15, fontWeight:700, marginBottom:14, display:'flex', alignItems:'center', gap:7 }}>
                    <CreditCard size={16} style={{ color:'#22c55e' }}/> Payment
                  </h2>
                  <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
                    {[{id:'cod',label:'Cash on Delivery',icon:'🚚',desc:'Pay when your order arrives'},{id:'online',label:'Online Payment',icon:'💳',desc:'Card or bank transfer'}].map(m => (
                      <label key={m.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'13px 15px', border:`1px solid ${payment===m.id?'rgba(22,163,74,.4)':'#1f1f1f'}`, borderRadius:10, cursor:'pointer', background:payment===m.id?'rgba(22,163,74,.07)':'#0a0a0a' }}>
                        <input type="radio" name="payment" value={m.id} checked={payment===m.id} onChange={() => setPayment(m.id)} style={{ accentColor:'#16a34a' }}/>
                        <span style={{ fontSize:22 }}>{m.icon}</span>
                        <div>
                          <p style={{ color:'#f5f5f5', fontWeight:700, margin:'0 0 1px', fontSize:13.5 }}>{m.label}</p>
                          <p style={{ color:'#374151', margin:0, fontSize:11.5 }}>{m.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                  {payment === 'online' && (
                    <div style={{ marginTop:14, padding:16, background:'#0a0a0a', border:'1px solid #1a1a1a', borderRadius:10 }}>
                      <p style={{ color:'#6b7280', fontSize:12, marginBottom:12, display:'flex', alignItems:'center', gap:5 }}><Lock size={11} style={{ color:'#22c55e' }}/> Secured by SSL</p>
                      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                        <div><label style={lbl}>Card Number</label><input value={card.number} onChange={e => setCard({...card,number:e.target.value})} placeholder="4242 4242 4242 4242" maxLength={19} style={inp} onFocus={onF} onBlur={onB}/></div>
                        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
                          <div><label style={lbl}>Expiry</label><input value={card.expiry} onChange={e => setCard({...card,expiry:e.target.value})} placeholder="MM/YY" maxLength={5} style={inp} onFocus={onF} onBlur={onB}/></div>
                          <div><label style={lbl}>CVV</label><input value={card.cvv} onChange={e => setCard({...card,cvv:e.target.value})} placeholder="123" maxLength={3} type="password" style={inp} onFocus={onF} onBlur={onB}/></div>
                        </div>
                      </div>
                    </div>
                  )}
                </section>
              </div>

              <div style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:14, padding:'20px 18px', position:'sticky', top:80 }}>
                <h2 style={{ color:'#f5f5f5', fontSize:15, fontWeight:700, marginBottom:18 }}>Order Summary</h2>
                <div style={{ display:'flex', flexDirection:'column', gap:7, marginBottom:12 }}>
                  {cart.map((item,i) => (
                    <div key={i} style={{ display:'flex', justifyContent:'space-between', fontSize:12.5, color:'#4b5563' }}>
                      <span style={{ flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', marginRight:8 }}>{item.name}</span>
                      <span style={{ flexShrink:0 }}>RS {item.price?.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop:'1px solid #1a1a1a', paddingTop:12 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:12.5, color:'#4b5563', marginBottom:6 }}>
                    <span>Delivery</span><span style={{ color:'#22c55e', fontWeight:600 }}>FREE</span>
                  </div>
                  <div style={{ display:'flex', justifyContent:'space-between', fontWeight:800, color:'#fff', fontSize:17, paddingTop:10, borderTop:'1px solid #1a1a1a', marginTop:6 }}>
                    <span>Total</span><span style={{ color:'#22c55e' }}>RS {total.toLocaleString()}</span>
                  </div>
                </div>
                <button type="submit" disabled={loading} style={{ width:'100%', marginTop:18, padding:'13px 0', border:'none', borderRadius:10, fontWeight:800, fontSize:14, cursor:loading?'not-allowed':'pointer', background:loading?'#14532d':'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', boxShadow:loading?'none':'0 4px 18px #16a34a44' }}>
                  {loading?'⏳ Placing…':payment==='cod'?'📦 Place Order (COD)':'💳 Pay & Order'}
                </button>
                <p style={{ textAlign:'center', color:'#374151', fontSize:11.5, marginTop:12, display:'flex', alignItems:'center', justifyContent:'center', gap:5 }}>
                  <Lock size={10}/> Free island-wide delivery
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
