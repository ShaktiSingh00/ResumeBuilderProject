import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import Preview from '../components/Preview'
import { SAMPLE } from '../components/TemplatePicker'

/** Sign-in / sign-up shown as a split-screen modal over the landing page. */
export default function AuthPage({ mode }) {
  const { user, login, register } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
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
      setError(err.response?.data?.message || 'Something went wrong. Is the backend running?')
    }
  }

  return (
    <div className="overlay" onClick={() => nav('/')}>
      <form className="auth2" onSubmit={submit} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="x" aria-label="Close" onClick={() => nav('/')}>✕</button>

        <div className="auth-left">
          <h3>Build a professional resume in minutes</h3>
          <p>Pick a template, fill in your details with a live preview, and download a polished PDF.</p>
          <div className="auth-art">
            <div className="auth-card"><Preview r={{ ...SAMPLE, template: 'classic' }} /></div>
          </div>
          <div className="go"><span>✔</span> Sign up to get going!</div>
        </div>

        <div className="auth-right">
          <h2>{isLogin ? 'Welcome back' : 'Create an account to get your resume'}</h2>
          {!isLogin && <label>FULL NAME<input placeholder="John Doe" value={form.name} onChange={set('name')} required /></label>}
          <label>EMAIL ADDRESS<input type="email" placeholder="example@example.mail" value={form.email} onChange={set('email')} required /></label>
          <label>PASSWORD<input type="password" minLength={6} value={form.password} onChange={set('password')} required /></label>
          <small className="hint">Enter a password of at least 6 characters</small>
          {error && <p className="error">{error}</p>}
          <button className="continue">Continue</button>
          <Link className="swap2" to={isLogin ? '/register' : '/login'}>
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
          </Link>
        </div>
      </form>
    </div>
  )
}
