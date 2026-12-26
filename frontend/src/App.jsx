import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import Editor from './pages/Editor'
import Landing from './pages/Landing'
import TemplatesPage from './pages/TemplatesPage'

function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <p className="center">Loading…</p>
  return user ? children : <Navigate to="/login" replace />
}

function Logo() {
  return (
    <Link to="/" className="brand">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" />
      </svg>
      Resume Builder
    </Link>
  )
}

export default function App() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const full = ['/', '/login', '/register'].includes(pathname)
  return (
    <>
      <header className="nav">
        <Logo />
        {!user ? (
          <Link to="/register" className="btn">Get Started Free</Link>
        ) : (
          <div className="who">
            <span className="avatar">{(user.name || '?')[0].toUpperCase()}</span>
            <div className="who-text">
              <div><b>{user.name}</b>{user.premium && <span className="badge">Premium</span>}</div>
              <button className="linklike" onClick={logout}>Logout</button>
            </div>
          </div>
        )}
      </header>
      <main className={full ? 'full' : 'container'}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<><Landing /><AuthPage mode="login" /></>} />
          <Route path="/register" element={<><Landing /><AuthPage mode="register" /></>} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/resume/:id" element={<Protected><Editor /></Protected>} />
        </Routes>
      </main>
    </>
  )
}
