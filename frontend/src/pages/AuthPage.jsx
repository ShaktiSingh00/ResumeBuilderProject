import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

/** Sign-in / sign-up shown as a modal over the landing page. */
export default function AuthPage({ mode }) {
  const { user, login, register } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const isLogin = mode === 'login'

  if (user) return <Navigate to="/dashboard" replace />

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await (isLogin ? login({ email: form.email, password: form.password }) : register(form))
      nav('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    }
  }

  return (
    <div className="overlay" onClick={() => nav('/')}>
      <form className="modal" onSubmit={submit} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close" aria-label="Close" onClick={() => nav('/')}>✕</button>
        <h2>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
        <p className="muted">{isLogin ? 'Please enter your details to log in.' : 'Join us today by entering your details below.'}</p>

        {!isLogin && <label>Full Name<input placeholder="John Doe" value={form.name} onChange={set('name')} required /></label>}
        <label>Email Address<input type="email" placeholder="johndoe@gmail.com" value={form.email} onChange={set('email')} required /></label>
        <label>Password
          <span className="pw">
            <input type={show ? 'text' : 'password'} placeholder="Min 6 characters" minLength={6} value={form.password}
              onChange={set('password')} required />
            <button type="button" className="eye" onClick={() => setShow(!show)} aria-label="Show password">{show ? '🙈' : '👁'}</button>
          </span>
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn wide">{isLogin ? 'LOGIN' : 'SIGN UP'}</button>
        <p className="swap">{isLogin ? <>Don't have an account? <Link to="/register">Sign up</Link></> :
          <>Already an account? <Link to="/login">Login</Link></>}</p>
      </form>
    </div>
  )
}
