import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'
import { authAPI } from '../utils/api'
import logo from '../assets/sajislogo.png'

export default function RegisterPage() {
  const navigate           = useNavigate()
  const [name, setName]    = useState('')
  const [email, setEmail]  = useState('')
  const [pass, setPass]    = useState('')
  const [conf, setConf]    = useState('')
  const [show, setShow]    = useState(false)
  const [loading, setLoad] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!name || !email || !pass || !conf) { toast.error('All fields are required.'); return }
    if (pass.length < 6) { toast.error('Password must be at least 6 characters.'); return }
    if (pass !== conf)   { toast.error('Passwords do not match.'); return }
    setLoad(true)
    try {
      const data = await authAPI.register({ name, email, password: pass })
      localStorage.setItem('token', data.token)
      localStorage.setItem('user',  JSON.stringify(data.user))
      window.dispatchEvent(new Event('storage'))
      toast.success('Welcome to SAJIS, ' + data.user.name + '!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.message)
    }
    setLoad(false)
  }

  const inp = { width:'100%', padding:'11px 13px 11px 40px', background:'#111', border:'1.5px solid #1f1f1f', borderRadius:9, color:'#fff', fontSize:14, outline:'none', boxSizing:'border-box' }
  const lbl = { display:'block', color:'#888', fontSize:11, fontWeight:600, marginBottom:5, textTransform:'uppercase', letterSpacing:.5 }

  return (
    <div style={{ minHeight:'100vh', background:'#000', display:'flex', alignItems:'center', justifyContent:'center', padding:'20px 16px' }}>
      <div style={{ width:'100%', maxWidth:420, background:'#0a0a0a', border:'1px solid #1a1a1a', borderRadius:18, padding:'36px 30px' }}>
        <div style={{ textAlign:'center', marginBottom:26 }}>
          <img src={logo} alt="SAJIS" style={{ width:62, height:62, borderRadius:'50%', objectFit:'cover', border:'2px solid #16a34a', boxShadow:'0 0 22px rgba(22,163,74,.5)', marginBottom:12 }} />
          <h1 style={{ fontSize:22, fontWeight:800, color:'#fff', margin:'0 0 4px' }}>Create Account</h1>
          <p style={{ color:'#555', fontSize:13, margin:0 }}>Join SAJIS for natural nutrition</p>
        </div>

        <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div>
            <label style={lbl}>Full Name</label>
            <div style={{ position:'relative' }}>
              <User size={13} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#444' }} />
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" style={inp} autoComplete="name"
                onFocus={e => e.target.style.borderColor='#16a34a'} onBlur={e => e.target.style.borderColor='#1f1f1f'} />
            </div>
          </div>

          <div>
            <label style={lbl}>Email</label>
            <div style={{ position:'relative' }}>
              <Mail size={13} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#444' }} />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={inp} autoComplete="email"
                onFocus={e => e.target.style.borderColor='#16a34a'} onBlur={e => e.target.style.borderColor='#1f1f1f'} />
            </div>
          </div>

          <div>
            <label style={lbl}>Password</label>
            <div style={{ position:'relative' }}>
              <Lock size={13} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#444' }} />
              <input type={show?'text':'password'} value={pass} onChange={e => setPass(e.target.value)} placeholder="Min 6 characters" style={{ ...inp, paddingRight:40 }} autoComplete="new-password"
                onFocus={e => e.target.style.borderColor='#16a34a'} onBlur={e => e.target.style.borderColor='#1f1f1f'} />
              <button type="button" onClick={() => setShow(!show)} style={{ position:'absolute', right:11, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'#555', padding:2 }}>
                {show ? <EyeOff size={13}/> : <Eye size={13}/>}
              </button>
            </div>
          </div>

          <div>
            <label style={lbl}>Confirm Password</label>
            <div style={{ position:'relative' }}>
              <Lock size={13} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#444' }} />
              <input type={show?'text':'password'} value={conf} onChange={e => setConf(e.target.value)} placeholder="Repeat password" style={inp} autoComplete="new-password"
                onFocus={e => e.target.style.borderColor='#16a34a'} onBlur={e => e.target.style.borderColor='#1f1f1f'} />
            </div>
          </div>

          <button type="submit" disabled={loading} style={{ width:'100%', padding:'12px 0', marginTop:4, border:'none', borderRadius:10, fontSize:14, fontWeight:700, cursor:loading?'not-allowed':'pointer', background:loading?'#1a3a1a':'linear-gradient(135deg,#16a34a,#15803d)', color:loading?'#4a7a4a':'#fff', boxShadow:loading?'none':'0 4px 18px rgba(22,163,74,.35)' }}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <div style={{ textAlign:'center', marginTop:20 }}>
          <p style={{ color:'#555', fontSize:13, marginBottom:8 }}>Already have an account? <Link to="/login" style={{ color:'#22c55e', textDecoration:'none', fontWeight:700 }}>Sign in</Link></p>
          <Link to="/" style={{ color:'#333', fontSize:13, textDecoration:'none' }}>← Back to Home</Link>
        </div>
      </div>
    </div>
  )
}
