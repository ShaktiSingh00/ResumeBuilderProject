import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../AuthContext'
import Preview from '../components/Preview'
import { SAMPLE } from '../components/TemplatePicker'
import { downloadPdf, errText } from '../pdf'
import { payForPremium } from '../razorpay'

const fmt = (iso) => iso
  ? new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  : '—'

/** Every resume the user has created, with open / download / delete. */
export default function MyResumes() {
  const [resumes, setResumes] = useState(null)
  const { user, setUser } = useAuth()
  const [note, setNote] = useState('')
  const nav = useNavigate()

  useEffect(() => { api.get('/resumes').then((r) => setResumes(r.data)) }, [])

  const remove = async (e, id) => {
    e.stopPropagation()
    if (!confirm('Delete this resume?')) return
    await api.delete(`/resumes/${id}`)
    setResumes(resumes.filter((r) => r.id !== id))
  }

  // premium users download straight away; others pay first, then the download starts
  const getPdf = async (e, r) => {
    e.stopPropagation()
    setNote('')
    try {
      if (!user.premium) setUser(await payForPremium())
      await downloadPdf(r.id, r.fullName || r.title)
    } catch (err) {
      setNote(errText(err))
    }
  }

  if (!resumes) return <p className="center">Loading…</p>

  return (
    <>
      <div className="row between page-head">
        <h1 className="page-title left">My Resumes <span className="count">{resumes.length}</span></h1>
        <Link to="/dashboard" className="btn">+ Create Resume</Link>
      </div>
      {note && <p className="error note">{note}</p>}

      {resumes.length === 0 ? (
        <div className="empty">
          <p>You haven't created any resumes yet.</p>
          <Link to="/dashboard" className="btn big">Create your first resume</Link>
        </div>
      ) : (
        <div className="dash">
          {resumes.map((r) => (
            <div className="rcard" key={r.id} onClick={() => nav(`/resume/${r.id}`)}>
              <div className="rthumb">
                <Preview r={r.fullName ? r : { ...SAMPLE, template: r.template, color: r.color }} />
              </div>
              <button className="trash" title="Delete" onClick={(e) => remove(e, r.id)}>🗑</button>
              <b>{r.title}</b>
              <span className="muted">Last Updated: {fmt(r.updatedAt)}</span>
              <button className={`btn small ${user.premium ? '' : 'pay'}`} onClick={(e) => getPdf(e, r)}>
                {user.premium ? '⬇ Download PDF' : '🔓 Unlock & download · ₹499'}
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
