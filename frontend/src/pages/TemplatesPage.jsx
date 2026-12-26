import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import Preview from '../components/Preview'
import TemplateGallery from '../components/TemplateGallery'
import { SAMPLE } from '../components/TemplatePicker'
import { TEMPLATES } from '../templates'

export default function TemplatesPage() {
  const { user } = useAuth()
  const nav = useNavigate()

  // choosing a template opens the form to fill in; nothing is saved until "Create resume"
  const choose = (t, color) => {
    if (!user) return nav('/register')
    nav(`/resume/new?template=${t.id}${color ? `&color=${encodeURIComponent(color)}` : ''}`)
  }

  if (user) {
    return (
      <div className="create">
        <h1 className="page-title left">Template Gallery</h1>
        <p className="muted lead">Pick a template to start. You can change the template and colour later.</p>
        <TemplateGallery onChoose={choose} />
      </div>
    )
  }

  return (
    <div className="tp wrapper">
      <section className="tp-hero">
        <div>
          <h1>Resume Templates<br />for Every <span className="grad">Career Path</span></h1>
          <p>Pick a layout, add your details with a live preview, and recolour it to suit you.
            Every template is free to build and preview — pay once only when you want the PDF.</p>
          <div className="tp-facts">
            <span><b>{TEMPLATES.length}</b> templates</span><span><b>9</b> colours</span><span><b>PDF</b> export</span>
          </div>
        </div>
        <div className="tp-stack">
          {['classic', 'bold', 'creative'].map((id, i) => (
            <div className={`cthumb s${i}`} key={id}><Preview r={{ ...SAMPLE, template: id }} /></div>
          ))}
        </div>
      </section>
      <TemplateGallery onChoose={choose} />
    </div>
  )
}
