import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import Preview from '../components/Preview'
import { SAMPLE } from '../components/TemplatePicker'

const FEATURES = [
  ['✨', 'Live preview', 'Watch your resume update as you type, in the exact template you picked.'],
  ['🎯', 'ATS-friendly templates', 'Plain single-column layouts that applicant tracking systems read cleanly.'],
  ['🎨', 'Custom colours', 'Nine accent colours that recolour both the preview and the PDF.'],
  ['📄', 'PDF export', 'A clean, print-ready PDF of any resume with one click.'],
]
const FREE = ['6 professional templates', 'Live preview editor', '9 accent colours', 'Save and edit anytime']
const PREMIUM = ['Everything in Free', 'PDF download', 'Template and colour carried into the PDF', 'One-time payment, no subscription']

export default function Landing() {
  const { user, loading } = useAuth()
  if (!loading && user) return <Navigate to="/dashboard" replace />

  return (
    <div className="hp">
      <section className="rh">
        <div className="rh-text">
          <h1>Build a resume<br />that <span className="blue">stands out</span></h1>
          <p>Choose a template, fill in your details with a live preview, and download a polished PDF.
            Switch layouts and colours any time without retyping.</p>
          <div className="row">
            <Link to="/register" className="rbtn">Create my resume</Link>
            <Link to="/templates" className="rbtn light">Browse templates</Link>
          </div>
          <ul className="ticks">
            <li>Free to build and preview</li>
            <li>₹499 once to download the PDF</li>
          </ul>
        </div>
        <div className="rh-art">
          <div className="rh-card"><Preview r={{ ...SAMPLE, template: 'classic', color: '#2563eb' }} /></div>
          <span className="fchip c1">ATS-friendly</span>
          <span className="fchip c2">9 colours</span>
          <span className="fchip c3">Live preview</span>
        </div>
      </section>

      <section id="features" className="hp-sec wrap">
        <h2>Everything you need to build a great resume</h2>
        <p className="sub">Simple tools that help you go from blank page to polished PDF.</p>
        <div className="feat">
          {FEATURES.map(([ico, t, d]) => (
            <div className="feat-card" key={t}><span className="fi">{ico}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section id="pricing" className="hp-sec wrap">
        <h2>Simple, Transparent Pricing</h2>
        <p className="sub">Choose the plan that works best for you</p>
        <div className="plans">
          <div className="plan">
            <h3>Free</h3><div className="price">₹0</div><p className="sub">Perfect for getting started</p>
            <ul>{FREE.map((f) => <li key={f}>{f}</li>)}</ul>
            <Link to="/register" className="plan-btn">Get Started Free</Link>
          </div>
          <div className="plan hot">
            <span className="pop">Pay once</span>
            <h3>Premium</h3><div className="price">₹499</div><p className="sub">Unlock PDF downloads</p>
            <ul>{PREMIUM.map((f) => <li key={f}>{f}</li>)}</ul>
            <Link to="/register" className="plan-btn white">Upgrade to Premium</Link>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to build your resume?</h2>
        <p>Create a free account and start with a template today.</p>
        <Link to="/register" className="plan-btn white inline">Get Started Free</Link>
      </section>

      <footer className="hp-foot">
        <div className="wrap foot-grid">
          <div>
            <b className="foot-brand">ResumeBuilder</b>
            <p>Build professional resumes in minutes with live preview and polished PDF export.</p>
          </div>
          <div><h4>Product</h4><Link to="/templates">Templates</Link><a href="#features">Features</a><a href="#pricing">Pricing</a></div>
          <div><h4>Account</h4><Link to="/login">Login</Link><Link to="/register">Sign up</Link></div>
        </div>
        <p className="copy">© 2026 ResumeBuilder. All rights reserved.</p>
      </footer>
    </div>
  )
}
