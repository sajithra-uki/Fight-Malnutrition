import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Users, ShoppingBag, Package, Plus, Trash2, LogOut, X, BarChart2 } from 'lucide-react'
import { toast } from 'sonner'
import { productAPI, userAPI, orderAPI, statsAPI } from '../utils/api'

const SC = { delivered:{color:'#22c55e',bg:'rgba(34,197,94,.1)',border:'rgba(34,197,94,.2)'}, confirmed:{color:'#60a5fa',bg:'rgba(96,165,250,.1)',border:'rgba(96,165,250,.2)'}, cancelled:{color:'#f87171',bg:'rgba(248,113,113,.1)',border:'rgba(248,113,113,.2)'}, pending:{color:'#fbbf24',bg:'rgba(251,191,36,.1)',border:'rgba(251,191,36,.2)'} }
const CATS = ['vegetables','fruits','grains','spices','dairy','eggs','legumes','drinks','oils','supplements','sweeteners']
const TABS = [{key:'dashboard',Icon:BarChart2,label:'Dashboard'},{key:'products',Icon:Package,label:'Products'},{key:'users',Icon:Users,label:'Users'},{key:'orders',Icon:ShoppingBag,label:'Orders'}]
const inp = { width:'100%', border:'1px solid #1f1f1f', padding:'10px 12px', borderRadius:9, fontSize:13.5, outline:'none', boxSizing:'border-box', background:'#0d0d0d', color:'#f5f5f5' }
const lbl = { display:'block', color:'#6b7280', fontWeight:500, marginBottom:5, fontSize:12.5 }
const onF = e => e.target.style.borderColor='#16a34a'
const onB = e => e.target.style.borderColor='#1f1f1f'

