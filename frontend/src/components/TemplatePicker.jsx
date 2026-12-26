import Preview from './Preview'
import { TEMPLATES } from '../templates'

export const SAMPLE = {
  fullName: 'Alex Morgan',
  email: 'alex@email.com',
  phone: '+91 98765 43210',
  location: 'Bengaluru, India',
  summary: 'Full-stack developer with 4 years of experience building web apps with React and Spring Boot. Focused on clean APIs, fast interfaces and reliable delivery. Comfortable owning features end to end, from database design to deployment.',
  experiences: [
    { company: 'Acme Corp', role: 'Software Engineer', startDate: '2022', endDate: 'Present',
      description: 'Built REST APIs and React dashboards used by 10k+ users. Cut page load time by 40% and introduced automated testing across the team.' },
    { company: 'Globex', role: 'Junior Developer', startDate: '2020', endDate: '2022',
      description: 'Developed internal tools and automated reporting with Java and MySQL, saving the finance team about 8 hours a week.' },
    { company: 'Initech', role: 'Intern', startDate: '2019', endDate: '2020',
      description: 'Fixed bugs, wrote unit tests and helped migrate a legacy admin panel to React.' },
  ],
  educations: [
    { school: 'IIT Delhi', degree: 'B.Tech Computer Science', startDate: '2016', endDate: '2020' },
    { school: 'City Senior School', degree: 'Higher Secondary (Science)', startDate: '2014', endDate: '2016' },
  ],
  skills: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST APIs', 'Git', 'Docker', 'JWT', 'Maven', 'Testing'],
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
