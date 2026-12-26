import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../AuthContext'
import ColorSwatches from '../components/ColorSwatches'
import Preview from '../components/Preview'
import { SAMPLE } from '../components/TemplatePicker'
import { TEMPLATES } from '../templates'

export default function TemplatesPage() {
  const { user } = useAuth()
  const nav = useNavigate()
  const [columns, setColumns] = useState('any')
  const [graphics, setGraphics] = useState('any')
  const [color, setColor] = useState(null)

  const shown = TEMPLATES.filter((t) =>
    (columns === 'any' || String(t.columns) === columns) &&
    (graphics === 'any' || (graphics === 'yes') === t.graphics))

  const choose = async (t) => {
    if (!user) return nav('/register')
    const { data } = await api.post('/resumes', {
      title: `${t.name} resume`, template: t.id, color, experiences: [], educations: [], skills: [],
    })
    nav(`/resume/${data.id}`)
  }

  return (
    <>
      <div className="center">
        <h1 className="page-title">Pick a template</h1>
        <p className="muted">You can always change your template and colour later.</p>
      </div>

      <div className="filters">
        <b>Filter by</b>
        <select value={columns} onChange={(e) => setColumns(e.target.value)}>
          <option value="any">Columns</option>
          <option value="1">Single column</option>
          <option value="2">Two columns</option>
        </select>
        <select value={graphics} onChange={(e) => setGraphics(e.target.value)}>
          <option value="any">Graphics</option>
          <option value="yes">With banner / panel</option>
          <option value="no">Plain</option>
        </select>
        <b className="gap">Colors</b>
        <ColorSwatches value={color} onChange={setColor} />
      </div>

      <p>Showing <b>{shown.length}</b> template{shown.length === 1 ? '' : 's'}</p>

      <div className="gallery">
        {shown.map((t) => (
          <div className="big-card" key={t.id} onClick={() => choose(t)}>
            {t.ats && <span className="rec">ATS-friendly</span>}
            <div className="thumb lg">
              <Preview r={{ ...SAMPLE, template: t.id, color }} />
            </div>
            <button className="btn big choose">Choose template</button>
            <div className="cap"><b>{t.name}</b><span className="muted">{t.desc}</span></div>
          </div>
        ))}
        {shown.length === 0 && <p className="muted">No templates match these filters.</p>}
      </div>
    </>
  )
}
