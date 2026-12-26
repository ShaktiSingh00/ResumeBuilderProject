import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import Preview from '../components/Preview'
import { SAMPLE } from '../components/TemplatePicker'

export default function Dashboard() {
  const [resumes, setResumes] = useState([])

  useEffect(() => { api.get('/resumes').then((r) => setResumes(r.data)) }, [])

  const remove = async (id) => {
    if (!confirm('Delete this resume?')) return
    await api.delete(`/resumes/${id}`)
    setResumes(resumes.filter((r) => r.id !== id))
  }

  return (
    <div className="dash">
      <Link to="/templates" className="rcard add">
        <span className="plus">⊕</span>
        <b>Add New Resume</b>
      </Link>
      {resumes.map((r) => (
        <div className="rcard" key={r.id}>
          <Link to={`/resume/${r.id}`} className="rthumb"><Preview r={r.fullName ? r : { ...SAMPLE, template: r.template, color: r.color }} /></Link>
          <b>{r.title}</b>
          <span className="muted">{r.fullName || 'Empty · sample preview'}</span>
          <div className="row">
            <Link className="btn small" to={`/resume/${r.id}`}>Edit</Link>
            <button className="btn small ghost" onClick={() => remove(r.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
