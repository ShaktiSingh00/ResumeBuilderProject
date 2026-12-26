import { useState } from 'react'
import ColorSwatches from './ColorSwatches'
import Preview from './Preview'
import { SAMPLE } from './TemplatePicker'
import { TEMPLATES } from '../templates'

const FILTERS = [
  ['all', 'All'], ['ats', 'ATS-friendly'], ['graphics', 'With graphics'], ['1', 'Single column'], ['2', 'Two columns'],
]
const match = (t, f) =>
  f === 'all' || (f === 'ats' && t.ats) || (f === 'graphics' && t.graphics) || String(t.columns) === f

export function Card({ t, color, onChoose }) {
  return (
    <div className="tcard" onClick={() => onChoose(t, color)}>
      <div className="tpanel">
        {t.ats && <span className="ats">ATS</span>}
        <div className="tthumb"><Preview r={{ ...SAMPLE, template: t.id, color }} /></div>
        <button className="btn custom">Customize</button>
      </div>
      <b>{t.name}</b>
      <span className="muted">{t.desc}</span>
    </div>
  )
}


/** Filter chips + colour swatches + template cards. onChoose(template, colour) is called on click. */
export default function TemplateGallery({ onChoose }) {
  const [filter, setFilter] = useState('all')
  const [color, setColor] = useState(null)
  const shown = TEMPLATES.filter((t) => match(t, filter))
  const plain = shown.filter((t) => t.ats)
  const designed = shown.filter((t) => !t.ats)
  return (
    <>
      <div className="chips">
        {FILTERS.map(([id, label]) => (
          <button key={id} className={`chip ${filter === id ? 'on' : ''}`} onClick={() => setFilter(id)}>{label}</button>
        ))}
        <span className="chips-sp" />
        <b>Colour</b>
        <ColorSwatches value={color} onChange={setColor} />
      </div>

      {plain.length > 0 && (
        <section className="tp-sec">
          <span className="bar" />
          <h2>ATS-friendly templates</h2>
          <p className="muted">Single-column, plain-text layouts that applicant tracking systems read cleanly.</p>
          <div className="tg">{plain.map((t) => <Card key={t.id} t={t} color={color} onChoose={onChoose} />)}</div>
        </section>
      )}

      {plain.length > 0 && (
        <div className="info">
          <h3>Are these templates ATS-friendly?</h3>
          <p>The single-column templates (Classic, Modern, Minimal and Elegant) use plain section headings, one reading
            order and real, selectable text in the PDF, which applicant tracking systems can parse.</p>
          <p>Templates with banners or side panels look more designed, but multi-column layouts can parse less reliably.
            For online job portals, choose a single-column template and keep your content keyword-rich.</p>
        </div>
      )}

      {designed.length > 0 && (
        <section className="tp-sec">
          <span className="bar b2" />
          <h2>Designer templates</h2>
          <p className="muted">Banners and side panels for a bolder look — great for sending directly to a person.</p>
          <div className="tg">{designed.map((t) => <Card key={t.id} t={t} color={color} onChoose={onChoose} />)}</div>
        </section>
      )}

      {shown.length === 0 && <p className="muted center">No templates match this filter.</p>}
    </>
  )
}
