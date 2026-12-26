import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './AuthContext'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import Editor from './pages/Editor'

function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <p className="center">Loading…</p>
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  const { user, logout } = useAuth()
  return (
    <>
      <header className="nav">
        <Link to="/" className="brand">ResumeBuilder</Link>
        {user && (
          <div className="row">
            <span>{user.name}{user.premium && <b className="badge">PRO</b>}</span>
            <button className="btn ghost" onClick={logout}>Logout</button>
          </div>
        )}
      </header>
      <main className="container">
        <Routes>
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/" element={<Protected><Dashboard /></Protected>} />
          <Route path="/resume/:id" element={<Protected><Editor /></Protected>} />
        </Routes>
      </main>
    </>
  )
}
