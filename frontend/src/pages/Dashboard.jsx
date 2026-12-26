import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function Dashboard() {
  const [resumes, setResumes] = useState([])
  const nav = useNavigate()

  useEffect(() => { api.get('/resumes').then((r) => setResumes(r.data)) }, [])

  const create = async () => {
    const { data } = await api.post('/resumes', { title: 'My resume', experiences: [], educations: [], skills: [] })
    nav(`/resume/${data.id}`)
  }
  const remove = async (id) => {
    if (!confirm('Delete this resume?')) return
    await api.delete(`/resumes/${id}`)
    setResumes(resumes.filter((r) => r.id !== id))
  }

  return (
    <>
      <div className="row between">
        <h2>Your resumes</h2>
        <button className="btn" onClick={create}>+ New resume</button>
      </div>
      {resumes.length === 0 && <p className="muted">No resumes yet.</p>}
      <div className="grid">
        {resumes.map((r) => (
          <div className="card" key={r.id}>
            <h3>{r.title}</h3>
            <p className="muted">{r.fullName || 'No name yet'}</p>
            <div className="row">
              <Link className="btn" to={`/resume/${r.id}`}>Edit</Link>
              <button className="btn ghost" onClick={() => remove(r.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
