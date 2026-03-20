import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'
import { authAPI } from '../utils/api'
import logo from '../assets/sajislogo.png'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail]  = useState('')
  const [pass, setPass]    = useState('')
  const [show, setShow]    = useState(false)
  const [loading, setLoad] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!email.trim()) return toast.error('Please enter your email')
    if (!pass)         return toast.error('Please enter your password')
    setLoad(true)
    try {
      const data = await authAPI.login({ email: email.trim(), password: pass })
      localStorage.setItem('token', data.token)
      localStorage.setItem('user',  JSON.stringify(data.user))
      window.dispatchEvent(new Event('storage'))
      toast.success('Welcome, ' + data.user.name + '!')
      navigate(data.user.role === 'admin' ? '/admin' : '/dashboard')
    } catch (err) {
      toast.error(err.message)
    }
    setLoad(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px',
      fontFamily: "'Segoe UI', system-ui, sans-serif"
    }}>
      <div style={{
        width: '100%',
        maxWidth: 380,
        background: '#141414',
        borderRadius: 16,
        padding: '40px 36px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.4)'
      }}>

        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <img
            src={logo}
            alt="SAJIS"
            style={{
              width: 70,
              height: 70,
              borderRadius: '50%',
              objectFit: 'cover',
              marginBottom: 16,
              boxShadow: '0 4px 16px rgba(22,163,74,0.3)'
            }}
          />
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#111', margin: '0 0 6px' }}>
            Sign in
          </h1>
          <p style={{ color: '#9ca3af', fontSize: 13.5, margin: 0 }}>
            Welcome back to SAJIS
          </p>
        </div>

        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          <div>
            <label style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 600,
              color: '#374151',
              marginBottom: 6
            }}>
              Email
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={15} style={{
                position: 'absolute', left: 13, top: '50%',
                transform: 'translateY(-50%)', color: '#9ca3af',
                pointerEvents: 'none'
              }} />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                style={{
                  width: '100%',
                  padding: '11px 14px 11px 40px',
                  border: '1.5px solid #e5e7eb',
                  borderRadius: 10,
                  fontSize: 14,
                  color: '#f4f2f2',
                  outline: 'none',
                  boxSizing: 'border-box',
                  background: '#141313',
                  transition: 'border-color .15s'
                }}
                onFocus={e => e.target.style.borderColor = '#16a34a'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 600,
              color: '#374151',
              marginBottom: 6
            }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={15} style={{
                position: 'absolute', left: 13, top: '50%',
                transform: 'translateY(-50%)', color: '#9ca3af',
                pointerEvents: 'none'
              }} />
              <input
                type={show ? 'text' : 'password'}
                value={pass}
                onChange={e => setPass(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                style={{
                  width: '100%',
                  padding: '11px 42px 11px 40px',
                  border: '1.5px solid #e5e7eb',
                  borderRadius: 10,
                  fontSize: 14,
                  color: '#f0eaea',
                  outline: 'none',
                  boxSizing: 'border-box',
                  background: '#171616',
                  transition: 'border-color .15s'
                }}
                onFocus={e => e.target.style.borderColor = '#16a34a'}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                style={{
                  position: 'absolute', right: 12, top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none', border: 'none',
                  cursor: 'pointer', color: '#9ca3af',
                  display: 'flex', alignItems: 'center', padding: 2
                }}
              >
                {show ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '13px 0',
              marginTop: 4,
              border: 'none',
              borderRadius: 10,
              fontSize: 15,
              fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              background: loading ? '#d1fae5' : '#16a34a',
              color: loading ? '#6ee7b7' : '#fff',
              transition: 'background .2s'
            }}
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 22, fontSize: 13.5, color: '#6b7280' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#16a34a', fontWeight: 700, textDecoration: 'none' }}>
            Register
          </Link>
        </p>

      </div>
    </div>
  )
}
