import Preview from './Preview'
import { TEMPLATES } from '../templates'

export const SAMPLE = {
  fullName: 'Alex Morgan',
  email: 'alex@email.com',
  phone: '+91 98765 43210',
  location: 'Bengaluru, India',
  summary: 'Full-stack developer with 4 years of experience building web apps with React and Spring Boot. Focused on clean APIs, fast interfaces and reliable delivery.',
  experiences: [
    { company: 'Acme Corp', role: 'Software Engineer', startDate: '2022', endDate: 'Present',
      description: 'Built REST APIs and React dashboards used by 10k+ users. Cut page load time by 40%.' },
    { company: 'Globex', role: 'Junior Developer', startDate: '2020', endDate: '2022',
      description: 'Developed internal tools and automated reporting with Java and MySQL.' },
  ],
  educations: [{ school: 'IIT Delhi', degree: 'B.Tech Computer Science', startDate: '2016', endDate: '2020' }],
  skills: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST APIs', 'Git'],
}

/** Grid of live template previews. `selected` highlights the current one. */
export default function TemplatePicker({ selected, onSelect, color }) {
  return (
    <div className="tpl-grid">
      {TEMPLATES.map((t) => (
        <button type="button" key={t.id} className={`tpl-card ${selected === t.id ? 'selected' : ''}`}
          onClick={() => onSelect(t.id)}>
          <div className="thumb">
            <Preview r={{ ...SAMPLE, template: t.id, color }} />
          </div>
          <b>{t.name}</b>
          <span className="muted">{t.desc}</span>
        </button>
      ))}
    </div>
  )
}
