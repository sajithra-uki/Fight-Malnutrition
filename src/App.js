import React from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'sonner'
import './index.css'
import Navbar        from './components/Navbar'
import Footer        from './components/Footer'
import HomePage      from './pages/HomePage'
import ProductsPage  from './pages/ProductsPage'
import BodyCarePage  from './pages/BodyCarePage'
import LoginPage     from './pages/LoginPage'
import RegisterPage  from './pages/RegisterPage'
import UserDashboard from './pages/UserDashboard'
import AdminPanel    from './pages/AdminPanel'
import CheckoutPage  from './pages/CheckoutPage'
import NotFound      from './pages/NotFound'

function Layout({ children }) {
  const { pathname } = useLocation()
  const hide = ['/login', '/register', '/admin'].some(p => pathname.startsWith(p))
  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', background:'#080808' }}>
      {!hide && <Navbar />}
      <main style={{ flex:1 }}>{children}</main>
      {!hide && <Footer />}
    </div>
  )
}

export default function App() {
  return (
    <>
      <Toaster position="top-right" richColors theme="dark" />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/"          element={<HomePage />} />
            <Route path="/products"  element={<ProductsPage />} />
            <Route path="/body-care" element={<BodyCarePage />} />
            <Route path="/login"     element={<LoginPage />} />
            <Route path="/register"  element={<RegisterPage />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/admin"     element={<AdminPanel />} />
            <Route path="/checkout"  element={<CheckoutPage />} />
            <Route path="*"          element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </>
  )
}
