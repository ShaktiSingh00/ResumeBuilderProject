import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../AuthContext'
import Preview from '../components/Preview'
import { payForPremium } from '../razorpay'
import { errText } from '../pdf'
import TemplatePicker from '../components/TemplatePicker'
import ColorSwatches from '../components/ColorSwatches'
import { TEMPLATES } from '../templates'

const emptyExp = { company: '', role: '', startDate: '', endDate: '', description: '' }
const emptyEdu = { school: '', degree: '', startDate: '', endDate: '' }

export default function Editor() {
  const { id } = useParams()
  const { user, setUser } = useAuth()
  const isNew = !id // the /resume/new route has no :id param
  const [params] = useSearchParams()
  const nav = useNavigate()
  const [r, setR] = useState(() => {
    if (!isNew) return null
    const tpl = params.get('template') || 'classic'
    const name = TEMPLATES.find((t) => t.id === tpl)?.name || 'My'
    return {
      title: `${name} resume`, template: tpl, color: params.get('color') || null,
      fullName: user.name || '', email: user.email || '', phone: '', location: '', summary: '',
      experiences: [{ ...emptyExp }], educations: [{ ...emptyEdu }], skills: [],
    }
  })
  const [msg, setMsg] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => { if (!isNew) api.get(`/resumes/${id}`).then((x) => setR(x.data)) }, [id, isNew])
  if (!r) return <p className="center">Loading…</p>

  const set = (k) => (e) => setR({ ...r, [k]: e.target.value })
  const setItem = (list, i, k) => (e) =>
    setR({ ...r, [list]: r[list].map((it, j) => (j === i ? { ...it, [k]: e.target.value } : it)) })
  const add = (list, empty) => setR({ ...r, [list]: [...r[list], { ...empty }] })
  const del = (list, i) => setR({ ...r, [list]: r[list].filter((_, j) => j !== i) })

  const create = async () => {
    if (!r.fullName?.trim()) { setMsg('Please enter your full name'); return }
    const clean = {
      ...r,
      experiences: r.experiences.filter((x) => x.company || x.role || x.description),
      educations: r.educations.filter((x) => x.school || x.degree),
      skills: r.skills.map((s) => s.trim()).filter(Boolean),
    }
    const { data } = await api.post('/resumes', clean)
    nav(`/resume/${data.id}`, { replace: true })
  }

  const save = async () => {
    setSaving(true)
    setMsg('')
    try {
      const { data } = await api.put(`/resumes/${id}`, r)
      setR(data)
      setMsg('✓ Saved to your account')
    } catch (e) {
      setMsg(`Could not save: ${errText(e)}`)
      throw e
    } finally {
      setSaving(false)
      setTimeout(() => setMsg(''), 4000)
    }
  }

  const download = async () => {
    try {
      await save()
      const { data } = await api.get(`/resumes/${id}/pdf`, { responseType: 'blob' })
      const url = URL.createObjectURL(data)
      const a = document.createElement('a')
      a.href = url
      a.download = `${r.fullName || 'resume'}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      if (e.response?.status === 402) setMsg('Unlock PDF download with a one-time payment ↓')
      else setMsg('Download failed')
    }
  }

  const pay = async () => {
    try {
      const updated = await payForPremium()
      setUser(updated)
      setMsg('Payment successful — you can now download your PDF!')
    } catch (e) {
      setMsg(e.message || 'Payment failed')
    }
  }

  return (
    <div className="editor">
      <div className="form">
        <div className="row between">
          {!isNew && <Link to="/my-resumes" className="back">← My Resumes</Link>}
          {isNew && <h2 className="new-h">Create your resume — fill in your details</h2>}
          <input className="title" value={r.title || ''} onChange={set('title')} placeholder="Resume title" />
        </div>

        <section className="card">
          <h3>Template</h3>
          <TemplatePicker selected={r.template || 'classic'} color={r.color} onSelect={(t) => setR({ ...r, template: t })} />
          <h4 className="lbl">Colour</h4>
          <ColorSwatches value={r.color} onChange={(c) => setR({ ...r, color: c })} />
        </section>

        <section className="card">
          <h3>Personal</h3>
          <input placeholder="Full name" value={r.fullName || ''} onChange={set('fullName')} />
          <input placeholder="Email" value={r.email || ''} onChange={set('email')} />
          <input placeholder="Phone" value={r.phone || ''} onChange={set('phone')} />
          <input placeholder="Location" value={r.location || ''} onChange={set('location')} />
          <textarea placeholder="Professional summary" rows={4} value={r.summary || ''} onChange={set('summary')} />
        </section>

        <section className="card">
          <h3>Experience</h3>
          {r.experiences.map((x, i) => (
            <div className="item" key={i}>
              <input placeholder="Company" value={x.company || ''} onChange={setItem('experiences', i, 'company')} />
              <input placeholder="Role" value={x.role || ''} onChange={setItem('experiences', i, 'role')} />
              <div className="row">
                <input placeholder="Start" value={x.startDate || ''} onChange={setItem('experiences', i, 'startDate')} />
                <input placeholder="End" value={x.endDate || ''} onChange={setItem('experiences', i, 'endDate')} />
              </div>
              <textarea placeholder="Description" rows={3} value={x.description || ''}
                onChange={setItem('experiences', i, 'description')} />
              <button className="btn ghost" onClick={() => del('experiences', i)}>Remove</button>
            </div>
          ))}
          <button className="btn ghost" onClick={() => add('experiences', emptyExp)}>+ Add experience</button>
        </section>

        <section className="card">
          <h3>Education</h3>
          {r.educations.map((x, i) => (
            <div className="item" key={i}>
              <input placeholder="School" value={x.school || ''} onChange={setItem('educations', i, 'school')} />
              <input placeholder="Degree" value={x.degree || ''} onChange={setItem('educations', i, 'degree')} />
              <div className="row">
                <input placeholder="Start" value={x.startDate || ''} onChange={setItem('educations', i, 'startDate')} />
                <input placeholder="End" value={x.endDate || ''} onChange={setItem('educations', i, 'endDate')} />
              </div>
              <button className="btn ghost" onClick={() => del('educations', i)}>Remove</button>
            </div>
          ))}
          <button className="btn ghost" onClick={() => add('educations', emptyEdu)}>+ Add education</button>
        </section>

        <section className="card">
          <h3>Skills <span className="muted">(comma separated)</span></h3>
          <input value={r.skills.join(', ')}
            onChange={(e) => setR({ ...r, skills: e.target.value.split(',').map((s) => s.trimStart()) })}
            onBlur={() => setR({ ...r, skills: r.skills.map((s) => s.trim()).filter(Boolean) })} />
        </section>

        <div className="row actions">
          {isNew ? (
            <>
              <button className="btn big" onClick={create}>Create resume</button>
              <button className="btn ghost" onClick={() => nav('/dashboard')}>Cancel</button>
            </>
          ) : (
            <>
              <button className="btn" disabled={saving} onClick={() => save().catch(() => {})}>{saving ? 'Saving…' : 'Save'}</button>
              <button className="btn" onClick={download}>Download PDF</button>
              {!user.premium && <button className="btn pay" onClick={pay}>Unlock PDF — ₹499</button>}
            </>
          )}
          {msg && <span className={`msg ${msg.startsWith('✓') ? 'ok' : 'bad'}`}>{msg}</span>}
        </div>
      </div>
      <Preview r={r} />
    </div>
  )
}
