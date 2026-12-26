import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../AuthContext'
import Preview from '../components/Preview'
import { Card } from '../components/TemplateGallery'
import { SAMPLE } from '../components/TemplatePicker'
import { TEMPLATES } from '../templates'

const fmt = (iso) => iso
  ? new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  : '—'

/** Dashboard: greeting, create entry, your latest resumes, and suggested templates. */
export default function Dashboard() {
  const { user } = useAuth()
  const nav = useNavigate()
  const [resumes, setResumes] = useState(null)

  useEffect(() => { api.get('/resumes').then((r) => setResumes(r.data)) }, [])

  const choose = (t, color) =>
    nav(`/resume/new?template=${t.id}${color ? `&color=${encodeURIComponent(color)}` : ''}`)

  const first = (user.name || '').split(' ')[0]
  const recent = (resumes || []).slice(0, 4)

  return (
    <div className="home">
      <div className="hello">
        <div>
          <h1>Hello, {first}!</h1>
          <p className="muted">What do you want to create?</p>
        </div>
        <Link to="/templates" className="make">
          <span className="mk-ico">📄</span>
          <span><b>Resume</b><small>Create from scratch</small></span>
        </Link>
      </div>

      <div className="sec-head">
        <h2>Your Resumes</h2>
        <div className="pills"><span className="pill on">All</span><span className="pill">Resume</span></div>
        <Link to="/my-resumes" className="viewall">View All ↗</Link>
      </div>

      {resumes && resumes.length === 0 && (
        <div className="empty small">
          <p>You haven't created a resume yet.</p>
          <Link to="/templates" className="btn">Create your first resume</Link>
        </div>
      )}

      <div className="doc-grid">
        {recent.map((r) => (
          <div className="doc" key={r.id} onClick={() => nav(`/resume/${r.id}`)}>
            <div className="rthumb">
              <Preview r={r.fullName ? r : { ...SAMPLE, template: r.template, color: r.color }} />
            </div>
            <b>{r.title}</b>
            <span className="muted">Last Updated: {fmt(r.updatedAt)}</span>
            <div className="tags">
              <span className="tag p">Resume</span>
              <span className="tag d">{TEMPLATES.find((t) => t.id === r.template)?.name || 'Classic'}</span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="best">Best Templates For You!</h2>
      <div className="tg left">
        {TEMPLATES.slice(0, 4).map((t) => <Card key={t.id} t={t} onChoose={choose} />)}
      </div>
    </div>
  )
}
