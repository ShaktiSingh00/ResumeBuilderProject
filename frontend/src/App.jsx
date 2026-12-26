import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { errText } from './pdf'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import Editor from './pages/Editor'
import Landing from './pages/Landing'
import MyResumes from './pages/MyResumes'
import TemplatesPage from './pages/TemplatesPage'
import { payForPremium } from './razorpay'

const PUBLIC = ['/', '/login', '/register']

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

const routes = (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<><Landing /><AuthPage mode="login" /></>} />
    <Route path="/register" element={<><Landing /><AuthPage mode="register" /></>} />
    <Route path="/templates" element={<TemplatesPage />} />
    <Route path="/my-resumes" element={<Protected><MyResumes /></Protected>} />
    <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
    <Route path="/resume/new" element={<Protected><Editor /></Protected>} />
    <Route path="/resume/:id" element={<Protected><Editor /></Protected>} />
  </Routes>
)

export default function App() {
  const { user, setUser, logout } = useAuth()
  const { pathname } = useLocation()
  const upgrade = () => payForPremium().then(setUser).catch((e) => alert(errText(e)))

  // logged-in pages live inside the sidebar shell
  if (user && !PUBLIC.includes(pathname)) {
    return (
      <div className="shell">
        <aside className="side">
          <Logo />
          <div className="side-label">MENU</div>
          <nav className="side-menu">
            <NavLink to="/dashboard">▦ <span>Dashboard</span></NavLink>
            <NavLink to="/templates">❖ <span>Template Gallery</span></NavLink>
            <NavLink to="/my-resumes">☰ <span>My Resumes</span></NavLink>
          </nav>
          <div className="side-card">
            {user.premium ? (
              <><b>Premium ✓</b><p>PDF downloads are unlocked for every resume.</p></>
            ) : (
              <><b>Unlock PDF downloads</b><p>Build and preview for free. Pay ₹499 once to download.</p>
                <button className="btn small pay" onClick={upgrade}>Upgrade · ₹499</button></>
            )}
          </div>
          <button className="side-logout" onClick={logout}>⎋ Logout</button>
        </aside>
        <div className="shell-main">
          <div className="topbar">
            <nav className="top-links">
              <NavLink to="/dashboard">Dashboard</NavLink><NavLink to="/templates">Templates</NavLink><NavLink to="/my-resumes">My Resumes</NavLink>
            </nav>
            <div className="row tb-right">
              <Link to="/templates" className="btn small">+ Create New Resume</Link>
              <div className="who">
                <span className="avatar sm">{(user.name || '?')[0].toUpperCase()}</span>
                <div className="who-text"><b>{user.name}</b>{user.premium && <span className="badge">Premium</span>}</div>
              </div>
            </div>
          </div>
          <main className="shell-body">{routes}</main>
        </div>
      </div>
    )
  }

  return (
    <>
      <header className="nav">
        <Logo />
        <nav className="pub-links">
          <Link to="/templates">Resume Templates</Link><a href="/#features">Features</a><a href="/#pricing">Pricing</a>
        </nav>
        <div className="row">
          <Link to="/login" className="signin">Sign in</Link>
          <Link to="/register" className="rbtn sm">Create my resume</Link>
        </div>
      </header>
      <main className="full">{routes}</main>
    </>
  )
}
