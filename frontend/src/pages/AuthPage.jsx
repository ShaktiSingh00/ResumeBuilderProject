import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export default function AuthPage({ mode }) {
  const { user, login, register } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const isLogin = mode === 'login'

  if (user) return <Navigate to="/" replace />

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await (isLogin ? login({ email: form.email, password: form.password }) : register(form))
      nav('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    }
  }

  return (
    <form className="card auth" onSubmit={submit}>
      <h2>{isLogin ? 'Log in' : 'Create account'}</h2>
      {!isLogin && <input placeholder="Name" value={form.name} onChange={set('name')} required />}
      <input type="email" placeholder="Email" value={form.email} onChange={set('email')} required />
      <input type="password" placeholder="Password (min 6)" minLength={6} value={form.password}
        onChange={set('password')} required />
      {error && <p className="error">{error}</p>}
      <button className="btn">{isLogin ? 'Log in' : 'Sign up'}</button>
      <p>{isLogin ? <>No account? <Link to="/register">Sign up</Link></> :
        <>Have an account? <Link to="/login">Log in</Link></>}</p>
    </form>
  )
}
