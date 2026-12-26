import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../AuthContext'
import Preview from '../components/Preview'
import { payForPremium } from '../razorpay'
import TemplatePicker from '../components/TemplatePicker'
import ColorSwatches from '../components/ColorSwatches'

const emptyExp = { company: '', role: '', startDate: '', endDate: '', description: '' }
const emptyEdu = { school: '', degree: '', startDate: '', endDate: '' }

export default function Editor() {
  const { id } = useParams()
  const { user, setUser } = useAuth()
  const [r, setR] = useState(null)
  const [msg, setMsg] = useState('')

  useEffect(() => { api.get(`/resumes/${id}`).then((x) => setR(x.data)) }, [id])
  if (!r) return <p className="center">Loading…</p>

  const set = (k) => (e) => setR({ ...r, [k]: e.target.value })
  const setItem = (list, i, k) => (e) =>
    setR({ ...r, [list]: r[list].map((it, j) => (j === i ? { ...it, [k]: e.target.value } : it)) })
  const add = (list, empty) => setR({ ...r, [list]: [...r[list], { ...empty }] })
  const del = (list, i) => setR({ ...r, [list]: r[list].filter((_, j) => j !== i) })

  const save = async () => {
    const { data } = await api.put(`/resumes/${id}`, r)
    setR(data)
    setMsg('Saved ✓')
    setTimeout(() => setMsg(''), 2000)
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
          <input className="title" value={r.title || ''} onChange={set('title')} placeholder="Resume title" />
          <span className="muted">{msg}</span>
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

        <div className="row">
          <button className="btn" onClick={save}>Save</button>
          <button className="btn" onClick={download}>Download PDF</button>
          {!user.premium && <button className="btn pay" onClick={pay}>Unlock PDF — ₹499</button>}
        </div>
      </div>
      <Preview r={r} />
    </div>
  )
}
