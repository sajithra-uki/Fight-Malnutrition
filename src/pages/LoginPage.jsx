import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'
import { authAPI } from '../utils/api'
import logo from '../assets/sajislogo.png'

export default function LoginPage() {
  const navigate = useNavigate()

  const [role, setRole] = useState('user')
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!email || !pass) return toast.error('Fill all fields')

    setLoading(true)
    try {
      const data = await authAPI.login({ email, password: pass })

      if (role === 'admin' && data.user.role !== 'admin')
        return toast.error('Not admin account')

      if (role === 'user' && data.user.role === 'admin')
        return toast.error('Use Admin login')

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      toast.success('Welcome ' + data.user.name)
      navigate(data.user.role === 'admin' ? '/admin' : '/dashboard')
    } catch (err) {
      toast.error(err.message)
    }
    setLoading(false)
  }

  const input = {
    width: '100%',
    padding: '12px 40px',
    background: '#111',
    border: '1px solid #1f1f1f',
    borderRadius: 8,
    color: '#fff'
  }

  return (
    <div style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 320, background: '#0a0a0a', padding: 25, borderRadius: 15, border: '1px solid #1a1a1a' }}>

        
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <img src={logo} alt="" style={{ width: 55, borderRadius: '50%', border: '2px solid #16a34a' }} />
        </div>

      
        <div style={{ display: 'flex', marginBottom: 20, background: '#111', borderRadius: 8 }}>
          <button onClick={() => setRole('user')} style={{
            flex: 1, padding: 10, border: 'none',
            background: role === 'user' ? '#16a34a' : 'transparent',
            color: '#fff', cursor: 'pointer'
          }}>User</button>

          <button onClick={() => setRole('admin')} style={{
            flex: 1, padding: 10, border: 'none',
            background: role === 'admin' ? '#16a34a' : 'transparent',
            color: '#fff', cursor: 'pointer'
          }}>Admin</button>
        </div>

        
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          <div style={{ position: 'relative' }}>
            <Mail size={14} style={{ position: 'absolute', left: 12, top: 14, color: '#555' }} />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={input}
            />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={14} style={{ position: 'absolute', left: 12, top: 14, color: '#555' }} />
            <input
              type={show ? 'text' : 'password'}
              placeholder="Password"
              value={pass}
              onChange={e => setPass(e.target.value)}
              style={input}
            />
            <span onClick={() => setShow(!show)} style={{ position: 'absolute', right: 12, top: 14, cursor: 'pointer' }}>
              {show ? <EyeOff size={14} /> : <Eye size={14} />}
            </span>
          </div>

          <button type="submit" disabled={loading} style={{
            padding: 12,
            border: 'none',
            borderRadius: 8,
            background: '#16a34a',
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer'
          }}>
            {loading ? 'Loading...' : `Login as ${role}`}
          </button>
        </form>

        
        <div style={{ textAlign: 'center', marginTop: 15 }}>
          {role === 'user' && (
            <p style={{ color: '#555' }}>
              No account? <Link to="/register" style={{ color: '#22c55e' }}>Register</Link>
            </p>
          )}
        </div>

      </div>
    </div>
  )
}