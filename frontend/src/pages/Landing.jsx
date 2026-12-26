import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import Preview from '../components/Preview'
import { SAMPLE } from '../components/TemplatePicker'
import { TEMPLATES } from '../templates'

const FEATURES = [
  ['👁', 'Live Preview', 'Watch your resume update as you type, in the exact template you picked.'],
  ['🎨', '6 Template Designs', 'Classic, Modern, Minimal, Executive, Sidebar and Elegant layouts.'],
  ['🌈', 'Custom Colours', 'Nine accent colours that recolour the preview and the PDF.'],
  ['📄', 'PDF Download', 'Generate a clean, print-ready PDF of any resume in one click.'],
  ['🔒', 'Secure Accounts', 'JWT login with BCrypt-hashed passwords keeps your data private.'],
  ['💾', 'Save & Edit Anytime', 'Keep several resumes and come back to change them whenever you like.'],
]
const FREE = ['6 professional templates', 'Live preview editor', '9 accent colours', 'Save and edit anytime']
const PREMIUM = ['Everything in Free', 'PDF download', 'Template and colour carried into the PDF', 'One-time payment, no subscription']

export default function Landing() {
  const { user, loading } = useAuth()
  if (!loading && user) return <Navigate to="/dashboard" replace />

  return (
    <div className="hp">
      <section className="hp-hero wrap">
        <div>
          <span className="trust">☆ Free to build and preview</span>
          <h1>Build Your<br /><span className="grad">Dream Resume</span><br />in Minutes</h1>
          <p>Create stunning, professional resumes with a live-preview builder.
            Stand out from the crowd and land your dream job faster.</p>
          <div className="row">
            <Link to="/register" className="btn big">Start Building Now →</Link>
            <Link to="/templates" className="btn-out">View Templates</Link>
          </div>
          <div className="stats">
            <div><b>6</b><span>Templates</span></div>
            <div><b>9</b><span>Colours</span></div>
            <div><b>PDF</b><span>Export</span></div>
            <div><b>₹499</b><span>One-time</span></div>
          </div>
        </div>
        <div className="mock">
          <div className="mock-top"><b>Resume Builder</b><span>● ● ●</span></div>
          <div className="mock-grid">
            <div className="cell add"><i>+</i><small>Add New Resume</small></div>
            {TEMPLATES.slice(0, 5).map((t) => (
              <div className="cell" key={t.id}>
                <div className="cthumb"><Preview r={{ ...SAMPLE, template: t.id }} /></div>
                <small>{t.name}</small>
              </div>
            ))}
          </div>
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