export default function AdminPanel() {
  const navigate                = useNavigate()
  const [tab, setTab]           = useState('dashboard')
  const [stats, setStats]       = useState(null)
  const [products, setProducts] = useState([])
  const [users, setUsers]       = useState([])
  const [orders, setOrders]     = useState([])
  const [loading, setLoading]   = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [imgFile, setImgFile]   = useState(null)
  const [imgPrev, setImgPrev]   = useState(null)
  const [form, setForm]         = useState({ name:'', price:'', category:'vegetables', description:'', calories:'', protein:'', badge:'', vitamins:'' })

  useEffect(() => {
    const token = localStorage.getItem('token')
    const u     = localStorage.getItem('user')
    if (!token || !u) { navigate('/login'); return }
    if (JSON.parse(u).role !== 'admin') { toast.error('Admin access required.'); navigate('/login'); return }
    load()
  }, [navigate])

  async function load() {
    setLoading(true)
    try {
      const [p,u,o,s] = await Promise.allSettled([productAPI.getAll(), userAPI.allUsers(), orderAPI.allOrders(), statsAPI.get()])
      if (p.status==='fulfilled') setProducts(p.value)
      if (u.status==='fulfilled') setUsers(u.value)
      if (o.status==='fulfilled') setOrders(o.value)
      if (s.status==='fulfilled') setStats(s.value)
    } catch { toast.error('Failed to load data.') }
    setLoading(false)
  }

  function onImg(e) {
    const file = e.target.files[0]; if (!file) return
    if (file.size > 5*1024*1024) { toast.error('Max 5MB'); return }
    setImgFile(file)
    const r = new FileReader(); r.onloadend = () => setImgPrev(r.result); r.readAsDataURL(file)
  }

  async function addProduct(e) {
    e.preventDefault()
    if (!form.name || !form.price) { toast.error('Name and price required.'); return }
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k,v]) => fd.append(k, v))
      if (imgFile) fd.append('image', imgFile)
      const created = await productAPI.create(fd)
      setProducts([created, ...products])
      setForm({ name:'', price:'', category:'vegetables', description:'', calories:'', protein:'', badge:'', vitamins:'' })
      setImgFile(null); setImgPrev(null); setShowForm(false)
      toast.success('Product saved to MongoDB!')
      load()
    } catch (err) { toast.error(err.message) }
  }

  async function delProduct(id) {
    if (!window.confirm('Delete this product?')) return
    try { await productAPI.remove(id); setProducts(products.filter(p => p._id !== id)); toast.success('Deleted.') }
    catch (err) { toast.error(err.message) }
  }

  async function delUser(id) {
    if (!window.confirm('Delete this user?')) return
    try { await userAPI.remove(id); setUsers(users.filter(u => u._id !== id)); toast.success('User deleted.') }
    catch (err) { toast.error(err.message) }
  }

  async function changeStatus(id, status) {
    try { await orderAPI.updateStatus(id, status); setOrders(orders.map(o => o._id===id?{...o,status}:o)); toast.success('Status updated.') }
    catch (err) { toast.error(err.message) }
  }

  if (loading) return (
    <div style={{ minHeight:'100vh', background:'#080808', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ width:44, height:44, border:'3px solid #16a34a', borderTopColor:'transparent', borderRadius:'50%', animation:'spin .8s linear infinite', margin:'0 auto 14px' }} />
        <p style={{ color:'#22c55e', fontWeight:600, fontSize:14 }}>Loading admin panel…</p>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight:'100vh', background:'#080808' }}>
      <div style={{ background:'#000', borderBottom:'1px solid rgba(22,163,74,.2)', padding:'0 24px', display:'flex', justifyContent:'space-between', alignItems:'center', height:58 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:34, height:34, background:'linear-gradient(135deg,#16a34a,#22c55e)', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Shield size={17} style={{ color:'#fff' }} />
          </div>
          <div>
            <div style={{ fontSize:15, fontWeight:800, color:'#fff' }}>SAJIS Admin</div>
            <div style={{ fontSize:9, color:'#16a34a', letterSpacing:1, textTransform:'uppercase' }}>Management Panel</div>
          </div>
        </div>
        <button onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login') }}
          style={{ display:'flex', alignItems:'center', gap:6, background:'rgba(127,29,29,.15)', border:'1px solid rgba(127,29,29,.3)', color:'#f87171', padding:'7px 14px', borderRadius:8, cursor:'pointer', fontSize:13 }}>
          <LogOut size={14}/> Logout
        </button>
      </div>

      <div style={{ background:'#000', borderBottom:'1px solid #111', display:'flex', overflowX:'auto', padding:'0 24px' }}>
        {TABS.map(({ key, Icon, label }) => (
          <button key={key} onClick={() => setTab(key)} style={{ display:'flex', alignItems:'center', gap:6, padding:'13px 18px', background:'none', border:'none', cursor:'pointer', whiteSpace:'nowrap', fontSize:13.5, fontWeight:tab===key?700:400, color:tab===key?'#22c55e':'#4b5563', borderBottom:`2px solid ${tab===key?'#16a34a':'transparent'}` }}>
            <Icon size={14}/>{label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth:1280, margin:'0 auto', padding:22 }}>

        {tab==='dashboard' && (
          <div>
            <h2 style={{ fontSize:20, fontWeight:800, color:'#fff', marginBottom:20 }}>Dashboard Overview</h2>
            {stats && (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(175px,1fr))', gap:14, marginBottom:24 }}>
                {[{label:'Total Users',value:stats.totalUsers,color:'#60a5fa',icon:'👥'},{label:'Products',value:stats.totalProducts,color:'#22c55e',icon:'🌿'},{label:'Orders',value:stats.totalOrders,color:'#fbbf24',icon:'📦'},{label:'Revenue (RS)',value:(stats.totalSales||0).toLocaleString(),color:'#a78bfa',icon:'💰'}].map(({ label, value, color, icon }) => (
                  <div key={label} style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:12, padding:'20px 16px' }}>
                    <div style={{ fontSize:10, color:'#374151', marginBottom:6, fontWeight:600, textTransform:'uppercase', letterSpacing:.8 }}>{label}</div>
                    <div style={{ fontSize:28, fontWeight:900, color }}>{value}</div>
                    <div style={{ fontSize:22, marginTop:4, opacity:.4 }}>{icon}</div>
                  </div>
                ))}
              </div>
            )}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:12 }}>
              {[{label:'Active Products',value:products.length,icon:'🌿',color:'#22c55e'},{label:'Registered Users',value:users.length,icon:'👤',color:'#60a5fa'},{label:'Pending Orders',value:orders.filter(o=>o.status==='pending').length,icon:'⏳',color:'#fbbf24'},{label:'Delivered',value:orders.filter(o=>o.status==='delivered').length,icon:'✅',color:'#4ade80'}].map(({ label, value, icon, color }) => (
                <div key={label} style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:11, padding:'14px 16px', display:'flex', alignItems:'center', gap:12 }}>
                  <span style={{ fontSize:26 }}>{icon}</span>
                  <div>
                    <div style={{ fontSize:20, fontWeight:800, color }}>{value}</div>
                    <div style={{ fontSize:11.5, color:'#374151' }}>{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==='products' && (
          <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
              <h2 style={{ fontSize:20, fontWeight:800, color:'#fff', margin:0 }}>Products ({products.length})</h2>
              <button onClick={() => setShowForm(!showForm)} style={{ display:'flex', alignItems:'center', gap:6, background:showForm?'#1a1a1a':'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'9px 16px', borderRadius:9, border:'none', cursor:'pointer', fontSize:13.5, fontWeight:600 }}>
                {showForm?<><X size={13}/> Cancel</>:<><Plus size={13}/> Add Product</>}
              </button>
            </div>

            {showForm && (
              <div style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:14, padding:'22px 20px', marginBottom:22 }}>
                <h3 style={{ fontWeight:800, fontSize:16, marginBottom:18, color:'#f5f5f5' }}>Add New Product</h3>
                <form onSubmit={addProduct} style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:13 }}>
                  {[['Product Name','name','text','Ceylon Cinnamon'],['Price (RS)','price','number','450'],['Badge','badge','text','Organic'],['Calories','calories','number','52'],['Protein (g)','protein','number','1']].map(([label,key,type,ph]) => (
                    <div key={key}>
                      <label style={lbl}>{label}</label>
                      <input type={type} value={form[key]} onChange={e => setForm({...form,[key]:e.target.value})} placeholder={ph} style={inp} onFocus={onF} onBlur={onB}/>
                    </div>
                  ))}
                  <div>
                    <label style={lbl}>Category</label>
                    <select value={form.category} onChange={e => setForm({...form,category:e.target.value})} style={inp} onFocus={onF} onBlur={onB}>
                      {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div style={{ gridColumn:'1/-1' }}>
                    <label style={lbl}>Vitamins (comma separated)</label>
                    <input value={form.vitamins} onChange={e => setForm({...form,vitamins:e.target.value})} placeholder="Vitamin C, Iron, Calcium" style={inp} onFocus={onF} onBlur={onB}/>
                  </div>
                  <div style={{ gridColumn:'1/-1' }}>
                    <label style={lbl}>Description</label>
                    <textarea value={form.description} onChange={e => setForm({...form,description:e.target.value})} rows={3} placeholder="Product description…" style={{...inp,resize:'vertical'}} onFocus={onF} onBlur={onB}/>
                  </div>
                  <div style={{ gridColumn:'1/-1' }}>
                    <label style={lbl}>Product Image (max 5MB)</label>
                    <input type="file" accept="image/*" onChange={onImg} style={inp}/>
                    {imgPrev && <img src={imgPrev} alt="Preview" style={{ marginTop:10, height:100, width:100, objectFit:'cover', borderRadius:9, border:'2px solid #16a34a' }}/>}
                  </div>
                  <div style={{ gridColumn:'1/-1' }}>
                    <button type="submit" style={{ width:'100%', background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'12px 0', borderRadius:9, border:'none', cursor:'pointer', fontWeight:700, fontSize:14 }}>
                      Save Product to MongoDB
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:14 }}>
              {products.map(p => (
                <div key={p._id} style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:12, overflow:'hidden' }}>
                  {p.image?.filename
                    ? <img src={productAPI.imageUrl(p._id)} alt={p.name} style={{ width:'100%', height:120, objectFit:'cover' }}/>
                    : <div style={{ width:'100%', height:120, background:'#0a1a0a', display:'flex', alignItems:'center', justifyContent:'center', fontSize:32 }}>🌿</div>}
                  <div style={{ padding:13 }}>
                    <p style={{ fontWeight:700, color:'#f0f0f0', margin:'0 0 2px', fontSize:13.5, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{p.name}</p>
                    <p style={{ color:'#22c55e', fontWeight:700, margin:'0 0 2px', fontSize:13 }}>RS {p.price?.toLocaleString()}</p>
                    <p style={{ color:'#374151', fontSize:11.5, margin:'0 0 11px', textTransform:'capitalize' }}>{p.category}</p>
                    <button onClick={() => delProduct(p._id)} style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:5, background:'rgba(127,29,29,.12)', color:'#f87171', border:'1px solid rgba(127,29,29,.25)', padding:'7px 0', borderRadius:8, cursor:'pointer', fontSize:12.5, fontWeight:600 }}>
                      <Trash2 size={12}/> Delete
                    </button>
                  </div>
                </div>
              ))}
              {products.length===0 && <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'52px 0', color:'#374151', fontSize:14 }}>No products yet. Add your first one above.</div>}
            </div>
          </div>
        )}

        {tab==='users' && (
          <div>
            <h2 style={{ fontSize:20, fontWeight:800, color:'#fff', marginBottom:20 }}>Users ({users.length})</h2>
            <div style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:12, overflow:'hidden' }}>
              <table style={{ width:'100%', borderCollapse:'collapse' }}>
                <thead>
                  <tr style={{ background:'#0a0a0a' }}>
                    {['Name','Email','Role','Joined','Action'].map(h => (
                      <th key={h} style={{ textAlign:'left', padding:'12px 16px', color:'#22c55e', fontWeight:700, fontSize:12.5, borderBottom:'1px solid #1a1a1a' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u,i) => (
                    <tr key={u._id} style={{ borderBottom:'1px solid #111', background:i%2===0?'transparent':'#0a0a0a' }}>
                      <td style={{ padding:'12px 16px', color:'#f0f0f0', fontSize:13.5 }}>{u.name}</td>
                      <td style={{ padding:'12px 16px', color:'#4b5563', fontSize:13 }}>{u.email}</td>
                      <td style={{ padding:'12px 16px' }}>
                        <span style={{ padding:'2px 9px', borderRadius:999, fontSize:11.5, fontWeight:700, background:u.role==='admin'?'rgba(167,139,250,.12)':'rgba(34,197,94,.1)', color:u.role==='admin'?'#a78bfa':'#22c55e', border:u.role==='admin'?'1px solid rgba(167,139,250,.25)':'1px solid rgba(34,197,94,.2)' }}>{u.role}</span>
                      </td>
                      <td style={{ padding:'12px 16px', color:'#374151', fontSize:12 }}>{new Date(u.createdAt).toLocaleDateString('en-LK')}</td>
                      <td style={{ padding:'12px 16px' }}>
                        {u.role!=='admin' && <button onClick={() => delUser(u._id)} style={{ color:'#f87171', background:'none', border:'1px solid rgba(127,29,29,.3)', borderRadius:7, padding:'4px 11px', cursor:'pointer', fontSize:12, fontWeight:600 }}>Delete</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length===0 && <p style={{ textAlign:'center', padding:'36px 0', color:'#374151', fontSize:13 }}>No users yet.</p>}
            </div>
          </div>
        )}

        {tab==='orders' && (
          <div>
            <h2 style={{ fontSize:20, fontWeight:800, color:'#fff', marginBottom:20 }}>Orders ({orders.length})</h2>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {orders.map(o => {
                const s = SC[o.status]||SC.pending
                return (
                  <div key={o._id} style={{ background:'#111', border:'1px solid #1a1a1a', borderRadius:12, padding:'15px 18px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:10 }}>
                    <div>
                      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                        <span style={{ fontWeight:700, color:'#f5f5f5', fontSize:14 }}>{o.user?.name||'Unknown'}</span>
                        <span style={{ padding:'2px 8px', borderRadius:999, fontSize:11, fontWeight:700, background:s.bg, color:s.color, border:`1px solid ${s.border}` }}>{o.status}</span>
                      </div>
                      <p style={{ color:'#4b5563', fontSize:12.5, margin:'0 0 3px' }}>{o.user?.email}</p>
                      <p style={{ color:'#22c55e', fontWeight:700, margin:'0 0 2px', fontSize:14 }}>RS {(o.totalAmount||0).toLocaleString()}</p>
                      <p style={{ color:'#374151', fontSize:11.5, margin:0 }}>{new Date(o.createdAt).toLocaleDateString('en-LK')}</p>
                    </div>
                    <select value={o.status} onChange={e => changeStatus(o._id, e.target.value)}
                      style={{ background:'#0d0d0d', border:'1px solid #1f1f1f', color:'#f5f5f5', borderRadius:8, padding:'8px 12px', fontSize:13, outline:'none', cursor:'pointer' }}>
                      {['pending','confirmed','delivered','cancelled'].map(st => <option key={st} value={st}>{st}</option>)}
                    </select>
                  </div>
                )
              })}
              {orders.length===0 && <p style={{ textAlign:'center', padding:'44px 0', color:'#374151', fontSize:13 }}>No orders yet.</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
